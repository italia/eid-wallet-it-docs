.. include:: ../common/common_definitions.rst
.. Included via credential-issuer-solution.rst at title level '-' (level 1).


Credential Issuer Metadata
--------------------------

Metadata for oauth_authorization_server
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The *oauth_authorization_server* metadata MUST contain the following parameters.

.. list-table::
  :class: longtable
  :widths: 20 60
  :header-rows: 1

  * - **Claim**
    - **Description**
  * - **issuer**
    - It MUST contain an HTTPS URL that uniquely identifies the Credential Issuer.
  * - **pushed_authorization_request_endpoint**
    - The URL of the pushed authorization request endpoint is where a Wallet Instance MUST submit an authorization request to obtain a *request_uri* value, which can then be used at the authorization endpoint. See :rfc:`9126#as_metadata`.
  * - **authorization_endpoint**
    - URL of the authorization server's authorization endpoint. See :rfc:`8414#section-2`.
  * - **token_endpoint**
    - URL of the authorization server's token endpoint. See :rfc:`8414#section-2`.
  * - **client_registration_types_supported**
    - Array specifying the registration types supported. The authorization server MUST support *automatic*. See `OID-FED`_ Section 5.1.3.
  * - **code_challenge_methods_supported**
    - JSON array containing a list of Proof Key for Code Exchange (PKCE) :rfc:`7636` code challenge methods supported by the authorization server. The authorization server MUST support *S256*.
  * - **acr_values_supported**
    - See Section 3 of [`OpenID Connect Discovery 1.0`_]. The supported values are:

      - `https://{Trust Anchor Domain}/loa/low`
      - `https://{Trust Anchor Domain}/loa/substantial`
      - `https://{Trust Anchor Domain}/loa/high`
  * - **scopes_supported**
    - JSON array containing a list of the supported *scope* values. See :rfc:`8414#section-2`.
  * - **response_types_supported**
    - JSON array containing a list of the supported "response_type" values, as specified in :rfc:`8414`. The supported value MUST be *code*.
  * - **authorization_signing_alg_values_supported**
    - JSON array containing a list of the :rfc:`7515` supported signing algorithms (*alg* values). The values MUST be set according to Section :ref:`algorithms:cryptographic algorithms`.
  * - **grant_types_supported**
    - REQUIRED. JSON array containing the grant type values implemented by the Authorization Server. It MUST contain at least ``authorization_code``.
  * - **token_endpoint_auth_methods_supported**
    - JSON array containing a list of supported client authentication methods. The Token Endpoint MUST support *attest_jwt_client_auth* as defined in `OAUTH-ATTESTATION-CLIENT-AUTH`_.
  * - **client_attestation_signing_alg_values_supported**
    - JSON array containing the list of JWS "alg" values supported for the Wallet Attestation (the ``oauth-client-attestation+jwt``). Values MUST be chosen from Section :ref:`algorithms:cryptographic algorithms` and MUST NOT include ``none`` nor symmetric (MAC) algorithms.
  * - **client_attestation_pop_signing_alg_values_supported**
    - JSON array containing the list of JWS "alg" values supported for the Wallet Attestation Proof-of-Possession (the ``oauth-client-attestation-pop+jwt``). Values MUST be chosen from Section :ref:`algorithms:cryptographic algorithms` and MUST NOT include ``none`` nor symmetric (MAC) algorithms.
  * - **token_endpoint_auth_signing_alg_values_supported**
    - JSON array containing a list of the signing algorithms ("*alg*" values) supported by the token endpoint for the signature on the JWT used to authenticate the client at the Token Endpoint. See :rfc:`8414#section-2`.
  * - **require_signed_request_object**
    - Boolean value. It MUST be set to `true` to indicate that the authorization request is protected using a signed Request Object [:rfc:`9101`].
  * - **request_object_signing_alg_values_supported**
    - JSON array containing a list of the signing algorithms ("*alg*" values) supported for Request Objects. See [`OpenID Connect Discovery 1.0`_].
  * - **dpop_signing_alg_values_supported**
    - JSON array containing a list of the signing algorithms ("*alg*" values) supported for DPoP proof JWTs. See :rfc:`9449`.
  * - **jwks**
    - JSON Web Key Set containing the cryptographic keys for the authorization server. See `OID-FED`_ Section 5.2.1 and `JWK`_.

.. important::
  If ``token_endpoint_auth_methods_supported`` includes ``attest_jwt_client_auth``, the Authorization Server MUST include both ``client_attestation_signing_alg_values_supported`` and ``client_attestation_pop_signing_alg_values_supported`` in its metadata.
  Clients SHOULD fetch and parse the Authorization Server metadata to detect support and algorithm requirements for Attestation-Based Client Authentication. When algorithms are incompatible, the client MAY obtain a new client attestation using a supported algorithm.

Metadata for openid_credential_issuer
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The *openid_credential_issuer* metadata contains the following claims.

.. list-table::
  :class: longtable
  :widths: 20 60
  :header-rows: 1

  * - **Claim**
    - **Description**
  * - **credential_issuer**
    - REQUIRED. The Credential Issuer identifier. It MUST be a case sensitive URL using HTTPS scheme as defined in `OpenID4VCI`_ Sections 12.2.1 and 12.2.4.
  * - **credential_endpoint**
    - REQUIRED. URL of the Credential endpoint. See `OpenID4VCI`_ Section 12.2.4.
  * - **nonce_endpoint**
    - REQUIRED. URL of the Nonce Endpoint, as defined in Section 7 of `OpenID4VCI`_.
  * - **deferred_credential_endpoint**
    - OPTIONAL. URL of the deferred Credential endpoint, as defined in Section 12.2.4 of `OpenID4VCI`_.
  * - **notification_endpoint**
    - REQUIRED. It MUST be an HTTPs URL indicating the notification endpoint. See Section 12.2.4 of [`OpenID4VCI`_].
  * - **credential_request_encryption**
    - REQUIRED if ``credential_response_encryption`` is present. OPTIONAL otherwise. Object containing information about whether the Credential Issuer supports encryption of the Credential Request on top of TLS. It includes:

        - **jwks**: REQUIRED. A JSON Web Key Set that contains one or more public keys, to be used by the Wallet as an input to a key agreement for encryption of the Credential Request. Each JWK in the set MUST have a kid (Key ID) parameter that uniquely identifies the key.
        - **enc_values_supported**: REQUIRED. A non-empty array containing a list of the JWE encryption algorithms (enc values) supported by the Credential Endpoint to decode the Credential Request from a JWT.
        - **zip_values_supported**: OPTIONAL. A non-empty array containing a list of the JWE compression algorithms (zip values) supported by the Credential Endpoint to uncompress the Credential Request after decryption. If absent then no compression algorithms are supported. The Wallet may use any of the supported compression algorithm to compress the Credential Request prior to encryption.
        - **encryption_required**: REQUIRED. Boolean value specifying whether the Credential Issuer requires the additional encryption on top of TLS for the Credential Requests. If the value is true, the Credential Issuer requires encryption for every Credential Request. If the value is false, the Wallet MAY choose whether it encrypts the request or not.
  * - **credential_response_encryption**
    - OPTIONAL. Object containing information about whether the Credential Issuer supports encryption of the Credential Response on top of TLS. It includes:

        - **alg_values_supported**: REQUIRED. A non-empty array containing a list of the JWE algorithms (alg values) supported by the Credential Endpoint to encode the Credential Response in a JWT.
        - **enc_values_supported**: REQUIRED. A non-empty array containing a list of the JWE encryption algorithms (enc values) supported by the Credential Endpoint to encode the Credential Response in a JWT.
        - **zip_values_supported**: OPTIONAL. A non-empty array containing a list of the JWE compression algorithms (zip values) supported by the Credential Endpoint to compress the Credential Response prior to encryption. If absent then compression is not supported.
        - **encryption_required**: REQUIRED. Boolean value specifying whether the Credential Issuer requires the additional encryption on top of TLS for the Credential Response. If the value is true, the Credential Issuer requires encryption for every Credential Response and therefore the Wallet MUST provide encryption keys in the Credential Request. If the value is false, the Wallet MAY choose whether it provides encryption keys or not.
  * - **authorization_servers**
    - OPTIONAL. Array of strings, where each string is an identifier of the OAuth 2.0 Authorization Server (as defined in [:rfc:`8414`]) the Credential Issuer relies on for authorization. If this parameter is omitted, the entity providing the Credential Issuer is also acting as the Authorization Server.
  * - **display**
    - REQUIRED. See `OpenID4VCI`_ Section 12.2.4. Array of objects containing display language properties. The parameters that MUST be included are:

        - **name**: String value of a display name for the Credential Issuer.
        - **locale**: String value that identifies the language of this object represented as a language tag taken from values defined in *BCP47* :rfc:`5646`. There MUST be only one object for each language identifier.
        - **logo**: Object with information about the logo of the Credential Issuer. The following parameters are included:

              - **uri**: REQUIRED. URL of the entity's logo that will be shown to the User during Wallet Instance interactions. The logo mime type MUST be ``application/svg``.
              - **uri#integrity**: OPTIONAL. integrity metadata as defined in Section 3 of `W3C-SRI`_.
              - **alt_text**: OPTIONAL. String value of the alternative text for the logo image.

  * - **credential_configurations_supported**
    - REQUIRED. JSON object that outlines the details of the Digital Credentials supported by the Credential Issuer. It includes a list of name/value pairs, where each name uniquely identifies a specific supported Digital Credential. This identifier is utilized to inform the Wallet Instance which Digital Credential can be provided by the Credential Issuer. The associated value within the object MUST contain metadata specific to that Digital Credential, as defined following. See `OpenID4VCI`_ Sections 12.2.4 and A.3.2.

        - **format**: String identifying the format of this Credential. The Digital Credential MUST support the value string "*dc+sd-jwt*" in case of SD-JWT VC (See `OpenID4VCI`_ Section A.3.1.) and "*mso_mdoc*" in case of mdoc (see `OpenID4VCI`_ Section A.2.1.).
        - **scope**: JSON String identifying the supported *scope* value. The Wallet Instance MUST use this value in the Pushed Authorization Request. Scope values MUST be the entire set or a subset of the *scope* values in the *scopes_supported* parameter of the Authorization Server. If the Credential is included in the Digital Credentials Catalog the *scope* value MUST match with the ``credential_type`` parameter defined in :ref:`registry:Digital Credentials Catalog Structure` or in the :ref:`registry:Schema Registry`. [See `OpenID4VCI`_ Section 12.2.4].
        - **cryptographic_binding_methods_supported**: JSON Array of case sensitive strings that identify the representation of the cryptographic key material that the issued Credential is bound to. The Credential Issuer MUST support the value "*jwk*" for "dc+sd-jwt" format and "*cose_key*" for "mso_mdoc".
        - **credential_signing_alg_values_supported**: JSON Array of case sensitive strings that identify the algorithms that the Credential Issuer MUST support to sign the issued Credential. See Section :ref:`algorithms:cryptographic algorithms` for more details.
        - **proof_types_supported**: JSON object which provides detailed information about the key proof(s) supported by the Credential Issuer. It consists of a list of name/value pairs, where each name uniquely identifies a supported proof type. The Credential Issuer MUST support at least "*jwt*" as defined in `OpenID4VCI`_ Appendix F.1. The value associated with each name/value pair is a JSON object containing metadata related to the key proof(s). The Credential Issuer MUST support at least the parameter **proof_signing_alg_values_supported** which MUST be a JSON Array of case sensitive strings that identify the supported algorithms (see Section :ref:`algorithms:cryptographic algorithms` for more details about the supported algorithms). The Credential Issuer MAY support the parameter **key_attestations_required** as defined in Section 12.2 of `OpenID4VCI`_.
        - **vct**: REQUIRED only if ``format`` is set to "*dc+sd-jwt*". As defined in [:ref:`credential-data-model:SD-JWT-VC Credential Format`].
        - **doctype**: REQUIRED only if ``format`` is set to "*mso_mdoc*". As defined in [:ref:`credential-data-model:mDoc-CBOR Credential Format`].
        - **credential_metadata**: REQUIRED. Object containing information relevant to the usage and display of issued Credentials. The parameters that MUST be included are

          - **display**: Array of objects containing display language properties. The following parameters are included:

                - **name**: REQUIRED. String value of a display name for the Digital Credential.
                - **locale**: REQUIRED. String value that identifies the language of this object represented as a language tag taken from values defined in *BCP47* :rfc:`5646`. There MUST be only one object for each language identifier.
                - **description**: REQUIRED. String value containing a description of the Digital Credential.
                - **logo**: OPTIONAL. Object with information about the logo of the Digital Credential. The following parameters are included:

                  - **uri**: REQUIRED. String value that contains a URI where the Wallet can obtain the logo of the Digital Credential from the Credential Issuer. The logo mime type MUST be ``application/svg``.
                  - **uri#integrity**: REQUIRED. integrity metadata as defined in Section 3 of `W3C-SRI`_.
                  - **alt_text**: OPTIONAL. String value of the alternative text for the logo image.

                - **background_color**: OPTIONAL. String value of a background color of the Digital Credential represented as numerical color values defined in `W3C.CSS-COLOR`_.

           - **claims**: REQUIRED. Array of JSON object each describing how a certain claim related to the Credential MUST be displayed to the User. This Array lists the claims in the order they MUST be displayed by the Wallet. To provide detailed information about the claim, the innermost value contains the following parameters. See `OpenID4VCI`_ Section B.2.

            - **path**: REQUIRED. It contains the pointer that specifies the path to a specific claim within the Digital Credential as defined in Appendix C of `OpenID4VCI`_.
            - **mandatory**: REQUIRED. Boolean which, when set to `true`, indicates that the Credential Issuer will always include this claim in the issued Credential.
            - **sd**: REQUIRED.String indicating whether the claim is selectively disclosable. It MUST be set to `always` if the claim is selectively disclosure or `never` if not.
            - **display**: REQUIRED only for the claims that are shown to the User. Array of objects containing display language properties. Array containing display information about the claim indicated in the ``path``. The array contains an object for each language supported. It contains the following parameters:

                - **name**: REQUIRED. String value of a display name for the claim.
                - **label**: OPTIONAL. String value of a display name for the claim.
                - **description**: REQUIRED. human-readable description for the claim.
                - **locale**: REQUIRED. String value that identifies the language of this object represented as a language tag taken from values defined in *BCP47* :rfc:`5646`. There MUST be only one object for each language identifier.

           - **credential_reuse_policy**: OPTIONAL. Object describing reuse of the issued Credential. It MUST contain ``id``, an identifier for the policy; ``options``, the permitted reuse options; and ``details``, an ordered array of policy details. A detail MAY contain ``batch_size``, ``reissue_trigger_unused``, and ``reissue_trigger_lifetime_left`` only when the corresponding option makes it applicable. The details MUST be evaluated in order. If the policy is absent, reuse is unlimited. When both ``credential_reuse_policy`` and ``batch_credential_issuance`` are present, ``credential_reuse_policy`` takes precedence for reuse and reissuance decisions.

           - **embedded_disclosure_policy**: OPTIONAL. Object carrying the EDP for this Credential configuration. It MUST contain a ``policy_uri`` and MAY contain the complete policy data in ``policy_data``. The Wallet Unit MAY receive only ``policy_uri`` when the exact policy identified by that URI is already preloaded; otherwise the URI and policy data MUST be provided together. The EDP MUST NOT be present for a PID. The Wallet Unit MUST associate the resolved EDP with every issued EAA and MUST reject an unresolved URI.

        - **schema_id**: REQUIRED. The ``id`` of the ``SchemaMeta`` in the :ref:`registry:Catalogue of Attestations`.
        - **authentic_sources**: It is REQUIRED only if ``parent_credentials`` is absent. Object containing ``entity_id`` and ``dataset_id`` parameters valued with the respective identifiers as registered in the :ref:`registry:Authentic Source Registry`.
        - **parent_credentials**: It is REQUIRED only if ``authentic_sources`` is absent. Array containing ``credential_type`` identifiers as indicated in the :ref:`registry:Digital Credentials Catalog`.
  * - **issuer_info**
    - REQUIRED for PID Providers and Attestation Providers in the EUDIW Trust Framework. Top-level array of signed-payload objects conveying the Wallet-Relying Party registration of the applicable Service, as defined in Section 4.2.3 of [`ETSI TS 119 472-3`_]. Each element MUST contain:
      
      - ``format``. REQUIRED. It identifies the signed representation and ``data`` is its decoded payload. 

       Possible values for ``format`` include ``registrar_dataset`` and ``registration_cert``.
      
      - ``data``. REQUIRED. Depending on the ``format`` parameter value,
      
        - if ``format == registrar_dataset``; this payload MUST contain an object with the following parameters: ``identifier``;``srvDescription``, ``registryURI``, and ``providesAttestations``. The values of these claims are further specified in :ref:`infrastructure-trust:Register of WRPs`.
        - if ``format == registration_cert``; this payload MUST contain the base64-encoded WRPRC of the Credential Issuer by value. Its profile is specified in :ref:`infrastructure-trust:Wallet-Relying Party Registration Certificate (WRPRC) Profile`.
        
       Both values of ``format`` MUST be present.

  * - **jwks**
    - REQUIRED. JSON Web Key Set document, passed by value, containing the protocol specific keys for the Credential Issuer. See `OID-FED`_ Section 5.2.1 and `JWK`_. The JWKS MUST include at least one encryption key used to encrypt ``issuer_state`` when that value carries ``objectId``, as defined in :ref:`credential-issuance-low-level:issuer_state Parameter`. That encryption JWK MUST have the following parameters:

        - **kty**: MUST be ``EC``.
        - **crv**: MUST be ``P-256``.
        - **use**: MUST be ``enc``.
        - **alg**: MUST be ``ECDH-ES``.
        - **kid**: REQUIRED. Unique identifier of this key.

      Signing keys MAY also be present in the same JWKS for other protocol uses. Signing keys MUST NOT be used to encrypt ``issuer_state``.
  * - **trust_frameworks_supported**
    - REQUIRED. JSON array containing all supported trust frameworks. The supported values are:
        - *it_cie*: CIE id trust framework supported.
        - *it_wallet*: IT-Wallet trust framework supported.
        - *eudi_wallet*: Member State EUDI Wallet trust framework supported.
        - *it_l2+document_proof*: eID Substantial Authentication with MRTD Verification protocol supported.
  * - **batch_credential_issuance**
    - OPTIONAL. Object containing information about the Credential Issuer's support for issuance of Credentials in a batch at the Credential Endpoint. The presence of this parameter means that the Credential Issuer supports more than one key proof in the ``proofs`` parameter in the Credential request so can issue more than one Digital Credential for the same Credential with the same attributes about the Holder in a single request/response. The parameter that MUST be included is:

            - **batch_size**: Integer value specifying the maximum array size for the ``proofs`` parameter in a Credential request.

        The presence of this parameter advertises batch issuance only for the Credential types for which the Credential Issuer documents support. The Credential Issuer MUST declare whether PID and IT-Wallet ID are in scope of batch issuance. A Credential type without that advertisement MUST be issued as a single Credential (:ref:`CI_203 <credential-issuer-testcases>`).
  * - **status_list_aggregation_endpoint**
    - REQUIRED. URL of the Status List Aggregation Endpoint. See `TOKEN-STATUS-LIST`_ Section 9.

Below is a non-normative example of an encryption JWK published in ``openid_credential_issuer.jwks``:

.. literalinclude:: ../../examples/issuer-state-encryption-jwk.json
  :language: JSON

