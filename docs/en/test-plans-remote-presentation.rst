.. include:: ../common/common_definitions.rst
.. Included via test-plans-presentation.rst at title level '^' (level 2).


Remote Credential Verifier Test Matrix
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

This section provides the set of test cases designed for technical implementers and development teams responsible for creating and deploying Credential Verifiers solutions for remote flows. It is also intended for assessment bodies inspecting and validating the implementations of Credential Verifiers solutions for remote flows.

URL-specific cases apply to the non-API-mediated alternatives. Relying Party support requirements are specified in :ref:`relying-party-solution:Relying Party Solution`. The following DC API cases apply to those implementations, with execution dependent on platform availability. Common metadata, trust, Credential validation and identity-matching cases apply to both remote transports.

.. note::
  References about official OpenID4VP test plans will update this section in future releases.

.. list-table::
  :class: longtable
  :widths: 15 15 35 35
  :header-rows: 1

  * - **Test Case ID**
    - **Purpose**
    - **Description**
    - **Expected Result**
  * - RPR-01
    - Non-API-Mediated Presentation, Same Device Flow
    - Verify HTTP redirect (302) URL.
    - Relying Party issues a correct URL using the base url provided within its metadata.
  * - RPR-02
    - Non-API-Mediated Presentation, Cross Device Flow
    - Verify QR Code generation for Wallet Instance.
    - Relying Party issues QR Code successfully.
  * - RPR-03
    - Non-API-Mediated Presentation, Cross Device Flow
    - Verify QR Code contains correct URL parameters.
    - Relying Party issues the QR-Code containing an URL using the base url provided within its metadata.
  * - RPR-04
    - Cross Device Flow
    - Test QR Code scanning in low light.
    - QR Code is scanned successfully.
  * - RPR-05
    - Cross Device Flow
    - Verify QR Code error correction level.
    - QR Code remains readable if damaged.
  * - RPR-06
    - Cross Device Flow
    - Test QR Code scanning with different devices.
    - QR Code is scanned successfully.
  * - RPR-07
    - Non-API-Mediated Presentation, Request URI Method
    - Test ``request_uri_method`` as ``post``.
    - Relying Party accepts Wallet Instance metadata via POST and replies with an updated Request Object.
  * - RPR-08
    - Non-API-Mediated Presentation, Request URI Method
    - Test ``request_uri_method`` as ``get``.
    - Relying Party issues the Request Object via HTTP GET response.
  * - RPR-09
    - Non-API-Mediated Presentation, Request URI Method
    - Test absence of ``request_uri_method``.
    - Relying Party accepts defaults to GET method.
  * - RPR-10
    - Metadata
    - Verify that Relying Party metadata follows the ``client_id`` prefix.
    - For ``openid_federation``, parameters match ``openid_credential_verifier`` metadata and only allowed parameters are considered. For ``x509_hash``, Relying Party metadata is carried in ``client_metadata``, and authorization data is carried in ``verifier_info``.
  * - RPR-11
    - User Consent
    - Test eligibility of a Credential Verifier in requesting User attributes.
    - User can modify data selection about optional attributes.
  * - RPR-12
    - Authorization Response
    - Validate response correlation for the selected remote transport
    - The Relying Party validates the proof nonce and initiating session. Non-API-mediated state handling remains applicable only to URL flows. DC API correlation follows :ref:`remote-flow:OpenID4VP Profile`.
  * - RPR-13
    - Authorization Response
    - Decrypt and validate the encrypted response
    - The Relying Party uses the private key corresponding to the authorized response-encryption public key. JWE validation and presentation checks succeed before acceptance. DC API follows :ref:`remote-flow:OpenID4VP Profile`.
  * - RPR-14
    - Error Handling
    - Test invalid Request Object handling.
    - Error Response is sent.
  * - RPR-15
    - Voided
    - Voided
    - Voided
  * - RPR-16
    - Non-API-Mediated Presentation, Error Handling
    - Test recovery from Authorization Request Error.
    - Relying Party prompts the User to retry or scan new QR code.
  * - RPR-17
    - Error Handling
    - Test session binding and replay protection.
    - The Relying Party rejects a response not bound to the initiating session. URL flows use their state/nonce binding. DC API uses the stored nonce and session context without relying on echoed state. Reuse of accepted presentations is rejected.
  * - RPR-18
    - Voided
    - Voided
    - Voided
  * - RPR-19
    - Non-API-Mediated Presentation, Redirect URI
    - Test redirection to Relying Party's endpoint.
    - User is redirected correctly, the endpoint works.
  * - RPR-20
    - Non-API-Mediated Presentation, Redirect URI
    - Verify handling of invalid `redirect_uri`.
    - Error response is returned.
  * - RPR-21
    - Voided
    - Voided
    - Voided
  * - RPR-22
    - Voided
    - Voided
    - Voided
  * - RPR-23
    - Credential Presentation
    - Verify response format compliance.
    - Relying Party supports all the Credential format included within its ``vp_formats_supported`` metadata parameter.
  * - RPR-24
    - Voided
    - Voided
    - Voided
  * - RPR-25
    - Error Handling
    - Verify handling of malformed claims in presentation payload.
    - Authorization Error Response is sent.
  * - RPR-26
    - Error Handling
    - Verify handling of malformed claims in presented Credentials.
    - Authorization Error Response is sent.
  * - RPR-27
    - Error Handling
    - Test handling of expired requests.
    - Holder is notified of expiration.
  * - RPR-28
    - Non-API-Mediated Presentation, Relying Party Response
    - Verify inclusion of response code.
    - Response code is cryptographically random.
  * - RPR-29
    - Non-API-Mediated Presentation, Relying Party Response
    - Test handling of invalid response codes.
    - Error response is returned.
  * - RPR-30
    - Non-API-Mediated Presentation, Status Endpoint
    - Verify handling of unauthorized access.
    - Unauthorized access is denied.
  * - RPR-31
    - Non-API-Mediated Presentation, Status Endpoint
    - Test handling of invalid session IDs.
    - Error response is returned.
  * - RPR-32
    - Non-API-Mediated Presentation, Redirect URI
    - Verify handling of expired sessions.
    - Error response is returned.
  * - RPR-33
    - Non-API-Mediated Presentation, Redirect URI
    - Test handling of server errors.
    - Error response is returned.
  * - RPR-34
    - Non-API-Mediated Presentation, Same and Cross Device Flow
    - Verify handling of slow network conditions.
    - Relying Party provides the http response within the maximum limit of 2 seconds.
  * - RPR-35
    - Voided
    - Voided
    - Voided
  * - RPR-36
    - Presentation Response
    - Verify handling of large response payloads.
    - Response is evaluated within appropriate security thresholds.
  * - RPR-37
    - Presentation Response
    - Test handling of response encryption failures.
    - Error response is returned.
  * - RPR-38
    - Error Handling
    - Verify handling of invalid signatures.
    - Authorization Error Response is sent.
  * - RPR-39
    - Error Handling
    - Test handling of invalid nonce values.
    - Error response is returned.
  * - RPR-40
    - Relying Party Response
    - Verify handling of malformed responses.
    - Error response is returned.
  * - RPR-41
    - Relying Party Response
    - Test handling of missing response parameters.
    - Error response is returned.
  * - RPR-42
    - Non-API-Mediated Presentation, Status Endpoint
    - Verify handling of session timeouts.
    - Error response is returned.
  * - RPR-43
    - Non-API-Mediated Presentation, Status Endpoint
    - Test handling of invalid status codes.
    - Error response is returned.
  * - RPR-44
    - Non-API-Mediated Presentation, Redirect URI
    - Verify handling of invalid user sessions.
    - Error response is returned.
  * - RPR-45
    - Non-API-Mediated Presentation, Redirect URI
    - Test handling of unavailable services.
    - Error response is returned.
  * - RPR-46
    - Same Device Flow
    - Verify handling of user cancellations.
    - User can cancel the process.
  * - RPR-47
    - Cross Device Flow
    - Test QR Code scanning with different apps.
    - QR Code is scanned successfully.
  * - RPR-48
    - Cross Device Flow
    - Verify QR Code scanning with different lighting.
    - QR Code is scanned successfully.
  * - RPR-49
    - Non-API-Mediated Presentation, Request URI Method
    - Test handling of unsupported content types.
    - Error response is returned.
  * - RPR-50
    - Voided
    - Voided
    - Voided
  * - RPR-51
    - Voided
    - Voided
    - Voided
  * - RPR-52
    - Authorization Response
    - Verify handling of response decryption failures.
    - Error response is returned.
  * - RPR-53
    - Authorization Response
    - Test handling of response integrity checks.
    - Response integrity is verified.
  * - RPR-54
    - Relying Party Response
    - Verify handling of response validation failures.
    - Error response is returned.
  * - RPR-55
    - Relying Party Response
    - Test handling of response processing errors.
    - Error response is returned.
  * - RPR-56
    - Protected Resource Endpoint
    - Verify handling of unauthorized session access.
    - Unauthorized access is denied.
  * - RPR-57
    - Non-API-Mediated Presentation, Redirect URI
    - Verify handling of invalid redirect parameters.
    - Error response is returned.
  * - RPR-58
    - Non-API-Mediated Presentation, Redirect URI
    - Test handling of redirect failures.
    - Error response is returned.
  * - RPR-59
    - Same Device Flow
    - Verify handling of user interruptions.
    - User can resume or cancel the process.
  * - RPR-60
    - Non-API-Mediated Presentation, Request URI Method
    - Test handling of invalid HTTP methods.
    - Error response is returned.
  * - RPR-61
    - Voided
    - Voided
    - Voided
  * - RPR-62
    - User Consent
    - Test user consent for optional data.
    - User can consent to optional data.
  * - RPR-63
    - Authorization Response
    - Verify handling of response signature failures.
    - Error response is returned.
  * - RPR-64
    - Authorization Response
    - Test handling of response format errors.
    - Error response is returned.
  * - RPR-65
    - Error Handling
    - Verify handling of invalid JWT signatures.
    - Authorization Error Response is sent.
  * - RPR-66
    - Error Handling
    - Test handling of invalid JWT claims.
    - Error response is returned.
  * - RPR-67
    - Relying Party Response
    - Verify handling of response parsing errors.
    - Error response is returned.
  * - RPR-68
    - Relying Party Response
    - Test handling of response timeout errors.
    - Error response is returned.
  * - RPR-69
    - Non-API-Mediated Presentation, Status Endpoint
    - Verify handling of session expiration.
    - Error response is returned.
  * - RPR-70
    - Non-API-Mediated Presentation, Status Endpoint
    - Test handling of session renewal errors.
    - Error response is returned.
  * - RPR-71
    - Non-API-Mediated Presentation, Redirect URI
    - Verify handling of redirect loop errors.
    - Error response is returned.
  * - RPR-72
    - Non-API-Mediated Presentation, Redirect URI
    - Test handling of redirect security errors.
    - Error response is returned.
  * - RPR-73
    - Same Device Flow
    - Verify handling of user timeouts.
    - User is notified of timeout.
  * - RPR-74
    - Voided
    - Voided
    - Voided
  * - RPR-75
    - Voided
    - Voided
    - Voided
  * - RPR-76
    - Non-API-Mediated Presentation, Request URI Method
    - Test handling of unsupported HTTP methods.
    - Error response is returned.

  * - RPR-77
    - Non-API-Mediated Presentation, QR Code Generation
    - Verify that QR Code error correction level is Q (Quartile - up to 25%).
    - QR Code uses the required Q error correction level.

  * - RPR-78
    - Voided
    - Voided
    - Voided
  * - RPR-79
    - Voided
    - Voided
    - Voided
  * - RPR-80
    - Voided
    - Voided
    - Voided

  * - RPR-81
    - Non-API-Mediated Presentation, Wallet Nonce
    - Test that Relying Party checks ``wallet_nonce`` when present.
    - Relying Party correctly checks ``wallet_nonce`` when present.

  * - RPR-82
    - Response Types
    - Verify that ``response_types_supported`` is set to ``vp_token`` when present.
    - ``response_types_supported`` is correctly set to ``vp_token``.

  * - RPR-83
    - Non-API-Mediated Presentation, Redirect URI
    - Test that Relying Party correctly provides ``redirect_uri`` parameter to Wallet Instance.
    - Relying Party correctly provides and handles ``redirect_uri``.

  * - RPR-84
    - Non-API-Mediated Presentation, Flow Support
    - Test that Relying Party supports required remote flows.
    - Relying Party supports both Same Device and Cross Device flows.

  * - RPR-85
    - Non-API-Mediated Presentation, Endpoint Security
    - Test that ``request_uri`` is attested under the selected trust framework.
    - On the national path, ``request_uri`` exactly matches one value of ``request_uris`` in ``openid_credential_verifier`` metadata. On the EUDIW path, ``request_uri`` is bound by the WRPAC and the WRPRC. Evidence from the other framework does not authorize the endpoint.

  * - RPR-86
    - Non-API-Mediated Presentation, Privacy Protection
    - Test that Relying Party correctly validates Wallet Instance metadata without User information.
    - Relying Party correctly evaluates Wallet Instance technical capabilities.

  * - RPR-87
    - Non-API-Mediated Presentation, Request URI POST Method
    - Test that Relying Party supports receiving Wallet Instance metadata via POST to ``request_uri`` endpoint with content type ``application/x-www-form-urlencoded``.
    - Relying Party correctly accepts and processes Wallet Instance metadata sent via POST with the required content type.

  * - RPR-88
    - Algorithm Validation
    - Test that JWT algorithm is supported and not ``none`` or MAC.
    - JWT algorithm is from supported list and not ``none`` or MAC identifier.

  * - RPR-89
    - Media Type Validation
    - Test that JWT typ is set to ``oauth-authz-req+jwt``.
    - JWT typ parameter is correctly set to ``oauth-authz-req+jwt``.

  * - RPR-90
    - Response Mode Validation
    - Verify response mode for each presentation transport
    - Non-API-mediated same-device and cross-device requests use ``direct_post.jwt``. DC API requests use ``dc_api.jwt`` under :ref:`remote-flow:OpenID4VP Profile`. The Relying Party rejects a plaintext DC API presentation response.

  * - RPR-91
    - Response Type Validation
    - Test that ``response_type`` is set to ``vp_token``.
    - ``response_type`` parameter is correctly set to ``vp_token``.

  * - RPR-92
    - Non-API-Mediated Presentation, Response URI Usage
    - Test that Relying Party correctly provides ``response_uri`` parameter to Wallet Instance.
    - Relying Party correctly provides the ``response_uri`` endpoint for receiving the Authorization Response.

  * - RPR-93
    - Nonce Entropy
    - Test that nonce has sufficient entropy (32+ digits).
    - nonce parameter has sufficient entropy with at least 32 digits.

  * - RPR-94
    - JWT Expiration
    - Test that JWT ``exp`` is set correctly.
    - JWT ``exp`` parameter is correctly set and not expired.

  * - RPR-95
    - Non-API-Mediated Presentation, Response URI Security
    - Test that ``response_uri`` is attested under the selected trust framework.
    - On the national path, ``response_uri`` exactly matches one value of ``response_uris`` in ``openid_credential_verifier`` metadata. On the EUDIW path, ``response_uri`` is bound by the WRPAC and the WRPRC. Evidence from the other framework does not authorize the endpoint.

  * - RPR-96
    - Client Metadata Handling
    - Test that ``client_metadata`` follows the selected ``client_id`` prefix.
    - For ``openid_federation``, ``client_metadata`` does not override Trust Chain metadata, except ``jwks`` and the response-encryption capability parameters. For ``x509_hash``, applicable Relying Party metadata is carried in ``client_metadata``.

  * - RPR-97
    - Voided
    - Voided
    - Voided

  * - RPR-98
    - Non-API-Mediated Presentation, Error Response Format
    - Test that error response uses ``application/json`` content type.
    - Error response correctly uses ``application/json`` content type.

  * - RPR-99
    - Non-API-Mediated Presentation, Error Response Parameters
    - Test that error response includes required parameters.
    - Error response includes error and ``error_description`` parameters.

  * - RPR-100
    - Voided
    - Voided
    - Voided

  * - RPR-101
    - Presentation Array
    - Test that ``vp_token`` contains the requested signed presentations.
    - ``vp_token`` contains the requested signed presentations as required.

  * - RPR-102
    - KB-JWT Inclusion
    - Test that Holder includes KB-JWT in SD-JWT.
    - Holder correctly includes KB-JWT in SD-JWT presentation.

  * - RPR-103
    - KB-JWT Validation
    - Test that Relying Party validates KB-JWT signature.
    - Relying Party correctly validates KB-JWT signature using public key.

  * - RPR-104
    - KB-JWT Header
    - Test that KB-JWT contains required header parameters.
    - KB-JWT contains required ``typ`` and ``alg`` header parameters.

  * - RPR-105
    - KB-JWT Payload
    - Validate required KB-JWT claims in either remote transport
    - Each KB-JWT contains ``iat``, ``aud``, ``nonce`` and ``sd_hash``. DC API audience and nonce follow :ref:`remote-flow:OpenID4VP Profile`.

  * - RPR-106
    - KB-JWT Audience
    - Validate the transport-specific KB-JWT audience
    - Non-API-mediated ``aud`` equals the prefix-qualified Relying Party ``client_id``. Under :ref:`remote-flow:OpenID4VP Profile`, DC API ``aud`` equals ``origin:`` plus the expected calling origin. A missing or incorrect audience is rejected, including a DC API proof using the signed client identifier instead.

  * - RPR-107
    - KB-JWT Nonce
    - Test that KB-JWT ``nonce`` matches Request Object ``nonce``.
    - KB-JWT ``nonce`` parameter matches ``nonce`` from Request Object. 
  
  * - RPR-108
    - Authorization Error Response
    - Test that Relying Party correctly handles Wallet Instance Authorization Error Response on validation failure.
    - Relying Party correctly evaluates Authorization Error Response when validation fails.

  * - RPR-109
    - Non-API-Mediated Presentation, Error Response Encoding
    - Test that Authorization Error Response is encoded correctly.
    - Authorization Error Response is encoded in ``application/x-www-form-urlencoded`` format.

  * - RPR-110
    - Non-API-Mediated Presentation, Response Processing
    - Test that Response URI returns HTTP 200 on successful processing.
    - Response URI returns HTTP 200 with ``application/json`` content type.

  * - RPR-111
    - Voided
    - Voided
    - Voided

  * - RPR-112
    - Non-API-Mediated Presentation, Response Code Inclusion
    - Test that Relying Party includes response code in ``redirect_uri``.
    - Relying Party includes fresh response code in ``redirect_uri``.

  * - RPR-113
    - Voided
    - Voided
    - Voided

  * - RPR-114
    - Non-API-Mediated Presentation, Validation Error Response
    - Test that Response URI returns error response on validation failure.
    - Response URI returns error response when validation checks fail.

  * - RPR-115
    - Identity Matching
    - Test Unique National Identifier Binding when ``personal_administrative_number`` or ``tax_id_code`` is presented.
    - The Relying Party applies Unique National Identifier Binding as specified in :ref:`identity-matching`.

  * - RPR-116
    - Identity Matching
    - Test Attribute-Based Binding when a PID is presented without ``personal_administrative_number``.
    - The Relying Party applies Attribute-Based Binding as specified in :ref:`identity-matching`.

  * - RPR-117
    - Client Identifier Prefix
    - Test that ``client_id`` uses exactly one Client Identifier Prefix for the whole request.
    - ``client_id`` uses exactly one of ``openid_federation`` or ``x509_hash`` for the whole request.

  * - RPR-118
    - EUDIW Request Object
    - Test the ``x5c`` header when ``client_id`` uses the ``x509_hash`` prefix.
    - ``x5c`` starts with the WRPAC and excludes the trust anchor. The signature key is the WRPAC key, and ``client_id`` is the hash of that certificate.

  * - RPR-119
    - National Request Object
    - Test the header when ``client_id`` uses the ``openid_federation`` prefix.
    - The header uses ``kid`` and may include ``trust_chain``. WRPAC and ``x5c`` are not national trust evidence.

  * - RPR-120
    - EUDIW Authorization
    - Test ``verifier_info`` when ``client_id`` uses the ``x509_hash`` prefix.
    - ``verifier_info`` contains ``registrar_dataset`` and ``registration_cert`` (the WRPRC). Those objects are not required for ``openid_federation``.

  * - RPR-121
    - API-Mediated Presentation, Interoperability
    - Test complete API-mediated presentation.
    - The Relying Party successfully invokes the DC API, receives the encrypted presentation response through the user-agent, decrypts and verifies the response as specified for the selected profile, and completes the presentation in the initiating session.

  * - RPR-122
    - API-Mediated Presentation, Request Construction
    - Verify API request construction.
    - For the OpenID4VP profile, the Relying Party supports at least one of ``openid4vp-v1-signed`` and ``openid4vp-v1-multisigned``. The API request uses the corresponding protocol identifier and signed Request Object encoding, with ``response_mode`` set to ``dc_api.jwt`` and a non-empty ``expected_origins`` array. For the ISO/IEC-mdoc profile, the API request uses ``org-iso-mdoc`` with ``deviceRequest`` and ``encryptionInfo`` in ``data``. Each ``DocRequest`` contains ``readerAuth`` signed with the WRPAC, and each ``ItemsRequest`` contains ``requestInfo`` with ``euWrprc``.

  * - RPR-123
    - API-Mediated Presentation, Error Handling
    - Test handling of protocol errors and failed DC API calls.
    - The Relying Party correctly handles protocol errors as specified for the selected profile, and failed DC API calls, including cancellation, as specified in :ref:`remote-flow:DC API Request and Response`, without inferring whether the User has a Wallet Instance or a matching Credential.
  
  * - RPR-124
    - API-Mediated Presentation, OpenID4VP Profile, Security
    - Validate OpenID4VP mdoc handover.
    - The Relying Party validates the mdoc handover against the expected calling origin, request nonce, and response-encryption JWK thumbprint. Missing or mismatched values cause the presentation to be rejected.

  * - RPR-125
    - API-Mediated Presentation, Interoperability
    - Verify mandatory presentation support.
    - The Relying Party supports non-API-mediated presentation and API-mediated presentation under the OpenID4VP profile. Platform unavailability is distinguished from missing implementation support.
