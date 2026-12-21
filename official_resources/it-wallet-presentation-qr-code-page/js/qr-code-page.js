/* global i18next, initHeaderLangDropdown, getPreferredLang */

const DEFAULT_WALLET_BRAND = 'IT-Wallet';

const QR_CONFIG_FALLBACK = {
  url_scheme: 'haip',
  client_id: 'openid_federation:https://relying-party.example.org/OpenID4VP',
  request_uri: 'https://relying-party.example.org/OpenID4VP/request-uri?id=7f3c2a1b-9c4d-4e5f-a6b7-8d9e0f1a2b3c',
  request_uri_method: 'post',
  qrcode_size: 250,
  qrcode_color: '#000000',
  qrcode_logo_path: '../shared-ui/img/IT-Wallet-Mark.svg',
  qrcode_expiration_time: 120,
  selection_page_url: '../it-wallet-selection-page/it-wallet.html',
  discovery_page_url: '../discovery-page/disco.html',
  wallets_registry_url: '../it-wallet-selection-page/data/it-wallets.json',
};

let demoConfig = { ...QR_CONFIG_FALLBACK };
let trustedWalletsById = new Map();
let selectedWallet = {
  id: null,
  name: DEFAULT_WALLET_BRAND,
  logo: null,
};
let expirationTime = demoConfig.qrcode_expiration_time;
let countdown = null;
let countdownStarted = false;
let currentQrPayloadUrl = '';

function isDebugMode() {
  return new URLSearchParams(window.location.search).get('debug') === 'true';
}

// ?flow=same-device: same-device cross user-agent, QR replaced by the open-wallet button.
function isSameDeviceFlow() {
  return new URLSearchParams(window.location.search).get('flow') === 'same-device';
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveAsset(path) {
  if (!path) return path;
  if (/^(https?:|\/)/.test(path)) return path;
  return new URL(path, window.location.href).href;
}

function fitHeaderLogoToText() {
  const svg = document.getElementById('header-logo');
  const text = document.getElementById('header-logo-text');
  if (!(svg instanceof SVGSVGElement) || !text || typeof text.getBBox !== 'function') return;
  const box = text.getBBox();
  const x = Math.min(0, box.x);
  const width = Math.max(1, box.x + box.width - x);
  svg.setAttribute('viewBox', `${x} 0 ${width} 40`);
  svg.style.width = '';
}

function getSelectionPageUrl() {
  return demoConfig.selection_page_url || QR_CONFIG_FALLBACK.selection_page_url;
}

function getWalletsRegistryUrl() {
  const configured = demoConfig.wallets_registry_url || QR_CONFIG_FALLBACK.wallets_registry_url;
  return new URL(configured, window.location.href).href;
}

function getBasePath() {
  const path = window.location.pathname;
  const lastSlash = path.lastIndexOf('/');
  return lastSlash >= 0 ? path.slice(0, lastSlash + 1) : '/';
}

function buildAuthorizationRequestUrl(scheme, params) {
  let normalizedScheme = scheme || 'haip';
  if (!normalizedScheme.includes('://')) {
    normalizedScheme = `${normalizedScheme}://`;
  }
  const query = new URLSearchParams(params).toString();
  const separator = normalizedScheme.includes('?') ? '' : '?';
  return `${normalizedScheme}${separator}${query}`;
}

function generateUuid4() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const random = Math.floor(Math.random() * 16);
    const value = char === 'x' ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

function withRandomRequestUriId(requestUri) {
  if (!requestUri || typeof requestUri !== 'string') return requestUri;
  try {
    const url = new URL(requestUri, window.location.href);
    url.searchParams.set('id', generateUuid4());
    return url.toString();
  } catch {
    console.warn('qr-code-page: unable to randomize request_uri id', requestUri);
    return requestUri;
  }
}

function buildDemoQrPayload(config) {
  const params = {
    client_id: config.client_id,
    request_uri: config.request_uri,
  };
  if (config.request_uri_method) {
    params.request_uri_method = config.request_uri_method;
  }
  return buildAuthorizationRequestUrl(config.url_scheme, params);
}

function getWalletBrandName() {
  return selectedWallet.name || DEFAULT_WALLET_BRAND;
}

function resolveAllowlistedLogo(logoUri) {
  if (!logoUri || typeof logoUri !== 'string') return null;

  const trimmed = logoUri.trim();
  if (!trimmed || /^(javascript|data|vbscript):/i.test(trimmed)) return null;

  let resolved;
  try {
    resolved = new URL(trimmed, new URL(getSelectionPageUrl(), window.location.href));
  } catch {
    return null;
  }

  if (resolved.origin !== window.location.origin) {
    console.warn('qr-code-page: rejected logo from untrusted origin', resolved.href);
    return null;
  }

  return resolved.href;
}

async function loadTrustedWallets() {
  trustedWalletsById = new Map();

  try {
    const response = await fetch(getWalletsRegistryUrl());
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    (data.immediate_subordinate_entities || []).forEach((wallet) => {
      if (wallet?.id) trustedWalletsById.set(wallet.id, wallet);
    });
  } catch (err) {
    console.warn('qr-code-page: wallet registry unavailable', err);
  }
}

function resolveSelectedWalletFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const walletId = params.get('wallet_id')?.trim();

  if (params.has('wallet_name') || params.has('wallet_logo')) {
    console.warn('qr-code-page: ignoring unsupported wallet_name/wallet_logo URL params');
  }

  if (!walletId) return;

  const wallet = trustedWalletsById.get(walletId);
  if (!wallet) {
    console.warn('qr-code-page: unknown or untrusted wallet_id', walletId);
    return;
  }

  selectedWallet = {
    id: wallet.id,
    name: wallet.name || DEFAULT_WALLET_BRAND,
    logo: resolveAllowlistedLogo(wallet.logo_uri),
  };
}

function substituteWalletBrand(text, walletName) {
  if (!text || typeof text !== 'string') return text;
  const safeName = escapeHtml(walletName);
  return text.replace(/IT-Wallet/g, safeName);
}

function walletTranslation(t, key, extra = {}) {
  const walletName = getWalletBrandName();
  return substituteWalletBrand(
    t(key, {
      ...extra,
      walletName,
      interpolation: { escapeValue: true },
    }),
    walletName,
  );
}

function walletPlainText(t, key) {
  return t(key, {
    walletName: getWalletBrandName(),
    interpolation: { escapeValue: false },
  });
}

function walletNowrapHtml(t, key) {
  const walletName = getWalletBrandName();
  const escapedName = escapeHtml(walletName);
  const escapedText = escapeHtml(walletPlainText(t, key));
  if (!escapedName) return escapedText;
  return escapedText.split(escapedName).join(`<span class="it-wallet-nowrap">${escapedName}</span>`);
}

function adjustQrIconLayout() {
  const qrCode = document.querySelector('qr-code');
  const wrapper = qrCode?.shadowRoot?.querySelector('#icon-wrapper');
  if (!wrapper) return;

  wrapper.style.width = '23.1%';
  wrapper.style.aspectRatio = '1';
  wrapper.style.height = 'auto';
  wrapper.style.display = 'flex';
  wrapper.style.alignItems = 'center';
  wrapper.style.justifyContent = 'center';
  wrapper.style.overflow = 'visible';
}

function applyQrCodeLink(payloadUrl) {
  const qrCodeLink = document.getElementById('qr-code-link');
  if (!qrCodeLink) return;

  if (isDebugMode()) {
    qrCodeLink.href = payloadUrl;
    qrCodeLink.classList.remove('qr-code-link--display-only');
    qrCodeLink.removeAttribute('tabindex');
  } else {
    qrCodeLink.removeAttribute('href');
    qrCodeLink.classList.add('qr-code-link--display-only');
    qrCodeLink.setAttribute('tabindex', '-1');
  }
}

function applyDebugPanel(t) {
  const panel = document.getElementById('qr-payload-debug');
  if (!panel) return;

  if (!isDebugMode()) {
    panel.hidden = true;
    return;
  }

  panel.hidden = false;

  const payloadSummary = document.getElementById('qr-payload-summary');
  if (payloadSummary && t) {
    payloadSummary.textContent = t('demoPayloadLabel');
  }

  const payloadPreview = document.getElementById('qr-payload-preview');
  if (payloadPreview && currentQrPayloadUrl) {
    payloadPreview.href = currentQrPayloadUrl;
    payloadPreview.textContent = currentQrPayloadUrl;
  }
}

function applySameDeviceButton(payloadUrl) {
  const openBtn = document.getElementById('same-device-open-btn');
  if (!openBtn) return;
  if (payloadUrl) {
    openBtn.href = payloadUrl;
  } else {
    openBtn.removeAttribute('href');
  }
}

function syncSameDeviceTitleRowHeight() {
  const row = document.querySelector('.it-wallet-title-row');
  const heading = document.getElementById('content-title');
  if (!row || !heading) return;

  if (!isSameDeviceFlow()) {
    row.style.minHeight = '';
    return;
  }

  const headingHeight = Math.ceil(heading.getBoundingClientRect().height);
  row.style.minHeight = headingHeight > 0 ? `${headingHeight}px` : '';
}

function applyFlowMode() {
  const sameDevice = isSameDeviceFlow();
  const qrBlock = document.getElementById('content-qrcode');
  const qrInfo = document.getElementById('content-qrcode-info-text');
  const sameDeviceBlock = document.getElementById('content-same-device');
  const main = document.getElementById('main-content');

  if (qrBlock) qrBlock.hidden = sameDevice;
  if (qrInfo) qrInfo.hidden = sameDevice;
  if (sameDeviceBlock) sameDeviceBlock.hidden = !sameDevice;
  if (main) main.classList.toggle('is-same-device', sameDevice);

  if (sameDevice) {
    applySameDeviceButton(currentQrPayloadUrl);
  }

  syncSameDeviceTitleRowHeight();
}

function applyQrVisualConfig(config) {
  const root = document.documentElement;
  root.style.setProperty('--qr-size', `${config.qrcode_size}px`);

  const payloadUrl = buildDemoQrPayload(config);
  currentQrPayloadUrl = payloadUrl;

  const qrCode = document.querySelector('qr-code');
  if (qrCode) {
    qrCode.setAttribute('module-color', config.qrcode_color);
    qrCode.setAttribute('position-ring-color', config.qrcode_color);
    qrCode.setAttribute('position-center-color', config.qrcode_color);
    qrCode.setAttribute('contents', payloadUrl);
  }

  const logo = document.querySelector('.icon-qr-code');
  if (logo) {
    const logoPath = config.qrcode_logo_path || QR_CONFIG_FALLBACK.qrcode_logo_path;
    logo.onerror = () => {
      logo.onerror = null;
      logo.src = resolveAsset(QR_CONFIG_FALLBACK.qrcode_logo_path);
    };
    logo.src = resolveAsset(logoPath);
  }

  const qrCodeLink = document.getElementById('qr-code-link');
  if (qrCodeLink) {
    applyQrCodeLink(payloadUrl);
  }

  applySameDeviceButton(payloadUrl);
  applyFlowMode();
  applyDebugPanel();

  requestAnimationFrame(adjustQrIconLayout);
}

function newWindowHintText(t) {
  return t('footer.new_window_hint');
}

function setFooterLink(el, text, href, hint) {
  if (!el) return;
  el.textContent = text;
  if (href) el.setAttribute('href', href);
  el.setAttribute('aria-label', `${text} (${hint})`);
}

function updateTimerDisplay() {
  const timer = document.getElementById('timer');
  if (timer) {
    timer.textContent = String(Math.max(expirationTime, 0));
  }
}

function setupBackLink() {
  const backLink = document.getElementById('back-link');
  if (!backLink) return;
  const params = new URLSearchParams(window.location.search);
  const search = params.toString();
  const selectionUrl = getSelectionPageUrl();
  backLink.href = search ? `${selectionUrl}?${search}` : selectionUrl;
}

function setupCancelLink() {
  const cancelLink = document.getElementById('qr-cancel-link');
  if (!cancelLink) return;
  const params = new URLSearchParams(window.location.search);
  params.delete('wallet_id');
  params.delete('wallet_name');
  params.delete('wallet_logo');
  const discoveryUrl = demoConfig.discovery_page_url || '../discovery-page/disco.html';
  const search = params.toString();
  cancelLink.href = search ? `${discoveryUrl}?${search}` : discoveryUrl;
}

function updateBackLink(t) {
  const backText = t('backLabel', { defaultValue: 'Torna indietro' });
  const backLink = document.getElementById('back-link');
  if (backLink) backLink.setAttribute('aria-label', backText);
  const backLabel = document.querySelector('.it-wallet-back-label');
  if (backLabel) backLabel.textContent = backText;
}

function updateShellTexts(t) {
  const regionEl = document.getElementById('header-region-name');
  if (regionEl) regionEl.textContent = t('header.region_name');

  const skipNav = document.querySelector('.it-skip-links');
  if (skipNav) skipNav.setAttribute('aria-label', t('skip_links.nav_label'));

  const skipMain = document.getElementById('skip-main');
  if (skipMain) skipMain.textContent = t('skip_links.main_content');

  const skipFooter = document.getElementById('skip-footer');
  if (skipFooter) skipFooter.textContent = t('skip_links.footer');

  const eidTitle = document.getElementById('eid-title');
  const logoAlt = t('header.logo_alt');
  if (eidTitle) eidTitle.textContent = logoAlt;

  const headerLogoText = document.getElementById('header-logo-text');
  if (headerLogoText) headerLogoText.textContent = logoAlt;
  fitHeaderLogoToText();
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => fitHeaderLogoToText());
  }

  document.querySelectorAll('.header-title-section .it-wallet-navbar-logo').forEach((img) => {
    img.setAttribute('alt', getWalletBrandName());
  });

  const qrCodeLink = document.getElementById('qr-code-link');
  if (qrCodeLink) {
    const ariaLabel = walletTranslation(t, 'qrCodeLinkAriaLabel');
    qrCodeLink.setAttribute('aria-label', ariaLabel.replace(/<[^>]+>/g, ''));
  }

  const hint = newWindowHintText(t);
  setFooterLink(document.getElementById('footer-legal'), t('footer.legal_notice'), t('footer.legal_url'), hint);
  setFooterLink(document.getElementById('footer-privacy'), t('footer.privacy_policy'), t('footer.privacy_url'), hint);
  setFooterLink(document.getElementById('footer-accessibility'), t('footer.accessibility_statement'), t('footer.accessibility_url'), hint);

  const footerNav = document.getElementById('footer-legal-nav');
  if (footerNav) footerNav.setAttribute('aria-label', t('footer.nav_label'));

  const noscriptMsg = document.getElementById('noscript-message');
  if (noscriptMsg) {
    noscriptMsg.textContent = isSameDeviceFlow()
      ? walletPlainText(t, 'noscript.sameDeviceMessage')
      : t('noscript.message');
  }

  const pageTitle = t('page_title');
  const tabTitle = document.getElementById('tab-title');
  if (tabTitle) tabTitle.textContent = pageTitle;
  document.title = pageTitle;

  const metaDesc = document.getElementById('meta-description');
  if (metaDesc) {
    metaDesc.setAttribute(
      'content',
      walletTranslation(t, isSameDeviceFlow() ? 'meta.descriptionSameDevice' : 'meta.description'),
    );
  }

  const reloadLabel = document.getElementById('qr-reload-label');
  if (reloadLabel) reloadLabel.textContent = t('qrCodeReloadLabel');

  const cancelLink = document.getElementById('qr-cancel-link');
  if (cancelLink) cancelLink.textContent = t('cancelLabel');

  const openBtn = document.getElementById('same-device-open-btn');
  if (openBtn) {
    openBtn.textContent = walletPlainText(t, 'openWalletLabel');
  }

  applyDebugPanel(t);

  updateBackLink(t);
}

function updateTexts(t) {
  updateShellTexts(t);
  applyFlowMode();

  const title = document.getElementById('content-title');
  const support = document.getElementById('content-text');

  if (isSameDeviceFlow()) {
    if (title) title.innerHTML = walletNowrapHtml(t, 'appTitle');
    if (support) support.textContent = walletPlainText(t, 'appText');
    syncSameDeviceTitleRowHeight();
    return;
  }

  if (title) title.textContent = t('contentTitle');

  const info = document.getElementById('content-qrcode-info-text');
  const expired = document.getElementById('content-qrcode-payload')?.classList.contains('is-expired');
  if (info) {
    info.innerHTML = expired
      ? renderExpiredInfo(t)
      : t('qrCodeValidInfo', {
        seconds: String(Math.max(expirationTime, 0)),
        interpolation: { escapeValue: true },
      });
  }

  if (support) support.innerHTML = walletTranslation(t, 'supportText');
}

function stopCountdown() {
  if (countdown) {
    clearInterval(countdown);
    countdown = null;
  }
}

function startCountdown() {
  if (countdownStarted) return;
  countdownStarted = true;
  countdown = setInterval(() => {
    expirationTime -= 1;
    updateTimerDisplay();
    if (expirationTime <= 0) {
      stopCountdown();
      showExpiredState(i18next.t.bind(i18next));
    }
  }, 1000);
}

function renderExpiredInfo(t) {
  const message = walletTranslation(t, 'qrCodeExpiredInfo');
  return `
    <span class="qr-expired-info">
      <svg class="icon icon-sm" aria-hidden="true">
        <use href="../shared-ui/svg/sprites.svg#it-warning-circle"></use>
      </svg>
      <span>${message}</span>
    </span>
  `;
}

function showExpiredState(t) {
  const wrap = document.getElementById('content-qrcode-payload');
  if (wrap) wrap.classList.add('is-expired');

  const qrLink = document.getElementById('qr-code-link');
  if (qrLink) {
    qrLink.classList.remove('qr-faded');
    qrLink.setAttribute('aria-hidden', 'true');
    qrLink.setAttribute('tabindex', '-1');
  }

  const info = document.getElementById('content-qrcode-info-text');
  if (info) info.innerHTML = renderExpiredInfo(t);

  const actions = document.getElementById('content-function');
  if (!actions) return;

  const reloadLabel = document.getElementById('qr-reload-label');
  if (reloadLabel) reloadLabel.textContent = t('qrCodeReloadLabel');

  actions.hidden = false;
  document.getElementById('qr-reload-btn')?.addEventListener('click', () => {
    window.location.reload();
  });
}

async function fetchDemoConfig() {
  try {
    const response = await fetch(`${getBasePath()}data/qr-demo-config.json?v=wallet-ui-qr-20261117c`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    demoConfig = { ...QR_CONFIG_FALLBACK, ...data };
  } catch (err) {
    console.warn('qr-code-page: using fallback demo config', err);
    demoConfig = { ...QR_CONFIG_FALLBACK };
  }
  expirationTime = Number(demoConfig.qrcode_expiration_time) || 120;
}

function applyDemoConfig() {
  const config = { ...demoConfig };
  config.request_uri = withRandomRequestUriId(config.request_uri);
  if (selectedWallet.logo) {
    config.qrcode_logo_path = selectedWallet.logo;
  }
  applyQrVisualConfig(config);
}

function initI18n() {
  const initialLang =
    typeof getPreferredLang === 'function' ? getPreferredLang() : (localStorage.getItem('lang') || 'it');

  i18next
    .use(i18nextHttpBackend)
    .init({
      lng: initialLang,
      fallbackLng: 'it',
      backend: {
        loadPath: `${getBasePath()}locales/qr-{{lng}}.json?v=wallet-ui-qr-20261218b`,
      },
    })
    .then((t) => {
      if (typeof initHeaderLangDropdown === 'function') {
        initHeaderLangDropdown(i18next, {
          afterLanguageChange() {
            // Language is persisted by header-lang-dropdown.js
            updateTexts(i18next.t);
          },
        });
      }
      updateTexts(t);
      if (!isSameDeviceFlow()) startCountdown();
    })
    .catch((err) => {
      console.error('qr-code-page: i18next init failed', err);
    });
}

document.addEventListener('DOMContentLoaded', async () => {
  await fetchDemoConfig();
  await loadTrustedWallets();
  resolveSelectedWalletFromUrl();
  applyDemoConfig();
  applyFlowMode();
  setupBackLink();
  setupCancelLink();
  document.querySelector('qr-code')?.addEventListener('codeRendered', adjustQrIconLayout);
  window.addEventListener('resize', syncSameDeviceTitleRowHeight);
  initI18n();
});