.. include:: ../common/common_definitions.rst


Design dell'Esperienza Utente
=============================

Questo capitolo specifica i requisiti di Esperienza Utente.
I protocolli di emissione e di presentazione sono specificati in :ref:`digital-credential-flows:Flussi relativi agli Attestati Elettronici`.
Il ciclo di vita, la revoca e il controllo di stato di un Attestato Elettronico sono specificati in :ref:`credential-revocation:Ciclo di Vita degli Attestati Elettronici`.

.. include:: design.rst


Panoramica delle Funzionalità
-----------------------------

Il Sistema IT-Wallet offre all'utente un'esperienza più semplice, veloce e sicura di accesso ai servizi. Tale servizio si concretizza per l'Utente nella possibilità di utilizzare una Soluzione Wallet, la cui esperienza di fruizione è scandita in tre macro-fasi: pre-utilizzo, utilizzo e post-utilizzo.

.. only:: format_html

  .. figure:: ./images/svg/UX-phases-usage.svg
    :alt: Fasi dell'Esperienza Utente di utilizzo di un'Istanza del Wallet
    :width: 100%
    :align: center

    Fasi dell'Esperienza Utente di utilizzo di un'Istanza del Wallet

.. only:: format_latex

  .. figure:: ./images/pdf/UX-phases-usage.pdf
    :alt: Fasi dell'Esperienza Utente di utilizzo di un'Istanza del Wallet
    :width: 100%
    :align: center

    Fasi dell'Esperienza Utente di utilizzo di un'Istanza del Wallet

Le sezioni a seguire si focalizzano sulle macro-fasi di utilizzo e post-utilizzo. Esse definiscono i requisiti funzionali a supporto dell'Esperienza Utente relativi alle fasi di attivazione ottenimento, presentazione, gestione e disattivazione. Definiscono inoltre i requisiti di interazione con il servizio in termini di gestione degli errori, richiesta di assistenza e raccolta feedback.

La documentazione e le risorse aggiuntive sono disponibili nella sezione :ref:`official-resources:Risorse Ufficiali`.

Le Risorse Ufficiali descrivono le modalità di interazione Utente-Istanza del Wallet e le buone pratiche di progettazione al fine di promuovere coerenza tra le diverse Soluzioni Wallet, in termini di modalità di fruizione delle funzionalità.

Per garantire un’implementazione corretta e coerente, gli Attori Primari DEVONO utilizzare esclusivamente le :ref:`official-resources:Risorse Ufficiali`.
Gli Attori Primari DEVONO rispettare tutte le specifiche di utilizzo fornite con le Risorse Ufficiali.
Gli Attori Primari POSSONO scegliere quale configurazione implementare, tra quelle rese disponibili.
Gli Attori Primari DEVONO garantire il corretto utilizzo dei componenti atomici come l':ref:`functionalities:Engagement Button` o l':ref:`functionalities:Authentication Button`.
Gli Attori Primari DEVONO garantire il costante aggiornamento delle risorse utilizzate, in linea con l'ultima versione delle :ref:`official-resources:Risorse Ufficiali` resa disponibile.

Attivazione dell'Istanza del Wallet
-----------------------------------

L'attivazione è il passaggio necessario per abilitare l'Utente all'utilizzo delle funzionalità della Soluzione Wallet per l'ottenimento, la presentazione e la gestione dei propri Attestati Elettronici in modo sicuro. Il processo di attivazione consiste in un'operazione di Autenticazione dell'Utente sull'Istanza del Wallet tramite la propria identità digitale (vedere :ref:`wallet-instance-lifecycle:Ciclo di vita dell'Istanza del Wallet`). Dopo l'Autenticazione, l'Utente ottiene un Attestato di identificazione personale — il **PID** EUDI oppure l'**IT-Wallet ID** nazionale — come descritto in :ref:`functionalities:Focus sugli Attestati di Identificazione Personale`.

L'attivazione procede come segue.

- L'Utente scarica la Soluzione Wallet sul suo dispositivo così da generare la propria Istanza del Wallet.
- l'Utente imposta un metodo di sblocco per la sua Istanza del Wallet se non è già stato impostato in precedenza nell'app. In aggiunta al PIN, l'Utente può decidere di usare il metodo di sblocco usato per il dispositivo e gestito a livello di sistema operativo (e.g. autenticazione biometrica) come alternativa al PIN. L'Utente utilizza il metodo di sblocco ogni qual volta è richiesta un'autorizzazione a garanzia della sicurezza e della protezione delle proprie informazioni.
- l'Utente prende visione di tutte le informazioni rilevanti sull'attivazione e sulle modalità di utilizzo del servizio. L'Utente inoltre prende visione di eventuali informative del Fornitore di Wallet e del fornitore dell'Attestato di identificazione personale (PID Provider o fornitore dell'IT-Wallet ID) e/o termini e condizioni d'uso del servizio. L'Utente dà il proprio consenso per proseguire oppure lo nega per annullare l'operazione.
- l'Utente sceglie una tra le modalità di Autenticazione disponibili.
- l‘Utente conclude il flusso di Autenticazione sul servizio del Gestore di Identità Digitale.
- l'Utente riceve conferma dell'esito del processo di Autenticazione e, se positivo, visualizza l'anteprima dell'Attestato di identificazione personale, (PID o IT-Wallet ID). L'Utente conferma le informazioni mostrate in anteprima per procedere oppure annulla l'operazione.
- l'Utente autorizza l'operazione utilizzando la modalità di sblocco precedentemente impostata.
- l'Utente visualizza l'esito positivo dell'avvenuta attivazione dell'Istanza del Wallet.

Il Fornitore di Wallet DEVE permettere all'Utente di rimuovere un Attestato di identificazione personale ottenuto in fase di attivazione. Inoltre, il relativo fornitore (PID Provider o fornitore dell'IT-Wallet ID) DOVREBBE permettere all'Utente di revocare tale Attestato tramite uno specifico Touchpoint. Il Fornitore di Wallet DEVE permettere all'Utente di richiedere la disattivazione della propria Istanza del Wallet, anche in assenza del dispositivo su cui è stata installata. Per approfondimenti si rimanda alle sezioni :ref:`functionalities:Disattivazione dell'Istanza del Wallet` e :ref:`functionalities:Gestione degli Attestati Elettronici`.

In caso di errori nell'utilizzo della Istanza del Wallet, il Fornitore di Wallet DEVE garantire all'Utente la visualizzazione di messaggi coerenti che lo informino e guidino alla loro risoluzione. Per approfondimenti si rimanda alla sezione :ref:`functionalities:Gestione degli errori`.

Il flusso è rappresentato di seguito con wireframe esemplificativi.

.. only:: format_html

  .. figure:: ./images/svg/Attivazione-IT-Wallet-1.svg
    :alt: Esempio di Esperienza Utente nell'Attivazione di un'Istanza del Wallet
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nell'Attivazione di un'Istanza del Wallet.

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Attivazione-01-1.pdf
    :alt: Esempio di Esperienza Utente nell'Attivazione di un'Istanza del Wallet 01
    :width: 100%

    Esempio di Esperienza Utente nell'Attivazione di un'Istanza del Wallet - 01

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Attivazione-02-1.pdf
    :alt: Esempio di Esperienza Utente nell'Attivazione di un'Istanza del Wallet 02
    :width: 100%

    Esempio di Esperienza Utente nell'Attivazione di un'Istanza del Wallet - 02


Focus sugli Attestati di Identificazione Personale
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Questa sezione definisce i requisiti di Esperienza Utente per gli Attestati di identificazione personale ottenuti nell'Istanza del Wallet: il **PID** EUDI e l'**IT-Wallet ID** nazionale (Attestato Elettronico di Dati di Identificazione Personale di ambito nazionale). Entrambi veicolano un set minimo verificato di informazioni sull'identità dell'Utente (vedere :ref:`credential-data-model:Modello di Dati degli Attestati Elettronici`). I due Attestati differiscono per ambito giuridico, tipologia di fornitore, impatto sul ciclo di vita dell'Istanza del Wallet e casi d'uso di presentazione supportati.

Di seguito sono riportati i requisiti di Esperienza Utente per assicurare una visualizzazione e un utilizzo dell'Attestato di identificazione personale (PID e/o IT-Wallet ID) uniforme e coerente. Il Fornitore di Wallet:

- DEVE mostrare correttamente l'Attestato di identificazione personale su tutti i dispositivi, garantendo un'esperienza coerente su schermi di dimensioni diverse.
- Il Fornitore di Wallet DEVE mostrare lo stato dell'Attestato, se diverso da valido, per fornire trasparenza sul suo ciclo di vita. Il Fornitore di Wallet PUÒ visualizzarlo se valido. Dettagli specifici sullo stato non valido POSSONO essere forniti (ad esempio, il motivo della revoca dell'Attestato).
- DEVE includere Action Button per consentire la gestione del ciclo di vita dell'Attestato e permettere all'Utente di revocarlo o aggiornarlo in qualsiasi momento (vedere :ref:`functionalities:Gestione degli Attestati Elettronici`).
- Il Fornitore di Wallet DEVE garantire che l'Attestato sia un elemento dispositivo, affinché l'Utente lo possa usare per autenticarsi presso una Relying Party in un contesto digitale (vedere :ref:`functionalities:Autenticazione`). Il Fornitore di Wallet DEVE garantire l'accesso ai servizi in contesti di prossimità ove applicabile. Il Fornitore di Wallet DEVE garantire la richiesta di emissione di ulteriori EAA ove il relativo fornitore richieda dati di identificazione personale (vedere :ref:`functionalities:Ottenimento degli Attestati Elettronici di Attributi`).
- DEVE mostrare un metodo di assistenza reso disponibile dal relativo fornitore dell'Attestato (vedere :ref:`functionalities:Assistenza Utente`).
- DEVE garantire che l'Attestato sia riconoscibile dall'Utente e distinguibile da altri EAA.

PID
"""

Il **PID** è l'insieme dei Dati di Identificazione Personale nel quadro dell'Identità Digitale Europea (vedere :ref:`credential-data-model-pid:Modello di Dati del PID` e :term:`Dati di Identificazione Personale`). È rilasciato dal PID Provider come PID tecnico (struttura dati firmata) per la presentazione dall'Istanza del Wallet.

- L'Istanza del Wallet in stato **Operativo** consente l'emissione del PID. A seguito del rilascio con esito positivo di un PID valido, l'Istanza del Wallet DEVE transitare nello stato **Valido** (vedere :ref:`wallet-instance-lifecycle:Transizione a Valido`).
- Finché l'Istanza del Wallet è **Valida** e il PID è attivo/valido, l'Utente PUÒ presentare il PID e usarlo per l'autenticazione e per ulteriori emissioni di Attestati secondo la presente specifica e il quadro EUDI.
- La revoca, la scadenza o la cancellazione del PID DEVONO far transitare l'Istanza del Wallet di nuovo nello stato **Operativo** (vedere :ref:`wallet-instance-lifecycle:Transizione a Operativo`).
- Qualora l'Utente revochi il PID, il Fornitore di Wallet DEVE gestire le conseguenze sul ciclo di vita dell'Istanza del Wallet e sulle EAA dipendenti come definito nella presente specifica.
- Il PID è destinato anche a interazioni cross-border nell'ecosistema EUDI Wallet, oltre che a usi nazionali.

IT-Wallet ID
""""""""""""

L'**IT-Wallet ID** è l'Attestato Elettronico di Dati di Identificazione Personale di ambito nazionale rilasciato esclusivamente per usi nazionali (vedere :ref:`credential-data-model-it-wallet-id:Modello di Dati dell'IT-Wallet ID` e :term:`IT-Wallet ID`). È un EAA rilasciato da un Fornitore di Attestati Elettronici di Attributi, a differenza del PID.

- L'emissione dell'IT-Wallet ID **non** fa transitare l'Istanza del Wallet nello stato **Valido**. L'Istanza del Wallet rimane **Operativa** (vedere :ref:`wallet-instance-lifecycle:Transizione a Operativo`).
- L'IT-Wallet ID è destinato esclusivamente ad interazioni nazionali e non cross-border.
- Per assicurare un'identificazione e una rappresentazione coerente dell'IT-Wallet ID tra tutte le Soluzioni Wallet, il Fornitore di Wallet:

  - DEVE utilizzare la denominazione ufficiale “IT-Wallet ID” nelle sue Soluzioni Wallet.
  - Il Fornitore di Wallet DEVE utilizzare l'elemento grafico ufficiale di IT-Wallet ID disponibile nelle :ref:`official-resources:Risorse Ufficiali`. Il Fornitore di Wallet DEVE rispettare tutte le relative specifiche di utilizzo fornite.
  - DEVE utilizzare l'elemento grafico di IT-Wallet ID in formato ``application/svg+xml`` data.
  - NON DEVE alterare, distorcere, modificare o sostituire l'elemento grafico di IT-Wallet ID con elementi grafici non ufficiali.
  - DEVE garantire l'area di rispetto minima definita nelle :ref:`official-resources:Risorse Ufficiali`, al fine di garantirne un'adeguata visibilità e riconoscibilità. Altri elementi grafici o testuali NON DEVONO interferire con questa area di rispetto.
  - NON DEVE ridimensionare l'elemento grafico di IT-Wallet ID oltre i limiti minimi stabiliti dalle :ref:`official-resources:Risorse Ufficiali`, in modo da garantire sempre una leggibilità ottimale su qualsiasi formato o dispositivo.
  - NON DEVE utilizzare l'elemento grafico di IT-Wallet ID su sfondi di colore che ne compromettano la visibilità o la leggibilità. DEVE garantire un contrasto adeguato tra elemento grafico di IT-Wallet ID e lo sfondo, in conformità con quanto definito nelle :ref:`official-resources:Risorse Ufficiali`.

  Sebbene il termine IT-Wallet ID rappresenti l'Attestato Elettronico di Dati di Identificazione personale, la risorsa grafica IT-Wallet ID PUÒ essere utilizzata dal Fornitore di Wallet per facilitare l'Utente nell'individuazione, più in generale, dei suoi Attestati di identificazione personale (IT-Wallet ID / PID).

.. only:: format_html

  .. figure:: ../../official_resources/IT-Wallet-ID/IT-Wallet-ID-Primary-BlueItalia.svg
    :alt: Elemento grafico “IT-Wallet ID” su sfondo chiaro
    :width: 100%
    :align: center

    Elemento grafico “IT-Wallet ID” su sfondo chiaro

.. only:: format_latex

  .. figure:: ./images/pdf/IT-Wallet-ID.pdf
    :alt: Elemento grafico “IT-Wallet ID” su sfondo chiaro
    :width: 100%

    Elemento grafico “IT-Wallet ID” su sfondo chiaro

La Risorsa Ufficiale dell’“IT-Wallet ID” è disponibile all’interno della Sezione :ref:`official-resources:Risorse Ufficiali`. Ulteriore documentazione sull'elemento grafico dell'IT-Wallet ID è disponibile nel Brand Manual, indicato nella sezione :ref:`official-resources:Risorse Ufficiali`.


Ottenimento degli Attestati Elettronici di Attributi
----------------------------------------------------

Una volta che l’attivazione è conclusa, l'Utente PUÒ richiedere e ottenere nella propria Istanza del Wallet uno o più Attestati Elettronici di Attributi.

L’Attestato Elettronico di Attributi è un oggetto dinamico che consente all’Utente di dimostrare o attestare, in modo affidabile e verificabile, una condizione, uno stato o un diritto, sulla base delle informazioni in esso contenute. Nello specifico, l’Attestato Elettronico:

- **viene definito da una Fonte Autentica**, il soggetto titolare dei dati sorgente.

- **è costituito da un insieme di Attributi**, i dati granulari che lo definiscono (no immagini statiche o pdf) quali, ad esempio, una caratteristica (es. “residente”) o una qualifica (es. “studente”).

- **è emesso da un Fornitore di Attestati Elettronici di Attributi**, il soggetto che lo rilascia sulla base delle informazioni acquisite e ne gestisce il ciclo di vita.

L'ottenimento degli Attestati Elettronici di Attributi dipende dalle specifiche esigenze dell'Utente e dalla tipologia di Attestato Elettronico di Attributi. Dipende anche dalle disponibilità offerte dal Fornitore di Wallet, dal Fornitore di Attestati Elettronici di Attributi e dalla Fonte Autentica. L'ottenimento può avvenire attraverso due modalità.

- **dal Catalogo dell'Istanza del Wallet**: l'Utente esplora l'elenco degli Attestati Elettronici di Attributi forniti dalla Soluzione Wallet e seleziona quello di interesse. L'Utente avvia il processo di richiesta. Il processo si conclude con il rilascio dell'Attestato Elettronico di Attributi nell'Istanza del Wallet. Il Catalogo dell'Istanza del Wallet elenca ogni tipo di Credenziale che questa Soluzione Wallet offre e da cui l'Utente avvia il rilascio. Tali tipi sono quelli pubblicati nel :ref:`registry:Catalogo degli Attestati Elettronici`. L'Attestation Scheme Provider richiede tale pubblicazione quando registra il tipo di Credenziale. Il Fornitore di Wallet decide quali di tali tipi di Credenziale questa Soluzione Wallet offre. Un tipo di Credenziale che non vi è pubblicato si richiede con una Credential Offer (:ref:`credential-issuance-low-level:Flusso Credential Offer`).

- **da un Touchpoint della Fonte Autentica** (o del Fornitore di Attestati Elettronici di Attributi se coincide con la Fonte Autentica. Vedere :ref:`credential-issuance-low-level:Flusso Credential Offer`): l'Utente interagisce con il servizio digitale della Fonte Autentica, consentendogli di ottenere un Attestato Elettronico di Attributi specifico nella propria Istanza del Wallet tramite un :ref:`functionalities:Engagement Button`.

Nonostante le modalità di avvio della richiesta siano diverse, i flussi di ottenimento condividono una struttura e un processo simili.

Ottenimento dal Catalogo dell'Istanza del Wallet
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Di seguito sono illustrati i requisiti dell'Esperienza Utente del flusso di ottenimento di un Attestato Elettronico di Attributi dal Catalogo. Il Fornitore di Wallet DEVE garantire questi requisiti attraverso la propria Soluzione Wallet.

- l'Utente accede alla propria Istanza del Wallet utilizzando la modalità di sblocco precedentemente impostata.
- l'Utente seleziona l'Attestato Elettronico di Attributi che intende aggiungere alla sua Istanza del Wallet scegliendo tra quelli disponibili nel Catalogo.
- l’Utente seleziona da quale Fornitore di Attestati Elettronici vuole ottenere l’Attestato Elettronico di Attributi, se presente più di uno.
- l’Utente visualizza eventuali informazioni aggiuntive sui requisiti e/o limitazioni relative all’ottenimento dell’Attestato Elettronico di Attributi, provenienti dalla Fonte Autentica.
- l'Utente prende visione dei suoi dati di identificazione personale, qualora richiesti dalla Fonte Autentica per l'ottenimento dell'Attestato Elettronico di Attributi, il nome del relativo Fornitore di Attestati Elettronici di Attributi e di eventuali informative. L'Utente dà il proprio consenso per poter proseguire presentando i dati richiesti o altri Attributi al Fornitore di Attestati Elettronici di Attributi oppure annulla l'operazione.
- l'Utente visualizza l'anteprima dell'Attestato Elettronico di Attributi. L'Utente conferma i dati mostrati in anteprima per procedere all'ottenimento oppure annulla l'operazione.
- l'Utente autorizza l'operazione utilizzando la modalità di sblocco precedentemente impostata.
- l'Utente visualizza l'esito positivo dell'ottenimento avvenuto.
- l'Utente visualizza i dettagli dell'Attestato Elettronico di Attributi ottenuto ovvero: i dati in esso contenuti, il nome del Fornitore di Attestati Elettronici di Attributi che ha emesso l'Attestato Elettronico di Attributi e il nome della Fonte Autentica.
- l'Utente ha evidenza di tutti gli Attestati Elettronici ottenuti navigando la sua Istanza del Wallet.

La Fonte Autentica PUÒ fornire all’Utente delle informazioni aggiuntive relative a un Attestato Elettronico di Attributi. Tali informazioni DEVONO essere mostrate dal Fornitore di Wallet all’Utente nell’Istanza del Wallet prima di avviare l’effettivo flusso di ottenimento dell’Attestato Elettronico di Attributi. Al fine di redigere correttamente questo contenuto informativo, la Fonte Autentica:

- DEVE utilizzare un linguaggio chiaro (e.g. evitare termini tecnici o complessi), essenziale (es. evitare testi eccessivamente lunghi o articolati) e inclusivo (es. evitare i verbi abilisti) seguendo le buone pratiche di scrittura, linguaggio e tono di voce descritte nelle [RIF_ACCESSIBILITÀ] e, nel caso di enti pubblici, nelle [LG_DESIGN].

- DEVE attenersi allo scopo specifico del testo, ossia quello di comunicare informazioni utili all’Utente prima di intraprendere il processo di ottenimento (es. elencare i prerequisiti o dichiarare delle limitazioni che potrebbero influenzare il buon esito della procedura di ottenimento).

- DEVE garantire l’aggiornamento costante delle informazioni.

- La Fonte Autentica DEVE prevedere un titolo e un testo. Il testo PUÒ includere il riferimento a canali esterni per indirizzare verso una procedura, approfondire un determinato argomento o aprire richieste di supporto.

Segue un esempio di testo informativo:

.. note::
  **Titolo:** Chi può ottenere il documento.
  **Testo:** La versione digitale del [Nome documento] è disponibile solo per coloro che possiedono già la versione fisica. Se vuoi avere maggiori dettagli, [leggi più informazioni] (URL).

Per approfondimenti si rimanda alla sezione :ref:`registry:Authentic Source Registry` (vedi claim ``data_capabilities.user_information``).

Il Fornitore di Wallet DEVE permettere all'Utente di rimuovere un Attestato Elettronico di Attributi dalla sua Istanza del Wallet in ogni momento. In caso di assenza del dispositivo su cui è stata attivata l'Istanza del Wallet, il Fornitore di Wallet DEVE permettere all'Utente di disattivare l'intera Istanza del Wallet tramite un Touchpoint dedicato. Inoltre, i Fornitori di Attestati Elettronici di Attributi DOVREBBERO permettere all'Utente la revoca degli Attestati Elettronici ottenuti, tramite specifici Touchpoint. Per approfondimenti si rimanda alle sezioni :ref:`functionalities:Disattivazione dell'Istanza del Wallet` e :ref:`functionalities:Gestione degli Attestati Elettronici`.

Tra i sistemi del Fornitore di Attestati Elettronici di Attributi e della Fonte Autentica possono verificarsi problemi di comunicazione. Processi amministrativi o tecnici possono non consentire di fornire immediatamente l'Attestato Elettronico di Attributi. In questi casi gli attori coinvolti POSSONO gestire il flusso di ottenimento in modalità differita. In questo caso, il Fornitore di Wallet DEVE garantire quanto segue.

- l'Utente, dopo aver approvato la presentazione dei propri dati di identificazione personale, visualizza un messaggio che lo invita ad attendere il momento in cui l'Attestato Elettronico di Attributi potrà essere rilasciato.
- l'Utente viene informato dal Fornitore di Attestati Elettronici di Attributi non appena l'Attestato Elettronico di Attributi è disponibile all'ottenimento.

In caso di dati errati all'interno di un Attestato Elettronico di Attributi già ottenuto o in fase di ottenimento, il Fornitore di Wallet DOVREBBE garantire all'Utente un'adeguata assistenza attraverso la propria Istanza del Wallet. Per approfondimenti si rimanda alla sezione :ref:`functionalities:Assistenza Utente`.

In caso di errori nell'utilizzo della Istanza del Wallet, il Fornitore di Wallet DEVE garantire all'Utente la visualizzazione di messaggi coerenti che lo informino e guidino alla loro risoluzione. Per approfondimenti si rimanda alla sezione :ref:`functionalities:Gestione degli errori`.

Il flusso è rappresentato di seguito con wireframe esemplificativi.

.. only:: format_html

  .. figure:: ./images/svg/Ottenimento-da-catalogo-1.svg
    :alt: Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico di Attributi da Catalogo
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico di Attributi da Catalogo.

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Ottenimento-da-catalogo-01-1.pdf
    :alt: Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico di Attributi da Catalogo - 01
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico di Attributi da Catalogo - 01

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Ottenimento-da-catalogo-02-1.pdf
    :alt: Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico di Attributi da Catalogo - 02
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico di Attributi da Catalogo - 02

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Ottenimento-da-catalogo-03-1.pdf
    :alt: Esempio di Esperienza Utente nell'Ottenimento differito di un Attestato Elettronico di Attributi da Catalogo - 03
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nell'Ottenimento differito di un Attestato Elettronico di Attributi da Catalogo - 03

Ottenimento dal Touchpoint della Fonte Autentica
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
Di seguito sono illustrati i requisiti dell'Esperienza Utente del flusso di ottenimento di un Attestato Elettronico di Attributi dal Touchpoint della Fonte Autentica (chiamato anche :ref:`credential-issuance-low-level:Flusso Credential Offer`) che questa DEVE garantire attraverso il proprio Touchpoint:

- L’Utente interagisce con l':ref:`functionalities:Engagement Button` chiaramente esposto nell’interfaccia del Touchpoint.
- L’Utente seleziona la Soluzione Wallet con la quale procedere, attraverso un’interfaccia che DEVE seguire le indicazioni e le funzionalità previste per la Selection Page descritta nella sezione :ref:`functionalities:Autenticazione`.
- (*solo cross-device*) L’Utente scansiona un QR code che invoca l’apertura dell’Istanza del Wallet prescelta, attraverso un’interfaccia che DEVE seguire le indicazioni e le funzionalità previste per la QR Code Page descritta nella sezione :ref:`functionalities:Autenticazione`. In alternativa l’Utente può uscire da flusso.
- L'Utente accede alla propria Istanza del Wallet utilizzando la modalità di sblocco precedentemente impostata.
- L'Utente prende visione dei propri dati di identificazione personale, qualora richiesti dalla Fonte Autentica per l'ottenimento dell'Attestato Elettronico di Attributi, il nome del relativo Fornitore di Attestati Elettronici di Attributi e di eventuali informative. L'Utente dà il proprio consenso per poter proseguire presentando i dati richiesti o altri Attributi al Fornitore di Attestati Elettronici di Attributi oppure annulla l'operazione.
- L’Utente visualizza eventuali informazioni aggiuntive sui requisiti e/o limitazioni relative all’ottenimento dell’Attestato Elettronico di Attributi.
- L'Utente visualizza l'anteprima dell'Attestato Elettronico di Attributi. L'Utente conferma i dati mostrati in anteprima per procedere all'ottenimento oppure annulla l'operazione.
- L'Utente autorizza l'operazione utilizzando la modalità di sblocco precedentemente impostata.
- L'Utente visualizza l'esito positivo dell'ottenimento avvenuto.
- L'Utente visualizza i dettagli dell'Attestato Elettronico di Attributi ottenuto ovvero: i dati in esso contenuti, il nome del Fornitore di Attestati Elettronici di Attributi che ha emesso l'Attestato Elettronico di Attributi e il nome della Fonte Autentica.

In caso di errori nell'ottenimento dell'Attestato Elettronico di Attributi, la Fonte Autentica DEVE garantire all'Utente la visualizzazione di messaggi coerenti che lo informino e guidino alla loro risoluzione. Per approfondimenti si rimanda alla sezione :ref:`functionalities:Gestione degli errori`.

Il flusso è rappresentato di seguito con wireframe esemplificativi.

.. only:: format_html

  .. figure:: ./images/svg/Ottenimento-da-fonte-autentica-1.svg
    :alt: Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Ottenimento-Fonte-Autentica-same-device-01-1.pdf
    :alt: Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica, same device - 01
     :width: 100%
    :align: center

    Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica, same device - 01

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Ottenimento-Fonte-Autentica-same-device-02-1.pdf
    :alt: Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica, same device - 02
     :width: 100%
    :align: center

    Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica, same device - 02

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Ottenimento-Fonte-Autentica-cross-device-01-1.pdf
    :alt: Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica, cross device - 01
     :width: 100%
    :align: center

    Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica, cross device - 01


.. only:: format_latex

  .. figure:: ./images/pdf/A4-Ottenimento-Fonte-Autentica-cross-device-02-1.pdf
    :alt: Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica, cross device - 02
     :width: 100%
    :align: center

    Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica, cross device - 02


.. only:: format_latex

  .. figure:: ./images/pdf/A4-Ottenimento-Fonte-Autentica-cross-device-03-1.pdf
    :alt: Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica, cross device - 03
     :width: 100%
    :align: center

    Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica, cross device - 03

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Ottenimento-Fonte-Autentica-cross-device-04-1.pdf
    :alt: Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica, cross device - 04
     :width: 100%
    :align: center

    Esempio di Esperienza Utente nell'Ottenimento di un Attestato Elettronico da Touchpoint della Fonte Autentica, cross device - 04

Di seguito è rappresentata a titolo esemplificativo la pagina con l’:ref:`functionalities:Engagement Button`, insieme alla Selection Page e alla QR Code Page con gli elementi dell’interfaccia e i testi adattati al flusso di :ref:`functionalities:Ottenimento dal Touchpoint della Fonte Autentica`.

.. only:: format_html

  .. figure:: ./images/svg/Credential-offer-ITA.svg
    :alt: Esempio di pagina con Engagement Button, Selection page e QR code page per il credential offer
    :width: 100%
    :align: center

    Esempio di pagina con Engagement Button, Selection page e QR code page per il credential offer


.. only:: format_latex

  .. figure:: ./images/pdf/Credential-offer-ITA.pdf
    :alt: Esempio di pagina con Engagement Button, Selection page e QR code page per il credential offer
    :width: 100%

    Esempio di pagina con Engagement Button, Selection page e QR code page per il credential offer


Engagement Button
"""""""""""""""""

L'Engagement Button è un elemento interattivo dell'interfaccia che consente all'Utente di avviare un processo, ad esempio di Autenticazione (“Entra con IT-Wallet"), di ottenimento di un Attestato Elettronico (“Aggiungi a IT-Wallet”) o di verifica (“Verifica con IT-Wallet”).

I Verificatori di Attestati Elettronici POSSONO rendere disponibile l'Engagement Button all'interno della pagina di un Touchpoint per permettere all'Utente di fruire dei servizi tramite un'Istanza del Wallet.

L'Engagement Button ha i seguenti requisiti.

- L'Engagement Button DEVE essere utilizzato esattamente come indicato nelle Risorse Ufficiali. L'Engagement Button NON DEVE essere riprogettato ad hoc.

- L'Engagement Button DEVE essere utilizzato esclusivamente nelle forme, colori e proporzioni stabilite. L'Engagement Button NON DEVE essere alterato, distorto o nascosto.

- L'Engagement Button DEVE adattarsi a tutte le risoluzioni di schermo. L'Engagement Button DEVE essere integrato nella Discovery Page in modo da garantire i requisiti minimi di usabilità e accessibilità.

- DEVE mantenere una distanza minima da altri elementi (quiet zone) di almeno 24px.

- DEVE riportare nella dicitura l’azione da svolgere seguita da “IT-Wallet”, ad esempio "Entra con IT-Wallet", “Aggiungi a IT-Wallet”, “Verifica con IT-Wallet”).

- PUÒ essere accompagnato da un testo che spiega il valore aggiunto dal fare quell’azione usando il sistema IT-Wallet.

- Gli attori che intendono integrare l'Engagement Button nel proprio Touchpoint DEVONO garantirne la traduzione in altre lingue, almeno quella inglese.

Di seguito alcuni esempi non normativi di dicitura dell'Engagement Button:
- Entra con IT-Wallet / Login with IT-Wallet (vedere :ref:`functionalities:Authentication Button`)

- Aggiungi a IT-Wallet / Add to IT-Wallet (vedere :ref:`functionalities:Ottenimento dal Touchpoint della Fonte Autentica`)

- Verifica con IT-Wallet / Verify with IT-wallet (vedere :ref:`functionalities:Presentazione da remoto`)


Focus sugli Attestati Elettronici di Attributi
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Progettare e rappresentare in modo adeguato un Attestato Elettronico di Attributi è fondamentale per apportare reale valore nell’intero sistema. In questo, il ruolo della Fonte Autentica e del Fornitore di Wallet è determinante.

- La Fonte Autentica è responsabile della progettazione di tutte le caratteristiche alla base dell’Attestato Elettronico di Attributi in termini di:

 - **opportunità e valore percepito**: cosa l’EAA è in grado di attestare, in quali contesti d’uso e da parte di chi.
 - **facilità di comprensione**: quanto è semplice e intuitivo per chi lo utilizza e per chi lo verifica.
 - **efficacia comunicativa**: quanto è considerato riconoscibile o percepito come affidabile da parte di chi lo utilizza o verifica.


- Il Fornitore di Wallet è responsabile della rappresentazione dell’Attestato Elettronico di Attributi in linea con:

 - quanto definito dalle presenti Specifiche Tecniche in ottica di coerenza di sistema e di aderenza ai principi di usabilità [LG_DESIGN] e di accessibilità [RIF_ACCESSIBILITÀ].
 - quanto veicolato dal Registro delle Fonti Autentiche e dal Catalogo delle Credenziali Digitali (vedi :ref:`registry:Registry Infrastructure`).
 - quanto progettato a livello di UX/UI nella propria Soluzione Wallet.

Per guidare la Fonte Autentica nella progettazione di un EAA e il Fornitore di Wallet nella sua rappresentazione, la Vista di Dettaglio adotta i seguenti elementi e la seguente struttura.

- **Nome EAA**, ossia la denominazione ufficiale, distintiva e comprensibile dall’Utente di un EAA.

- **Attributi identificativi** (se previsti), ossia le informazioni anagrafiche di base dell’Utente secondo l’ordine:

  - Nome
  - Cognome
  - Codice Fiscale
  - Data di nascita
  - Luogo di nascita
  - Etc.

- **Attributi I livello**, ossia i dati che rappresentano e identificano la natura specifica dell’EAA (es. numero patente, Categoria, Data scadenza, etc.).

- **Attributi II livello** (se previsti), ossia i dati di dettaglio utili a descrivere o approfondire un determinato Attributo di I livello. Tali Attributi di II livello possono essere strutturati attraverso una:

  - **Lista di descrizioni**, ossia una lista di valori afferenti allo stesso oggetto.
  - **Lista di Attributi con valore**, ossia una lista di ulteriori oggetti con valore associato.

- **Metadati**, ossia i dati che identificano gli estremi dell’EAA a livello di:

  - **Nome Fonte Autentica**, ossia il nome identificativo del soggetto titolare o della base dati ufficiale che detiene le informazioni alla base dell’EAA, definito dal parametro ``data_capabilities.data_origin``.
  - **Nome Fornitore di Attestati Elettronici di Attributi**, ossia il nome identificativo del soggetto che realizza ed emette operativamente l’EAA, definito dal parametro ``organization_name``.

.. only:: format_html

  .. figure:: ./images/svg/Focus-EAA-I-II-Level-ITA.svg
    :alt: Esempio di layout di Attestato Elettronico di Attributi, Vista di Dettaglio
    :width: 100%
    :align: center

    Esempio di layout di Attestato Elettronico di Attributi, Vista di Dettaglio

.. only:: format_latex

  .. figure:: ./images/pdf/A4-focus-EAA-I-II-Level-ITA.pdf
    :alt: Esempio di layout di Attestato Elettronico di Attributi, Vista di Dettaglio
    :width: 100%

    Esempio di layout di Attestato Elettronico di Attributi, Vista di Dettaglio

Di seguito sono riportati i requisiti di dettaglio per la progettazione e la rappresentazione degli EAA all’interno delle Soluzioni Wallet (vedi :ref:`registry:Authentic Source Registry` e :ref:`registry:Catalogo degli Attestati Elettronici`). In particolare:

La Fonte Autentica:

- DEVE indicare il **nome dell’EAA** tramite il parametro ``credential_name``. In particolare, la Fonte Autentica:

  - DEVE utilizzare termini o locuzioni corrispondenti o affini al nome di una eventuale versione preesistente del documento a cui corrisponde l’EAA, così da agevolare la riconoscibilità da parte dell’Utente.
  - DEVE utilizzare termini chiari e semplici evitando, dove possibile, inglesismi, acronimi o termini tecnici.
  - DOVREBBE definire un nome breve e conciso.

- DEVE indicare il **nome del responsabile dei dati o della fonte dei dati** tramite il parametro ``data_capabilities.data_origin``. In particolare, la Fonte Autentica:

  - DEVE utilizzare il nome ufficiale per garantire massima riconoscibilità e fiducia da parte dell’Utente.
  - DEVE seguire la struttura “[Acronimo] - [Nome]” in caso voglia utilizzare un acronimo unitamente al nome per esteso (es. “ANIS - Anagrafe Nazionale dell’istruzione superiore”).
  - PUÒ seguire la struttura “[Acronimo soggetto primario] - [Nome soggetto secondario]” in caso sia utile disaccoppiare l’acronimo dal nome per esteso così da aggiungere un ulteriore livello di dettaglio e favorire la riconoscibilità e il senso di affidabilità del soggetto titolare (es. “MIT - Direzione Generale per la Motorizzazione”).

- PUÒ rendere disponibile il **logo della Fonte Autentica** in due versioni, una versione compatta tramite il parametro ``organization_info.logo_uri`` e una versione estesa tramite il parametro ``organization_info.logo_extended_uri``. In particolare, la Fonte Autentica:

  - DEVE fornire il logo in uno dei seguenti formati: ``image/png``, ``image/svg+xml`` o ``image/webp``.
  - DEVE fornire il logo sia in versione positiva che negativa, se disponibile.
  - DEVE fornire il logo con una dimensione minima di 30 × 30 pixel e una dimensione massima di 60 x 60 pixel, nella sua versione compatta.
  - DEVE fornire il logo secondo una ratio di 1:1, nella sua versione compatta.
  - DEVE fornire un logo che non ecceda il peso massimo di 80 KB, nella sua versione compatta.
  - DEVE fornire il logo con una dimensione minima di 200 × 30 pixel e una dimensione massima di 650 × 180 pixel, nella sua versione estesa.
  - DEVE fornire un logo che non ecceda il peso massimo di 150 KB, nella sua versione estesa.

- PUÒ rendere disponibile un **logo dell’EAA** tramite il parametro ``data_capabilities.logo_uri``. In particolare, la Fonte Autentica:

  - DEVE fornire il logo in uno dei seguenti formati: ``image/png``, ``image/svg+xml``, or ``image/webp``.
  - DEVE fornire il logo sia in versione positiva che negativa, se disponibile.
  - DEVE fornire il logo con una dimensione minima di 200 × 30 pixel e una dimensione massima di 650 x 180 pixel.
  - DEVE fornire un logo che non ecceda il peso massimo di 150 KB.

- PUÒ definire un **colore dell'EAA** tramite il parametro ``data_capabilities.background_color``. In particolare, la Fonte Autentica:

  - DEVE fornire il colore utilizzando esclusivamente una delle seguenti modalità colore: HEX, HSB, RGB, sRGB, HSL, o HSV.

- DEVE fornire l’**ordine degli Attributi** desiderato tramite il parametro ``data_capabilities.available_claims_order``. L’obiettivo è quello di caratterizzare l’EAA rendendolo riconoscibile agli occhi dell’Utente, soprattutto nei casi in cui si voglia dare a un nuovo EAA una forte immagine identitaria oppure si voglia mantenere coerenza con un eventuale corrispettivo fisico (es. si pensi alla patente di guida italiana e al suo caratteristico colore rosa). In particolare, la Fonte Autentica:

  - DEVE ordinare i dati secondo la struttura predefinita:

    - Attributi identificativi (opzionali).
    - Attributi I livello.
    - Attributi II livello (opzionali).

  - NON DEVE superare i due livelli di annidamento nell’organizzazione degli Attributi.
  - NON DOVREBBE superare il numero massimo di 15 Attributi per ciascun livello.
  - NON DOVREBBE superare un massimo di 85 caratteri per la valorizzazione degli Attributi.
  - NON DOVREBBE superare un massimo di 181 caratteri per la valorizzazione di ciascuna descrizione in caso di Attributi di II livello con “lista di descrizioni”.

Il Fornitore di Wallet:

- DEVE mostrare in modo chiaro e accessibile il **nome dell’EAA** così come definito dal parametro ``credential_name`` all’interno del :ref:`registry:Catalogo degli Attestati Elettronici`.

- Il Fornitore di Wallet DEVE mostrare in modo chiaro e accessibile tutti gli **Attributi dell’EAA**. La visualizzazione rispetta la macro-struttura predefinita a livello di Vista di Dettaglio, la suddivisione degli Attributi tra I e II livello, se prevista, e l’ordinamento degli Attributi come definito dal parametro ``data_capabilities.available_claims_order`` all’interno del :ref:`registry:Authentic Source Registry`. In particolare, il Fornitore di Wallet applica quanto segue.

  - Il Fornitore di Wallet DEVE rappresentare l’EAA secondo la struttura predefinita.

    - Nome EAA.
    - Attributi identificativi (opzionali).
    - Attributi I livello.
    - Attributi II livello (opzionali).
    - Metadati.

  - Il Fornitore di Wallet DEVE includere il **logo della Fonte Autentica** e/o il **logo dell’EAA** specifico se forniti dalla Fonte Autentica per mezzo del :ref:`registry:Authentic Source Registry`.

  - DEVE garantire l’adozione del colore dell’EAA definito dalla Fonte Autentica se indicato all’interno del :ref:`registry:Authentic Source Registry` a livello di tonalità colore (H). Il Wallet Provider PUÒ ottimizzare i valori di saturazione (S) e luminosità (B) per adattare il colore specifico ad esigenze legate all’accessibilità e/o alle scelte grafiche di prodotto della propria Soluzione Wallet. Qualora la Fonte Autentica non fornisca specifiche cromatiche, il Wallet Provider è tenuto a definire e adottare proprie scelte grafiche di default.

Il Fornitore di Wallet è il responsabile ultimo della resa grafica degli Attestati Elettronici di Attributi nelle proprie Soluzioni Wallet. Pertanto, per garantire un elevato livello di accessibilità [RIF_ACCESSIBILITÀ] e usabilità [LG_DESIGN], di seguito sono riportati ulteriori requisiti di Esperienza Utente. In particolare, il Fornitore di Wallet:

- DEVE mostrare l’EAA correttamente su tutti i dispositivi, garantendo un’esperienza coerente su schermi di dimensioni diverse.
- PUÒ mostrare gli EAA ottenuti in formato tessera nella Vista in Anteprima, in linea con gli approcci già utilizzati da altri portafogli digitali nel mercato.
- DEVE garantire un layout dell'EAA ottimizzato per scalabilità e usabilità, nella Vista in Anteprima, specialmente quando più EAA vengono visualizzati sulla stessa schermata.
- DEVE mostrare chiaramente il nome dell'EAA, così come definito dal Catalogo delle Credenziali Digitali attraverso il parametro `credential_name` (vedi :ref:`registry:Catalogo degli Attestati Elettronici`), sia nella Vista di Anteprima che nelle Vista di Dettaglio.
- Il Fornitore di Wallet DEVE mostrare lo stato dell’EAA, se diverso da valido, per fornire trasparenza sul suo ciclo di vita. Il Fornitore di Wallet PUÒ visualizzarlo se valido, sia nella Vista di Anteprima che nella Vista di Dettaglio. Evidenze specifiche sullo stato dell’EAA, se non valido, POSSONO essere fornite nella Vista di Dettaglio (ad esempio, il motivo per cui l’EAA è stato revocato).
- PUÒ includere informazioni opzionali per migliorare l’Esperienza Utente e la riconoscibilità dell’EAA, sia nella Vista di Anteprima che nella Vista di Dettaglio, come ad esempio il logo e/o il colore, come definito della Fonte Autentica attraverso il Registro delle Fonti Autentiche (vedi :ref:`registry:Authentic Source Registry`).
- DEVE includere le stesse informazioni della Vista di Anteprima nella Vista di Dettaglio e dare una rappresentazione esaustiva di tutti gli altri Attributi, seguendo l’ordine definito dalla Fonte Autentica nel Registro delle Fonti Autentiche (vedi :ref:`registry:Authentic Source Registry`). PUÒ includere elementi informativi aggiuntivi nella Vista di Dettaglio, ad esempio informazioni relative agli scenari di utilizzo o al motivo dell'eventuale invalidità dell’EAA.
- DEVE includere Action Button nella Vista di Dettaglio per consentire la gestione del ciclo di vita dell’EAA e permettere all'Utente di revocare o aggiornare un'EAA in qualsiasi momento (vedi :ref:`functionalities:Gestione degli Attestati Elettronici`).
- DEVE garantire che l’EAA sia un elemento funzionale, affinché l'Utente possa accedere ai servizi forniti dai Verificatori di Attestati Elettronici in contesti digitali e di prossimità (vedi :ref:`functionalities:Presentazione degli Attestati Elettronici`).
- DEVE mostrare nella Vista di Dettaglio un metodo di assistenza reso disponibile dalla Fonte Autentica tramite il parametro `data_capabilities.contacts `(vedi :ref:`functionalities:Assistenza Utente` e vedi :ref:`registry:Authentic Source Registry`).

Di seguito un esempio di layout di Attestato Elettronico di Attributi, all'interno della Vista in Anteprima e Vista di Dettaglio.

.. only:: format_html

  .. figure:: ./images/svg/A4-Focus-EAA.svg
    :alt: Esempio di layout di Attestato Elettronico di Attributi, Vista in Anteprima e Vista di Dettaglio
    :width: 100%
    :align: center

    Esempio di layout di Attestato Elettronico di Attributi, Vista in Anteprima e Vista di Dettaglio

.. only:: format_latex

  .. figure:: ./images/pdf/A4-focus-EAA.pdf
    :alt: Esempio di layout di Attestato Elettronico di Attributi, Vista in Anteprima e Vista di Dettaglio
    :width: 100%

    Esempio di layout di Attestato Elettronico di Attributi, Vista in Anteprima e Vista di Dettaglio


Presentazione degli Attestati Elettronici
-----------------------------------------

Il processo di presentazione permette all'Utente di accedere a un servizio oppure di dimostrare la titolarità di un dato o l'idoneità a effettuare una determinata azione. La presentazione degli Attestati Elettronici e la loro conseguente verifica, prevede l'interazione tra un'Istanza del Wallet, gestita dall'Utente, e un'Istanza di Relying Party (o App di Verifica). A seconda delle circostanze e del contesto di interazione si possono delineare i seguenti scenari.

- **Presentazione in prossimità**: l'Utente presenta i propri dati di identificazione personale e/o un set di Attributi contenuti in uno o più Attestati Elettronici tramite l'Istanza del Wallet direttamente a un Verificatore di Attestati Elettronici o a un dispositivo preposto alla verifica in presenza.

- **Presentazione da remoto**: l'Utente presenta i propri dati di identificazione personale e/o un set di Attributi contenuti in uno o più Attestati Elettronici tramite l'Istanza del Wallet. La presentazione è rivolta a un Verificatore di Attestati Elettronici predisposto per la verifica online, ad esempio per Autenticarsi e fruire dei servizi erogati.

Indipendentemente dal tipo di presentazione, il Fornitore di Wallet DEVE consentire all'Istanza del Wallet di informare l'Utente sull'identità della Relying Party. Nel caso di un Intermediario di Relying Party, l'Utente DEVE essere informato del coinvolgimento dell'intermediario durante la fase di richiesta della presentazione. L'identità della Relying Party primaria DEVE essere sempre visibile all'Utente. L'identità della Relying Party primaria NON DEVE essere sostituita da quella dell'Intermediario di Relying Party.

Presentazione in prossimità
^^^^^^^^^^^^^^^^^^^^^^^^^^^

La presentazione in prossimità consente all'Utente di esibire i propri dati di identificazione personale e/o un set di Attributi contenuti in uno o più Attestati Elettronici tramite la propria Istanza del Wallet. L'Utente usa due diverse modalità.

- **Modalità supervisionata**: l'Utente, tramite l'Istanza del Wallet, presenta i propri dati di identificazione personale e/o un set di Attributi contenuti in uno o più Attestati Elettronici, a un Verificatore di Attestati Elettronici (e.g. agente delle forze dell'ordine, operatore di sportello, etc.) dotato di un apposito sistema di verifica (:ref:`relying-party-instance:App di Verifica Mobile`).

- **Modalità non supervisionata**: l'Utente, tramite l'Istanza del Wallet, presenta i propri dati di identificazione personale e/o un set di Attributi contenuti in uno o più Attestati Elettronici a un dispositivo preposto (e.g. tornello, totem, etc.) dotato di un apposito sistema di verifica (App di Verifica Embedded).

Di seguito i requisiti dell'Esperienza Utente relativi a entrambe le modalità che il Fornitori di Wallet DEVE garantire attraverso la propria Soluzione Wallet.

Modalità supervisionata
"""""""""""""""""""""""

- L'Utente accede alla propria Istanza del Wallet utilizzando la modalità di sblocco precedentemente impostata.
- L'Utente accede alla funzionalità dedicata alla generazione del QR Code.
- L'Utente mostra il QR Code generato al soggetto che opera per conto del Verificatore di Attestati Elettronici, il quale provvede a scansionarlo tramite apposita app o sistema di verifica.
- L'Utente prende visione dei propri dati di identificazione personale e/o degli Attributi richiesti per la presentazione, del nome del Verificatore di Attestati Elettronici che li richiede e delle relative eventuali informative. L'Utente sceglie se presentare o meno eventuali dati non obbligatori ai fini della presentazione (Divulgazione Selettiva). L'Utente dà il proprio consenso per poter proseguire oppure annulla l'operazione.
- L'Utente autorizza l'operazione utilizzando la modalità di sblocco precedentemente impostata.
- L'Utente visualizza l'esito positivo della presentazione avvenuta.

In caso di errori nell'utilizzo dell'Istanza del Wallet, il Fornitore di Wallet DEVE garantire all'Utente la visualizzazione di messaggi coerenti che lo informino e guidino alla loro risoluzione. Per approfondimenti si rimanda alla sezione :ref:`functionalities:Gestione degli errori`.

Modalità non supervisionata
"""""""""""""""""""""""""""

- L'Utente accede alla propria Istanza del Wallet utilizzando la modalità di sblocco precedentemente impostata.
- L'Utente accede alla funzionalità dedicata alla generazione del QR Code.
- L'Utente mostra il QR Code generato al dispositivo preposto (ad esempio un tornello) del Verificatore di Attestati Elettronici per permetterne la scansione.
- L'Utente prende visione dei propri dati di identificazione personale e/o degli Attributi richiesti per la presentazione, del nome del Verificatore di Attestati Elettronici che li richiede e delle relative eventuali informative. L'Utente sceglie se presentare o meno eventuali dati non obbligatori ai fini della presentazione (Divulgazione Selettiva). L'Utente dà il proprio consenso per poter proseguire oppure annulla l'operazione.
- L'Utente autorizza l'operazione utilizzando la modalità di sblocco precedentemente impostata.
- L'Utente visualizza l'esito positivo della presentazione avvenuta.

In caso di errori nell'utilizzo dell'Istanza del Wallet, il Fornitore di Wallet DEVE garantire all'Utente la visualizzazione di messaggi coerenti che lo informino e guidino alla loro risoluzione. Per approfondimenti si rimanda alla sezione :ref:`functionalities:Gestione degli errori`.

Il flusso è rappresentato di seguito con wireframe esemplificativi.

.. only:: format_html

  .. figure:: ./images/svg/Presentazione-prossimita-1.svg
    :alt: Esempio di Esperienza Utente nella presentazione in prossimità
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nella presentazione in prossimità

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Presentazione-prossimita-1.pdf
    :alt: Esempio di Esperienza Utente nella presentazione in prossimità
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nella presentazione in prossimità

Presentazione da remoto
^^^^^^^^^^^^^^^^^^^^^^^

La presentazione da remoto consente all'Utente di esibire i propri dati di identificazione personale e/o un set di Attributi contenuti in uno o più Attestati Elettronici, facendo interagire la propria Istanza del Wallet con il Touchpoint di un Verificatore di Attestati Elettronici, tramite l'apposito :ref:`functionalities:Engagement Button`.

Tale presentazione può avvenire in tre modalità. Il criterio discriminante è se l'Istanza del Wallet può ripristinare la stessa sessione user-agent iniziale (vedere :ref:`remote-flow:Flusso Remoto`).

- **Same-device**: l'Utente accede a un servizio digitale online sullo stesso dispositivo dell'Istanza del Wallet, e l'Istanza del Wallet può ripristinare la sessione user-agent iniziale (``redirect_uri`` guidato dal Wallet dopo la presentazione).
- **Same-Device Cross User-Agent**: l'Utente accede al servizio sullo stesso dispositivo fisico dell'Istanza del Wallet, ma lo user-agent iniziale e l'Istanza del Wallet non condividono quella sessione (ad esempio un browser mobile e un'app Wallet nativa). L'invocazione dovrebbe usare un pulsante href al posto di un Codice QR. Il completamento prosegue sullo user-agent iniziale sotto il controllo della Relying Party. Vedere :ref:`remote-flow:Flusso Remoto`.
- **Cross-device**: l'Utente accede al servizio da un dispositivo differente rispetto a quello su cui è installata l'Istanza del Wallet. L'invocazione usa un Codice QR. Il completamento prosegue sullo user-agent iniziale sotto il controllo della Relying Party.

Di seguito i requisiti dell'Esperienza Utente relativi a queste modalità che il Fornitore di Wallet DEVE garantire attraverso la propria Soluzione Wallet.

Same-device
"""""""""""

- L'Utente clicca l':ref:`functionalities:Engagement Button` reso disponibile nel Touchpoint del Verificatore di Attestati Elettronici.
- L’Utente seleziona la Soluzione Wallet con la quale procedere, attraverso un’interfaccia che DEVE seguire le indicazioni e le funzionalità previste per la Selection Page descritta nella sezione :ref:`functionalities:Autenticazione`.
- L'Utente apre l'Istanza del Wallet attivando l'href sulla pagina HTML fornita dal Verificatore di Attestati Elettronici.
- L'Utente accede all'Istanza del Wallet utilizzando la modalità di sblocco precedentemente impostata.
- L'Utente prende visione dei propri dati di identificazione personale e/o degli Attributi richiesti per la presentazione, del nome del Verificatore di Attestati Elettronici che li richiede e delle relative eventuali informative. L'Utente sceglie se presentare o meno eventuali dati non obbligatori ai fini della presentazione (Divulgazione Selettiva). L'Utente dà il proprio consenso per poter proseguire oppure annulla l'operazione.
- L'Utente autorizza l'operazione utilizzando la modalità di sblocco precedentemente impostata.
- L'Utente visualizza nell'Istanza del Wallet l'esito positivo della presentazione avvenuta.
- L'Utente torna al Touchpoint del Verificatore di Attestati Elettronici nella stessa sessione user-agent iniziale e visualizza l'esito della presentazione completata. Il completamento di protocollo per questa modalità è specificato in :ref:`remote-flow:Risposta della Relying Party`.

In caso di errori nell'utilizzo dell'Istanza del Wallet, il Fornitore di Wallet DEVE garantire all'Utente la visualizzazione di messaggi coerenti che lo informino e guidino alla loro risoluzione. Per approfondimenti si rimanda alla sezione :ref:`functionalities:Gestione degli errori`.

Il flusso è rappresentato di seguito con wireframe esemplificativi.

.. only:: format_html

  .. figure:: ./images/svg/Presentazione-remoto-same-device-1.svg
    :alt: Esempio di Esperienza Utente nella presentazione da remoto, same-device
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nella presentazione da remoto, same-device

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Presentazione-remoto-same-device-01-1.pdf
    :alt: Esempio di Esperienza Utente nella presentazione da remoto, same-device - 01
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nella presentazione da remoto, same-device - 01

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Presentazione-remoto-same-device-02-1.pdf
    :alt: Esempio di Esperienza Utente nella presentazione da remoto, same-device - 02
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nella presentazione da remoto, same-device - 02

Same-Device Cross User-Agent
""""""""""""""""""""""""""""

- L'Utente clicca l':ref:`functionalities:Engagement Button` reso disponibile nel Touchpoint del Verificatore di Attestati Elettronici sullo stesso dispositivo fisico su cui è installata l'Istanza del Wallet.
- L’Utente seleziona la Soluzione Wallet con la quale procedere, attraverso un’interfaccia che DEVE seguire le indicazioni e le funzionalità previste per la Selection Page descritta nella sezione :ref:`functionalities:Autenticazione`.
- L'Utente apre l'Istanza del Wallet attivando il pulsante href sulla pagina HTML fornita dal Verificatore di Attestati Elettronici, al posto della scansione di un Codice QR.
- L'Utente accede all'Istanza del Wallet utilizzando la modalità di sblocco precedentemente impostata.
- L'Utente prende visione dei propri dati di identificazione personale e/o degli Attributi richiesti per la presentazione, del nome del Verificatore di Attestati Elettronici che li richiede e delle relative eventuali informative. L'Utente sceglie se presentare o meno eventuali dati non obbligatori ai fini della presentazione (Divulgazione Selettiva). L'Utente dà il proprio consenso per poter proseguire oppure annulla l'operazione.
- L'Utente autorizza l'operazione utilizzando la modalità di sblocco precedentemente impostata.
- L'Utente visualizza nell'Istanza del Wallet l'esito positivo della presentazione avvenuta.
- Lo user-agent iniziale prosegue sotto il controllo della Relying Party, ad esempio tramite un aggiornamento di pagina. Il completamento di protocollo per questa modalità è specificato in :ref:`remote-flow:Risposta della Relying Party`.

In caso di errori nell'utilizzo dell'Istanza del Wallet, il Fornitore di Wallet DEVE garantire all'Utente la visualizzazione di messaggi coerenti che lo informino e guidino alla loro risoluzione. Per approfondimenti si rimanda alla sezione :ref:`functionalities:Gestione degli errori`.

Cross-device
""""""""""""

- L'Utente clicca l':ref:`functionalities:Engagement Button` reso disponibile nel Touchpoint del Verificatore di Attestati Elettronici che l'Utente sta navigando da un dispositivo diverso da quello su cui è installata l'Istanza del Wallet.
- L’Utente seleziona la Soluzione Wallet con la quale procedere, attraverso un’interfaccia che DEVE seguire le indicazioni e le funzionalità previste per la Selection Page descritta nella sezione :ref:`functionalities:Autenticazione`.
- L'Utente inquadra il QR Code reso disponibile dal Verificatore di Attestati Elettronici, utilizzando la sua Istanza del Wallet o la fotocamera del proprio dispositivo. L’interfaccia del QR Code DEVE seguire le indicazioni e le funzionalità previste per la QR Code Page descritta nella sezione :ref:`functionalities:Autenticazione`.
- L'Utente prende visione dei propri dati di identificazione personale e/o degli Attributi richiesti per la presentazione, del nome del Verificatore di Attestati Elettronici che li richiede e delle relative eventuali informative. L'Utente sceglie se presentare o meno eventuali dati non obbligatori ai fini della presentazione (Divulgazione Selettiva). L'Utente dà il proprio consenso per poter proseguire oppure annulla l'operazione.
- L'Utente autorizza l'operazione utilizzando la modalità di sblocco precedentemente impostata.
- L'Utente visualizza nell'Istanza del Wallet l'esito positivo della presentazione avvenuta.
- L'Utente torna sul Touchpoint del Verificatore di Attestati Elettronici e visualizza l'esito della presentazione completata.

In caso di errori nell'utilizzo dell'Istanza del Wallet, il Fornitore di Wallet DEVE garantire all'Utente la visualizzazione di messaggi coerenti che lo informino e guidino alla loro risoluzione. Per approfondimenti si rimanda alla sezione :ref:`functionalities:Gestione degli errori`.

Il flusso è rappresentato di seguito con wireframe esemplificativi.

.. only:: format_html

  .. figure:: ./images/svg/Presentazione-remoto-cross-device-1.svg
    :alt: Esempio di Esperienza Utente nella presentazione da remoto, cross-device
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nella presentazione da remoto, cross-device


.. only:: format_latex

  .. figure:: ./images/pdf/A4-Presentazione-remoto-cross-device-01-1.pdf
    :alt: Esempio di Esperienza Utente nella presentazione da remoto, cross-device - 01
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nella presentazione da remoto, cross-device - 01

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Presentazione-remoto-cross-device-02-1.pdf
    :alt: Esempio di Esperienza Utente nella presentazione da remoto, cross-device - 02
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nella presentazione da remoto, cross-device - 02

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Presentazione-remoto-cross-device-03-1.pdf
    :alt: Esempio di Esperienza Utente nella presentazione da remoto, cross-device - 03
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nella presentazione da remoto, cross-device - 03

Di seguito è rappresentata a titolo esemplificativo la pagina con l’:ref:`functionalities:Engagement Button`, oltre alla Selection Page, alla QR Code Page e alla Thank You Page con gli elementi dell’interfaccia e i testi adattati al flusso di :ref:`functionalities:Presentazione da remoto`.

.. only:: format_html

  .. figure:: ./images/svg/presentazione-remota.svg
    :alt: Esempio di pagina con Engagement Button, Selection page, QR code page, Thank you page per la presentazione da remoto
    :width: 100%
    :align: center

    Esempio di pagina con Engagement Button, Selection page, QR code page, Thank you page per la presentazione da remoto


.. only:: format_latex

  .. figure:: ./images/pdf/presentazione-remota-1.pdf
    :alt: Esempio di pagina con Engagement Button, Selection page, QR code page, Thank you page per la presentazione da remoto
    :width: 100%

    Esempio di pagina con Engagement Button, Selection page, QR code page, Thank you page per la presentazione da remoto

.. only:: format_latex

  .. figure:: ./images/pdf/presentazione-remota-2.pdf
    :alt: Esempio di pagina con Engagement Button, Selection page, QR code page, Thank you page per la presentazione da remoto
    :width: 100%

    Esempio di pagina con Engagement Button, Selection page, QR code page, Thank You Page per la presentazione da remoto


Autenticazione
""""""""""""""

L'Autenticazione è un caso d'uso specifico della presentazione remota. Consente all'Utente di accedere in modo sicuro ai servizi resi disponibili da Verificatori di Attestati Elettronici pubblici e privati. L'Utente presenta i propri dati di identificazione personale ed eventualmente un set di Attributi contenuti negli Attestati Elettronici di Attributi ottenuti. Questo garantisce all'Utente il pieno controllo sui propri dati e la possibilità di condividere anche i soli dati strettamente necessari alla verifica da parte del Verificatore di Attestati Elettronici.

Il processo di Autenticazione può avvenire nelle modalità same-device, Same-Device Cross User-Agent e cross-device descritte sopra. Per quanto riguarda i requisiti funzionali a supporto dell'Esperienza Utente, si DEVONO rispettare gli stessi requisiti previsti per la :ref:`presentazione in remoto <functionalities:Presentazione da remoto>` in tali modalità.

Infatti, a livello di Esperienza Utente, il processo di Autenticazione si distingue da un generico flusso di presentazione principalmente per le modalità di avvio del processo, in questo caso reso possibile a partire da uno specifico pulsante, l':ref:`functionalities:Authentication Button`.

Per garantire un processo di Autenticazione adeguato e coerente, ciascun Verificatore di Attestati Elettronici DEVE rispettare i requisiti grafici e di Esperienza Utente descritti di seguito. Il Verificatore di Attestati Elettronici DEVE rispettare [RIF_ACCESSIBILITÀ] e, nel caso di enti pubblici, le [LG_DESIGN].

Entrambi i flussi sono rappresentati di seguito con wireframe esemplificativi.

.. only:: format_html

  .. figure:: ./images/svg/Autenticazione-same-device-1.svg
    :alt: Esempio di Esperienza Utente di Autenticazione same-device
    :width: 100%
    :align: center

    Esempio di Esperienza Utente di Autenticazione same-device.

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Autenticazione-same-device-01-1.pdf
    :alt: Esempio di Esperienza Utente di Autenticazione same-device - 01
    :width: 100%
    :align: center

    Esempio di Esperienza Utente di Autenticazione same-device - 01

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Autenticazione-same-device-02-1.pdf
    :alt: Esempio di Esperienza Utente di Autenticazione same-device - 02
    :width: 100%
    :align: center

    Esempio di Esperienza Utente di Autenticazione same-device - 02

.. only:: format_html

  .. figure:: ./images/svg/Autenticazione-cross-device-1.svg
    :alt: Esempio di Esperienza Utente di Autenticazione cross-device
    :width: 100%
    :align: center

    Esempio di Esperienza Utente di Autenticazione cross-device

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Autenticazione-cross-device-01-1.pdf
    :alt: Esempio di Esperienza Utente di Autenticazione cross-device - 01
    :width: 100%
    :align: center

    Esempio di Esperienza Utente di Autenticazione cross-device - 01

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Autenticazione-cross-device-02-1.pdf
    :alt: Esempio di Esperienza Utente di Autenticazione cross-device - 02
    :width: 100%
    :align: center

    Esempio di Esperienza Utente di Autenticazione cross-device - 02

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Autenticazione-cross-device-03-1.pdf
    :alt: Esempio di Esperienza Utente di Autenticazione cross-device - 03
    :width: 100%
    :align: center

    Esempio di Esperienza Utente di Autenticazione cross-device - 03

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Autenticazione-cross-device-04-1.pdf
    :alt: Esempio di Esperienza Utente di Autenticazione cross-device - 04
    :width: 100%
    :align: center

    Esempio di Esperienza Utente di Autenticazione cross-device - 04


I Verificatori di Attestati Elettronici DOVREBBERO utilizzare le :ref:`official-resources:Risorse Ufficiali` per la progettazione. Qualora non intendano utilizzare tali risorse open source, i Verificatori di Attestati Elettronici POSSONO sviluppare in autonomia le Soluzioni Tecniche abilitanti il flusso di Autenticazione, assicurando coerenza con le specifiche fornite di seguito.

.. note::
  Le immagini presenti in questa sezione sono da considerarsi esemplificative in quanto oggetto di evolutive di interfaccia (UI).

I Verificatori di Attestati Elettronici, in ogni caso, DEVONO abilitare il processo di Autenticazione rendendo disponibili le seguenti pagine:

- **Discovery Page**: ha l'obiettivo di mostrare all'Utente tutti i metodi di Autenticazione disponibili.
- **Selection Page**: ha lo scopo di mostrare all’Utente tutte le Soluzioni Wallet presenti nel Registro del Sistema IT-Wallet e permettere di scegliere con quale continuare il processo di Autenticazione.
- **QR Code Page** (*solo per modalità cross-device*): ha lo scopo di invitare l'Utente a inquadrare il codice QR.
- **Thank You Page**: ha lo scopo di comunicare all'Utente l'avvenuta Autenticazione.
- **Error Page**: ha lo scopo di comunicare all'Utente eventuali errori legati al flusso di Autenticazione.
- **Loading Page**: ha lo scopo di tenere informato l'Utente sull'operazione in corso a backend tra uno step e l'altro del flusso.

Tali pagine DEVONO prevedere i seguenti elementi trasversali ricorrenti, in continuità con l'Identità Visiva del Touchpoint del Verificatore di Attestati Elettronici.

- un **header e/o un subheader**, da personalizzare, che permette all'Utente di tornare alla pagina precedente e avere contezza dell'ente di provenienza.
- un **footer** che include l'informativa privacy, le note legali e la Dichiarazione di Accessibilità, ove previsto da normativa.

Di seguito invece gli elementi specifici caratteristici delle diverse pagine.

Discovery Page
..............

Per garantire l'Autenticazione tramite il Sistema IT-Wallet, il Verificatore di Attestati Elettronici PUÒ aggiornare la propria Discovery Page con quella resa disponibile nelle :ref:`official-resources:Risorse Ufficiali`.

.. only:: format_html

  .. figure:: ./images/svg/discovery-page.svg
     :alt: Modello di layout di Discovery Page a griglia
     :width: 100%
     :align: center

     Modello di layout di Discovery Page a griglia

.. only:: format_latex

  .. figure:: ./images/pdf/discovery-page.pdf
     :alt: Modello di layout di Discovery Page a griglia
     :width: 100%

     Modello di layout di Discovery Page a griglia

In alternativa, il Verificatore di Attestati Elettronici PUÒ mantenere la propria Discovery Page. Il Verificatore di Attestati Elettronici DEVE in ogni caso integrare l'Authentication Button, come da indicazioni presenti nella sezione :ref:`functionalities:Authentication Button`.

Il Verificatore di Attestati Elettronici che implementa la pagina:

- DEVE garantire la presenza di tutte le modalità di Autenticazione tramite l'identità digitale tra cui la modalità di Autenticazione del Sistema IT-Wallet, quindi tramite l'Authentication Button.
- PUÒ presentare anche modalità di Autenticazione alternative, se disponibili.
- DOVREBBE garantire informazioni minime a supporto, per permettere all'Utente di compiere una scelta consapevole e informata.

Nel caso l'Utente stia navigando la pagina del Verificatore di Attestati Elettronici da un Touchpoint diverso da quello su cui ha attivato l'Istanza del Wallet (modalità cross-device), la scelta di Autenticazione tramite il Sistema IT-Wallet DEVE condurre l'Utente alla QR Code Page.

Nel caso in cui invece l'Utente stia navigando la pagina del Verificatore di Attestati Elettronici dallo stesso Touchpoint su cui ha attivato l'Istanza del Wallet (modalità same-device). Tale pagina DEVE condurre l'Utente all'apertura della propria Istanza del Wallet.

Selection Page
..............

La Selection Page è la pagina su cui atterra l'Utente dopo che ha scelto di Autenticarsi tramite il Sistema IT-Wallet, e ha lo scopo di presentare all'Utente le Soluzioni Wallet disponibili per effettuare l’Autenticazione.

.. note::
  Questa sezione descrive come visualizzare la Selection Page come parte di un processo di Autenticazione. La stessa pagina DOVREBBE essere utilizzata anche dai Verificatori di Attestati Elettronici durante la presentazione e da terze parti che supportano il Credential Offer per abilitare l'opzione di selezione della Soluzione Wallet. Ulteriori dettagli sono forniti in :ref:`remote-flow:Flusso Remoto` e :ref:`credential-issuance-low-level:Flusso Credential Offer`.


Il Verificatore di Attestati Elettronici DEVE implementare la Selection Page come resa disponibile nelle :ref:`official-resources:Risorse Ufficiali`, personalizzando gli elementi trasversali header e/o subheader con il proprio logo.

.. only:: format_html

  .. figure:: ./images/svg/selection-page.svg
     :alt: Selection Page
     :width: 100%
     :align: center

     Selection Page

.. only:: format_latex

  .. figure:: ./images/pdf/selection-page-desktop-1.pdf
     :alt: Selection Page desktop
     :width: 100%

     Selection Page desktop

.. only:: format_latex

  .. figure:: ./images/pdf/selection-page-desktop-2.pdf
     :alt: Selection Page desktop
     :width: 100%

     Selection Page desktop

.. only:: format_latex

  .. figure:: ./images/pdf/selection-page-desktop-3.pdf
     :alt: Selection Page desktop
     :width: 100%

     Selection Page desktop

.. only:: format_latex

  .. figure:: ./images/pdf/selection-page-mobile.pdf
     :alt: Selection Page mobile
     :width: 100%

     Selection Page mobile

Il Verificatore di Attestati Elettronici che implementa la pagina:

- DEVE includere gli elementi propri dell'Identità Visiva del Sistema IT-Wallet, tra cui il Logo affiancandolo al proprio logo secondo le indicazioni fornite nella sezione :ref:`brand-identity:Identità Visiva`.

- DEVE assicurare che i copy presenti nella pagina rispecchino quelli riportati nelle :ref:`official-resources:Risorse Ufficiali`.

- DEVE presentare ogni Soluzione Wallet presente nel Registro del Sistema IT-Wallet attraverso un componente modulare che mostra il logo e il nome per esteso recuperati come descritto in :ref:`wallet-metadata-retrieval:Flusso di Recupero dei Wallet Metadata`.

- Il Verificatore di Attestati Elettronici DEVE presentare le Soluzioni Wallet in un layout dinamico che si adatta al numero di Soluzioni Wallet disponibili. Quando il numero di Soluzioni Wallet è inferiore a 2, la Selection Page DEVE distribuire le Soluzioni Wallet all'interno di un layout a una colonna centrale. Quando il numero di Soluzioni Wallet è pari o superiore a 3, la Selection Page DEVE distribuire le Soluzioni Wallet in una griglia a 2 colonne. In ogni caso DEVE essere garantito un ordinamento casuale.

- DEVE permettere all’Utente di cercare una Soluzione Wallet attraverso una funzionalità di filtro per nome, quando presenti più di 5 Soluzioni Wallet.

- DEVE permettere all'Utente di scoprire, in caso di necessità, quali sono le Soluzioni Wallet presenti nel Registro del Sistema IT-Wallet, predisponendo un rimando al sito ufficiale del Sistema IT-Wallet.

- DEVE includere una Call to Action che permetta all'Utente di interrompere l’operazione e tornare alla pagina precedente (ad esempio la Discovery Page nel caso di un processo di Autenticazione).

Il Verificatore di Attestati Elettronici PUÒ inserire un componente testuale per promuovere la modalità di Autenticazione tramite IT-Wallet, che rimandi al sito ufficiale del Sistema, come rappresentato nelle :ref:`official-resources:Risorse Ufficiali`.

QR Code Page (*solo per modalità cross-device*)
...............................................

La QR Code Page è la pagina su cui atterra l'Utente che ha scelto l'Autenticazione tramite il Sistema IT-Wallet in un flusso cross-device. La pagina invita l'Utente a scansionare il codice QR generato con la propria Istanza del Wallet o con la fotocamera del proprio dispositivo.

Il Verificatore di Attestati Elettronici DEVE implementare la QR Code Page (flusso cross-device) come resa disponibile nelle :ref:`official-resources:Risorse Ufficiali`, personalizzando gli elementi trasversali header e/o subheader con il proprio logo.

.. only:: format_html

  .. figure:: ./images/svg/QR-page.svg
     :alt: QR Code Page
     :width: 100%
     :align: center

     QR Code Page

.. only:: format_latex

  .. figure:: ./images/pdf/QR-page.pdf
     :alt: QR Code Page
     :width: 100%

     QR Code Page

Il Verificatore di Attestati Elettronici che implementa la pagina:

- DEVE includere gli elementi propri dell'Identità Visiva del Sistema IT-Wallet, tra cui il Logo.
- DEVE assicurare che i copy presenti nella pagina rispecchino quelli riportati nelle :ref:`official-resources:Risorse Ufficiali`.
- DEVE includere una Call to Action che, se prevista la scadenza del codice QR, permetta all'Utente di generare un nuovo codice QR.
- DEVE includere una Call to Action che permetta all'Utente di annullare l'operazione e tornare alla Discovery Page.

Inoltre, nel rispetto di [RIF_ACCESSIBILITÁ], relativamente al codice QR, il Verificatore di Attestati Elettronici:

- DEVE rispettare le dimensioni minime raccomandate per garantire una scansione efficace. Una misura di 150x150 pixel è generalmente adeguata, ma per codici con alta densità di dati (e.g. URL lunghi o numerosi caratteri), è consigliabile aumentarla a 300x300 pixel o più.
- DEVE garantire un contrasto minimo tra il codice QR e lo sfondo (la condizione ideale prevede uno sfondo bianco con un codice QR nero).
- DEVE evitare inversioni di colore tra sfondo e codice QR.
- DEVE limitare la presenza a un solo codice QR per pagina.
- DEVE garantire nitidezza e alta qualità.
- DEVE garantire il formato SVG.
- DEVE garantire che non venga parzialmente nascosto da testo o altri elementi.


Thank You Page
..............

La Thank You Page è la pagina sui cui l'Utente atterra una volta concluso il processo di Autenticazione attraverso la propria Istanza del Wallet e ha l'obiettivo di informare l’Utente sull’avvenuta Autenticazione.

Il Verificatore di Attestati Elettronici DEVE implementare la Thank You Page come resa disponibile nelle :ref:`official-resources:Risorse Ufficiali`, personalizzando gli elementi trasversali header e/o subheader con il proprio logo.

.. only:: format_html

  .. figure:: ./images/svg/thank-you-page.svg
     :alt: Thank You Page
     :width: 100%
     :align: center

     Thank You Page

.. only:: format_latex

  .. figure:: ./images/pdf/thank-you-page.pdf
     :alt: Thank You Page
     :width: 100%

     Thank You Page

Il Verificatore di Attestati Elettronici che implementa la pagina:

- DEVE includere gli elementi propri dell'Identità Visiva del Sistema IT-Wallet, tra cui il Logo e un'icona o altro elemento grafico che aiuti a veicolare il messaggio della pagina.
- DEVE assicurare che i copy presenti nella pagina rispecchino quelli riportati nelle :ref:`official-resources:Risorse Ufficiali`.
- DEVE prevedere una Call to Action che inviti l'Utente a proseguire nell'area riservata del Verificatore di Attestati Elettronici.

Error Page
..........

La pagina di errore rappresenta quella tipologia di pagina su cui l'Utente atterra in caso di errori nel corso del flusso di Autenticazione, e ha lo scopo di comunicare all'Utente la natura di tali errori (es. errore tecnico, assenza di rete, malfunzionamento dell'Istanza del Wallet, consenso alla presentazione dei dati negato etc.) e di presentare le azioni che l'Utente può intraprendere. Per approfondimenti sulle casistiche di errore si rimanda alla sezione :ref:`functionalities:Gestione degli errori`.

Il Verificatore di Attestati Elettronici DEVE implementare la Error Page come resa disponibile nelle :ref:`official-resources:Risorse Ufficiali`, personalizzando gli elementi trasversali header e/o subheader con il proprio logo.

.. only:: format_html

  .. figure:: ./images/svg/error-page.svg
     :alt: Error Page
     :width: 100%
     :align: center

     Error Page

.. only:: format_latex

  .. figure:: ./images/pdf/error-page.pdf
     :alt: Error Page
     :width: 100%

     Error Page

Il Verificatore di Attestati Elettronici che implementa la pagina:

- DEVE includere gli elementi propri dell'Identità Visiva del Sistema IT-Wallet, tra cui il Logo e un'icona o altro elemento grafico che aiuti a veicolare la natura dell'errore.
- DEVE assicurare che i copy presenti nella pagina rispecchino quelli riportati nelle :ref:`official-resources:Risorse Ufficiali`.
- DEVE prevedere una o più Call to Action che invitino l'Utente a intraprendere le azioni previste (es. riprova, contatta l'assistenza, etc.).


Loading Page
............

La Loading Page è la pagina che l'Utente vede quando il passaggio tra uno step e il successivo richiede del tempo a backend che equivale a tempo di attesa per l'Utente. Ad esempio tra la presentazione dei propri dati personali sull'IT-Wallet e la verifica degli stessi sulla pagina del servizio del Verificatore di Attestati Elettronici.

Il Verificatore di Attestati Elettronici DEVE implementare la Loading Page come resa disponibile nelle :ref:`official-resources:Risorse Ufficiali`.

.. only:: format_html

  .. figure:: ./images/svg/loading-page.svg
     :alt: Loading Page
     :width: 100%
     :align: center

     Loading Page

.. only:: format_latex

  .. figure:: ./images/pdf/loading-page.pdf
     :alt: Loading Page
     :width: 100%

     Loading Page

Il Verificatore di Attestati Elettronici che implementa la pagina:

- DEVE includere gli elementi propri dell'Identità Visiva del Sistema IT-Wallet, tra cui il Logo e un'icona o altro elemento grafico che aiuti a veicolare la natura dell'operazione.
- DEVE assicurare che i copy presenti nella pagina siano in linea con il tono di voce degli altri asset riportati nelle :ref:`official-resources:Risorse Ufficiali`.


Authentication Button
~~~~~~~~~~~~~~~~~~~~~

L'Authentication Button "Entra con IT-Wallet" funge da :ref:`functionalities:Engagement Button`, fornendo agli Utenti un modo standardizzato per Autenticarsi utilizzando il proprio portafoglio digitale.

I Verificatori di Attestati Elettronici DEVONO rendere disponibile l'Authentication Button all'interno della Discovery Page delle proprie Soluzioni Tecniche per permettere all'Utente di Autenticarsi ai propri servizi tramite un'Istanza del Wallet.

L'Authentication Button è caratterizzato dai seguenti requisiti.

- L'Authentication Button DEVE essere implementato utilizzando esclusivamente quanto reso disponibile nelle :ref:`official-resources:Risorse Ufficiali`. L'Authentication Button NON DEVE essere ricostruito ad hoc.

- L'Authentication Button DEVE essere utilizzato esclusivamente nelle forme, colori e proporzioni stabilite. L'Authentication Button NON DEVE essere alterato, distorto o nascosto.

- L'Authentication Button DEVE adattarsi a tutte le risoluzioni di schermo. L'Authentication Button DEVE essere integrato nella Discovery Page in modo da garantirne i requisiti minimi di usabilità e accessibilità.

- DEVE mantenere una distanza minima da altri elementi (``quiet zone``) di almeno 24px.

- DEVE riportare la dicitura "Entra con IT-Wallet".

- DOVREBBE essere sempre accompagnato da un link esterno (ad es. "Scopri di più") che rimanda al sito ufficiale del Sistema IT-Wallet, indicato nella sezione :ref:`official-resources:Risorse Ufficiali`.

- Gli attori che intendono integrare l'Authentication Button nella propria Soluzione Tecnica DEVONO garantirne la traduzione in altre lingue, almeno quella inglese.

- Qualora lo spazio a disposizione lo consenta, o il contesto lo richieda, l'Authentication Button DOVREBBE essere accompagnato da un testo descrittivo. Il testo è: "IT-Wallet è il sistema italiano di portafogli digitali che ti permette di autenticarti online e di accedere a servizi pubblici e privati in modo sicuro e veloce, utilizzando i dati, i documenti e le qualifiche che puoi ottenere in digitale in uno dei portafogli che ne fanno parte."


Di seguito alcuni esempi non normativi di layout dell'Authentication Button:


.. only:: format_html

  .. figure:: ./images/svg/layout-pulsante-autenticazione.svg
     :alt: Varianti di Authentication Button
     :width: 100%
     :align: center

 Varianti di Authentication Button

.. only:: format_latex

  .. figure:: ./images/pdf/layout-pulsante-autenticazione.pdf
     :alt: Varianti di Authentication Button
     :width: 100%

 Varianti di Authentication Button

Le modalità di integrazione dell'Authentication Button nella Discovery Page possono essere molteplici a seconda del layout della pagina stessa. Di seguito alcuni esempi illustrativi e non esaustivi di Discovery Page, rispettivamente con struttura a griglia, a tab e in lista.

.. only:: format_html

  .. figure:: ./images/svg/discovery-page-layouts.svg
    :alt: Esempi di layout di Discovery Page a griglia, a tab e in lista
     :width: 100%
     :align: center

    Esempi di layout di Discovery Page a griglia, a tab e in lista

.. only:: format_latex

  .. figure:: ./images/pdf/discovery-page-layouts.pdf
    :alt: Esempi di layout di Discovery Page a griglia, a tab e in lista
     :width: 100%

    Esempi di layout di Discovery Page a griglia, a tab e in lista

Per maggiori dettagli sull'utilizzo dell'Authentication Button vedi la sezione :ref:`functionalities:Autenticazione`.

Authentication Button "Entra con IT-Wallet" - codice html
.........................................................

Il pulsante è disponibile in tre varianti di dimensione (S - default / M / L ) come da Design System .Italia, ed in formato "get" (chiamata ad una pagina esterna) e "post" (form interna al pulsante). Oltre alle varianti di dimensione, sono previste due varianti di pulsante a larghezza fissa utilizzabili in situazioni in cui è preferibile mantenere coerenza con altri pulsanti simili:

- la versione giustificata (con icona a sinistra e testo centrato).
- la versione centrata (con icona e testo centrati).

La Risorsa Ufficiale dell'Authentication button html è disponibile nella sezione :ref:`official-resources:Risorse Ufficiali` di queste Specifiche Tecniche.

Authentication Button "Entra con IT-Wallet" - svg
.................................................

Per approfondimenti sull'Authentication button consultare il Brand Manual, indicato nella sezione :ref:`official-resources:Risorse Ufficiali`. La Risorsa Ufficiale dell'Authentication button è disponibile nella sezione :ref:`official-resources:Risorse Ufficiali` di queste Specifiche Tecniche.

.. only:: format_html

  .. figure:: ../../official_resources/Authentication-button-ITA_size_variants.svg
     :alt: Authentication button nelle varianti di dimensione (S, M, L)
     :width: 100%
     :align: center

     Authentication button nelle varianti di dimensione (S, M, L)

.. only:: format_latex

  .. figure:: ./images/pdf/Authentication-button.pdf
     :alt: Authentication Button nelle varianti di dimensione (S, M, L)
     :width: 100%

     Authentication button in nelle varianti di dimensione (S, M, L)


.. only:: format_html

  .. figure:: ../../official_resources/IT-Wallet-Authentication-Button/ITA/IT-Wallet-Authentication-Button-ITA-Fixed-Justified.svg
     :alt: Authentication button giustificato, a larghezza fissa
     :width: 100%
     :align: center

     Authentication button giustificato, a larghezza fissa

.. only:: format_latex

  .. figure:: ./images/pdf/Authentication-Button-ITA-Fixed-Justified.pdf
     :alt: Authentication Button giustificato, a larghezza fissa
     :width: 100%

     Authentication button giustificato, a larghezza fissa


.. only:: format_html

  .. figure:: ../../official_resources/IT-Wallet-Authentication-Button/ITA/IT-Wallet-Authentication-Button-ITA-Fixed-Centered.svg
     :alt: Authentication button centrato, a larghezza fissa
     :width: 100%
     :align: center

     Authentication button centrato, a larghezza fissa

.. only:: format_latex

  .. figure:: ./images/pdf/Authentication-Button-ITA-Fixed-Centered.pdf
     :alt: Authentication Button centrato, a larghezza fissa
     :width: 100%

     Authentication button centrato, a larghezza fissa


Gestione degli Attestati Elettronici
------------------------------------

Il Fornitore di Wallet, attraverso la propria Soluzione Wallet, e il PID Provider o il Fornitore di Attestati Elettronici di Attributi, attraverso Touchpoint dedicati, DEVONO dare all'Utente la possibilità di gestire in ogni momento i propri Attestati Elettronici.

In questa sezione sono illustrate tre diverse categorie di requisiti per la gestione del ciclo di vita di ogni Attestato Elettronico e nello specifico per la gestione:

- **del suo stato**: per consentire all'Utente di appurare la condizione di validità o invalidità di un Attestato Elettronico.
- **dei suoi utilizzi**: per consentire all'Utente di visualizzare e gestire lo storico delle transazioni effettuate utilizzando un Attestato Elettronico.
- **dei suoi dati**: per consentire all'Utente di archiviare e ripristinare ogni Attestato Elettronico di Attributi, e di migrare verso una Soluzione Wallet diversa, in linea col principio di *data portability*. Vedere :ref:`backup-restore:Backup e Ripristino`.

Di seguito i principali aspetti che impattano e determinano l'Esperienza Utente nell'ambito della gestione degli Attestati Elettronici per mezzo di un'Istanza del Wallet e i requisiti funzionali riferiti a ciascuna categoria.

Stato degli Attestati Elettronici
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Per garantire l'affidabilità e promuovere il corretto utilizzo della propria Soluzione Wallet, il Fornitore di Wallet DEVE dare all'Utente visibilità dello stato degli Attestati Elettronici ottenuti nella propria Istanza del Wallet. Il Fornitore di Wallet usa le informazioni ricevute dal Fornitore di Attestati Elettronici che ne gestisce il ciclo di vita.

Gli stati ammissibili per un Attestato Elettronico sono i seguenti:

- **Valido** (``valid``): l’EAA risulta emesso senza alcuna evidenza di criticità o problematiche. In questo caso, l’Istanza del Wallet DEVE garantire all’Utente piene funzionalità a livello di presentazione, sia in prossimità che in remoto.

- **Sospeso** (``suspended``): l’EAA risulta temporaneamente non valido, in una condizione di reversibilità (es. patente di guida sospesa). In questo caso, l’Istanza del Wallet:

  - DEVE darne all’Utente adeguata evidenza.
  - DEVE invitare l’Utente ad attendere che l’EAA torni automaticamente in stato valido alla fine del periodo di sospensione.
  - DEVE garantire all’Utente la funzionalità di presentazione, sia in prossimità che in remoto. Conseguentemente, l’Istanza di Relying Party DEVE adeguatamente informare il Verificatore circa lo specifico stato dell’EAA.

- **Da aggiornare** (``update`` o ``attribute_update``): l’EAA risulta non valido in quanto una o più delle sue informazioni, a livello di metadata o di Attributi, è obsoleta. In questo caso, l’Istanza del Wallet:

  - Qualora ad essere obsoleto sia uno o più dei metadata dell’EAA:

    - DOVREBBE recepire in automatico l’aggiornamento dell’EAA gestito dal Fornitore di Attestati Elettronici senza informare e richiedere azioni da parte dell’Utente.

  - Qualora ad essere obsoleto sia uno o più degli Attributi dell’EAA:

    - DEVE darne all’Utente adeguata evidenza.
    - DEVE invitare l’Utente ad aggiornare l’EAA attraverso un nuovo processo di emissione.
    - DEVE garantire all’Utente la funzionalità di presentazione, sia in prossimità che in remoto. Conseguentemente, l’Istanza di Relying Party DEVE adeguatamente informare il Verificatore circa lo specifico stato dell’EAA.

- **Non valido** (``invalid``): l’EAA risulta non valido, in una condizione di irreversibilità (es. patente di guida revocata). In questo caso, l’Istanza del Wallet:

  - DEVE darne all’Utente adeguata evidenza.
  - DEVE invitare l’Utente ad aggiornare o eliminare l’EAA a seconda che sia o meno titolato a riottenerlo e, quindi, ad usarlo ancora (es. patente di guida rinnovata – e quindi riottenibile sotto forma di EAA - oppure prescrizione medica utilizzata – e quindi non più riottenibile sotto forma di EAA).
  - DEVE garantire all’Utente la funzionalità di presentazione, sia in prossimità che in remoto. Conseguentemente, l’Istanza di Relying Party DEVE adeguatamente informare il Verificatore circa lo specifico stato dell’EAA.

Oltre agli stati sopra elencati, è bene specificare che un EAA è soggetto a scadenza. Si distinguono due tipologie di scadenza:

- **La scadenza amministrativa**: caratterizza alcuni EAA ed è fornita dalla Fonte Autentica tra gli Attributi dell’EAA stesso (es. data di scadenza della patente di guida).
- **La scadenza tecnica**: caratterizza tutti gli EAA ed è definita dalla Fonte Autentica in sinergia con il Fornitore di Attestati Elettronici con l’obiettivo di mitigare i rischi di sicurezza. Tale scadenza è generalmente fissata a 1 anno o comunque a un periodo inferiore o uguale alla data di scadenza amministrativa.

Di conseguenza, l’EAA assume i seguenti ulteriori stati:

- **In scadenza**: l’EAA risulta valido ma vicino alla data di scadenza amministrativa, se resa disponibile dalla Fonte Autentica, oppure alla data di scadenza tecnica. In questo caso, l’Istanza del Wallet:

  - Qualora ad essere vicina sia la data di scadenza amministrativa (es. mancano 30 giorni):

    - DOVREBBE darne all’Utente adeguata evidenza.
    - DOVREBBE invitare l’Utente a compiere eventuali azioni necessarie per poter riottenere l’EAA aggiornato (es. rinnovare la patente di guida presso gli uffici competenti).
    - DEVE garantire all’Utente la funzionalità di presentazione, sia in prossimità che in remoto.

  - Qualora ad essere vicina sia la data di scadenza tecnica (es. mancano 7 giorni):

    - DOVREBBE innescare in automatico l’aggiornamento dell’EAA gestito dal Fornitore di Attestati Elettronici senza richiedere azioni da parte dell’Utente.

    - Se l’aggiornamento automatico va a buon fine e restituisce l’EAA aggiornato:

     - DEVE sostituirlo al precedente senza generare duplicazioni inattese, disservizi o notifiche all’Utente.

    - Se l’aggiornamento automatico va a buon fine ma non restituisce alcun EAA:

     - DEVE adeguatamente informare l’Utente circa la potenziale perdita di titolarità nei confronti dell’EAA stesso.
     - DEVE invitare l’Utente ad aggiornare o eliminare l’EAA a seconda che sia o meno titolato a riottenerlo e, quindi, ad usarlo ancora (es. patente di guida rinnovata – e quindi riottenibile sotto forma di EAA - oppure prescrizione medica utilizzata – e quindi non più riottenibile sotto forma di EAA).
     - DEVE garantire all’Utente la funzionalità di presentazione, sia in prossimità che in remoto. Conseguentemente, l’Istanza di Relying Party DEVE adeguatamente informare il Verificatore circa lo specifico stato dell’EAA.

    - Se l’aggiornamento automatico non dovesse andare a buon fine per indisponibilità del servizio o altri errori tecnici:

     - DOVREBBE effettuare almeno un nuovo tentativo di aggiornamento prima che l’EAA superi la data di scadenza tecnica.

- **Scaduto**: l’EAA risulta valido ma ha superato la data di scadenza amministrativa, se resa disponibile dalla Fonte Autentica, oppure ha superato la data di scadenza tecnica. In questo caso, l’Istanza del Wallet:

  - Qualora sia stata superata la data di scadenza amministrativa:

    - DEVE darne all’Utente adeguata evidenza.
    - DEVE invitare l’Utente a compiere eventuali azioni necessarie per riottenere l’EAA aggiornato (es. rinnovare la patente presso gli uffici competenti).
    - DEVE garantire all’Utente la funzionalità di presentazione, sia in prossimità che in remoto. Conseguentemente, l’Istanza di Relying Party DEVE adeguatamente informare il Verificatore circa lo specifico stato dell’EAA.

  - Qualora sia stata superata la data di scadenza tecnica (aggiornamento automatico non effettuato o fallito):

    - DEVE darne all’Utente adeguata evidenza, distinguendo il caso specifico da quello di un’eventuale scadenza amministrativa.
    - DEVE invitare l’Utente ad aggiornare l’EAA, ossia ad intraprendere un flusso di riemissione dell’EAA stesso.
    - DEVE consentire all’Utente la funzionalità di presentazione, sia in prossimità che in remoto. Conseguentemente, l’Istanza di Relying Party DEVE adeguatamente informare il Verificatore circa lo specifico stato dell’EAA.

Di seguito i requisiti funzionali a supporto dell'Esperienza Utente relativi all’aggiornamento dell'Attestato Elettronico che il Fornitore di Attestati Elettronici DEVE garantire attraverso la Soluzione Wallet:

- L'Utente visualizza nella Vista in Anteprima dell’Attestato che il suo stato è diverso da valido.
- L'Utente visualizza nella Vista di Dettaglio un messaggio che lo informa del nuovo stato dell’Attestato e PUÒ scoprire maggiori informazioni.
- L’Utente visualizza eventuali informazioni aggiuntive sui requisiti e/o limitazioni relative allo stato dell’Attestato Elettronico di Attributi e PUÒ chiudere il messaggio oppure procedere con un eventuale azione richiesta dal Fornitore di Attestati Elettronici.
- L'Utente visualizza all'interno della Vista di Dettaglio apposite Call To Action per eliminare l'Attestato Elettronico o aggiornarlo se in stato non più valido.

Il flusso è rappresentato di seguito con wireframe esemplificativi.

.. only:: format_html

  .. figure:: ./images/svg/Aggiornamento-EAA.svg
     :alt: Esempio di Esperienza Utente nell'Aggiornamento di un Attestato Elettronico
     :width: 100%

     Esempio di Esperienza Utente nell'Aggiornamento di un Attestato Elettronico.

.. only:: format_latex

  .. figure:: ./images/pdf/A4-Aggiornamento-EAA.pdf
    :alt: Esempio di Esperienza Utente nell'Aggiornamento di un Attestato Elettronico
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nell'Aggiornamento di un Attestato Elettronico


Revoca degli Attestati Elettronici
""""""""""""""""""""""""""""""""""

La revoca si configura come quel meccanismo che determina il passaggio di un Attestato Elettronico da uno stato valido a uno stato non valido. La revoca può avvenire in modalità attiva o passiva:

- **Revoca attiva**: ovvero la revoca di un Attestato Elettronico su richiesta dell'Utente. Tale processo comporta la sola revoca dell'Attestato Elettronico e non del corrispettivo documento fisico, se esistente. Di seguito un elenco esemplificativo di scenari in cui il Fornitore di Wallet DEVE dare possibilità all'Utente di richiedere la revoca di un Attestato Elettronico:

   - l'Utente decide di non voler più possedere uno specifico Attestato Elettronico.
   - l'Utente decide di disattivare la propria Istanza del Wallet e, di conseguenza, tutti gli Attestati Elettronici precedentemente ottenuti.
   - l'Utente non è più in possesso del dispositivo su cui è installata la propria Istanza del Wallet a causa di uno smarrimento o un furto.

- **Revoca passiva**: ovvero la revoca di un Attestato Elettronico gestita dal relativo Fornitore di Attestati Elettronici per conto della Fonte Autentica. In questo caso l'Istanza del Wallet DEVE informare l'Utente del cambiamento di stato dell'Attestato Elettronico. In aggiunta, il Fornitore di Attestati Elettronici PUÒ informare l'Utente attraverso altri Touchpoint. Di seguito un elenco esemplificativo di scenari che porterebbero alla revoca di un Attestato Elettronico:

   - il documento fisico corrispondente all'Attestato Elettronico è stato dichiarato smarrito o danneggiato da parte dell'Utente tramite apposito canale/ Touchpoint.
   - il documento fisico corrispondente all'Attestato Elettronico è stato revocato dalle autorità competenti.
   - non sussistono più i requisiti minimi di sicurezza e/o affidabilità di una o più delle parti coinvolte.
   - il dispositivo dell'Utente non soddisfa più i requisiti minimi di sicurezza (dispositivo rootato o jailbroken).

Di seguito i requisiti di Esperienza Utente che il Wallet Provider DEVE garantire attraverso la propria Soluzione Wallet:
- l'Utente apre la Vista di Dettaglio dell’Attestato Elettronico che vuole revocare.
- l'Utente seleziona la Call to Action per la revoca dell’Attestato Elettronico.
- l'Utente prende visione di tutte le informazioni rilevanti l’azione in corso e dà il proprio consenso per proseguire oppure lo nega per annullare l'operazione.
- l’Utente visualizza l'esito positivo della revoca avvenuta.

Il flusso è rappresentato di seguito con wireframe esemplificativi.

.. only:: format_html

  .. figure:: ./images/svg/Revoca-EAA-da-wallet-1.svg
     :alt: Esempio di Esperienza Utente nella Revoca di un Attestato Elettronico
     :width: 100%
     :align: center

     Esempio di Esperienza Utente nella Revoca di un Attestato Elettronico

     Esempio di Esperienza Utente nella Revoca di un Attestato Elettronico.


.. only:: format_latex

  .. figure:: ./images/pdf/A4-Revoca-EAA-da-wallet-1.pdf
    :alt: Esempio di Esperienza Utente nella Revoca di un Attestato Elettronico da Wallet
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nella Revoca di un Attestato Elettronico da Wallet

Registrazione delle Transazioni
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
Per garantire i principi di visibilità e trasparenza, il Fornitore di Wallet DEVE mettere a disposizione, nell’Istanza del Wallet, una dashboard intuitiva. La dashboard consente all’Utente di visualizzare lo storico delle transazioni effettuate tramite la propria Istanza del Wallet (ad esempio, emissione o presentazione di Attestati Elettronici). In particolare, la dashboard DEVE soddisfare i seguenti requisiti.

- fornire una panoramica di tutte le transazioni registrate e consentire all’Utente di accedere a viste di dettaglio delle singole transazioni.
- consentire all’Utente, qualora una transazione coinvolga una Relying Party, di avviare facilmente una richiesta di cancellazione dei dati verso la relativa Relying Party (utilizzando le informazioni di contatto registrate).
- supportare l’esportazione di uno o più record di transazione in un file.
- consentire all’Utente di cancellare uno o più record di transazione, previa adeguata informativa.

Archiviazione e ripristino degli Attestati Elettronici di Attributi
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Con l'obiettivo di garantire il principio di data portability, la Soluzione Wallet DEVE garantire all'Utente l'accesso alle seguenti funzionalità.

- richiedere l'archiviazione, quindi il salvataggio, degli Attestati Elettronici di Attributi ottenuti su una specifica Istanza del Wallet, come specificato in :ref:`backup-restore:Flusso di Backup`
- richiedere il ripristino dei propri Attestati Elettronici di Attributi su un'altra Istanza del Wallet, come specificato in :ref:`backup-restore:Flusso di ripristino per Credenziale con associazione al dispositivo`
- richiedere la migrazione verso una Soluzione Wallet diversa tramite l'oggetto di migrazione specificato in :ref:`backup-restore:Migrazione verso una Soluzione Wallet diversa`.

Disattivazione dell'Istanza del Wallet
--------------------------------------

La disattivazione dell'Istanza del Wallet è la funzionalità che rende l'Istanza del Wallet disattiva e quindi non più operativa. La disattivazione dell'Istanza del Wallet può essere scatenata da attori differenti a seconda delle circostanze, in particolare:

- da parte dell'Utente nel caso in cui, ad esempio:

   - il dispositivo sia stato smarrito o rubato.
   - il dispositivo risulti compromesso.
   - il dispositivo sia stato resettato alle impostazioni di fabbrica.

- da parte di un ente terzo titolato nel caso in cui, ad esempio:

   - la Soluzione Wallet non rispetti più i requisiti minimi di sicurezza.

Il Fornitore di Wallet DEVE, quindi, garantire all'Utente la possibilità di disattivare volontariamente la propria Istanza del Wallet tramite:

- l'Istanza del Wallet stessa.
- un Touchpoint (e.g. un sito web) fornito dal Fornitore di Wallet.
- l'app store del proprio dispositivo, disinstallando l'Istanza del Wallet.

Di seguito i requisiti funzionali a supporto dell'Esperienza Utente relativi alla disattivazione dell'Istanza del Wallet. Il Fornitore di Wallet DEVE garantire questi requisiti attraverso la propria Soluzione Wallet.

- l'Utente accede alla propria Istanza del Wallet utilizzando la modalità di sblocco precedentemente impostata oppure si Autentica presso il Touchpoint reso disponibile dal Fornitore di Wallet.
- l'Utente seleziona la funzionalità di disattivazione dell'Istanza del Wallet.
- l'Utente viene informato che la disattivazione dell'Istanza del Wallet renderà non più utilizzabili gli Attestati Elettronici precedentemente ottenuti.
- l'Utente conferma l'azione per procedere con la disattivazione oppure annulla l'operazione.
- l'Utente visualizza l'esito positivo della disattivazione avvenuta.
- l'Utente, in caso di nuovo accesso, prende visione del fatto che l'Istanza del Wallet è disattiva.

L'Utente ha la possibilità di riattivare l'Istanza del Wallet riscaricando l'app dall'app store, in caso di cancellazione, e/o ripercorrendo il processo di attivazione. Per approfondimenti si rimanda alla sezione :ref:`functionalities:Attivazione dell'Istanza del Wallet`.

Una volta riattivata l'Istanza del Wallet, gli Attestati Elettronici di Attributi potranno essere ri-ottenuti avviando nuovamente il processo di ottenimento o di ripristino. Per approfondimenti si rimanda rispettivamente alle sezioni :ref:`functionalities:Ottenimento degli Attestati Elettronici di Attributi` e :ref:`functionalities:Archiviazione e ripristino degli Attestati Elettronici di Attributi`.

In caso di errori nell'utilizzo dell'Istanza del Wallet, il Fornitore di Wallet DEVE garantire all'Utente la visualizzazione di messaggi coerenti che lo informino e guidino alla loro risoluzione. Per approfondimenti si rimanda alla sezione :ref:`functionalities:Gestione degli errori`.


Il flusso è rappresentato di seguito con wireframe esemplificativi.

.. only:: format_html

  .. figure:: ./images/svg/Disattivazione-wallet.svg
     :alt: Esempio di Esperienza Utente nella Disattivazione di un'Istanza del Wallet
     :width: 100%

     Esempio di Esperienza Utente nella Disattivazione di un'Istanza del Wallet


.. only:: format_latex

  .. figure:: ./images/pdf/A4-Disattivazione-wallet.pdf
    :alt: Esempio di Esperienza Utente nella Disattivazione di un'Istanza del Wallet
    :width: 100%
    :align: center

    Esempio di Esperienza Utente nella Disattivazione di un'Istanza del Wallet

Gestione degli errori
---------------------

Il Sistema IT-Wallet prevede l'interazione di una molteplicità di servizi erogati da diversi attori. Un modello di gestione degli errori efficace migliora la percezione e il senso di affidabilità dell'intero ecosistema. Il modello permette all'Utente di sentirsi guidato nell'interazione con le diverse Soluzioni Tecniche e nella gestione consapevole di eventuali criticità durante la fruizione del servizio.

Una comunicazione efficace in caso di errore determina un vantaggio anche per gli attori coinvolti, in quanto concorre alla riduzione delle richieste di assistenza e, quindi, alla minimizzazione dell'impatto sui sistemi.

Ciascun Attore Primario DEVE implementare una corretta gestione degli errori, in conformità alle attuali Specifiche Tecniche, al fine di comunicarli, direttamente o indirettamente, all'Utente e tramite l'Istanza del Wallet. Gli errori possono essere declinati, sulla base della loro natura, come segue:

- **la fase dell'Esperienza Utente** in cui l'errore può verificarsi: attivazione o disattivazione dell'Istanza del Wallet, ottenimento, presentazione o gestione degli Attestati Elettronici.
- **la tipologia di errore**: di sistema, di comunicazione tra attori, etc..
- **l'attore responsabile dell'errore**: Fornitore di Wallet, PID Provider, Fornitore di Attestati Elettronici di Attributi, Fonte Autentica.
- **la modalità di restituzione dell'errore**: messaggio in pagina, banner, toast message, etc..
- **le azioni suggerite all'Utente per risolvere l'errore**: suggerimento di attesa, richiesta di effettuare un nuovo tentativo, rimando alle domande frequenti e/o al servizio di assistenza, etc..
- **le modalità di presa in carico dell'errore**: apertura di una richiesta di assistenza tramite l'Istanza del Wallet, rimando ad altri canali di approfondimento, etc. per approfondimenti si rimanda alla sezione :ref:`functionalities:Assistenza Utente`.

Di seguito, una lista non esaustiva delle principali casistiche di errore, con riferimento all'attore responsabile della loro gestione, per ciascuna fase dell'Esperienza Utente. La lista dettagliata degli errori da gestire per ogni endpoint di interazione con l'Utente è disponibile nelle sottosezioni dedicate agli errori all'interno di :ref:`endpoints:Endpoints`.

Errori di Attivazione dell'Istanza del Wallet
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. list-table::
  :widths: 80 20
  :header-rows: 1

  * - Tipologia di errore
    - Attore responsabile
  * - Il dispositivo non supporta la Soluzione Wallet (e.g. assenza dei requisiti minimi di sicurezza o tecnologici)
    - Fornitore di Wallet
  * - I servizi del Fornitore di Wallet non rispondono (e.g. errori tecnici o assenza connessione)
    - Fornitore di Wallet
  * - I servizi del PID Provider o del fornitore dell'IT-Wallet ID non rispondono (e.g. errori tecnici)
    - PID Provider o fornitore dell'IT-Wallet ID
  * - Il processo di Autenticazione sul servizio del Gestore di Identità Digitale non è andato a buon fine (e.g. errori tecnici, identità non riconosciuta, etc.)
    - Gestore di Identità Digitale

.. note::
   Quando la verifica del documento elettronico viene eseguita in aggiunta all'autenticazione del Gestore di Identità Digitale, possono verificarsi scenari di errore aggiuntivi. Per codici di errore dettagliati e procedure di gestione, vedere :ref:`credential-issuance-l2plus:Gestione Errori`.

Errori di ottenimento degli Attestati Elettronici di Attributi
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. list-table::
  :widths: 80 20
  :header-rows: 1

  * - Tipologia di errore
    - Attore responsabile
  * - L'Istanza del Wallet e/o il PID / IT-Wallet ID non risultano validi
    - Fornitore di Wallet
  * - Il servizio di ottenimento di un Attestato Elettronico di Attributi non è disponibile (e.g. errori tecnici)
    - Fornitore di Attestati Elettronici di Attributi, Fonte Autentica
  * - L'Utente non riesce ad ottenere nella propria Istanza del Wallet un certo Attestato Elettronico di Attributi (e.g. assenza di titolarità, versione fisica non valida o scaduta, etc.)
    - Fonte Autentica
  * - Il servizio di ottenimento di un Attestato Elettronico di Attributi non può essere elaborato entro l'intervallo di tempo definito
    - Fornitore di Attestati Elettronici di Attributi
  * - Il servizio di ottenimento di un Attestato Elettronico di Attributi non può essere completato in modo sincrono. All'Utente è richiesto di attendere finché l'Attestato non diventa disponibile (flusso differito)
    - Fornitore di Attestati Elettronici di Attributi, Fonte Autentica
  * - Il servizio di ottenimento di un Attestato Elettronico di Attributi non può essere elaborato poiché la richiesta supera il limite consentito (e.g. più Attestati richiesti contemporaneamente)
    - Fornitore di Attestati Elettronici di Attributi

Errori di presentazione degli Attestati Elettronici
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. list-table::
  :widths: 80 20
  :header-rows: 1

  * - Tipologia di errore
    - Attore responsabile
  * - L'Utente non possiede all'interno della propria Istanza del Wallet gli Attributi contenuti in uno o più Attestati Elettronici richiesti per la fruizione di un determinato servizio
    - Fornitore di Wallet
  * - I servizi del Fornitore di Wallet e/o del Verificatore di Attestati Elettronici non rispondono (e.g. errori tecnici o assenza connessione)
    - Fornitore di Wallet, Verificatore di Attestati Elettronici

Errori di gestione degli Attestati Elettronici
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. list-table::
  :widths: 80 20
  :header-rows: 1

  * - Tipologia di errore
    - Attore responsabile
  * - Il servizio di revoca / archiviazione/ ripristino di un Attestato Elettronico di Attributi non è disponibile (e.g. errori tecnici)
    - Fornitore di Attestati Elettronici di Attributi
  * - Il servizio di revoca del PID non è disponibile (e.g. errori tecnici)
    - PID Provider
  * - Il servizio di cancellazione delle informazioni inviate a una Relying Party non è disponibile (e.g. errori tecnici)
    - Relying Party

Errori di disattivazione dell'Istanza del Wallet
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. list-table::
  :widths: 80 20
  :header-rows: 1

  * - Tipologia di errore
    - Attore responsabile
  * - Il servizio di disattivazione dell'Istanza del Wallet non è disponibile (e.g. errori tecnici)
    - Fornitore di Wallet

Oltre alla gestione degli errori, DEVE essere garantita da parte di tutti gli Attori Primari anche la gestione di esiti negativi dovuti alla volontà dell'Utente di abbandonare o annullare un flusso (es. attivazione, ottenimento, presentazione, etc.). In questi casi gli Attori Primari DEVONO prevedere un feedback che dia conferma all'Utente della scelta intrapresa. Il feedback PUÒ includere una Call to Action per proseguire.

Assistenza Utente
-----------------

Per un'efficace gestione degli errori e di eventuali altre problematiche, gli Attori Primari DEVONO garantire un'adeguata assistenza all'Utente. Gli Attori Primari strutturano un modello di assistenza semplice ed efficace basato sui seguenti principi.

- **Risoluzione autonoma**: permettere all'Utente di consultare domande frequenti (FAQ) sui contenuti e sulle funzionalità dell'Istanza del Wallet, al fine di risolvere eventuali casistiche di errore o problematiche in maniera autonoma.

- **Apertura guidata di una segnalazione**: guidare l'Utente all'eventuale apertura di una segnalazione, in modo da circoscrivere la problematica e facilitare la sua gestione.

- **Collaborazione tra attori**: rendere possibile un adeguato coordinamento tra tutti gli attori coinvolti (Fornitore di Wallet, Fornitore di Attestati Elettronici di Attributi, PID Provider e Fonte Autentica) in base al proprio ruolo e alle modalità operative specifiche.

- **Comunicazione efficiente**: garantire all'Utente la possibilità di monitorare lo stato aggiornato della propria richiesta durante tutte le fasi di lavorazione, attraverso una comunicazione chiara, continua e coordinata.

Per applicare queste buone pratiche, gli attori coinvolti DOVREBBERO implementare i seguenti livelli di assistenza gerarchici:

	1. **I Livello – Gestione autonoma**: il Fornitore di Wallet DOVREBBE permettere all'Utente di disporre di una sezione di domande frequenti (FAQ) all'interno della propria Istanza del Wallet per chiarire dubbi e risolvere in autonomia alcune problematiche. Ogni attore DOVREBBE formulare delle domande frequenti e relative risposte specifiche rispetto a dati e funzionalità messe a disposizione al Fornitore di Wallet o nei propri Touchpoint. Per alcune casistiche di errore, il Fornitore di Wallet DOVREBBE rendere direttamente disponibile il canale di assistenza di un altro attore, per facilitare una gestione tempestiva ed evitare l'apertura di una richiesta di assistenza nell'Istanza del Wallet.

	2. **II Livello – Richiesta di assistenza al Fornitore di Wallet**: se il I livello non fosse sufficiente, il Fornitore di Wallet DOVREBBE permettere all'Utente di aprire una o più richieste di assistenza, effettuare una diagnosi e procedere alla risoluzione della problematica, se di sua competenza. Tali richieste DOVREBBERO essere gestite tramite l'Istanza del Wallet o altri Touchpoint del Fornitore di Wallet.

	3. **III Livello – Inoltro della richiesta all'attore responsabile della problematica**: se il II livello non fosse sufficiente, il Fornitore di Wallet DOVREBBE garantire che la richiesta sia inoltrata all'attore responsabile (Fornitore di Attestati Elettronici di Attributi, PID Provider o Fonte Autentica). L'attore responsabile si fa carico della risoluzione della problematica e comunica l'esito all'Utente.

Di seguito i requisiti di Esperienza Utente che il Fornitore di Wallet DEVE garantire attraverso la propria Soluzione Wallet:

- l'Utente ha accesso a modalità di assistenza in ogni momento dell'Esperienza Utente, attraverso una chiara indicazione del punto di accesso.
- l'Utente ha la possibilità di aprire una richiesta di assistenza tramite la propria Istanza del Wallet o altri Touchpoint messi a disposizione dal Fornitore di Wallet.
- nel caso di apertura di una richiesta di assistenza, l'Utente riceve conferma tempestiva dell'avvenuta presa in carico.
- l'Utente è informato preventivamente nel caso in cui sia necessario condividere i propri dati con soggetti terzi.
- l'Utente è informato nei casi in cui la richiesta di assistenza debba essere gestita al di fuori della propria Istanza del Wallet, quindi su canali terzi.
- l'Utente monitora l'esito della richiesta in ogni momento attraverso funzionalità che DEVONO essere messe a disposizione dagli attori che hanno preso in carico la richiesta.

Feedback Utente
---------------

La raccolta dei feedback degli Utenti permette di monitorare l'Esperienza Utente, identificare le aree per una possibile ottimizzazione e misurare l'efficacia del servizio in maniera continuativa. Ogni Fornitore di Wallet DOVREBBE predisporre un sistema strutturato di raccolta feedback, per monitorare e migliorare l'Esperienza Utente.

Tale sistema di feedback POTREBBE essere alimentato da due diverse tipologie di raccolta feedback:

- **feedback transazionali** (Customer Effort Score, Customer Satisfaction): raccolta contestuale ad azioni specifiche, come l'aggiunta di un Attestato Elettronico o il completamento di un'operazione di presentazione e verifica.
- **feedback relazionali** (Net Promoter Score): raccolta non contestuale ad azioni specifiche, per la misurazione della percezione generale dell'Utente, in termini di soddisfazione, fedeltà e possibile raccomandazione ad Utenti terzi.

Di seguito, le indicazioni proposte per l'implementazione di tali tipologie di feedback:

Raccolta di feedback transazionale
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

- **Customer Effort Score (CES)**: per misurare la facilità di utilizzo delle funzionalità POSSONO essere predisposti questionari. I questionari possono usare componenti quali modali o pop-up nell'Istanza del Wallet, al termine di azioni specifiche o di processi specifici, ad esempio i seguenti.

   - a conclusione del processo di ottenimento di un Attestato Elettronico.
   - a conclusione del processo di Autenticazione, se positivo.
   - a conclusione del processo di presentazione, in particolare a conclusione della prima occasione di presentazione e non più di una volta ogni 6 mesi.
   - a conclusione dei processi di revoca e disattivazione, per approfondirne le motivazioni.

- **Customer Satisfaction Survey (CSAT)**: per misurare la soddisfazione generale dell'Utente dopo un periodo prolungato di utilizzo dell'Istanza del Wallet POSSONO essere predisposti questionari, ad esempio tramite componenti quali modali o pop-up nell'Istanza del Wallet. Si consiglia di utilizzare il CSAT ad intervalli non inferiori a sei mesi e come alternativa al CES, per evitare di somministrare questionari con troppa frequenza.

Raccolta di feedback relazionale
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

- **Net Promoter Score (NPS)**: per misurare la fedeltà dell'Utente e la probabilità di raccomandazione ad Utenti terzi, si PUÒ richiedere di esprimere una valutazione una o due volte l'anno attraverso lo stesso canale di erogazione del servizio (e.g. l'Istanza del Wallet) o canali esterni, quali e-mail o SMS, e comunque in linea con la strategia di raccolta feedback adottata.


