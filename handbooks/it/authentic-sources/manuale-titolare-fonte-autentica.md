# Manuale operativo per i Titolari di Fonte Autentica IT-Wallet

### Guida operativa per la messa a disposizione dei dati per l’emissione di Attestati Elettronici di Attributi nelle soluzioni IT-Wallet

## Indice dei contenuti

- [Contesto](#contesto)
- [1. Per iniziare](#1-per-iniziare)
  - [1.1 Comprendere il ruolo](#11-comprendere-il-ruolo)
  - [1.2 Verificare i presupposti](#12-verificare-i-presupposti)
  - [1.3 Acquisire consapevolezza sul percorso](#13-acquisire-consapevolezza-sul-percorso)
- [2. Per progettare](#2-per-progettare)
  - [2.1 Definire le denominazioni ufficiali](#21-definire-le-denominazioni-ufficiali)
  - [2.2 Progettare i casi d’uso dell’EAA (come si usa)](#22-progettare-i-casi-duso-delleaa-come-si-usa)
  - [2.3 Progettare la struttura dell’EAA (come è fatto)](#23-progettare-la-struttura-delleaa-come-è-fatto)
  - [2.4 Progettare il ciclo di vita dell’EAA (come si gestisce)](#24-progettare-il-ciclo-di-vita-delleaa-come-si-gestisce)
  - [2.5 Progettare le modalità di ottenimento ed emissione dell’EAA (come si ottiene)](#25-progettare-le-modalità-di-ottenimento-ed-emissione-delleaa-come-si-ottiene)
  - [2.6 Validare ed esportare il modulo “Progettazione caratteristiche EAA”](#26-validare-ed-esportare-il-modulo-progettazione-caratteristiche-eaa)
- [3. Per sviluppare](#3-per-sviluppare)
  - [3.1 Aderire alla Piattaforma Digitale Nazionale Dati (PDND)](#31-aderire-alla-piattaforma-digitale-nazionale-dati-pdnd)
  - [3.2 Sviluppare l’*e-service*](#32-sviluppare-le-service)
  - [3.3 Pubblicare l’*e-service* su PDND in collaudo](#33-pubblicare-le-service-su-pdnd-in-collaudo)
  - [3.4 Attivare il servizio Signal Hub in collaudo](#34-attivare-il-servizio-signal-hub-in-collaudo)
  - [3.5 Sviluppare il *Credential Offer* (opzionale)](#35-sviluppare-il-credential-offer-opzionale)
- [4. Per registrarsi](#4-per-registrarsi)
  - [4.1 Effettuare la registrazione amministrativa](#41-effettuare-la-registrazione-amministrativa)
  - [4.2 Effettuare la registrazione tecnica](#42-effettuare-la-registrazione-tecnica)
- [5. Per il *go-live*](#5-per-il-go-live)
  - [5.1 Programmare il *go-live*](#51-programmare-il-go-live)
  - [5.2 Informare l’utente](#52-informare-lutente)
  - [5.3 Fornire assistenza all’utente](#53-fornire-assistenza-allutente)
  - [5.4 Assicurare la manutenzione dei servizi](#54-assicurare-la-manutenzione-dei-servizi)
  - [5.5 Dismettere il servizio](#55-dismettere-il-servizio)
- [6. Conclusioni e riepilogo delle fonti utili](#6-conclusioni-e-riepilogo-delle-fonti-utili)
- [Appendice A. Il modulo “Progettazione caratteristiche EAA”](#appendice-a-il-modulo-progettazione-caratteristiche-eaa)

## Contesto

Il **Sistema di portafoglio digitale italiano (Sistema IT-Wallet)** consente ai cittadini di conservare e utilizzare in forma digitale e in piena sicurezza documenti, attestati e certificazioni rilasciati da soggetti pubblici e privati. Una presentazione generale del Sistema IT-Wallet, dei suoi attori e dei vantaggi per i cittadini e gli enti è disponibile sul sito ufficiale [wallet.gov.it](https://www.wallet.gov.it/).

### Il quadro normativo nazionale

Il Sistema IT-Wallet è stato istituito dal decreto-legge 2 marzo 2024, n. 19, convertito con modificazioni dalla legge 29 aprile 2024, n. 56 e, in particolare, dall’art. 20, comma 1, lettera e), che ha introdotto l’[art. 64-quater del Codice dell’Amministrazione Digitale (CAD)](https://www.normattiva.it/eli/id/2005/05/16/005G0104/CONSOLIDATED/20250429).

All’articolo istitutivo del CAD, seguono i provvedimenti attuativi che compongono il quadro di riferimento:

- [decreto 17 giugno 2026 recante «Linee guida del Sistema IT-Wallet»](https://www.gazzettaufficiale.it/eli/id/2026/07/23/26A03678/SG), pubblicato nella Gazzetta Ufficiale S.G. n. 169 del 23 luglio 2026, che adotta le Linee guida proposte dall’Agenzia per l’Italia Digitale (AgID);
- [decreto 19 marzo 2026 recante «Disciplina del Sistema IT-Wallet e dei relativi servizi»](https://www.gazzettaufficiale.it/eli/id/2026/08/03/26A03804/SG), pubblicato nella Gazzetta Ufficiale S.G. n. 178 del 3 agosto 2026;
- [decreto del Capo Dipartimento per la trasformazione digitale 24 settembre 2026 recante «Adozione delle Specifiche Tecniche del Sistema IT-Wallet durante la Sperimentazione»](https://www.governo.it/it/articolo/adozione-delle-specifiche-tecniche-del-sistema-it-wallet/33045?ct=1794243613533), adottato ai sensi dell’articolo 6, comma 1, del decreto 17 giugno 2026;
- [decreto del Capo del Dipartimento per la trasformazione digitale 29 settembre 2026 recante «Definizione delle misure tecniche e organizzative da adottarsi con riferimento ai trattamenti di dati personali effettuati nell’ambito del Sistema IT-Wallet»](https://www.governo.it/it/articolo/definizione-delle-misure-tecniche-e-organizzative-del-sistema-it-wallet/33033), adottato ai sensi dell’articolo 8, comma 5, del decreto 19 marzo 2026;
- [Regolamento recante le modalità di registrazione al Sistema IT-Wallet e presentazione dei progetti di sperimentazione](https://trasparenza.agid.gov.it/page/9/details/5656/adozione-del-regolamento-modalita-recante-le-modalita-di-registrazione-al-sistema-it-wallet-e-presentazione-dei-progetti-di-sperimentazione-regolamento-it-wallet-adottato-ai-sensi-dellarticolo-64-quater-comma-3-del-d-lgs-7-marzo-2005-n-82-recante-il-codice-dellamministrazione-digitale.html) (di seguito, Regolamento IT-Wallet), adottato con Determinazione AgID n. 164 del 23 ottobre 2026.

Le Linee guida rimandano alle **Specifiche Tecniche**, adottate con il decreto del Capo Dipartimento sopra richiamato, per i dettagli tecnici e architetturali. La versione di riferimento, a cui l’ente deve allinearsi lungo tutto il proprio percorso operativo, è la versione 1.4.7 del *branch* Long-Term Support (LTS) del repository ufficiale, descritto nella sezione [Branching Approach](https://github.com/italia/eid-wallet-it-docs?tab=readme-ov-file#branching-approach) del relativo [README](https://github.com/italia/eid-wallet-it-docs). La versione 1.4.7 delle Specifiche è disponibile sia in [lingua italiana](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/) che in [lingua inglese](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/en/).

### Il quadro normativo europeo

La normativa nazionale si inquadra nella più ampia iniziativa europea introdotta dal [Regolamento (UE) n. 2024/1183 del Parlamento europeo e del Consiglio dell’11 aprile 2024](https://data.europa.eu/eli/reg/2024/1183/oj), c.d. eIDAS 2, che modifica il [Regolamento (UE) n. 910/2014](https://data.europa.eu/eli/reg/2014/910/oj) sull’identità digitale e introduce l’**European Digital Identity Wallet** (EUDI Wallet o EUDIW).

Per approfondimenti si rimanda alle Specifiche Tecniche, sezione [Riferimenti Normativi](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/normative-ref.html).

## 1. Per iniziare

Il presente Manuale operativo accompagna **gli enti pubblici e privati interessati a svolgere il ruolo di Titolari di Fonte Autentica nel Sistema IT-Wallet**, ovvero a mettere a disposizione i propri dati per l’emissione di Attestati Elettronici di Attributi (*Electronic Attestation of Attributes* – EAA) nelle soluzioni IT-Wallet disponibili nel quadro nazionale.

Il Manuale operativo ha lo scopo di:

- supportare gli enti nella definizione di tutti gli aspetti che contribuiscono a rendere possibile l’emissione, la fruizione e la manutenzione dell’EAA da parte dei soggetti interessati;
- fornire indicazioni sul processo di registrazione al Sistema IT-Wallet;
- fornire riferimenti, risorse e strumenti pratici a supporto delle azioni richieste agli enti nel corso di tale processo;
- facilitare l’aderenza alle Specifiche Tecniche e alla normativa vigente.

Il percorso operativo che l’ente deve seguire per assumere il ruolo di Titolare di Fonte Autentica è articolato in cinque fasi:

- **Per iniziare**: l’ente acquisisce consapevolezza del Sistema IT-Wallet e della normativa di riferimento, verifica i presupposti per assumere il ruolo di Titolare di Fonte Autentica e si prepara al percorso di adesione al Sistema IT-Wallet;
- **Per progettare**: l’ente definisce tutti gli aspetti e le caratteristiche dell’EAA in progettazione con i propri dati e li mappa nel modulo “Progettazione caratteristiche EAA”;
- **Per sviluppare**: l’ente realizza tecnicamente quanto progettato, a partire dall’*e-service* su PDND;
- **Per registrarsi**: l’ente completa la registrazione amministrativa e tecnica al Sistema IT-Wallet ed esegue i test negli ambienti di collaudo e di produzione;
- **Per il *go-live***: l’ente pianifica, in sinergia con il Fornitore di Attestati Elettronici e il Fornitore di Soluzioni IT-Wallet, il rilascio dei servizi e degli EAA prodotti con i propri dati agli utenti nei portafogli IT-Wallet e presidia la comunicazione, l’assistenza e la manutenzione nel tempo.

Per ciascuna fase sono riportati i riferimenti, le risorse, gli strumenti e i collegamenti utili allo svolgimento delle attività. Il presente Manuale operativo non ridefinisce quanto già definito nelle Specifiche Tecniche, ma ne guida la lettura a seconda del ruolo che si intende assumere all’interno del sistema. Qualora dovessero emergere interpretazioni diverse tra il Manuale operativo e le Specifiche Tecniche, il testo di queste ultime costituisce la fonte a cui gli enti devono attenersi. Per gli aspetti di dettaglio, il Manuale operativo rimanda alle guide tecniche e ai tutorial disponibili sul Developer Portal di PagoPA S.p.A (dedicato alle integrazioni con il wallet pubblico in app IO), e per la registrazione al Sistema IT-Wallet, al Regolamento IT-Wallet di AgID e al portale [Registrazione IT-Wallet](https://registrazione.wallet.ipzs.it/public/home).

Per approfondimenti sulla fase “Per iniziare”, si rimanda alle Specifiche Tecniche, sezioni [Introduzione](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/introduction.html), [Panoramica dell’Architettura](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/architecture-overview.html), [Fonti Autentiche](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/authentic-sources.html) e [Definizioni e Acronimi](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/defined-terms.html), e al sito ufficiale [wallet.gov.it](https://www.wallet.gov.it/).

Di seguito sono descritte le attività che l’ente svolge in questa fase per verificare i presupposti del ruolo e prepararsi al percorso di adesione.

### 1.1 Comprendere il ruolo

#### Descrizione del ruolo

Il **Titolare di Fonte Autentica (*Authentic Source* – AS)** è il soggetto pubblico o privato che, nel Sistema IT-Wallet, detiene i dati alla base degli EAA rilasciati nelle soluzioni IT-Wallet su richiesta dell’utente.

Gli EAA sono oggetti dinamici che consentono all’utente di dimostrare o attestare, in modo affidabile e verificabile, una condizione, uno stato o un diritto, sulla base degli attributi, ossia i dati o le informazioni, in essi contenuti.

#### Responsabilità del ruolo

Il Titolare di Fonte Autentica non ha soltanto il ruolo di mettere a disposizione i propri dati per la creazione degli Attestati Elettronici da parte del Fornitore di Attestati Elettronici, ma anche la **responsabilità di progettare le caratteristiche di tali Attestati Elettronici al fine di renderli effettivamente utili e verificabili**. Ciò implica la definizione delle modalità di emissione e dei contesti in cui si ritiene utile dimostrare le condizioni o i diritti che gli Attestati Elettronici rappresentano e, più in particolare, la definizione accurata degli attributi in essi contenuti, ossia delle singole unità informative che rappresentano le specifiche caratteristiche o le qualità dell’utente.

In quanto ente che fornisce i dati, il Titolare di Fonte Autentica è l’unico soggetto che può definire mezzi e finalità di uso degli stessi. L’ente rimane sempre titolare del dato ed è responsabile del suo ciclo di vita, quindi di eventuali modifiche o cambiamenti di stato. Il Sistema IT-Wallet è concepito in modo che l’ente possa continuare a gestire il dato in modo autonomo e conforme alle proprie politiche e alle normative vigenti.

#### Funzione del ruolo nell’ecosistema

Di seguito è rappresentato il ruolo del Titolare di Fonte Autentica in relazione alle altre entità nel Sistema IT-Wallet.

![Ruolo del Titolare di Fonte Autentica nel Sistema IT-Wallet](images/figura-1-ruolo-titolare-fonte-autentica.svg)

*Figura 1: Ruolo del Titolare di Fonte Autentica nel Sistema IT-Wallet*

Di seguito il ruolo del Titolare di Fonte Autentica nel contesto del flusso di richiesta ed emissione di un EAA.

![Flusso di richiesta ed emissione di un EAA nel Sistema IT-Wallet](images/figura-2-flusso-richiesta-emissione-eaa.svg)

*Figura 2: Flusso di richiesta ed emissione di un EAA nel Sistema IT-Wallet*

Nel Sistema IT-Wallet, coerentemente con la normativa, l’Istituto Poligrafico e Zecca dello Stato S.p.A. (IPZS) è l’unico Fornitore di Attestati Elettronici di Dati di Identificazione Personale e di Attestati Elettronici di Attributi di interesse pubblico. PagoPA S.p.A. è l’unico Fornitore di Soluzione pubblica IT-Wallet ospitata all’interno dell’app IO, l’app dei servizi pubblici.

### 1.2 Verificare i presupposti

L’ente accerta di essere titolare di dati, o di una base dati, utili per il dominio di riferimento, e che tali dati siano autorevoli, completi e con un’adeguata profondità storica, così da garantire un servizio idoneo alle aspettative degli utenti finali. Questi requisiti sono ripresi e dettagliati nella fase “Per progettare”, all’interno dell’attività “[Definire il *dataset*](#definire-il-dataset)”.

### 1.3 Acquisire consapevolezza sul percorso

Dopo questa fase di inquadramento, ne seguono quattro: progettare le caratteristiche dell’attestato, sviluppare il servizio che espone gli attributi e pubblicarlo sulla PDND, insieme al *Credential Offer* se previsto, registrarsi presso il Sistema e avviare l’esercizio. Alcune attività, quali ad esempio quelle di test e di registrazione, dipendono da terzi. È dunque importante programmare adeguatamente i tempi di avvio in esercizio del servizio considerando anche queste interdipendenze.

## 2. Per progettare

In questa fase l’ente **definisce tutte le caratteristiche dell’EAA**, in linea con i requisiti di esperienza utente definiti nelle Specifiche Tecniche: attraverso quali modalità l’utente potrà ottenerlo, come sarà possibile utilizzarlo, come sarà strutturato in termini di dati e di resa grafica e quale sarà il suo ciclo di vita nel tempo. Le attività di questa fase, grazie a criteri chiari da seguire, contribuiscono a definire l’esperienza utente e, più in generale, la qualità del servizio finale.

Prima di avviare questa fase, l’ente verifica di aver soddisfatto i seguenti prerequisiti:

- l’ente ha completato tutte le attività previste nella fase precedente, “Per iniziare”;
- l’ente ha preso visione delle sezioni delle Specifiche Tecniche indicate nel relativo riquadro di approfondimento;
- l’ente ha individuato i referenti tecnici interni, che seguono la progettazione.

Le scelte progettuali compiute in questa fase caratterizzeranno l’*e-service* che l’ente pubblicherà su PDND, la piattaforma nazionale per l’interoperabilità dei dati e di cui il Fornitore di Attestati Elettronici fruirà per emettere l’EAA relativo. L’adesione alla PDND non è un prerequisito di questa fase, ma richiede la firma del Legale Rappresentante e tempi non comprimibili. Se l’ente non vi ha ancora aderito, è raccomandabile avviare la procedura in parallelo alla fase di progettazione.

A supporto di questa fase è stato predisposto il modulo [Progettazione caratteristiche EAA](https://italia.github.io/eid-wallet-it-forms/form.html?webform=authentic-sources-eaa), da compilare secondo quanto indicato nelle sezioni seguenti.

Per approfondimenti sulla fase “Per progettare”, si rimanda alle Specifiche Tecniche, sezioni [Design dell’Esperienza Utente](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html), [Gestione degli Attestati Elettronici](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/digital-credential-management.html).

Di seguito sono descritte le attività che l’ente svolge in questa fase per definire le caratteristiche dell’EAA.

### 2.1 Definire le denominazioni ufficiali

Il Sistema IT-Wallet consente agli utenti di ottenere più EAA relativi a diversi Titolari di Fonte Autentica. È quindi importante che il Titolare di Fonte Autentica definisca in maniera chiara alcuni elementi in grado di rendere l’EAA riconoscibile agli occhi dell’utente. Nello specifico:

- la **denominazione del soggetto** (es. Ministero dell'Interno) **o della banca dati digitale** (es. ANPR - Anagrafe nazionale popolazione residente) che detiene i dati dell'EAA;
- la **denominazione** univoca, ufficiale e riconoscibile **per identificare l'EAA** (es. Attestato di residenza). Per indicazioni puntuali sulla denominazione, si rimanda al tutorial “Come personalizzare la resa grafica dell’EAA” disponibile sul Developer Portal.

Nel modulo “[Progettazione caratteristiche EAA](https://italia.github.io/eid-wallet-it-forms/form.html?webform=authentic-sources-eaa)”, l’ente compila la sezione “Denominazioni ufficiali”, secondo le indicazioni riportate in [Appendice A](#denominazioni-ufficiali).

Per approfondimenti si rimanda alle Specifiche Tecniche, sezione [Focus sugli Attestati Elettronici di Attributi](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#focus-sugli-attestati-elettronici-di-attributi).

### 2.2 Progettare i casi d’uso dell’EAA (come si usa)

Il Sistema IT-Wallet consente agli utenti di utilizzare gli EAA in diverse modalità:

- **da remoto** (online), tramite flussi ***cross-device***, cioè utilizzando due diversi dispositivi attraverso l’inquadramento di un codice QR esposto dal Verificatore sulle proprie *property* (ad esempio il sito), oppure tramite flussi ***same-device***, cioè utilizzando il solo smartphone attraverso pulsanti dedicati esposti dal Verificatore sulle proprie *property* (sito o app);
- **in prossimità** (in presenza), tramite flussi **supervisionati**, ovvero mostrando un codice QR che il Verificatore potrà verificare tramite apposita app di verifica, oppure **non supervisionati**, ovvero tramite strumenti di verifica automatica quali tornelli o totem, con l’utilizzo di tecnologie sicure come Bluetooth o NFC.

La definizione dei casi d’uso da parte dell’ente è fondamentale per:

- **progettare un’esperienza d’uso che apporti valore reale** sia ai cittadini sia ai verificatori: è utile definire a monte quali potranno essere le occasioni d’uso dell’EAA prodotto con i propri dati, a partire dall’analisi dell’esperienza attuale di fruizione del corrispettivo documento fisico, ove esistente;
- **orientare il tipo di formato** con cui il Fornitore di Attestati Elettronici emetterà l’EAA: SD-JWT-VC per gli scenari da remoto, mdoc-CBOR per gli scenari in prossimità.

Nel modulo “[Progettazione caratteristiche EAA](https://italia.github.io/eid-wallet-it-forms/form.html?webform=authentic-sources-eaa)”, l’ente compila la sezione “Casi d’uso”, secondo le indicazioni riportate in [Appendice A](#casi-duso).

Per approfondimenti si rimanda alle Specifiche Tecniche, sezioni [Presentazione da remoto](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#presentazione-da-remoto), [Flusso Remoto](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/remote-flow.html), [Presentazione in prossimità](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#presentazione-in-prossimita) e [Flusso di Prossimità](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/proximity-flow.html).

### 2.3 Progettare la struttura dell’EAA (come è fatto)

#### Definire il *dataset*

Il Fornitore di Attestati Elettronici di Attributi ottiene i dati necessari a generare l’EAA richiesto dall’utente tramite un *e-service* messo a disposizione dal Titolare di Fonte Autentica. Per implementarlo correttamente, l’ente definisce a monte tre elementi del *dataset*:

- ***dataset_id***: identifica in modo univoco ciascuna tipologia di EAA ed è indispensabile quando nello stesso *e-service* coesistono più *dataset*. Non va confuso con l’*object_id*, che identifica invece la singola istanza di EAA associata a un utente;
- **parametri di richiesta**: stabiliscono come viene richiamato l’*e-service*. Se occorre identificare l’utente, si utilizza il Codice Fiscale;
- **dati di risposta**: sono i campi che compongono il *dataset*. Devono provenire da banche dati complete e con la massima profondità storica possibile, ed essere scelti in funzione dello scopo dell’EAA, secondo i principi indicati di seguito.

Sulla base dei requisiti illustrati nella sezione [Focus sugli Attestati Elettronici di Attributi](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#focus-sugli-attestati-elettronici-di-attributi) delle Specifiche Tecniche, l’ente definisce la struttura, la tipologia, la numerosità e l’ordinamento degli attributi che intende fornire all’interno di uno specifico *dataset*, nel rispetto dei seguenti principi:

- **Valore**: assicurare che l’EAA abbia un chiaro scopo e una concreta utilità. *Cosa l’EAA permette di dimostrare o attestare?*
- **Verificabilità**: garantire che i dati strutturati rappresentino in modo attendibile le caratteristiche e le qualità dell’utente e che tali informazioni possano essere effettivamente verificate. *L’EAA contiene tutti gli attributi necessari? È possibile verificare la condizione o i diritti dell’utente attraverso uno o più attributi?*
- **Comprensibilità**: assicurare che le informazioni siano immediatamente comprensibili, attraverso un linguaggio chiaro e una semplificazione dei contenuti complessi. *Le informazioni complesse sono state semplificate? Gli attributi sono espressi con un linguaggio chiaro?*
- **Pertinenza**: selezionare e includere esclusivamente gli attributi essenziali e rilevanti rispetto allo scopo dell’EAA, evitando informazioni superflue o non significative. *Quali attributi sono realmente necessari? Quali risultano poco rilevanti o ridondanti?*

Il *dataset* così definito coincide con i dati di risposta dell’*e-service* pubblicato su PDND e costituisce le informazioni di dettaglio che l’utente visualizza nell’EAA ottenuto nell’Istanza del Wallet.

Nel modulo “[Progettazione caratteristiche EAA](https://italia.github.io/eid-wallet-it-forms/form.html?webform=authentic-sources-eaa)”, l’ente compila la sezione “Dataset”, secondo le indicazioni riportate in [Appendice A](#dataset). Prima di iniziare la compilazione del modulo, si invita ad consultare i Template *e-service* IT-Wallet e di utilizzarli come punto di partenza per la definizione del *dataset* dell’*e-service* stesso, così da assicurare un’elevata aderenza alle Specifiche Tecniche. Per visualizzarli, è necessario accedere all’area riservata del portale [PDND](https://www.interop.pagopa.it/), selezionare l’ambiente di Produzione e accedere al [Catalogo Template](https://selfcare.interop.pagopa.it/ui/it/erogazione/catalogo-template?creatorsIds=%5B%5B%22Istituto+Poligrafico+e+Zecca+dello+Stato+S.P.A.%22%2C%2251bd1011-b2ff-4d8c-872e-8a9580510a56%22%5D%5D). Se per la tipologia di EAA non è disponibile un Template PDND, l'ente pubblico contatta IPZS per valutare la creazione di un nuovo Template. Per gli enti privati l'utilizzo dei Template è facoltativo.

Per approfondimenti si rimanda alle Specifiche Tecniche, sezione [PDND e-Service Template](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/e-service-pdnd-template.html).

#### Definire la resa grafica dell’EAA

Il Sistema IT-Wallet consente ai Titolari di Fonte Autentica di contribuire anche alla resa grafica degli EAA prodotti a partire dai propri dati. Infatti, specifici aspetti della rappresentazione visiva di un EAA all’interno di un IT-Wallet, quali ad esempio la presenza di loghi e di un determinato colore, può dipendere da parametri definiti nelle Specifiche Tecniche, sezione [Focus sugli Attestati Elettronici di Attributi.](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#focus-sugli-attestati-elettronici-di-attributi)

Per approfondimenti si rimanda alle Specifiche Tecniche, sezione [Focus sugli Attestati Elettronici di Attributi.](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#focus-sugli-attestati-elettronici-di-attributi) Esempi di resa grafica dell’EAA della soluzione di IT-Wallet pubblico su IO, l’app dei servizi pubblici, comprensivi delle diverse modalità di strutturazione degli attributi di secondo livello, sono disponibili sul Developer Portal, nel tutorial “Come personalizzare la resa grafica dell’EAA” e nel riferimento tecnico “Parametri di rappresentazione grafica dell’EAA”.

### 2.4 Progettare il ciclo di vita dell’EAA (come si gestisce)

#### Definire le casistiche di errore

L’*e-service* messo a disposizione dall’ente deve **prevedere e gestire le specifiche situazioni di errore** che possono verificarsi durante il recupero dei dati da parte del Fornitore di Attestati Elettronici di Attributi. Una mappatura degli errori consente di descrivere le risposte che il servizio dovrà necessariamente gestire, consentendo comunque l’aggiunta di eventuali errori specifici, per garantire una corretta informazione all’utente in caso di errori durante l’ottenimento dell’EAA.

Nel modulo “[Progettazione caratteristiche EAA](https://italia.github.io/eid-wallet-it-forms/form.html?webform=authentic-sources-eaa)”, l’ente compila la sezione “Mappatura errori”, secondo le indicazioni riportate in [Appendice A](#mappatura-errori).

#### Definire la gestione degli stati

Il Sistema IT-Wallet supporta meccanismi per l’aggiornamento dello stato e per la gestione del ciclo di vita dell’EAA. Gli stati, le cui variazioni sono segnalate dall’ente tramite Signal Hub e recuperate dal Fornitore di Attestati Elettronici, come da Specifiche Tecniche, determinano il ciclo di vita degli EAA prodotti dai propri dati. Si precisa che, pur essendo strettamente correlato, **il ciclo di vita dell’EAA non è completamente sovrapponibile a quello della versione fisica del documento qualora disponibile**. In particolare:

- se il documento fisico viene invalidato dal Titolare di Fonte Autentica, anche l’EAA viene invalidato;
- se l’utente invalida o rimuove l’EAA dal portafoglio, ciò non si ripercuote sull’eventuale documento fisico corrispondente.

In generale, gli stati ammissibili per un EAA sono i seguenti:

- **Valido** (*valid*): EAA emesso senza alcun segnale o nota di criticità verso l’utente;
- **Non Valido** (*invalid*): EAA non più valido, in uno stato di irreversibilità. L’utente è invitato a eliminarlo oppure a effettuare le procedure propedeutiche ad avviare una nuova emissione che sovrascriva il precedente EAA, ad esempio in caso di patente riemessa;
- **Sospeso** (*suspended*): EAA temporaneamente non valido, in uno stato di reversibilità. L’utente è invitato ad attendere che lo stato torni a essere valido, ad esempio in caso di patente ritirata;
- **Da aggiornare** (*attribute_update*): EAA contenente una o più informazioni obsolete. L’utente è invitato ad aggiornare l’EAA attraverso un nuovo processo di emissione.

Oltre agli stati elencati, il ciclo di vita di un Attestato Elettronico è influenzato anche dalla **scadenza tecnica**, definita dal Fornitore di Attestati Elettronici in sinergia con il Titolare di Fonte Autentica allo scopo di innescare periodici aggiornamenti dell’EAA e mitigare potenziali rischi di sicurezza, e dalla **scadenza amministrativa**, se resa disponibile tra gli attributi dell’EAA dal Titolare di Fonte Autentica. Nel caso sia prevista una scadenza amministrativa, l’EAA può assumere anche lo stato Scaduto, preceduto da una segnalazione di prossimità alla scadenza:

- **In scadenza**: EAA in prossimità della data di scadenza amministrativa. L’utente è invitato a compiere le azioni necessarie per riottenere l’EAA aggiornato;
- **Scaduto**: EAA con data di scadenza amministrativa superata. L’utente è invitato a compiere le azioni necessarie per riottenere l’EAA aggiornato.

Nel modulo “[Progettazione caratteristiche EAA](https://italia.github.io/eid-wallet-it-forms/form.html?webform=authentic-sources-eaa)”, l’ente compila la sezione “Mappatura stati”, secondo le indicazioni riportate in [Appendice A](#mappatura-stati).

Per approfondimenti si rimanda al tutorial “Come configurare le informazioni dell'EAA per l'ottenimento nel wallet pubblico” e al riferimento tecnico “Data model: attributi e stati dell’EAA” disponibili sul Developer Portal e alle Specifiche Tecniche, sezioni [Gestione degli Attestati Elettronici](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#gestione-degli-attestati-elettronici) e [Ciclo di Vita degli Attestati Elettronici](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/credential-revocation.html).

#### Definire i contenuti per l’informazione e l’assistenza all’utente

L’ente contribuisce al modello di assistenza del Sistema IT-Wallet rendendo disponibili contenuti utili alla predisposizione di nuove Domande Frequenti e di testi informativi in app, e fornendo i recapiti necessari per la gestione dell’assistenza agli utenti.

Nel modulo “[Progettazione caratteristiche EAA](https://italia.github.io/eid-wallet-it-forms/form.html?webform=authentic-sources-eaa)”, l’ente compila la sezione “Assistenza”, secondo le indicazioni riportate in [Appendice A](#assistenza).

Per approfondimenti si rimanda al tutorial “Come configurare le informazioni dell'EAA per l'ottenimento nel wallet pubblico” e alle Specifiche Tecniche, sezione [Assistenza Utente](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#assistenza-utente).

### 2.5 Progettare le modalità di ottenimento ed emissione dell’EAA (come si ottiene)

Il Sistema IT-Wallet consente agli utenti di ottenere gli EAA attraverso due modalità che possono affiancarsi o rappresentare delle alternative a seconda del tipo di attestato. In particolare, l’utente può avviare il flusso di scoperta e di ottenimento dell’EAA:

- **attraverso una sezione “catalogo” della soluzione IT-Wallet**, soluzione indicata per EAA di interesse pubblico o rivolti a un’ampia percentuale di popolazione;
- **attraverso uno dei *touchpoint* del Titolare di Fonte Autentica** (ad esempio il sito web), soluzione indicata per EAA di interesse locale o rivolti a un pubblico specifico, come certificati o prenotazioni. Il Titolare di Fonte Autentica può così guidare l’utente verso l’ottenimento dell’EAA tramite *Credential Offer*.

Il Titolare di Fonte Autentica può inoltre rispondere alla richiesta di emissione, tramite *e-service*, in modalità sincrona, opzione preferibile in quanto consentirebbe l’ottenimento immediato dell’EAA da parte dell’utente, oppure in modalità differita, opzione meno preferibile in quanto richiederebbe all’utente di attendere dopo aver effettuato la richiesta di ottenimento dell’EAA.

È necessario quindi che l’ente **definisca a monte le modalità di ottenimento dell’EAA** reso disponibile grazie ai propri dati, sulla base di determinati parametri: a chi si rivolge l’EAA, se a tutta la popolazione o a una platea circoscritta; cosa deve fare l’utente per ottenerlo, se sia necessario essere in possesso di specifici prerequisiti o effettuare un processo di richiesta, adesione o pagamento; tramite quali canali l’utente potrà richiederlo e quando potrà ottenerlo.

Per approfondimenti si rimanda alle Specifiche Tecniche, sezioni [Ottenimento dal Catalogo dell’Istanza del Wallet](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#ottenimento-dal-catalogo-dell-istanza-del-wallet), [Issuance Flow](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/credential-issuance-low-level.html#issuance-flow), [Ottenimento dal Touchpoint della Fonte Autentica](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#ottenimento-dal-touchpoint-della-fonte-autentica) e [Flusso Credential Offer](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/credential-issuance-low-level.html#flusso-credential-offer).

### 2.6 Validare ed esportare il modulo “Progettazione caratteristiche EAA”

A conclusione delle attività di progettazione, per proseguire con le fasi successive, l’ente deve:

- **validare il modulo “Progettazione caratteristiche EAA”** compilato in tutte le sue parti, utilizzando la funzionalità “Valida” visibile in testa al modulo, che verifica che i dati inseriti siano conformi al JSON Schema del modulo e che tutti i campi siano compilati correttamente;
- **esportare il modulo compilato e validato** in formato JSON, necessario durante la fase “Per sviluppare”.

## 3. Per sviluppare

Conclusa la fase di progettazione, **l’ente procede alla realizzazione tecnica** di quanto definito: aderisce alla Piattaforma Digitale Nazionale Dati (PDND) se non lo ha già fatto, sviluppa l’*e-service* che espone i dati, pubblica l’*e-service* in collaudo su PDND e attiva il relativo servizio Signal Hub. Sviluppa infine, se previsto e necessario per il tipo di EAA, il *Credential Offer*.

Prima di avviare questa fase, l’ente verifica di aver completato tutte le attività previste nella fase precedente, “Per progettare”.

Si tenga presente che le attività sulla PDND proseguono anche nella fase “Per registrarsi”: nel complesso, queste attività si articolano nei seguenti cinque passaggi:

- Effettuare l’adesione a PDND e configurare l’ambiente;
- Pubblicare e configurare l’*e-service* in collaudo e attivare Signal Hub;
- Testare l’integrazione in collaudo;
- Pubblicare l’*e-service* in produzione e attivare Signal Hub;
- Eseguire i test di prestazione e gli adempimenti tecnici.

Per approfondimenti sulla fase “Per sviluppare”, si rimanda alle Specifiche Tecniche, sezioni [e-Service PDND](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/e-service-pdnd.html), [Endpoint delle Fonti Autentiche](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/authentic-source-endpoint.html), [Endpoint di PDND Signal Hub](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/signal-hub-endpoint.html). Per l’approfondimento operativo di ciascun passaggio sulla PDND, si rimanda alle guide tecniche disponibili sul Developer Portal.

Di seguito sono descritte le attività che l’ente svolge in questa fase per realizzare tecnicamente quanto progettato.

### 3.1 Aderire alla Piattaforma Digitale Nazionale Dati (PDND)

Per pubblicare l’*e-service*, l’ente deve essere accreditato su PDND. Se non lo è già, deve completare l’*onboarding* seguendo il [Manuale Operativo PDND Interoperabilità](https://developer.pagopa.it/pdnd-interoperabilita/guides/manuale-operativo-pdnd-interoperabilita/v1.0/per-iniziare/guida-alladesione). Lo stesso accreditamento è presupposto della successiva registrazione amministrativa dell’ente nel Sistema IT-Wallet in qualità di Titolare di Fonte Autentica, come descritto nella fase “Per registrarsi”.

Per approfondimenti si rimanda al [Manuale Operativo PDND Interoperabilità](https://developer.pagopa.it/pdnd-interoperabilita/guides/manuale-operativo-pdnd-interoperabilita) e al tutorial “Come aderire alla PDND e configurare l’ambiente” disponibile sul Developer Portal.

### 3.2 Sviluppare l’*e-service*

L’ente sviluppa un *e-service* coerente con il *dataset* definito in precedenza, in linea con le indicazioni presenti nel Manuale Operativo PDND Interoperabilità e i requisiti descritti nelle Specifiche Tecniche. L’*e-service* è creato derivandone l’istanza dal Template *e-service* IT-Wallet pubblicato su PDND per la tipologia di EAA, ove disponibile (si veda “Progettare la struttura dell’EAA”). Nome, descrizione e attributi sono ereditati dal template, l’ente può modificare unicamente il suffisso del nome, che distingue la propria istanza. L’ente non redige l’interfaccia, ma sviluppa i servizi che restituiscono i dati in conformità a essa, così da assicurare una piena aderenza alle Specifiche Tecniche.

Per approfondimenti si rimanda alla sezione [*e-service*](https://developer.pagopa.it/pdnd-interoperabilita/guides/manuale-operativo-pdnd-interoperabilita/riferimenti-tecnici/e-service) del Manuale Operativo PDND Interoperabilità, ai Template *e-service* IT-Wallet (accessibili tramite l’area riservata del portale [PDND Interoperabilità](https://www.interop.pagopa.it/), selezionando l’ambiente di Produzione e accedendo al [Catalogo Template](https://selfcare.interop.pagopa.it/ui/it/erogazione/catalogo-template?creatorsIds=%5B%5B%22Istituto+Poligrafico+e+Zecca+dello+Stato+S.P.A.%22%2C%2251bd1011-b2ff-4d8c-872e-8a9580510a56%22%5D%5D)), alle sezioni [Fonti Autentiche](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/authentic-sources.html), [e-Service PDND](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/e-service-pdnd.html) e [PDND e-Service Template](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/e-service-pdnd-template.html) delle Specifiche Tecniche e al tutorial “Come pubblicare e configurare l’*e-service* in collaudo” disponibile sul Developer Portal.

### 3.3 Pubblicare l’*e-service* su PDND in collaudo

Una volta sviluppato, **l’ente pubblica l’*e-service* in ambiente di collaudo su PDND.**

Contestualmente al flusso di pubblicazione dell’*e-service*, l’ente allega, come documentazione aggiuntiva su PDND, il modulo “Progettazione caratteristiche EAA” precedentemente compilato in tutte le sue parti, validato ed esportato in formato JSON. Nel caso di EAA di interesse pubblico, il fruitore dell’*e-service* è IPZS, unico Fornitore di Attestati Elettronici di Attributi di Interesse Pubblico: in tal caso l’ente verifica pertanto che l’*e-service* abbia ereditato dal template l’attributo certificato Istituto Poligrafico e Zecca dello Stato S.p.A. e imposta l’approvazione automatica delle richieste di fruizione, come richiesto dalle Specifiche Tecniche.

Per comprendere come l’*e-service* pubblicato viene utilizzato da IPZS nel flusso di emissione, dalla ricerca dell’EAA nel catalogo dell’IT-Wallet fino al suo rilascio all’utente, si rimanda al caso d’uso “Ottenimento di un EAA su richiesta dell’utente: il caso della patente di guida” disponibile sul Developer Portal.

Per approfondimenti si rimanda alla sezione [Parametri del Template per Fonte Autentica](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/e-service-pdnd-template.html#parametri-del-template-per-fonte-autentica) delle Specifiche Tecniche e, sul Developer Portal, al tutorial “Come pubblicare e configurare l’*e-service* in collaudo” e al caso d’uso “Ottenimento di un EAA su richiesta dell’utente: il caso della patente di guida”.

### 3.4 Attivare il servizio Signal Hub in collaudo

Contestualmente alla pubblicazione dell’*e-service*, l’ente attiva in collaudo il servizio [Signal Hub](https://developer.pagopa.it/pdnd-interoperabilita/guides/manuale-operativo-pdnd-interoperabilita/v1.0/riferimenti-tecnici/signal-hub) di PDND per il relativo *e-service*, lo strumento con cui segnala nel tempo i cambi di stato dell’EAA, in coerenza con quanto definito dalle Specifiche Tecniche e con la mappatura degli stati definita in fase di progettazione. Per ogni variazione del dato, l’ente deposita un segnale tramite l’*e-service* di raccolta segnali di Signal Hub, di cui deve essere fruitore. PDND rende il segnale disponibile ai fruitori interessati, che acquisiscono il dato aggiornato interrogando l’*e-service* dell’ente. PDND gestisce quindi la sola segnalazione, mentre il dato resta presso il Titolare di Fonte Autentica.

Per comprendere come l’*e-service* e Signal Hub interagiscono durante l’esercizio, dalla variazione del dato presso l’ente fino all’aggiornamento dell’EAA nell’IT-Wallet dell’utente, si rimanda al caso d’uso “Gestire un cambio di stato in esercizio” disponibile sul Developer Portal.

Per approfondimenti si rimanda alle Specifiche Tecniche, sezione [Endpoint di PDND Signal Hub](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/signal-hub-endpoint.html) e, sul Developer Portal, al tutorial “Come pubblicare e configurare l’*e-service* in collaudo”, al riferimento tecnico “Signal hub: soglie di carico, probing e tracing” e al caso d’uso “Gestire un cambio di stato in esercizio”.

### 3.5 Sviluppare il *Credential Offer* (opzionale)

Se in fase di progettazione l’ente ha scelto di offrire un *Credential Offer*, in questa fase lo sviluppa e lo integra nei propri canali. In caso contrario l’attività non è necessaria e l’EAA si ottiene solo da una sezione dedicata (es. catalogo) della soluzione IT-Wallet.

Il *Credential Offer* è un invito all’emissione: l’ente genera l’offerta e la espone sul proprio *touchpoint*, come codice QR negli scenari *cross-device* o come pulsante negli scenari *same-device*. L’autenticazione dell’utente, l’emissione e il rilascio dell’EAA restano in capo al Fornitore di Attestati Elettronici.

Per approfondimenti si rimanda alle Specifiche Tecniche, sezione [Flusso *Credential Offer*](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/credential-issuance-low-level.html#flusso-credential-offer), e, sul Developer Portal, al riferimento tecnico “Credential Offer della Fonte Autentica” e al tutorial “Come configurare le informazioni dell’EAA per l’ottenimento nel wallet pubblico”.

## 4. Per registrarsi

In questa fase l’ente formalizza la propria partecipazione all’ecosistema, completando la registrazione amministrativa e la registrazione tecnica, e verifica il corretto funzionamento di quanto sviluppato negli ambienti di collaudo e di produzione.

Prima di avviare questa fase, l’ente verifica di aver soddisfatto i seguenti prerequisiti:

- l’ente ha completato tutte le attività previste nella fase precedente, “Per sviluppare”;
- l’ente ha individuato chi dispone dei poteri di firma necessari per la registrazione amministrativa.

Per approfondimenti si rimanda al [Regolamento IT-Wallet di AgID](https://trasparenza.agid.gov.it/page/9/details/5656/adozione-del-regolamento-modalita-recante-le-modalita-di-registrazione-al-sistema-it-wallet-e-presentazione-dei-progetti-di-sperimentazione-regolamento-it-wallet-adottato-ai-sensi-dellarticolo-64-quater-comma-3-del-d-lgs-7-marzo-2005-n-82-recante-il-codice-dellamministrazione-digitale.html), al portale [Registrazione IT-Wallet](https://registrazione.wallet.ipzs.it/public/home) e alle Specifiche Tecniche, sezioni [Sistema di *Onboarding*](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/onboarding-high-level.html) e [*Onboarding* delle Entità](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/entity-onboarding.html).

Di seguito sono descritte le attività che l’ente svolge in questa fase per completare la registrazione al Sistema IT-Wallet.

### 4.1 Effettuare la registrazione amministrativa

L’ente presenta ad AgID la domanda di registrazione al Sistema IT-Wallet in qualità di Titolare di Fonte Autentica, secondo quanto disciplinato dal [Regolamento IT-Wallet](https://trasparenza.agid.gov.it/page/9/details/5656/adozione-del-regolamento-modalita-recante-le-modalita-di-registrazione-al-sistema-it-wallet-e-presentazione-dei-progetti-di-sperimentazione-regolamento-it-wallet-adottato-ai-sensi-dellarticolo-64-quater-comma-3-del-d-lgs-7-marzo-2005-n-82-recante-il-codice-dellamministrazione-digitale.html), a cui si rimanda per i contenuti della domanda, la documentazione da allegare e le modalità di trasmissione. Il passaggio presuppone che l’adesione a PDND, descritta nella fase “Per sviluppare”, sia già stata completata.

### 4.2 Effettuare la registrazione tecnica

#### Eseguire i test in preproduzione

L'accoglimento della domanda consente l'avvio delle verifiche tecniche e dei test di validazione previsti dalle Specifiche Tecniche, che l'ente svolge prima in ambiente di preproduzione, collegato al collaudo PDND, e poi in ambiente di produzione. Il flusso si svolge sul [portale Registrazione IT-Wallet](https://registrazione.wallet.ipzs.it/public/home), a cui accede il referente tecnico dell'ente dopo essere stato abilitato da AgID. In preproduzione l'ente:

- avvia la registrazione tecnica, dichiarando sul portale l'e-service pubblicato in collaudo su PDND, le caratteristiche dell'attestato, il Fornitore di Attestati Elettronici scelto (IPZS se l’attestato è di interesse pubblico) e il/i Wallet di destinazione;
- se si tratta di un ente privato, invia a IPZS via PEC (<identitadigitale@pec.ipzs.it>) il report di self-assessment che attesta la conformità delle proprie soluzioni sulla base dei test condotti con lo [strumento di test di conformità](https://github.com/pagopa/wallet-conformance-test). IPZS, in qualità di Fornitore del Registro IT-Wallet, valuta il report prima di procedere con le successive attività di registrazione;
- contatta il Fornitore di Attestati Elettronici (IPZS all’indirizzo e-mail <it-wallet@ipzs.it> se l’attestato è di interesse pubblico) per concordare ed eseguire i test in preproduzione;
- eseguiti i test in preproduzione, ne dichiara il superamento sul portale;
- attende che IPZS, in qualità di Fornitore del Registro IT-Wallet, lo iscriva nel Registro delle Fonti Autentiche e censisca l'EAA nel Catalogo degli Attestati Elettronici in ambiente di preproduzione;
- riceve conferma via e-mail e visualizza l’avvenuta registrazione sul portale.

Da questo momento l'ente può contattare via e-mail anche il Fornitore di Soluzioni IT-Wallet per eseguire i test end-to-end, compreso il Credential Offer se previsto, e verificare l'esperienza utente e la resa grafica dell'EAA. Per i test con l'IT-Wallet pubblico, fare riferimento al tutorial “Come testare l’integrazione in collaudo” del Developer Portal di PagoPA.

Per approfondimenti si rimanda al tutorial “Come testare l’integrazione in collaudo” disponibile sul Developer Portal e alle Specifiche Tecniche, sezione [Endpoint delle Fonti Autentiche.](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/authentic-source-endpoint.html)

#### Pubblicare in produzione ed eseguire i test di prestazione

Il passaggio all'ambiente di produzione è subordinato all'abilitazione da parte di AgID, che avviene sul [portale Registrazione IT-Wallet](https://registrazione.wallet.ipzs.it/public/home) a seguito dell’esito positivo delle verifiche tecniche svolte in preproduzione comunicato da IPZS. L'ente riceve una notifica via e-mail dell'avvenuta abilitazione all’ambiente di produzione e rilascia in produzione l’***e-service* su PDND** con il relativo servizio *Signal Hub*, in coerenza con la mappatura degli stati definita in fase di progettazione, e, se previsto, il *Credential Offer*. Nel caso di EAA di interesse pubblico, abilita IPZS alla fruizione del servizio con approvazione automatica, come richiesto dalle Specifiche Tecniche.

Il flusso per la registrazione in ambiente di produzione si svolge accedendo nuovamente al [portale Registrazione IT-Wallet](https://registrazione.wallet.ipzs.it/public/home). Per la produzione l'ente:

- continua la registrazione tecnica, dichiarando sul portale l'e-service pubblicato in produzione su PDND, le caratteristiche dell'attestato, il Fornitore di Attestati Elettronici scelto (IPZS se l’attestato è di interesse pubblico) e il/i Wallet di destinazione;
- contatta il Fornitore di Attestati Elettronici (IPZS all’indirizzo e-mail <it-wallet@ipzs.it> se l’attestato è di interesse pubblico) per concordare ed eseguire i test **obbligatori di carico e di *long run*** di tutte le componenti sviluppate, preferibilmente un mese prima del *go-live*;
- eseguiti i test in produzione, ne dichiara il superamento sul portale;
- attende che IPZS, in qualità di Fornitore del Registro IT-Wallet, lo iscriva nel Registro delle Fonti Autentiche e censisca l'EAA nel Catalogo degli Attestati Elettronici in ambiente di produzione;
- riceve conferma via e-mail e visualizza l’avvenuta registrazione sul portale.

Da questo momento l'ente deve contattare via e-mail anche il Fornitore di Soluzioni IT-Wallet per eseguire i test end-to-end, compreso il Credential Offer se previsto, e verificare l'esperienza utente e la resa grafica dell'EAA. Per i test con l'IT-Wallet pubblico, fare riferimento ai tutorial “Come pubblicare in produzione” e “Come eseguire i test di prestazione e gli adempimenti tecnici” del Developer Portal di PagoPA.

Per approfondimenti si rimanda ai tutorial “Come pubblicare in produzione” e “Come eseguire i test di prestazione e gli adempimenti tecnici” disponibili sul Developer Portal e alle Specifiche Tecniche, sezione [Endpoint delle Fonti Autentiche](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/authentic-source-endpoint.html).

#### Essere iscritti nel Registro delle Fonti Autentiche in produzione

Con l'iscrizione nel Registro delle Fonti Autentiche e il censimento dell'EAA nel Catalogo degli Attestati Elettronici di produzione, l'attestato può essere reso disponibile agli utenti e l'ente può procedere alla fase "Per il go-live".

Per approfondimenti si rimanda al [Regolamento IT-Wallet di AgID](https://trasparenza.agid.gov.it/page/9/details/5656/adozione-del-regolamento-modalita-recante-le-modalita-di-registrazione-al-sistema-it-wallet-e-presentazione-dei-progetti-di-sperimentazione-regolamento-it-wallet-adottato-ai-sensi-dellarticolo-64-quater-comma-3-del-d-lgs-7-marzo-2005-n-82-recante-il-codice-dellamministrazione-digitale.html), al portale [Registrazione IT-Wallet](https://registrazione.wallet.ipzs.it/public/home) e alle Specifiche Tecniche, sezioni [Registro delle Fonti Autentiche](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/registry.html#registro-delle-fonti-autentiche) e [Catalogo degli Attestati Elettronici](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/registry.html#catalogo-degli-attestati-elettronici).

## 5. Per il *go-live*

Superati i test in produzione e completata la registrazione, **l’ente pianifica e gestisce le attività di rilascio agli utenti** degli EAA prodotti con i propri dati e mantiene nel tempo un ruolo attivo nella gestione dei dati, nell’assistenza e nella manutenzione dei servizi.

Prima di avviare questa fase, l’ente verifica di aver soddisfatto i seguenti prerequisiti:

- l’ente ha completato tutte le attività previste nella fase precedente, “Per registrarsi”;
- i canali e i referenti dell’assistenza definiti in fase di progettazione sono operativi;
- l’ente ha individuato chi, al proprio interno, presidia il servizio dopo l’avvio.

Per approfondimenti sulla fase “Per il *go-live*”, si rimanda alle Specifiche Tecniche, sezioni [*Brand Identity*](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/brand-identity.html), [Ciclo di Vita degli Attestati Elettronici](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/credential-revocation.html) e [Processi di Uscita e Rimozione dalla Federazione](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/onboarding-high-level.html#processi-di-uscita-e-rimozione-dalla-federazione), e al README delle Specifiche Tecniche, sezione [*Branching Approach*](https://github.com/italia/eid-wallet-it-docs?tab=readme-ov-file#branching-approach).

Di seguito sono descritte le attività che l’ente svolge in questa fase per rilasciare l’EAA agli utenti e garantirne la gestione nel tempo.

### 5.1 Programmare il *go-live*

A valle del buon esito dei test in produzione e della conclusione della registrazione, **l’ente concorda** con il Fornitore di Attestati Elettronici di Attributi e, se coinvolto, con il Fornitore di Soluzioni IT-Wallet **la data di rilascio dell’EAA**, ovvero il momento a partire dal quale gli utenti potranno effettivamente ottenerlo.

### 5.2 Informare l’utente

L’ente può prevedere attività di comunicazione finalizzate a **promuovere la propria partecipazione al sistema e a informare gli utenti** della possibilità di ottenere e utilizzare l’EAA prodotto con i propri dati all’interno di IT-Wallet. Si tratta di un’attività facoltativa, da svolgere in sinergia con gli altri attori coinvolti.

Per approfondimenti si rimanda al sito ufficiale [wallet.gov.it](https://www.wallet.gov.it/), sezione “Risorse per comunicare” e alle Specifiche Tecniche, sezione [Brand Identity](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/brand-identity.html).

### 5.3 Fornire assistenza all’utente

Una volta resi disponibili gli EAA, l’ente garantisce un aggiornamento costante delle informazioni riportate nella sezione “Assistenza” del modulo e mantiene un ruolo attivo secondo il [modello di assistenza](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#assistenza-utente) del Sistema IT-Wallet. In particolare:

- **contribuire alla risoluzione di bug**: il referente dell’ambito sistemistico e il referente dell’ambito applicativo, così come definiti nella sezione “Assistenza” del modulo, contribuiscono alla diagnosi congiunta delle segnalazioni ricevute dal Fornitore di Attestati Elettronici di Attributi (IPZS, nel caso di EAA di interesse pubblico) e dai Fornitori di Soluzioni IT-Wallet (PagoPA, nel caso della soluzione pubblica IT-Wallet) e alla relativa risoluzione;
- **garantire il supporto agli utenti**: il referente per l’ambito assistenza e almeno un canale di contatto dedicato agli utenti finali devono essere sempre disponibili per gestire eventuali problemi relativi all’EAA, come la segnalazione di dati errati o di errori nella fase di ottenimento.

### 5.4 Assicurare la manutenzione dei servizi

L’ente **garantisce il corretto funzionamento dell’*e-service*** nel tempo e programma adeguate azioni di monitoraggio e aggiornamento, se richieste ad esempio da cambiamenti normativi o procedurali quali nuovi dati, stati o casistiche di errore.

È altresì importante che l’ente mantenga il proprio *e-service* aggiornato all’ultima versione indicata dalle Specifiche Tecniche, facendo riferimento al *branch* LTS e assicurandosi, in particolare, di implementare sempre l’ultima versione di *patch* disponibile.

Per approfondimenti si rimanda al README delle Specifiche Tecniche, sezione [Branching Approach](https://github.com/italia/eid-wallet-it-docs?tab=readme-ov-file#branching-approach).

### 5.5 Dismettere il servizio

L’uscita dell’ente dal Sistema IT-Wallet può essere **volontaria**, ad esempio per una riorganizzazione o per l’interruzione del servizio, oppure **disposta dall’Organismo di vigilanza** per il mancato rispetto dei requisiti, per incidenti di sicurezza o per malfunzionamenti persistenti. Nei casi più gravi, l’Organismo di vigilanza può disporre una revoca con effetto immediato.

In entrambi i casi, l’ente dismette in modo ordinato la propria partecipazione, in coordinamento con gli altri attori coinvolti. In particolare:

- **informa per tempo** l’Organismo di vigilanza e i Fornitori di Attestati Elettronici di Attributi che fruiscono dei propri *e-service*;
- **concorda con i Fornitori la gestione degli EAA già emessi** con i propri dati, segnalandone la variazione di stato tramite Signal Hub, e mantiene attivi l’*e-service* e il servizio Signal Hub fino al completamento di queste attività;
- **informa gli utenti**, in sinergia con i Fornitori di Attestati Elettronici di Attributi e di Soluzioni IT-Wallet, della cessazione della disponibilità degli EAA;
- **dismette l’*e-service* e il servizio Signal Hub** sulla PDND e verifica la propria rimozione dal Registro delle Fonti Autentiche;
- **rimuove tempestivamente il Trust Mark grafico** dai propri canali;
- **tratta i dati residui** secondo le proprie politiche e la normativa vigente.

Per approfondimenti si rimanda alle Specifiche Tecniche, sezioni [Processi di Uscita e Rimozione dalla Federazione](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/onboarding-high-level.html#processi-di-uscita-e-rimozione-dalla-federazione), [Requisiti di Coordinamento del Ciclo di Vita](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/onboarding-high-level.html#requisiti-di-coordinamento-del-ciclo-di-vita) e [Aggiornamento dello Stato da parte delle Fonti Autentiche](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/credential-revocation.html#aggiornamento-dello-stato-da-parte-delle-fonti-autentiche).

## 6. Conclusioni e riepilogo delle fonti utili

Il presente Manuale operativo è aggiornato in coerenza con l’evoluzione del quadro normativo, delle Specifiche Tecniche e dei riferimenti a disposizione degli enti. La versione di riferimento del Manuale è quella pubblicata sul sito ufficiale wallet.gov.it all’interno della pagina “Risorse per progettare e sviluppare”.

### Panoramica delle risorse operative censite

La tabella seguente offre una **sintesi delle risorse operative** richiamate nel manuale, ovvero gli strumenti di supporto che l’ente utilizza concretamente nelle diverse fasi del percorso, raggruppati per canale e accompagnati da una breve descrizione. Non sono incluse le fonti normative, che definiscono il quadro regolamentare del Sistema ma non hanno carattere operativo.

| Fase | Risorse operative |
|---|---|
| **1. Per iniziare** | **[wallet.gov.it](https://www.wallet.gov.it/)**<br>• Introduzione generale al Sistema, al servizio e ai ruoli per enti e aziende<br><br>**Developer Portal PagoPA**<br>• [Guida all’adesione PDND](https://developer.pagopa.it/pdnd-interoperabilita/guides/manuale-operativo-pdnd-interoperabilita/v1.0/per-iniziare/guida-alladesione), prerequisiti, accesso all’Area Riservata e adesione dell’ente (v. fase 3) |
| **2. Per progettare** | **Developer Portal PagoPA**<br>• Tutorial “Come personalizzare la resa grafica dell’EAA” e riferimento tecnico “Parametri di rappresentazione grafica dell’EAA”<br>• Tutorial “Come configurare le informazioni dell’EAA per l’ottenimento nel wallet pubblico”<br>• Riferimenti tecnici “Data model: attributi e stati dell’EAA” e “Codici di errore dell’e-service”<br>• Flusso UX/UI di Credential Offer<br><br>**PDND**<br>• Template e-service IT-Wallet, consultabili nel Catalogo Template dell’area riservata di PDND Interoperabilità<br><br>**Moduli IT-Wallet**<br>• Modulo “Progettazione caratteristiche EAA” da compilare secondo le istruzioni riportate nell’[Appendice A](#appendice-a-il-modulo-progettazione-caratteristiche-eaa) |
| **3. Per sviluppare** | **Developer Portal PagoPA**<br>• [Guida all’adesione a PDND](https://developer.pagopa.it/pdnd-interoperabilita/guides/manuale-operativo-pdnd-interoperabilita/v1.0/per-iniziare/guida-alladesione)<br>• Tutorial “Come aderire alla PDND e configurare l’ambiente”<br>• Tutorial “Come pubblicare e configurare l’e-service in collaudo”<br>• [Signal Hub](https://developer.pagopa.it/pdnd-interoperabilita/guides/manuale-operativo-pdnd-interoperabilita/v1.0/riferimenti-tecnici/signal-hub), pagina del Manuale operativo PDND<br>• Riferimenti tecnici “E-service PDND e sicurezza”, “Signal hub: soglie di carico, probing e tracing” e, se previsto, “Credential Offer della Fonte Autentica”<br>• Caso d’uso “Ottenimento di un EAA su richiesta dell’utente: il caso della patente di guida”<br><br>**PDND**<br>• Template e-service IT-Wallet, consultabili nel Catalogo Template dell’area riservata di PDND Interoperabilità |
| **4. Per registrarsi** | **Developer Portal PagoPA** (per rendere disponibile l’EAA nell’IT-Wallet pubblico)<br>• Tutorial “Come testare l’integrazione in collaudo”<br>• Tutorial “Come pubblicare in produzione”<br>• Tutorial “Come eseguire i test di prestazione e gli adempimenti tecnici”<br><br>**[Portale Registrazione IT-Wallet](https://registrazione.wallet.ipzs.it/public/home)**<br>• Flusso di registrazione tecnica e indicazioni per i test in collaudo e in produzione |
| **5. Per il go-live** | **[wallet.gov.it](https://www.wallet.gov.it/)**<br>• Risorse per comunicare: materiali per comunicare la propria partecipazione al Sistema IT-Wallet<br><br>**Developer Portal PagoPA**<br>• Caso d’uso “Gestire un cambio di stato in esercizio” |

### Fonti trasversali e specialistiche

Oltre alle risorse riportate nella tabella, l’ente può fare riferimento alle seguenti fonti, utili in più fasi del percorso.

Per ciascuna fase del percorso, le sezioni di riferimento delle [**Specifiche Tecniche**](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/index.html) sono le seguenti:

- **Fase 1. Per iniziare**: [Introduzione](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/introduction.html), [Panoramica dell’Architettura](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/architecture-overview.html), [Fonti Autentiche](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/authentic-sources.html) e [Definizioni e Acronimi](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/defined-terms.html);
- **Fase 2. Per progettare**: [Design dell’Esperienza Utente](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html), [Gestione degli Attestati Elettronici](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/e-service-pdnd.html), [Focus sugli Attestati Elettronici di Attributi](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#focus-sugli-attestati-elettronici-di-attributi), [Presentazione da remoto](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#presentazione-da-remoto), [Flusso Remoto](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#presentazione-da-remoto), [Presentazione in prossimità](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#presentazione-in-prossimita), [Flusso di Prossimità](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#presentazione-in-prossimita), [Ciclo di Vita degli Attestati Elettronici](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/proximity-flow.html), [Assistenza Utente](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#assistenza-utente), [Ottenimento dal Catalogo dell’Istanza del Wallet](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#ottenimento-dal-catalogo-dell-istanza-del-wallet), [Issuance Flow](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/credential-issuance-low-level.html#issuance-flow), [Ottenimento dal Touchpoint della Fonte Autentica](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#ottenimento-dal-touchpoint-della-fonte-autentica) e [Flusso Credential Offer](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/credential-issuance-low-level.html#flusso-credential-offer);
- **Fase 3. Per sviluppare**: [e-Service PDND](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/e-service-pdnd.html), [Fonti Autentiche](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/authentic-sources.html), [Endpoint delle Fonti Autentiche](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/authentic-source-endpoint.html), [Endpoint di PDND Signal Hub](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/signal-hub-endpoint.html), [PDND e-Service Template](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/e-service-pdnd-template.html) e [Parametri del Template per Fonte Autentica](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/e-service-pdnd-template.html#parametri-del-template-per-fonte-autentica);
- **Fase 4. Per registrarsi**: [Sistema di Onboarding](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/onboarding-high-level.html), [Onboarding delle Entità](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/entity-onboarding.html) e [Endpoint delle Fonti Autentiche](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/authentic-source-endpoint.html);
- **Fase 5. Per il go-live**: [Brand Identity](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/brand-identity.html), [Ciclo di Vita degli Attestati Elettronici](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/credential-revocation.html), [Assistenza Utente](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/functionalities.html#assistenza-utente), [Processi di Uscita e Rimozione dalla Federazione](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/onboarding-high-level.html#processi-di-uscita-e-rimozione-dalla-federazione), [Requisiti di Coordinamento del Ciclo di Vita](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/onboarding-high-level.html#requisiti-di-coordinamento-del-ciclo-di-vita) e [Aggiornamento dello Stato da parte delle Fonti Autentiche](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/credential-revocation.html#aggiornamento-dello-stato-da-parte-delle-fonti-autentiche:~:text=delle%20Fonti%20Autentiche-,%C2%B6,-Le%20Fonti%20Autentiche); README, sezione [Branching Approach](https://github.com/italia/eid-wallet-it-docs?tab=readme-ov-file#branching-approach).

## Appendice A. Il modulo “Progettazione caratteristiche EAA”

Per assolvere a quanto previsto dalla fase “Per progettare”, l’ente accede al modulo [Progettazione caratteristiche EAA](https://italia.github.io/eid-wallet-it-forms/form.html?webform=authentic-sources-eaa) e lo rinomina in “Caratteristiche EAA – \[Nome EAA\] – \[Nome ente Titolare\]”.

Il modulo va compilato in tutte le sue parti, al fine di definire a monte tutte le caratteristiche che assumerà l’Attestato Elettronico emesso dal Fornitore di Attestati Elettronici di Attributi. È possibile salvare localmente nel *web browser* un modulo in fase di compilazione ed è possibile l’import di JSON o CSV: nel caso in cui più soggetti siano incaricati della compilazione, è quindi possibile esportare e condividere una bozza parzialmente compilata affinché possa essere successivamente caricata e completata da un altro soggetto. È inoltre possibile lavorare in parallelo su copie distinte del modulo, assicurandosi che tutti i contributi confluiscano in un’unica versione finale completa in ogni sua parte.

L’ente deve creare, rinominare, compilare e validare un modulo per ciascun *dataset* relativo a un EAA di interesse. A compilazione, validazione ed export conclusi, procede con la sottomissione del modulo secondo quanto descritto nella fase “Per sviluppare”, ricordando di mantenere sempre aggiornate le informazioni secondo le modalità definite nella fase “Per il *go-live*”.

Il modulo si compone di sei sezioni.

### Denominazioni ufficiali

**Obiettivo.** Definire la denominazione ufficiale con cui si intende veicolare il nome dell’ente Titolare di Fonte Autentica e la denominazione ufficiale dell’EAA relativa allo specifico *dataset*.

**Destinatari.** Responsabili di prodotto.

**Istruzioni di compilazione.** Compilare i campi sul nome dell’ente Titolare di Fonte Autentica e sul nome dell’EAA seguendo i suggerimenti di compilazione. Il campo versione è il numero di versione del modulo, ad esempio 1.1.0, e non va confuso con una data di compilazione.

### Casi d’uso

**Obiettivo.** Supportare gli enti nella definizione dei casi d’uso e delle modalità di utilizzo degli EAA di cui intendono fornire i dati, a partire dall’analisi delle attuali modalità di utilizzo dei corrispettivi documenti, ove esistenti.

**Destinatari.** Responsabili di prodotto.

**Istruzioni di compilazione.**

1. **Domande pertinenti**: nel caso l’EAA non si riferisca a un documento fisico o digitale già esistente, non compilare le domande che iniziano con “In caso di documento già esistente…”;
2. **Domande a risposta aperta o sì/no**: ogni voce ha sempre tre campi. Nell’interfaccia del modulo, l’ordine è “Domanda” (testo fisso), “Esempio” (testo guida con esempi di risposta) e “Risposta” (da compilare). Il campo “Esempio” non sostituisce la risposta.

### Dataset

**Obiettivo.** Supportare gli enti nella definizione dei parametri necessari al Fornitore di Attestati Elettronici di Attributi per l’identificazione di uno specifico *dataset* e nella definizione dei dati di risposta, ovvero degli specifici campi del *dataset* restituito dall’*e-service*.

**Destinatari.** Utenti con profilo tecnico, partner tecnologici o fornitori IT.

**Istruzioni di compilazione.**

1. Definire il valore *dataset_id*, necessario per identificare in maniera univoca uno specifico *dataset*, utilizzando preferibilmente un identificativo di tipo UUID oppure, in alternativa, una stringa breve, descrittiva e priva di spazi, in formato *kebab case* per i nomi composti;
2. Definire i parametri di richiesta, necessari per l’emissione dell’EAA relativo al *dataset* attraverso la fruizione dell’*e-service*;
3. Definire i dati di risposta. Prima di iniziare la compilazione, consultare i Template *e-service* IT-Wallet e utilizzarli come punto di partenza per l’*e-service*, così da assicurare un’elevata aderenza alle Specifiche Tecniche: per visualizzarli, è necessario accedere all’area riservata del portale [PDND Interoperabilità](https://www.interop.pagopa.it/), selezionare l’ambiente di Produzione e accedere al [Catalogo Template](https://selfcare.interop.pagopa.it/ui/it/erogazione/catalogo-template?creatorsIds=%5B%5B%22Istituto+Poligrafico+e+Zecca+dello+Stato+S.P.A.%22%2C%2251bd1011-b2ff-4d8c-872e-8a9580510a56%22%5D%5D). Associare a ciascun dato un nome campo, visibile all’utente finale, assicurandosi che sia parlante e che descriva adeguatamente il dato: i dati possono essere strutturati su un massimo di due livelli. Ordinare infine i campi in modo da facilitare la leggibilità, inserendo per primi i dati anagrafici (nome, cognome, data di nascita, luogo di nascita, codice fiscale) e poi i dati specifici dell’attestato.

### Mappatura errori

**Obiettivo.** Supportare gli enti nella definizione delle caratteristiche dell’*e-service*, e quindi del corrispettivo EAA, in termini di errori che potrebbero occorrere interagendo con l’*e-service*.

**Destinatari.** Utenti con profilo tecnico, partner tecnologici o fornitori IT. Per la definizione di alcuni aspetti, come la formulazione dei contenuti informativi e dei messaggi, si suggerisce il coinvolgimento di utenti con profilo amministrativo o dirigenziale.

**Istruzioni di compilazione.**

1. Per la risposta positiva (codice 200), descrivere l’esito della richiesta nel campo “Causa”, ad esempio “Dati restituiti correttamente”. Per tutti gli errori obbligatori (codici 400, 401, 404, 429, 500, 503), definire la motivazione che ha scatenato l’errore popolando il campo “Causa”, ad esempio “Servizio momentaneamente non disponibile”;
2. Per ciascun errore, descrivere l’azione necessaria per risolvere il problema nel campo “Azione utente”, ad esempio “Ti invitiamo a riprovare più tardi”. Usare opzionalmente il campo “Note” per aggiungere ulteriori informazioni utili;
3. Se ritenuto utile, compilare allo stesso modo gli errori non obbligatori (codici 540 e 541) e aggiungere eventuali ulteriori errori specifici.

### Mappatura stati

**Obiettivo.** Supportare gli enti nella definizione delle caratteristiche dell’*e-service*, e quindi del corrispettivo EAA, in termini di stati che potrebbero caratterizzare l’EAA nel corso del suo ciclo di vita.

**Destinatari.** Utenti con profilo tecnico, partner tecnologici o fornitori IT. Per la definizione del ciclo di vita e la formulazione dei contenuti informativi, si suggerisce il coinvolgimento di utenti con profilo amministrativo o dirigenziale.

**Istruzioni di compilazione.**

1. Il campo stato ammette esclusivamente i valori Valido, Non Valido, Sospeso, Scaduto e Da aggiornare, nell’ordine fisso previsto dal modulo. Il campo descrizione di ciascuno stato è predefinito e non modificabile;
2. Mappare la condizione di applicabilità di ciascuno stato rispetto all’attestato in analisi, valorizzando il campo applicabile;
3. Definire la causa del cambiamento di stato e l’azione utente, ovvero il messaggio da comunicare all’utente in caso di cambiamento di stato, ad esempio “I tuoi dati sono stati aggiornati nella banca dati, scarica la nuova versione digitale del documento”. Usare opzionalmente i campi “Note” e “Messaggio” per aggiungere ulteriori informazioni o testi informativi aggiuntivi da esporre in IT-Wallet.

Per approfondimenti si rimanda alle Specifiche Tecniche, sezione [Ciclo di Vita degli Attestati Elettronici](https://italia.github.io/eid-wallet-it-docs/releases/1.4.7/it/credential-revocation.html).

### Assistenza

**Obiettivo.** Supportare gli enti nella definizione dei contenuti per l’informazione e il supporto all’utente nell’interazione con l’EAA. L’ente contribuisce al modello di assistenza del Sistema IT-Wallet rendendo disponibili i recapiti necessari per la risoluzione di eventuali malfunzionamenti, i canali disponibili per la gestione dell’assistenza e i contenuti utili alla predisposizione di nuove Domande Frequenti o di testi informativi da esporre all’utente in IT-Wallet.

**Destinatari.** Gestori *help desk* o referenti del supporto tecnico dei fornitori IT.

**Istruzioni di compilazione.**

- **Referenti**: fornire e mantenere aggiornati i dati di contatto, ovvero nome, cognome, e-mail e telefono, di almeno un referente per l’assistenza agli utenti, un referente in ambito applicativo e un referente in ambito sistemistico, che possano prontamente collaborare con il Fornitore di Attestati Elettronici di Attributi e con il Fornitore di Soluzioni IT-Wallet per la risoluzione congiunta di segnalazioni e malfunzionamenti;
- **Canali**: fornire almeno un canale di assistenza di responsabilità dell’ente, ad esempio un indirizzo e-mail o un numero di telefono, a cui indirizzare l’utente per le richieste di supporto e le segnalazioni non gestibili all’interno della soluzione IT-Wallet;
- **FAQ**: per ciascuna voce, compilare il campo risposta; domanda ed esempio sono testi guida preimpostati, nello stesso ordine usato per i casi d’uso;
- **Testi informativi (opzionale)**: se ritenuto utile, definire le informazioni essenziali da esporre agli utenti nella soluzione IT-Wallet prima di avviare l’ottenimento dell’EAA. È utile porsi le seguenti domande, facendo riferimento alla sezione “Casi d’uso” già compilata: a chi si rivolge o a chi è dedicato l’EAA (pensionati, studenti)? Sussistono limiti, restrizioni o prerequisiti per poterlo ottenere (aver ottenuto la versione fisica del documento, averne conseguito la titolarità dopo una certa data)? Dove e come è possibile usarlo? Formulare quindi un testo informativo rivolto all’utente, chiaro, semplice, diretto e conciso, di circa 300-450 caratteri spazi inclusi.
