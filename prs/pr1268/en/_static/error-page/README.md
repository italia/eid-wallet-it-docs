# Error Page - Errore di autenticazione

Pagina ufficiale di *error* del flusso di Autenticazione, basata sulla libreria [Bootstrap Italia](https://italia.github.io/bootstrap-italia/) e conforme all'identità visiva del Sistema IT-Wallet.

## Descrizione

`error_page.html` informa l'utente sulla natura dell'errore durante l'autenticazione e propone le azioni successive (riprova, assistenza).

- **Chrome UI** (header, footer, skip-links): caricato a runtime da `locales/error-*.json` tramite [i18next](https://www.i18next.com/).
- **Copy dell'errore** (titolo, guidance, CTA, assistenza): selezionato dal catalogo bilingue `locales/errors.json` tramite query param `?error=<slug>`.

Questo pacchetto condivide con le altre pagine HTML ufficiali gli asset in `../shared-ui/` (CSS, JavaScript comuni, font, sprite SVG, favicon e loghi). Nella cartella `error-page/` restano solo i file specifici della pagina di errore (HTML, i18n, localizzazione, catalogo errori).

L'header (`header-title-section`) è allineato a discovery, selection e QR code page (wordmark placeholder `#header-logo` + separatore + logo IT-Wallet).

## Caratteristiche

- **Conforme alle linee guida PA**: basata su Bootstrap Italia
- **Multilingua**: italiano e inglese (chrome + catalogo errori)
- **Errori parametrizzati**: `?error=<slug>` con fallback `authentication-failed`
- **Accessibile**: skip-link, ruoli ARIA, gestione del focus e supporto da tastiera
- **Responsive**: layout adattabile a diverse dimensioni di schermo
- **Identità visiva**: colori e stile ufficiali del Sistema IT-Wallet; pittogramma `../shared-ui/img/error-icon.svg`

## Utilizzo

Poiché la pagina carica i file di localizzazione via `fetch`, va servita tramite un server HTTP:

```bash
cd official_resources
python3 -m http.server 8000
# http://localhost:8000/error-page/error_page.html
# http://localhost:8000/error-page/error_page.html?error=consent-denied
```

### Query param

| Parametro | Valore | Comportamento |
|-----------|--------|---------------|
| `error` | slug (es. `consent-denied`) | Seleziona la voce in `locales/errors.json` |
| *(assente / sconosciuto)* | — | Usa `default` → `authentication-failed` |

### URL di test (preview PR)

Lingua UI: usare il dropdown ITA/ENG in pagina (`localStorage`). I path `/it/` e `/en/` sono della preview Sphinx e non forzano la lingua della page.

#### Italiano

```
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html?error=consent-denied
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html?error=authentication-failed
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html?error=wallet-rejected
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html?error=wallet-malfunction
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html?error=presentation-invalid
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html?error=presentation-unsupported-format
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html?error=request-expired
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html?error=session-invalid
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html?error=response-malformed
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html?error=response-crypto-failed
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html?error=technical
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html?error=network
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/it/_static/error-page/error_page.html?error=server-error
```

#### English

```
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html?error=consent-denied
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html?error=authentication-failed
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html?error=wallet-rejected
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html?error=wallet-malfunction
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html?error=presentation-invalid
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html?error=presentation-unsupported-format
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html?error=request-expired
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html?error=session-invalid
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html?error=response-malformed
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html?error=response-crypto-failed
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html?error=technical
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html?error=network
https://italia.github.io/eid-wallet-it-docs/prs/pr1268/en/_static/error-page/error_page.html?error=server-error
```

### Personalizzazione

| Elemento | Dove |
|----------|------|
| Catalogo errori IT/EN | `locales/errors.json` |
| Testi chrome UI (IT/EN) | `locales/error-it.json`, `locales/error-en.json` |
| URL CTA | `href` su `#error-cta` in `error_page.html` |
| URL assistenza / privacy / note legali | link in footer e `#error-assistance` |

## Catalogo errori (`errors.json`)

Ogni slug espone:

- `code`: codice macchina (allineato dove possibile a OAuth / pyeudiw)
- `pyeudiw`: riferimenti a errori/eccezioni del backend OpenID4VP
- `it` / `en`: `title`, `guidance`, `action`, `assistance`

### Slug disponibili

| Slug | Codice tipico | Origine principale |
|------|---------------|--------------------|
| `consent-denied` | `access_denied` | Wallet user denies sharing (SVG mock + pyeudiw) |
| `authentication-failed` | `authentication_failed` | Default; status poll aggregato |
| `wallet-rejected` | `wallet_rejected` | Authorization Error Response wallet ≠ `access_denied` |
| `wallet-malfunction` | `wallet_malfunction` | Specifica Auth (malfunzionamento Istanza Wallet) |
| `presentation-invalid` | `invalid_request` | `ValidationError`, `VPExpired`, `VPRevoked`, … |
| `presentation-unsupported-format` | `invalid_request` | `MissingHandler` / `vp_format not supported` |
| `request-expired` | `expired` | Sessione / request JWT scaduta |
| `session-invalid` | `invalid_request` | Sessione assente, già finalizzata, `response_code` invalido |
| `response-malformed` | `invalid_request` | `AuthRespParsingException` |
| `response-crypto-failed` | `invalid_client` | `AuthRespValidationException` |
| `technical` | `invalid_request` | Errore tecnico generico (spec + pyeudiw) |
| `network` | `network_error` | Assenza di rete / HTTP client failures |
| `server-error` | `server_error` | `_handle_500`, storage / internal state |

### Mapping rapido pyeudiw → slug

| pyeudiw / OAuth `error` | Slug consigliato |
|-------------------------|------------------|
| `access_denied` | `consent-denied` |
| `authentication_failed` | `authentication-failed` |
| `expired` | `request-expired` |
| `server_error` | `server-error` |
| `invalid_client` (crypto / JWE) | `response-crypto-failed` |
| `invalid_request` (VP/DCQL validation) | `presentation-invalid` |
| `invalid_request` (vp_format) | `presentation-unsupported-format` |
| `invalid_request` (session / state / response_code) | `session-invalid` |
| `invalid_request` (parse payload) | `response-malformed` |
| altri errori wallet | `wallet-rejected` |
| fallimento generico | `technical` o `authentication-failed` |

## Dipendenze esterne (CDN)

```html
<script src="https://cdn.jsdelivr.net/npm/i18next-http-backend@1.3.1/i18nextHttpBackend.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/i18next@25.5.2/i18next.min.js"></script>
```

## Struttura

```
error-page/
├── README.md
├── error_page.html
├── js/
│   └── error-i18n.js
└── locales/
    ├── error-it.json
    ├── error-en.json
    └── errors.json

../shared-ui/                       # CSS, JS comuni, sprite, favicon, error-icon.svg, logo IT-Wallet
../Pages-templates/*/Error-page/    # Mockup SVG di riferimento
```

## Riferimenti

- Specifica: sezioni Error Page in `docs/it/functionalities.rst` / `docs/en/functionalities.rst`
- Mock SVG: `Pages-templates/ITA|ENG/Error-page/error-page.svg`
- Backend di riferimento: `eudi-wallet-it-python` / `pyeudiw` (OpenID4VP SATOSA backend, `BaseHTTPResponseHandler`)
- Template di riferimento implementativo legacy: `iam-proxy-italia-project/static/error_page.html`

## Licenza

Risorsa ufficiale del Sistema IT-Wallet; stessa licenza del progetto principale.
