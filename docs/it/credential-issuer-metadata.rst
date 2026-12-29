.. include:: ../common/common_definitions.rst
.. Incluso tramite credential-issuer-solution.rst al livello di titolo '-' (livello 1).


Metadata del Fornitore di Attestati Elettronici
-----------------------------------------------

Metadata per oauth_authorization_server
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

I Metadata *oauth_authorization_server* DEVONO contenere i seguenti parametri.

.. list-table::
  :class: longtable
  :widths: 20 60
  :header-rows: 1

  * - **Claim**
    - **Descrizione**
  * - **issuer**
    - DEVE contenere un URL HTTPS che identifica in modo univoco il Fornitore di Attestati Elettronici.
  * - **pushed_authorization_request_endpoint**
    - L'URL dell'endpoint della *Pushed Authorization Request* dove un'Istanza del Wallet DEVE inviare una *authorization request* per ottenere un valore *request_uri*, che può quindi essere utilizzato all'*authorization endpoint*. Vedi :rfc:`9126#as_metadata`.
  * - **authorization_endpoint**
    - URL dell'*authorization endpoint* dell'*authorization server*. Vedi :rfc:`8414#section-2`.
  * - **token_endpoint**
    - URL del *token endpoint* dell'*authorization server*. Vedi :rfc:`8414#section-2`.
  * - **client_registration_types_supported**
    - Array che specifica i *registration types* supportati. L'*authorization server* DEVE supportare *automatic*. Vedi `OID-FED`_ Sezione 5.1.3.
  * - **code_challenge_methods_supported**
    - Array JSON contenente un elenco di metodi di *code challenge* previsti da Proof Key for Code Exchange (PKCE) :rfc:`7636` e supportati dall'*authorization server*. L'*authorization server* DEVE supportare *S256*.
  * - **acr_values_supported**
    - Vedi la Sezione 3 di [`OpenID Connect Discovery 1.0`_]. I valori supportati sono:

      - `https://{Trust Anchor Domain}/loa/low`
      - `https://{Trust Anchor Domain}/loa/substantial`
      - `https://{Trust Anchor Domain}/loa/high`
  * - **scopes_supported**
    - Array JSON contenente un elenco dei valori *scope* supportati. Vedi :rfc:`8414#section-2`.
  * - **response_types_supported**
    - Array JSON contenente un elenco dei valori "*response_type*" supportati, come specificato in :rfc:`8414`. Il valore supportato DEVE essere *code*.
  * - **authorization_signing_alg_values_supported**
    - Array JSON contenente un elenco degli algoritmi di firma supportati :rfc:`7515` (valori *alg*). I valori DEVONO essere impostati secondo la Sezione :ref:`algorithms:Algoritmi Crittografici`.
  * - **grant_types_supported**
    - Array JSON contenente un elenco dei valori di *grant type* supportati. L'*authorization server* DEVE supportare *authorization_code*.
  * - **token_endpoint_auth_methods_supported**
    - Array JSON contenente un elenco dei metodi di *client authentication* supportati. Il *token endpoint* DEVE supportare *attest_jwt_client_auth* come definito in `OAUTH-ATTESTATION-CLIENT-AUTH`_.
  * - **client_attestation_signing_alg_values_supported**
    - Array JSON con l’elenco dei valori JWS "alg" supportati per la Wallet Attestation (``oauth-client-attestation+jwt``). I valori DEVONO provenire dalla Sezione :ref:`algorithms:Algoritmi Crittografici` e NON DEVONO includere ``none`` né algoritmi simmetrici (MAC).
  * - **client_attestation_pop_signing_alg_values_supported**
    - Array JSON con l’elenco dei valori JWS "alg" supportati per la Proof-of-Possession della Wallet Attestation (``oauth-client-attestation-pop+jwt``). I valori DEVONO provenire dalla Sezione :ref:`algorithms:Algoritmi Crittografici` e NON DEVONO includere ``none`` né algoritmi simmetrici (MAC).
  * - **token_endpoint_auth_signing_alg_values_supported**
    - Array JSON contenente un elenco degli algoritmi di firma ("valori *alg*") supportati dal *token endpoint* per la firma sul JWT utilizzato per autenticare il client al *token endpoint*. Vedi :rfc:`8414#section-2`.
  * - **require_signed_request_object**
    - Booleano. DEVE essere impostato a `true` per indicare che la richiesta di autorizzazione è protetta usando un Request Object firmato [:rfc:`9101`].
  * - **request_object_signing_alg_values_supported**
    - Array JSON contenente un elenco degli algoritmi di firma ("valori *alg*") supportati per i *Request Objects*. Vedi [`OpenID Connect Discovery 1.0`_].
  * - **dpop_signing_alg_values_supported**
    - Array JSON contenente un elenco degli algoritmi di firma (valori "*alg*") supportati per i JWT DPoP proof. Vedi :rfc:`9449`.
  * - **jwks**
    - JSON Web Key Set contenente le chiavi crittografiche per '*authorization server*. Vedi `OID-FED`_ Sezione 5.2.1 e `JWK`_.

.. important::
  Se ``token_endpoint_auth_methods_supported`` include ``attest_jwt_client_auth``, l'Authorization Server DEVE includere entrambi ``client_attestation_signing_alg_values_supported`` e ``client_attestation_pop_signing_alg_values_supported`` nei propri metadati.
  I client DOVREBBERO recuperare e analizzare i metadati per rilevare supporto e requisiti di algoritmo per l'Attestation-Based Client Authentication e, in caso di incompatibilità, POSSONO ottenere una nuova attestation con un algoritmo supportato.

Metadata per openid_credential_issuer
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

I Metadata *openid_credential_issuer* contiene i seguenti *claims*.

.. list-table::
  :class: longtable
  :widths: 20 60
  :header-rows: 1

  * - **Claim**
    - **Descrizione**
  * - **credential_issuer**
    - OBBLIGATORIO. L'identificativo del Fornitore di Attestati Elettronici. DEVE essere un HTTPS URL *case sensitive* come definito in `OpenID4VCI`_ Sezioni 12.2.1 e 12.2.4.
  * - **credential_endpoint**
    - OBBLIGATORIO. URL del *Credential endpoint*. Vedi `OpenID4VCI`_ Sezione 12.2.4.
  * - **nonce_endpoint**
    - OBBLIGATORIO. URL del *Nonce endpoint*, come definito nella Sezione 7 di `OpenID4VCI`_.
  * - **deferred_credential_endpoint**
    - OPZIONALE. URL del *deferred credential endpoint*, come definito nella Sezione 12.2.4 di `OpenID4VCI`_.
  * - **notification_endpoint**
    - OBBLIGATORIO. DEVE essere un URL HTTPS che indica il *notification endpoint*. Vedi Sezione 12.2.4 di [`OpenID4VCI`_].
  * - **credential_request_encryption**
    - OBBLIGATORIO se ``credential_response_encryption`` è presente. OPZIONALE altrimenti. Oggetto contenente informazioni sul fatto che il Credential Issuer supporti la cifratura della Credential Request in aggiunta a TLS. Include:

        - **jwks**: OBBLIGATORIO. Un JSON Web Key Set che contiene una o più chiavi pubbliche, utilizzabili dal Wallet come input per un key agreement per la cifratura della Credential Request. Ogni JWK nel set DEVE avere un parametro kid (Key ID) che identifichi univocamente la chiave.
        - **enc_values_supported**: OBBLIGATORIO. Un array non vuoto contenente l'elenco degli algoritmi di cifratura JWE (valori enc) supportati dal Credential Endpoint per decodificare la Credential Request da un JWT.
        - **zip_values_supported**: OPZIONALE. Un array non vuoto contenente l'elenco degli algoritmi di compressione JWE (valori zip) supportati dal Credential Endpoint per decomprimere la Credential Request dopo la decifratura. Se assente, nessun algoritmo di compressione è supportato. Il Wallet può utilizzare qualsiasi algoritmo di compressione supportato per comprimere la Credential Request prima della cifratura.
        - **encryption_required**: OBBLIGATORIO. Valore booleano che specifica se il Credential Issuer richiede la cifratura aggiuntiva oltre a TLS per le Credential Request. Se il valore è true, il Credential Issuer richiede la cifratura per ogni Credential Request. Se il valore è false, il Wallet PUÒ scegliere se cifrare la richiesta o meno.
  * - **credential_response_encryption**
    - OPZIONALE. Oggetto contenente informazioni sul fatto che il Credential Issuer supporti la cifratura della Credential Response in aggiunta a TLS. Include:

        - **alg_values_supported**: OBBLIGATORIO. Un array non vuoto contenente l'elenco degli algoritmi JWE (valori alg) supportati dal Credential Endpoint per codificare la Credential Response in un JWT.
        - **enc_values_supported**: OBBLIGATORIO. Un array non vuoto contenente l'elenco degli algoritmi di cifratura JWE (valori enc) supportati dal Credential Endpoint per codificare la Credential Response in un JWT.
        - **zip_values_supported**: OPZIONALE. Un array non vuoto contenente l'elenco degli algoritmi di compressione JWE (valori zip) supportati dal Credential Endpoint per comprimere la Credential Response prima della cifratura. Se assente, la compressione non è supportata.
        - **encryption_required**: OBBLIGATORIO. Valore booleano che specifica se il Credential Issuer richiede la cifratura aggiuntiva oltre a TLS per la Credential Response. Se il valore è true, il Credential Issuer richiede la cifratura per ogni Credential Response e pertanto il Wallet DEVE fornire le chiavi di cifratura nella Credential Request. Se il valore è false, il Wallet PUÒ scegliere se fornire le chiavi di cifratura o meno.
  * - **authorization_servers**
    - OPZIONALE. Array di stringhe, dove ogni stringa è un identificativo dell'*authorization server* OAuth 2.0 (come definito in [:rfc:`8414`]) usato dal Fornitore di Attestati Elettronici per gestire l'autenticazione/autorizzazione. Se questo parametro è omesso vuol dire che il Fornitore di Attestati Elettronici agisce direttamente anche come *authorization server*.
  * - **display**
    - OBBLIGATORIO. Vedi `OpenID4VCI`_ Sezione 12.2.4 Array di oggetti contenenti proprietà di visualizzazione della lingua. I parametri che DEVONO essere inclusi sono:

        - **name**: Denominazione in formato stringa del Fornitore di Attestati Elettronici.
        - **locale**: Valore stringa che identifica la localizzazione rappresentato come un tag linguistico come definito in *BCP47* :rfc:`5646`. DEVE esserci un solo oggetto per ogni identificativo di localizzazione.
        - **logo**: Oggetto contenente informazioni relative al logo del Credential Issuer. Contiene i seguenti parametri:

            - **uri**: OBBLIGATORIO. URL del logo dell’entità che verrà mostrato all’Utente durante le interazioni con l’istanza del Wallet. Il MIME type del logo DEVE essere ``application/svg``.
            - **uri#integrity**: OPZIONALE. "integrity metadata" come definito nella Sezione 3 del documento `W3C-SRI`_.
            - **alt_text**: OPZIONALE. Stringa contenente il testo da mostrare in alternativa all’immagine del logo.

  * - **credential_configurations_supported**
    - OBBLIGATORIO. Oggetto JSON che delinea i dettagli dell'Attestato Elettronico supportato dal Fornitore di Attestato Elettronico. Include un elenco di coppie nome/valore, dove ogni nome identifica in modo univoco un specific Attestato Elettronico supportato. Questo identificativo viene utilizzato per informare l'Istanza del Wallet su quale Attestato Elettronico può essere emesso. Il valore associato all'interno dell'oggetto DEVE contenere Metadata specifici per quell'Attestato Elettronico, come definito di seguito. Vedi `OpenID4VCI`_ Sezioni 12.2.4 e A.3.2.

        - **format**: Stringa che identifica il formato di questo Attestato Elettronico. L'Attestato Elettronico DEVE supportare il valore stringa "*dc+sd-jwt*" nel caso di SD-JWT VC (Vedi `OpenID4VCI`_ Sezione A.3.1.) e "*mso_mdoc*" nel caso di mdoc (vedi `OpenID4VCI`_ Sezione A.2.1.).
        - **scope**: Stringa JSON che identifica il valore *scope* supportato. L'Istanza del Wallet DEVE utilizzare questo valore nella *Pushed Authorization Request* inviata. I valori di scope DEVONO essere l'intero insieme o un sottoinsieme dei valori *scope* presenti nel parametro *scopes_supported* del *authorization server*. Se l’Attestato Elettronico è incluso nel Catalogo degli Attestati Elettronici, il valore scope DEVE corrispondere al parametro ``credential_type`` definito in :ref:`registry:Digital Credentials Catalog Structure` oppure in :ref:`registry:Schema Registry`. [Vedi `OpenID4VCI`_ Sezione 12.2.4].
        - **cryptographic_binding_methods_supported**: Array JSON di stringhe *case sensitive* che identificano la rappresentazione della chiave crittografica di *binding* dell'Attestato Elettronico emesso. Il Fornitore di Attestato Elettronico DEVE supportare il valore "*jwk*" per il formato "dc+sd-jwt" e "*cose_key*" per "mso_mdoc".
        - **credential_signing_alg_values_supported**: Array JSON di stringhe *case sensitive* che identificano gli algoritmi che il Fornitore di Attestato Elettronico DEVE supportare per firmare l'Attestato Elettronico emesso. Vedi Sezione :ref:`algorithms:Algoritmi Crittografici` per maggiori dettagli.
        - **proof_types_supported**: Oggetto JSON che fornisce informazioni dettagliate sulle *key proof* supportate dal Fornitore di Attestato Elettronico. Consiste in un elenco di coppie nome/valore, dove ogni nome identifica in modo univoco il *proof type* supportato. Il Fornitore di Attestato Elettronico DEVE supportare almeno "*jwt*" come definito in `OpenID4VCI`_ Appendice F.1. Il valore associato a ciascuna coppia nome/valore è un oggetto JSON contenente informazioni relative alla *key proof(s)*. Il Fornitore di Attestato Elettronico DEVE supportare almeno il parametro **proof_signing_alg_values_supported** che DEVE essere un Array JSON di stringhe *case sensitive* che identificano gli algoritmi supportati (vedi Sezione :ref:`algorithms:Algoritmi Crittografici` per maggiori dettagli sugli algoritmi supportati). Il Fornitore di Attestato Elettronico PUÒ supportare il parametro **key_attestations_required** come definito nella Sezione 12.2 di `OpenID4VCI`_.
        - **vct**: OBBLIGATORIO solo se ``format`` è valorizzato con "*dc+sd-jwt*". Come definito in :ref:`credential-data-model:Formato Attestato Elettronico SD-JWT-VC`.
        - **doctype**: OBBLIGATORIO solo se ``format`` è valorizzato con "*mso_mdoc*". Come definito in :ref:`credential-data-model:Formato Attestato Elettronico mdoc-CBOR`.
        - **credential_metadata**: OBBLIGATORIO. Oggetto contenente informazioni rilevanti per l'utilizzo e la visualizzazione degli Attestati emessi. I parametri che DEVONO essere inclusi sono:

          - **display**: Array di oggetti contenente le proprietà legate alla visualizzazione. I seguenti parametri sono inclusi:

                - **name**: OBBLIGATORIO. Stringa contenente il nome da visualizzare per l'Attestato Elettronico.
                - **locale**: OBBLIGATORIO. Stringa che identifica la localizzazione identificata dal corrispettivo tag linguistico come definito in *BCP47* :rfc:`5646`. DEVE esserci un solo oggetto per ogni identificativo di localizzazione.
                - **description**: OBBLIGATORIO. Stringa contenente la descrizione dell'Attestato Elettronico.
                - **logo**: OPZIONALE. Oggetto contenente informazioni relative al logo dell’Attestato Elettronico. Include i seguenti parametri:

                  - **uri**: OBBLIGATORIO. Stringa che contiene la URI da cui il Wallet può ottenere il logo dell’Attestato Elettronico dal Fornitore di Attestati Elettronici. Il MIME type del logo DEVE essere ``application/svg``.
                  - **uri#integrity**: OBBLIGATORIO. "integrity metadata" come definito nella Sezione 3 del documento `W3C-SRI`_.
                  - **alt_text**: OPZIONALE. Stringa contenente il testo da mostrare in alternativa all’immagine del logo.

                - **background_color**: OPZIONALE. Stringa che rappresenta il colore di sfondo dell’Attestato Elettronico, espresso come valore numerico secondo la definizione del documento `W3C.CSS-COLOR`_.

          - **claims**: OBBLIGATORIO. Array di oggetti JSON ciascuno che descrive come un determinato attributo relativo all'Attestato Elettronico DEVE essere visualizzato all'Utente. Questo array elenca le attestazioni nell’ordine in cui DEVONO essere mostrate dal Wallet. Per fornire informazioni dettagliate sull’attestazione, il valore più interno contiene i seguenti parametri. Vedi OpenID4VCI_ Sezione A.3.2.

            - **path**: OBBLIGATORIO. Contiene il puntatore che specifica il percorso all'attributo specifico all'interno dell'Attestato Elettronico come definito nell'Appendice C di `OpenID4VCI`_.
            - **mandatory**: OBBLIGATORIO. Valore booleano che, se impostato su `true`, indica che il Credential Issuer includerà sempre questo attributo nelle Credenziali che emette.
            - **sd**: OBBLIGATORIO. Stringa che indica se il claim è divulgabile selettivamente. DEVE essere impostato su `always` se il claim è divulgabile selettivamente o `never` se non lo è.
            - **display**: OBBLIGATORIO solo per i *claims* che vengono mostrati all'Utente. Array di oggetti contenenti le proprietà di visualizzazione. Array contenente informazioni di visualizzazione relative al claim indicato nel ``path``. L'array contiene un oggetto per ogni lingua supportata. Contiene i seguenti parametri:

                - **name**: OBBLIGATORIO. Nome dell'attributo in formato stringa.
                - **label**: OPZIONALE. Nome dell'attributo in formato stringa.
                - **description**: OBBLIGATORIO. Descrizione "human-readable" dell'Attributo.
                - **locale**: OBBLIGATORIO. Stringa che identifica la localizzazione con un tag linguistico come definito in *BCP47* :rfc:`5646`. DEVE esserci un solo oggetto per ogni identificativo di localizzazione.

        - **schema_id**: OBBLIGATORIO. L'``id`` dello ``SchemaMeta`` nel :ref:`registry:Catalogo delle Attestazioni`.
        - **authentic_sources**: È OBBLIGATORIO solo se ``parent_credentials`` è assente. Oggetto contenente il parametro ``entity_id`` e ``dataset_id``, valorizzato con i rispettivi dentificativi come censiti all'interno del :ref:`registry:Authentic Source Registry`.
        - **parent_credentials**: È OBBLIGATORIO solo se ``authentic_sources`` è assente. Array degli identificativi di ``credential_type`` come indicato all'interno del :ref:`registry:Catalogo degli Attestati Elettronici`.
  * - **issuer_info**
    - OBBLIGATORIO per i Fornitori di PID e i Fornitori di Attestati Elettronici nel Trust Framework EUDIW. Array di oggetti che convoglia la registrazione del Wallet-Relying Party del Servizio applicabile, come definito nella Sezione 4.2.3 di [`ETSI TS 119 472-3`_]. Ciascun oggetto DEVE contenere:

        - **registration_cert**: OBBLIGATORIO. Il Wallet-Relying Party Registration Certificate del Servizio applicabile, incluso per valore ([`EIDAS-ARF`_] RPRC_22).
        - **registrar_dataset**: OBBLIGATORIO. Le informazioni di registrazione del Servizio applicabile.

      La Wallet Unit DEVE usare ``registration_cert`` come specificato in :ref:`trust-evaluation:EUDIW Authorization`. ``registrar_dataset`` NON DEVE essere usato come sostituto di ``registration_cert``.
  * - **jwks**
    - OBBLIGATORIO. JSON Web Key Set, passato per valore, contenente le chiavi specifiche del protocollo usato dal Fornitore di Attestato Elettronico. Vedi `OID-FED`_ Sezione 5.2.1 e `JWK`_. Il JWKS DEVE includere almeno una chiave di cifratura utilizzata per cifrare ``issuer_state`` quando quel valore contiene ``objectId``, come definito in :ref:`credential-issuance-low-level:Parametro issuer_state`. Tale JWK di cifratura DEVE avere i seguenti parametri:

        - **kty**: DEVE essere ``EC``.
        - **crv**: DEVE essere ``P-256``.
        - **use**: DEVE essere ``enc``.
        - **alg**: DEVE essere ``ECDH-ES``.
        - **kid**: OBBLIGATORIO. Identificatore univoco di questa chiave.

      Chiavi di firma POSSONO essere presenti nello stesso JWKS per altri usi di protocollo. Le chiavi di firma NON DEVONO essere utilizzate per cifrare ``issuer_state``.
  * - **trust_frameworks_supported**
    - OBBLIGATORIO. Array JSON contenente tutti i trust framework supportati. I valori supportati sono:
        - *it_cie*: trust framework CIE id supportato.
        - *it_wallet*: trust framework IT-Wallet supportato.
        - *eudi_wallet*: trust framework Member State EUDI Wallet supportato.
        - *it_l2+document_proof*: protocollo Autenticazione eID Substantial con Verifica MRTD supportato.
  * - **batch_credential_issuance**
    - OPZIONALE. Oggetto contenente informazioni sull'emissione di Attestati Elettronici in batch da parte del Credential Issuer presso il Credential Endpoint. La presenza di questo parametro indica che il Credential Issuer supporta più di una prova di possesso nel parametro ``proofs`` nella Credential Request, pertanto può emettere più di un Attestato Elettronico con gli stessi attributi relativi al titolare in un'unica richiesta/risposta. Il parametro che DEVE essere incluso è:

            - **batch_size**: Valore intero che specifica la dimensione massima dell'array per il parametro ``proofs`` nella Credential Request.

        La presenza di questo parametro dichiara l'emissione in batch solo per i tipi di Attestato Elettronico per i quali il Credential Issuer documenta il supporto. Il Credential Issuer DEVE dichiarare se il PID e l'IT-Wallet ID rientrano nel perimetro dell'emissione in batch. Un tipo di Attestato Elettronico senza tale dichiarazione DEVE essere emesso come singolo Attestato Elettronico (:ref:`CI_203 <credential-issuer-testcases>`).
  * - **status_list_aggregation_endpoint**
    - OBBLIGATORIO. URL del *Status List Aggregation Endpoint*. Vedi `TOKEN-STATUS-LIST`_ Sezione 9.


Di seguito un esempio non normativo di un JWK di cifratura pubblicato in ``openid_credential_issuer.jwks``:

.. literalinclude:: ../../examples/issuer-state-encryption-jwk.json
  :language: JSON


