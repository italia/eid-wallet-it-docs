.. include:: ../common/common_definitions.rst
.. Included via credential-presentation.rst at title level '=' (document title).


Remote Flow
===========

This section describes the remote presentation of a Digital Credential from a Wallet Instance to a web Relying Party Instance, through :ref:`remote-flow:Non-API-Mediated Presentation` and :ref:`remote-flow:API-Mediated Presentation`.
For requests that use [`OpenID4VP`_], the Trust Framework is selected through the ``client_id`` prefix, as specified in :ref:`trust-evaluation:Selection at Presentation`.

.. _remote-url-presentation:

Non-API-Mediated Presentation
-----------------------------

The non-API-mediated flows reference [`OPENID4VC-HAIP`_] and [`ETSI TS 119 472-2`_], as required by [`CIR2024/2982`_].
For the non-API-mediated flows, [`ETSI TS 119 472-2`_] clause 6 prevails over [`OPENID4VC-HAIP`_] where the two sources differ.

The remote flow has two forms. In the Same Device Flow the user-agent and the Wallet Instance are on the same device. In the Cross Device Flow they are on different devices. The normative invocation rules are specified in Steps 4-7.

.. _fig_High-Level-Flow-Presentation:
.. plantuml:: plantuml/credential-presentation-remote-high-level-flow.puml
    :width: 99%
    :alt: The figure illustrates the High Level Remote Protocol Flow.
    :caption: `High Level Remote Protocol Flow. <https://www.plantuml.com/plantuml/svg/TP9FJy904CNl-oacN9GcslZVS30OGWmdQeLmCI5BEz2LTNVTtThKJ-yEGcqndffqthptU-qCdUVMb--IcV0KcJ1SUUWjk9JeOQB2M6NO0-wWwafIbBLG6qZ2otedi8OnQ-3i0Qe1N9n353sMlj1MV74lj88KFqfqFeh05rQNcm8ivi9Yva5RU4uXqpc2oxW2huC6NnN4yG_AYOEksLZbHWlbuvWnBZs8zS4VfgitybpLmN-D5aC1nYhYicO0bmHsaCxJIGlhz6ay8vHa-ZBhxna2GPg4zFP6ExifVFNNrncj799nTGJNPmnLlgSAozUql9Z0gC1iwyB6x-Y6HdE75aRafWYqLUUMnWJS_Jv7wPzcwVKMrL6hHlLFBGgus_LAscXDvtkQTGwXawiDeN0fQwYQVxqihUYpOQWVhkuR>`_


.. .. Figure:: ../../images/High-Level-Flow-Presentation.svg
..     :figwidth: 100%
..     :align: center
..     :target: https://www.plantuml.com/plantuml/svg/TL9TJy8m57tlhpZXHLcYYz-61uCXnF34d11UJCZS6bQPRMtlRF3NspB0JUBJidlEFH-v7LhA3DKV5TF-AtAXCqdeBRAgueI9zB3CUG-PXUjIKbvjX5mXySFDbc0qOqRZx05kW8jpHD5ZJQKouZiZeIHI_bbpIr64KmVJ_2nh8_gWqgXwLVfX8GpF2ShWEKMk2WwRPnAlafHdSSHn4-t4eYi-beLMGb8SC-P21gC7k0mXThQOfvDsXAVnBDWaqvTP7mVrDF7AxOssxg7SrR6krKfQtdJR8zEtTr-cpvZRxLs7lSK4evBdQ-l9lz1DWEQM6uo2a2IFjfhS1ZXa_LExQ_obbwJMN1uNQbZ_D0e6TzjAIJlQeUvzm3htxlWg7QBuispWzYTi3ilOaCl2lwuV

..     High Level Remote Protocol Flow


A High-Level description of the remote flow, from the User's perspective, is given below and shown in :ref:`fig_High-Level-Flow-Presentation`:

  1. *Authorization Request*: the Wallet Instance obtains a URL in the Same Device Flow or a QR Code in the Cross Device Flow. The URL contains ``client_id`` and ``request_uri``. The normative URL content is specified in Steps 4-7.

  2. *Request URI Request*: the Wallet Instance reads ``client_id``, ``request_uri``, and optional ``request_uri_method`` from the outer Authorization Request before retrieving the Request Object. Retrieval is specified in Steps 9-11.

  3. *Request URI Response*: the Relying Party returns a signed Request Object to the Wallet Instance.
  4. *WI Checks*: the Wallet Instance selects exactly one trust path from the ``client_id`` prefix and verifies the Request Object under that path, as specified in :ref:`trust-evaluation:Selection at Presentation` and in Steps 12-15.

     .. note::
       When the Age Verification attestation is the only credential requested, the Wallet Instance does not select a trust path and does not verify the Request Object signature. See :ref:`age-verification-zkp:Verifier-Trust Exemption`.

  5. *Authorization Response*: the Wallet Instance presents the requested information using ``direct_post.jwt``.
  6. *RP Checks*: The Relying Party validates the encrypted response and presented Credentials. Trust in each presented Credential follows :ref:`trust-evaluation:Trust Framework Selection` and is independent of the Relying Party's Trust Framework.
  7. *Relying Party Response*: the Wallet Instance informs the User about the successful authentication with the Relying Party, and the User continues the navigation.

Below is a sequence diagram that details the interactions between all the involved parties.

.. plantuml:: plantuml/credential-presentation-remote-flow.puml
    :width: 99%
    :alt: The figure illustrates the Remote Protocol Flow.
    :caption: `Remote Protocol Flow. <https://www.plantuml.com/plantuml/svg/fLLDRnit4BtlhnYeXzY0_942FTI0YpYosxXnQqMswui1OSGTIOmeSikFbRT5_dk7ItEpjkGMHG01mf8pxxrv77BUEO_MXxKgC7YZmtf6jZWJtbWOt3co0q07ePYPn_Jzni4vrLAG6y1tLtAnzEzLeA9Y42baXTh3u1wL8W-Nch6re1PYypmaCDG1BaZxH805wHAO9J5DI3LIBs3CESthHC_27lJUzLdmInWfoRZxBN3z8eCL-U20oIeZdyWTTUH5W8EVMCq9tDCCRiZ6Ia5ZBHVefT55m1XGqmbCwCz0piFO6a_2KyahpWGhg3WzvLLoBA9DWl4I7S7fQL5JpZudJtOjDK59BOStbL5cqG2o5D5MC9KbL9Rcyh50vM5aZSlc5y0eMUgd2LHi9Mma5s-fb9RrGBJ2MFbNAo6hvRnKGJY1cwNPn5nXoeZNLhxXPO6wMoRb26vmJRju9qzKHqiM-Hzy37ofQxCYICqH7I-Ap7bb12g8xGN8C5ox5CdlJLP5AXP5ZoYyQi1e0c-3yrmv5pstPltLjDQjB0xcocnOHWQQ4FRy7O9DGgV1ocSVqpLnFILdHhJjZTFAjEKnSZxJL1dmFfRe4V1PNXlxjG4kQbG1FUKiWHNEf99UakFGQFmkrWM76WiuSwHVqFzoSGjEBZILNMzUppwp1Tj2elb9p9ExEzDc3QVDoP8MbCuhMl7um_6FKsxe9LpSdL_UjmVGy_SFidBUmFraV3RYM344HJY7c32ClRqLZqgoMnGp9gCT6xjhIisUM5RKf4Or5MbPJkTKaarj-7lxX-fLrjksYKPBbBfLDvSStHtXhWnB2-bymZ-8dUgR9vJVqAwsdFWt-IjPTbIf2ZPvYr2MYMNOnGwxzyj5qUbMmFdeqnKumIPiOrJzvmZxDpN51dwHfAiKDb17sJ8g7X_b1v19SWVnHYkNbuwCpQjWECsoqYBadXeP7IcFhlCEC-NUry8s5KDjFHgkYbcmb-xkDDwnmyyRlz-zdA_Mn0gbBgaY7Us2aQNMDbHmwLmWcvwB7iveIM858x8vZWyAjG-M8BWuLFoIKXALst1lN3om8Jpe3qQL3F-H6dZF2ZYpbr-5cP8YXhAwkD97yYQPtJ1At1fRO-R0FoxRaNDSrs5Fy5qLoqwlvDCsx0bZLf8LjtlbVhgYlGUxcmVFxlk7szlnqTl3j_3zyJ5SVtpGyFSW1yOdOd02I-yh1y6gF5RIqKpZM80lgStJ6FZPA6KsqCzFrp4DhF-XeviMZilz5Mky4LPM7aGygfCNem6SZtQmzhq8apinoKssx3EWIsG1lxdgB-trh3kytkItUVA_uv2mLly0>`_


.. .. Figure:: ../../images/cross_same_device_auth_seq_diagram.svg
..     :figwidth: 100%
..     :align: center
..     :target: https://www.plantuml.com/plantuml/svg/fLPDRnit4BtpLmpKGssWIPCU3RX8eXgnaxHMBIM-630exaXYJP5RSYX5BVBVEuFHhZwK5W6gcxGpxyrxyx5wLSXcgijWRAKKwtAAsHZpsb7ACFXOC0_05gZ6JDDd_U7x0h_WoZii0_ZkWvylw4seQ5h6ySwtDX8Cxcq8I70J6Juw50nO7uPKXdfcvnX96Qp1s02pRAdkC6nydCE8apR_pdGGzX3FRbzNMi0mU0O-5sHO7MLmILGBC5kR_9QzOC_E7-l8homXowxmx6UezWBkSGfZpA8RebtvkIMVubweDGtk9rh9NE45tE6V5Gl1A2T2HzZmBoNLxD2Ooql-6Gj6iW87euKj29UNFQvKly8EYlri6G9stW5jMdo8bA11GGUNKodyHGg5bA7O9UfN1L8r2re6Q1a1rfxj-lrkc1e9XqN66RZ4zVWejj82eUO0lJWjoMprrGiOBz9QmZeGGHKa5xnxaWUAEQr4AHvuP7SgryRCSwej3BdyRhuWnR0nQ-5PCu-paJb0IAHPHdgZZpuaPmF8R8Ajp1Z9EsrFdtsrig4A4-LQI5Lpf5J9uO-UuMmWyBE-NRVJFyJFwGQuVCmOsK3WppOiQzXZpVvnYRH83NYPeotsw7OyCQ2VTTS-de2LRn2ssy5fjh5aWPBKiW_PJsU7iMy-w6St5ZjnYnwSq4KljZZRsgaFdZmMISLGy1i4lBsQI1TZ8cXrGa_aT4u9Q_7pY4q72adDc-Mq_4zfA7rKBThB3kYm2qORVZI3fyqzE0RmQ-UlZGsqANWd5dH9dp3xsGQ4prBD26dMAJajO9TbWsVCNX57VXgTbNCDg3jJPYdB7ebnH_T4WOOfpdnUOdDuDdfpPO10RbdA_Yyz3dmsMa64XwWzMhMFb9um_W1oq_3aQ9nEXwhsTXhmyF2GuEmblIOI5SECZQoJ3N1JIiKC4zcVXoYUxinuTp-1SMUaedG3xx0KtRGUofWS4sUb5MOEuzD-y_PwylRkwkety_MC2mFFOBX0FYZNAJISzXutyCR7HhejfN1UcaaBHwaK1X1DjSXJaFaIkBPEWtVmn9dJL3d7H_bzNoCbhaV6GhqQgItFZT1VVQPidKvxuuiBgM03bYZxQIKi86KugL6souRG3xvd0j11p0XsPNsG1ZoNeHOdqEnPzh5jjhtIWzQ9ENCfFNc4Ai-nEJVTnHpBWTU3gLF1RCpeI9RDx1RhUZ8P_VZo-KluwSKBk7tFBVnxi1ywaBS2jKNEVGUay_RevAv_sOwuvHgB5dZ0j7VNHTZN3te-AJTL-iQAznTbVNGBz6rKs3zunmQFNVOjQJSkZju9kYkoGsT2q2soIbQJptTY2fgY1LNxlptyeYTi1wr67VnNKB3kbT3s_nco_cSuMVAkjD5fvD7Bzj2nLqnTb-4V

..     Remote Protocol Flow


The details of each step shown in the previous picture are described below.

**Steps 1-2**: The User requests to access to a protected resource of the Relying Party.

**Step 3**: The Relying Party creates a fresh, cryptographically random state value with sufficient entropy, binds it to the user-agent session (e.g., using an HTTP secured cookie), and stores it server-side with a short expiration time. It then inspects the user-agent to determine whether the flow occurs on the same device as the user-agent.

**Steps 4-7 (Authorization Request)**: The Relying Party invokes the Wallet Instance and passes the Authorization Request by reference.

The Relying Party MUST support both of the following remote flows (:ref:`RPR-84 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`):

* **Same Device**: the Relying Party MUST provide the Wallet Instance with an HTTP URL using a redirect (``302``) or an HTML href (:ref:`RPR-01 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).
* **Cross Device**: the Relying Party MUST provide a ``QR Code`` which the User frames with the device camera or with the Wallet Instance (:ref:`RPR-03 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).

The Relying Party SHOULD invoke the Wallet Instance of the Wallet Solution that the User chooses.
The User SHOULD indicate the Wallet Solution on the Selection Page described in :ref:`functionalities:User Experience Design`.

When the Selection Page is supported, the User selects the Wallet Solution. The Relying Party then retrieves the Wallet metadata as described in :ref:`wallet-metadata-retrieval:Wallet Metadata Retrieval Flow`.

When ``authorization_endpoint`` is present in the Wallet metadata and its value is an HTTPS URL, that URL is a universal link. The operating system associates that URL with the installed Wallet Instance and starts that Wallet Instance when the User opens it. The Relying Party SHOULD place that URL in the HTML href of the Same Device Flow or in the QR Code of the Cross Device Flow.

When ``authorization_endpoint`` is absent, or when its value is not an HTTPS URL, on the EUDIW path the Relying Party MUST use ``eu-eaap://``.
The Wallet Instance MUST support ``eu-eaap://`` for its ``authorization_endpoint`` ([`ETSI TS 119 472-2`_] clause 6.4.1, OIDFVP-HAIP-REDIRECTS-03).
The Wallet Instance MUST support ``openid4vp://``. ``openid4vp://`` is defined in Section 13.1.2 of [`OpenID4VP`_].
The Wallet Instance MUST support ``haip-vp://``. ``haip-vp://`` is defined in Section 5.1 of [`OPENID4VC-HAIP`_].
When ``authorization_endpoint`` is absent, or when its value is not an HTTPS URL, on the National path the Relying Party MUST use one of ``openid4vp://``, ``haip-vp://``, and ``eu-eaap://``.

When the Relying Party does not support the Selection Page, or when Wallet metadata retrieval fails, the Relying Party MUST invoke the Wallet Instance with the scheme required above for that path.

For a redirect flow, the Relying Party provides the user-agent with a JavaScript page inspecting the status endpoint and the Wallet Instance with a URL containing the Authorization Request. The Request Object is passed by reference only. The URL MUST contain ``client_id`` and ``request_uri``. The URL MUST NOT contain ``request``, as detailed in `OPENID4VC-HAIP`_.

  In the **Cross Device Flow**, the Authorization Request is presented as a QR Code displayed to the User. The User scans the QR Code using the Wallet Instance and retrieves a URL.
  Below is represented a non-normative example of a QR Code issued by the Relying Party.

  .. only:: format_html

    .. figure:: ./images/svg/verifier_qr_code.svg
      :figwidth: 50%
      :align: center
      :alt: QR code displayed by the Relying Party in the cross-device flow.

  .. only:: format_latex

    .. figure:: ./images/pdf/verifier_qr_code.pdf
      :width: 50%
      :align: center
      :alt: QR code displayed by the Relying Party in the cross-device flow.

  .. note::
    The *error correction level* chosen for the QR Code MUST be Q (Quartily - up to 25%), since it offers a good balance between error correction capability and data density/space. This level of quality and error correction allows the QR Code to remain readable even if it is damaged or partially obscured (:ref:`RPR-77 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).

  The URL inside the QR Code contains ``client_id``, ``request_uri``, and optional ``request_uri_method`` parameters (:ref:`WP_076–077 <wallet-credential-presentation-testcases>`).
  Below is represented a non-normative example of the QR Code raw payload with Request Object by reference:

  .. literalinclude:: ../../examples/shared/remote-flow-qr.txt
     :language: text

  An official, self-contained HTML template for this **Cross Device** QR code page—including header, footer, accessibility, multilingual copy, and a configurable demonstrative payload—is provided in the :ref:`official-resources:HTML Components` section (**IT-Wallet Presentation QR Code Page**). It is linked from the wallet cards on the **IT-Wallet Selection Page** in the same section.

  Conversely, in the **Same Device Flow**, the Relying Party uses an HTTP response redirect (with status code set to 302) or an HTML page with an href button (:ref:`WP_076–077 <wallet-credential-presentation-testcases>`).
  
    * For the EUDIW path, the URL uses ``client_id`` with the ``x509_hash`` prefix, ``eu-eaap://`` invocation, and ``request_uri``. 
    * For the National path it uses the ``openid_federation`` prefix.
  
  Below is a non-normative example with Request Object by reference:

  .. literalinclude:: ../../examples/shared/remote-flow-same-device.http
     :language: http


**Step 8**: The Wallet Instance evaluates the trust with the Relying Party using exactly the framework selected by the ``client_id`` prefix (:ref:`WP_078–080 <wallet-credential-presentation-testcases>`). 

* For ``x509_hash``, it follows :ref:`trust-evaluation:EUDIW Authentication`, :ref:`trust-evaluation:EUDIW Authorization`, and :ref:`trust-evaluation:EUDIW Metadata Retrieval and Validation`. 
* for ``openid_federation``, it follows :ref:`trust-evaluation:Federation Entity Authentication`, :ref:`trust-evaluation:Authorization`, and :ref:`trust-evaluation:Metadata Retrieval and Validation`.

**Steps 9-11 (Request URI Request)**: The Wallet Instance reads ``request_uri_method`` from the outer Authorization Request before retrieving the signed Request Object (:ref:`WP_083 <wallet-credential-presentation-testcases>`).

  - If it is provided and is equal to ``post``, the Wallet Instance MUST provide its metadata to the Relying Party with an HTTP POST request and content type ``application/x-www-form-urlencoded``. The Relying Party updates the Request Object according to the Wallet Instance technical capabilities.

    The following is a non-normative example of an HTTP request made by the Wallet Instance to the Relying Party.

    .. code-block:: http

      POST /request HTTP/1.1
      Host: client.example.org
      Content-Type: application/x-www-form-urlencoded
      Accept: application/oauth-authz-req+jwt

      wallet_metadata=%7B%22vp_formats_supported%22%3A%20%7B%22dc%2Bsd-jwt%22%3A%20%7B%22sd-jwt_alg_values%22%3A%20%5B%22ES256%22%2C%20%22ES384%22%5D%7D%2C%22mso_mdoc%22%3A%7B%22issuerauth_alg_values%22%3A%5B-9%2C-51%5D%2C%22deviceauth_alg_values%22%3A%5B-9%2C-51%5D%7D%7D%2C%22request_object_signing_alg_values_supported%22%3A%20%5B%22ES256%22%5D%2C%22client_id_prefixes_supported%22%3A%5B%22openid_federation%22%2C%22x509_hash%22%5D%7D&wallet_nonce=qPmxiNFCR3QTm19POc8u

    Where the body of the request prior to being encoded in `application/x-www-form-urlencoded` by the Wallet corresponds to:

    .. code-block:: json

      {
        "wallet_metadata": {
          "vp_formats_supported": {
            "dc+sd-jwt": {
                "sd-jwt_alg_values": ["ES256", "ES384"]
            },
            "mso_mdoc": {
                "issuerauth_alg_values": [-9, -51],
                "deviceauth_alg_values": [-9, -51]
            }
          },
          "request_object_signing_alg_values_supported": ["ES256"],
          "client_id_prefixes_supported": ["openid_federation", "x509_hash"]
        },
        "wallet_nonce": "qPmxiNFCR3QTm19POc8u"
      }

  - If ``request_uri_method`` is equal to ``get`` or is not present, the Wallet Instance MUST request the signed Request Object using HTTP GET (:ref:`WP_082 <wallet-credential-presentation-testcases>`).

**Step 12 (Request URI Response)**: The Relying Party issues the Request Object by signing it with one of its cryptographic private keys. 

* For ``openid_federation``, the Wallet Unit MUST evaluate trust using the Federation Entity Authentication and National Authorization (:ref:`trust-evaluation:Federation Entity Authentication` and :ref:`trust-evaluation:Authorization`). The Wallet Unit MUST obtain the ``openid_credential_verifier`` metadata through :ref:`trust-evaluation:Metadata Retrieval and Validation`. The Wallet Unit MUST verify the signature with the key identified by ``kid`` in that metadata.
* For ``x509_hash``, the Wallet Unit MUST verify the leaf certificate hash against ``client_id``. The Wallet Unit MUST validate the WRPAC path against the Providers of WRPAC LoTE. The Wallet Unit MUST verify the signature with the WRPAC key, as defined in :ref:`trust-evaluation:EUDIW Authentication`.

The Wallet Instance MUST NOT switch paths (:ref:`WP_084 <wallet-credential-presentation-testcases>`).
The Wallet Instance MUST NOT retry verification with evidence from the other path.

  Below is a non-normative example of the Redirect URI Response:

  .. literalinclude:: ../../examples/shared/remote-flow-1.http
     :language: http

**Steps 13-15 (WI Checks)**: The Wallet Instance verifies the Request Object, which is in the form of a signed JWT, and checks that the outer-request and signed-request ``client_id``, ``iss``, and Relying Party identity are consistent under the selected prefix (:ref:`WP_085–086 <wallet-credential-presentation-testcases>`).

  The following are non-normative examples of Request Objects in the form of decoded headers and payloads. Each example uses exactly one trust framework.

  The following non-normative example is the EUDIW Request Object that uses ``x509_hash``.

  .. literalinclude:: ../../examples/shared/remote-flow-2.json
     :language: json

  .. literalinclude:: ../../examples/shared/remote-flow-3.json
     :language: json

  The following non-normative example is the National Request Object that uses ``openid_federation``.

  .. literalinclude:: ../../examples/shared/remote-flow-4.json
     :language: json

  .. literalinclude:: ../../examples/shared/remote-flow-5.json
     :language: json

* For ``x509_hash``, the Wallet Instance authenticates the WRPAC, validates the WRPRC, and binds the direct or intermediated Relying Party identity to the WRPAC, WRPRC, and the ``data.identifier`` member of the ``verifier_info`` element whose ``format`` is ``registrar_dataset`` according to :ref:`trust-evaluation:EUDIW Authentication` and :ref:`trust-evaluation:EUDIW Authorization`. It checks the Service Provider entitlement and the exact, case-sensitive DCQL scope.

* For ``openid_federation``, the Wallet Instance validates the registration Trust Mark, its entitlements, and its exact, case-sensitive scope. The Wallet Instance MUST NOT treat WRPAC or WRPRC material as National trust evidence.

A failed evaluation terminates processing. The Wallet Instance MUST NOT trigger a retry under the other framework (:ref:`WP_087 <wallet-credential-presentation-testcases>`).

.. _remote-presentation-consent:

**Steps 16-17 (User Consent)**: Before disclosure, the Wallet Instance MUST display the verified Relying Party. The Wallet Instance MUST display the verified Service. The Wallet Instance MUST display the intended use or purpose. The Wallet Instance MUST display the requested Credentials from the authoritative authorization artifact. The Wallet Instance MUST display the requested attributes from the authoritative authorization artifact. On the National path, the Wallet Instance MUST also display the Federation Intermediate when applicable. In an EUDIW intermediated flow, the Wallet Instance MUST display the intermediated Relying Party. The Wallet Instance MUST NOT display Intermediary trade names. The User authorizes and consents to presentation by selecting the data to release (:ref:`WP_088 <wallet-credential-presentation-testcases>`).

**Step 18 (Authorization Response)**: The Wallet Instance provides the encrypted Authorization Response to the Relying Party using an HTTP POST with response mode ``direct_post.jwt``.

  Below is a non-normative example of the Authorization Response:

  .. literalinclude:: ../../examples/shared/remote-flow-6.http
     :language: http

  Below is a non-normative example showing the decrypted JWE protected header and the payload of the JWT contained in the response, before base64url encoding. The ``vp_token`` parameter value corresponds to the format used when the DCQL query language is used in the presentation request.

  .. literalinclude:: ../../examples/shared/remote-flow-jwe-protected-header.json
     :language: json

  .. literalinclude:: ../../examples/shared/remote-flow-7.json
     :language: json

.. note::
  When returning a requested Credential in ``mso_mdoc`` format in the ``vp_token``, the Wallet Instance MUST cryptographically bind the mdoc presentation to the current OpenID4VP transaction, as defined in `OpenID4VP`_ Appendix B.2.

.. _remote-presentation-verification:

**Steps 19-22 (RP Checks)**: The Relying Party verifies the encrypted Authorization Response, extracts the ``vp_token``, and validates its overall format and each presentation against the DCQL query.

For SD-JWT VC, issuer-key resolution MUST use the X.509 ``x5c`` chain excluding the trust anchor and a non-self-signed signing certificate.
The Relying Party MUST validate the issuer signature.
The Relying Party MUST validate the holder signature.
The Relying Party MUST validate the proof of possession.
The status check is specified in :ref:`credential-revocation:Checking Credentials Statuses`.

Presentation-signature validation MUST support at least ES256 on P-256 with SHA-256.
Hash validation MUST support SHA-256.

Trust in each presented Credential is governed by that Credential's Rulebook and is independent of the Relying Party trust path.
Selecting ``x509_hash`` MUST NOT imply Federation-based Credential Issuer trust.

If all verifications succeed, the Relying Party updates the User session.

**Steps 23-24 or 25 (Relying Party Response)**: The Relying Party provides to the Wallet Instance the response about the presentation, which informs the User.

  Upon receiving and validating the Authorization Response at the Response Endpoint, the Relying Party returns to the Wallet Instance an HTTP 200 OK.
  In the Same Device Flow, the Relying Party MUST include the ``redirect_uri`` parameter in the response to the Wallet Instance (:ref:`RPR-83 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).
  Upon receiving the ``redirect_uri``, the Wallet Instance MUST perform a redirect to the URL specified by the ``redirect_uri``.
  In the Cross Device Flow, the response does not include ``redirect_uri``.
  The Wallet Instance does not redirect.

  The following is a non-normative example of the response in the Same Device Flow.

.. literalinclude:: ../../examples/shared/remote-flow-8.http
   :language: http

**Steps 26-27**: The JavaScript page is inspecting the status endpoint.

  Below is a non-normative example of the HTTP Request to the status endpoint, where the parameter ``id`` contains an opaque and random value:

  .. literalinclude:: ../../examples/shared/remote-flow-9.http
     :language: http

  When the Wallet Instance has provided the presentation to the Relying Party's **response_uri** endpoint and, in the Same Device Flow, the user-agent has successfully returned via ``redirect_uri`` within the same user session, the User authentication is successful. The Relying Party updates the session cookie allowing the user-agent to access to the protected resource. A redirect URL is provided carrying the location where the user-agent is intended to navigate.
  The following is a non-normative example of the response with the ``redirect_uri`` from the Relying Party to the user-agent.

  .. literalinclude:: ../../examples/shared/remote-flow-10.http
     :language: http

**Steps 28-29**: In the Same Device Flow, the user-agent is redirected to the redirect URI to continue the navigation with the protected resource made available to the User (:ref:`WP_094 <wallet-credential-presentation-testcases>`). The Relying Party MUST consider the transaction completed only if the redirect back is received in the same user session in which the flow was initiated. Otherwise the Relying Party MUST reject the presentation.
In the Cross Device Flow, completion does not depend on that redirect.

.. _remote-presentation-logging:

.. note::
    During each Credential presentation transaction executed through the remote flow, the Wallet Instance MUST create and maintain a corresponding transaction record in the transaction log (see :ref:`wallet-instance-dashboard:Wallet Instance Dashboard and Transaction Logging`).

    The transaction record MUST be created once the Wallet Instance has accepted the presentation request for processing (i.e., after request validation and Relying Party trust/policy checks, Steps 13–15). At this point, the record MUST include the transaction metadata and the request context available at that stage (e.g., the requested Credential type(s) and the identifier(s) of the requested attributes), without logging any attribute values.

    The record MUST be updated as the transaction progresses to reflect the evolving transaction state and result context (e.g., what was actually presented after User consent and response preparation/sending, Steps 16–18), without logging any attribute values.

    The record MUST be finalized when the transaction ends, indicating the outcome (e.g., completed, failed, or aborted. Steps 23–29).


Authorization Request
^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The URL parameters contained in the Relying Party Authorization Request are described in the table below.

.. list-table::
   :class: longtable
   :widths: 25 50
   :header-rows: 1

   * - **Name**
     - **Description**
   * - **client_id**
     - REQUIRED. Unique identifier of the Relying Party. The value MUST use one of the following Client Identifier Prefixes (as defined in `OpenID4VP`_, Section 5.9): ``openid_federation`` (Relying Party’s Entity Identifier in a Trust Chain) or ``x509_hash`` (base64url-encoded SHA-256 hash of the Relying Party’s X.509 certificate).
   * - **request_uri**
     - REQUIRED. The HTTPS URL where the Relying Party provides the signed Request Object to the Wallet Instance. The Request Object MUST be retrieved by reference.
   * - **request_uri_method**
     - OPTIONAL only if ``request_uri`` is present. Otherwise it MUST NOT be present. The value MUST be ``get`` or ``post`` (:ref:`RPR-07 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`, :ref:`RPR-08 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`, :ref:`RPR-09 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`). If it is not provided or is equal to ``get``, the Wallet Instance MUST fetch the Request Object with HTTP ``GET``. If it is equal to ``post``, the Wallet Instance MUST provide its metadata in the HTTP POST body, encoded as ``application/x-www-form-urlencoded``.

.. note::
   The value corresponding to the ``request_uri`` endpoint SHOULD be randomized, according to :rfc:`9101#section-5.2.1`.

.. _endpoint-mix-up-protection:

Endpoint Mix-Up Protection
^^^^^^^^^^^^^^^^^^^^^^^^^^

.. warning::
   For redirect flows, to prevent endpoint mix-up attacks, the values of ``request_uri``, ``response_uri`` and ``redirect_uri`` MUST each be attested by a trusted third party.
   Under the National Trust Framework, the Wallet Unit MUST evaluate trust using the Federation Entity Authentication and National Authorization (:ref:`trust-evaluation:Federation Entity Authentication` and :ref:`trust-evaluation:Authorization`), and the values MUST match the corresponding ``request_uris``, ``response_uris`` and ``redirect_uris`` parameters in the ``openid_credential_verifier`` metadata obtained through :ref:`trust-evaluation:Metadata Retrieval and Validation`.
   Under the EUDIW Trust Framework they MUST satisfy the WRPAC/WRPRC identity and endpoint binding, as specified in :ref:`trust-evaluation:EUDIW Authentication` and :ref:`trust-evaluation:EUDIW Authorization`. Evidence from the unselected framework MUST NOT authorize an endpoint.

   This requirement applies to ``request_uri`` as specified in :ref:`WP_081 <wallet-credential-presentation-testcases>` and :ref:`RPR-85 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`.


Request URI Request
^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The Relying Party SHOULD provide the POST method with its ``request_uri`` endpoint allowing the Wallet Instance to inform the Relying Party about its technical capabilities.

This feature can be useful when, for example, the Wallet Instance supports a restricted set of features, supported algorithms or a specific url for its ``authorization_endpoint``, and any other information that it deems necessary to provide to the Relying Party for interoperability.

.. warning::
  The Wallet Instance, when providing its technical capabilities to the Relying Party, MUST NOT include any User information or other explicit (:ref:`RPR-86 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`) information regarding the hardware used or usage preferences of its User (:ref:`RPR-86 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).

When ``request_uri_method`` is ``post``, the Wallet Instance provides the metadata as specified in Steps 9-11 (:ref:`WP_083 <wallet-credential-presentation-testcases>`).
The request and its parameters are defined in Section 5 (Authorization Request) of `OpenID4VP`_. Below are the normative details and references about the parameters to be used by the Wallet Instance in the request (:ref:`WP_083a–083c <wallet-credential-presentation-testcases>`).

.. list-table:: Request URI Endpoint Parameters
   :class: longtable
   :widths: 20 80
   :header-rows: 1

   * - **Parameter**
     - **Description**
   * - `wallet_metadata`
     - REQUIRED in the request body when ``request_uri_method`` is ``post``. JSON object with metadata parameters. See `OpenID4VP`_, Section 10.1 and the table below, "Wallet Metadata Parameters".
   * - `wallet_nonce`
     - RECOMMENDED. String used by Wallet Instance to prevent replay of the Relying Party's responses.


.. _table_wallet_metadata_parameters:
.. list-table:: Wallet Metadata Parameters
   :class: longtable
   :widths: 20 80
   :header-rows: 1

   * - **Parameter**
     - **Description**
   * - `vp_formats_supported`
     - REQUIRED. Object containing a list of name/value pairs, where the name is a Credential Format Identifier and the value defines format-specific parameters that a Wallet supports. See `OpenID4VP`_ Appendix B. Wallet Instances MUST support the Credential Format Identifiers required by `OPENID4VC-HAIP`_ (including ``dc+sd-jwt`` and ``mso_mdoc``).
   * - `client_id_prefixes_supported`
     - REQUIRED. A non-empty array of the Client Identifier Prefixes that the Wallet Instance supports. Wallet Instances MUST include both ``x509_hash`` (EUDIW / [`OPENID4VC-HAIP`_]) and ``openid_federation`` (National Trust Framework).
   * - `request_object_signing_alg_values_supported`
     - OPTIONAL. See OpenID Connect Discovery.


.. note::
  In the IT Wallet, legacy Relying Parties using an ``https`` URI as ``client_id`` are treated as using the ``openid_federation`` prefix for backward compatibility. Their trust is established and validated through Trust Chain resolution. This does not define a third client identifier path or a ``pre-registered`` default.

.. note::
  The ``wallet_nonce`` parameter is RECOMMENDED for Wallet Instances that want to prevent reply of their http requests to the Relying Parties.
  When present, the Relying Party MUST evaluate it (:ref:`RPR-81 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).


Request URI Response
^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The Relying Party issues the signed Request Object using the content type set to ``application/oauth-authz-req+jwt``. For the content of the Request Object see Section :ref:`remote-flow:Request Object`.

Request URI Endpoint Errors
"""""""""""""""""""""""""""

When the Relying Party encounters errors while issuing the Request Object from the ``request_uri`` endpoint, it MUST return an error response with ``application/json`` as the content type.
The response MUST include the following parameters:

* ``error``: The error code.
* ``error_description``: Text in human-readable form providing further details to clarify the nature of the error encountered.

The following table lists the HTTP Status Codes and related error codes that MUST be supported for the error response:

.. list-table::
   :class: longtable
   :widths: 20 20 60
   :header-rows: 1

   * - **Status Code**
     - **Error Code**
     - **Description**
   * - ``400 Bad Request``
     - ``invalid_request``
     - The Request Object could not be retrieved due to an invalid or malformed request at the ``request_uri`` endpoint. (:rfc:`6749#section-4.1.2.1`).
   * - ``500 Internal Server Error``
     - ``server_error``
     - The request cannot be fulfilled because the Request URI Endpoint encountered an internal problem. (:rfc:`6749#section-4.1.2.1`).
   * - ``503 Service Unavailable``
     - ``temporarily_unavailable``
     - The request cannot be fulfilled because the Request URI Endpoint is temporarily unavailable (e.g., due to maintenance or overload). (:rfc:`6749#section-4.1.2.1`).


The following is an example of an error response from ``request_uri`` endpoint:

.. literalinclude:: ../../examples/shared/remote-flow-11.http
   :language: http

Upon receiving an error response, the Wallet Instance SHOULD inform the User of the error condition in an appropriate manner (:ref:`WP_089 <wallet-credential-presentation-testcases>`).
The Wallet Instance SHOULD log the error (:ref:`WP_089a <wallet-credential-presentation-testcases>`).
The Wallet Instance MAY attempt to recover from certain errors if feasible.
Recovery MUST remain within the selected transport and trust path.
A new QR code MAY be offered where applicable (:ref:`WP_089b <wallet-credential-presentation-testcases>`).

Request Object
^^^^^^^^^^^^^^^^^^^^^^^^^^^^
The JWT header parameters are described below:

.. list-table::
   :class: longtable
   :widths: 25 50
   :header-rows: 1

   * - **Name**
     - **Description**
   * - **alg**
     - REQUIRED. Algorithm used to sign the JWT, according to [:rfc:`7516#section-4.1.1`]. It MUST be one of the supported algorithms in Section :ref:`algorithms:Cryptographic Algorithms`. It MUST NOT be set to ``none`` or to a symmetric algorithm (MAC) identifier. For signed presentation-request validation, implementations MUST support at least ES256 using P-256 and SHA-256 (:ref:`RPR-88 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).
   * - **typ**
     - REQUIRED. Media Type of the JWT, as defined in [:rfc:`7519`] and [:rfc:`9101`]. The value MUST be ``oauth-authz-req+jwt`` (:ref:`RPR-89 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).
   * - **kid**
     - On the National path only. REQUIRED when ``client_id`` uses the ``openid_federation`` prefix. It identifies the public key in the Federation metadata obtained after :ref:`trust-evaluation:Federation Entity Authentication` and :ref:`trust-evaluation:Metadata Retrieval and Validation`, as defined in [:rfc:`7517`]. It is not EUDIW authentication evidence.
   * - **trust_chain**
     - On the National path only. OPTIONAL sequence of Entity Statements composing the Relying Party Trust Chain, as defined in `OID-FED`_ Section 4.3 *Trust Chain Header Parameter*. It is not EUDIW authentication evidence.
   * - **x5c**
     - On the EUDIW path only. REQUIRED when ``client_id`` uses the ``x509_hash`` prefix. It contains the WRPAC first, followed by its cryptographic chain up to but excluding the trust anchor. The WRPAC MUST be used to verify the JWT signature. The chain MUST be valid against the Providers of WRPAC LoTE, as defined in :ref:`trust-evaluation:EUDIW Authentication`. The WRPAC binds the Relying Party identity and applicable presentation endpoints according to :ref:`trust-evaluation:EUDIW Authorization`. It is not National authentication evidence.

.. note::
   For ``x509_hash``, the ``x5c`` header MUST contain the WRPAC first. The ``x5c`` header MUST NOT include the trust anchor, as required by `OPENID4VC-HAIP`_. The chain MUST validate to a trust anchor obtained from the Providers of WRPAC LoTE according to :ref:`trust-evaluation:EUDIW Authentication`. See Section :ref:`infrastructure-trust:X.509 Certificate Profile` for background on X.509 certificate chain validation.

The JWT payload parameters are described herein:

.. list-table::
   :class: longtable
   :widths: 25 50
   :header-rows: 1

   * - **Name**
     - **Description**
   * - **client_id**
     - REQUIRED. Unique Identifier of the Relying Party. It MUST use the same prefix-qualified value as the Authorization Request. It MUST identify the same Relying Party as ``iss`` and the selected trust evidence.
   * - **client_metadata**
     - REQUIRED for both paths. A JSON object containing the Relying Party metadata values defined in Section 5.1 of `OpenID4VP`_. It contains the following parameters:
    
       - ``jwks``. REQUIRED by [`ETSI TS 119 472-2`_]. Contains the request-specific ephemeral response-encryption public key and the applicable response-encryption capabilities. Every key MUST have ``kid`` and ``use``. Each ``kid`` MUST identify exactly one key. The Verifier metadata MUST list both ``A128GCM`` and ``A256GCM``. For ``x509_hash``, applicable RP metadata is carried here.
       - **vp_formats_supported**. Used by the Wallet Instance to determine the supported Verifiable Presentation formats.
       - **client_name** and **logo_uri**. OPTIONAL. Used for user consent display and to show the Relying Party identity in the Wallet Instance interface.
   * - **response_mode**
     - REQUIRED. It MUST be ``direct_post.jwt`` (:ref:`RPR-90 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).
   * - **aud**
     - REQUIRED on the EUDIW path. It MUST identify the intended Wallet audience and be consistent with the selected ``client_id`` and Relying Party identity.
   * - **dcql_query**
     - REQUIRED. Object representing a request for a presentation of Credentials, according to the DCQL query language defined in Section 6 of `OpenID4VP`_. On the EUDIW path, each applicable query MUST use the ETSI Trusted Lists Authority Key Identifier mechanism with ``trusted_authorities`` type ``etsi_tl``.
   * - **verifier_info**
     - REQUIRED on the EUDIW path [`ETSI TS 119 472-2`_]. An array of objects, as required by :ref:`trust-evaluation:EUDIW Authorization`.

       Each object MUST contain ``format`` and ``data``.
       The array MUST contain one object whose ``format`` is ``registrar_dataset``.
       Its ``data`` MUST be a non-empty object containing the registered ``identifier``, ``srvDescription``, ``registryURI``, ``intendedUseIdentifier``, ``purpose`` and ``policyURI`` members.
       ``srvDescription`` and ``purpose`` MUST use registered ``MultiLangString`` values.
       The array MUST contain one object whose ``format`` is ``registration_cert``.
       Its ``data`` MUST be the base64url serialization of the WRPRC.
       The array MUST NOT contain ``credential_ids`` [`ETSI TS 119 472-2`_].
       These objects are not required for ``openid_federation``, whose equivalent authorization and transparency data comes from the validated registration Trust Mark (see :ref:`trust-evaluation:Metadata Retrieval and Validation`).
   * - **transaction_data**
     - OPTIONAL. Non-empty array of strings. Each string is a base64url-encoded JSON object describing a transaction that the Relying Party requests the User to authorize, as defined in Section 5.1 of `OpenID4VP`_. The decoded object includes:
        - **type**. String that identifies the transaction data type.
        - **credential_ids**. Array referencing one or more Credentials from the ``dcql_query`` that can authorize the transaction.
        - **transaction_data_hashes_alg**. OPTIONAL, and only for ``dc+sd-jwt``. Array of strings, each a hash algorithm identifier listed in the `IANA <https://www.iana.org/assignments/named-information/named-information.xhtml#hash-alg>`_ Named Information Hash Algorithm Registry. One of these algorithms MUST be used to calculate the hashes in the ``transaction_data_hashes`` parameter of the Key Binding JWT. If omitted, the hash algorithm MUST be ``sha-256``. See `OpenID4VP`_, Appendix B.3.3.
   * - **response_type**
     - REQUIRED. It MUST be set to ``vp_token`` (:ref:`RPR-91 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).
   * - **wallet_nonce**
     - REQUIRED if previously provided by Wallet Instance (:ref:`RPR-81 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`). String value used to mitigate replay attacks of the response, as defined in Section 5.10 (Request URI Method) of `OpenID4VP`_.
   * - **response_uri**
     - REQUIRED. The Response URI to which the Wallet Instance MUST send the Authorization Response using an HTTP request using the method POST (:ref:`RPR-92 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).
   * - **nonce**
     - REQUIRED. Fresh cryptographically random number with sufficient entropy, which length MUST be at least 32 digits (:ref:`RPR-93 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).
   * - **state**
     - RECOMMENDED. Unique identifier of the Authorization Request, its value SHOULD be opaque to the Wallet Instance.
   * - **iss**
     - REQUIRED. The entity that has issued the JWT. It MUST equal the prefix-qualified ``client_id`` and the Authorization Request issuer's identity.
   * - **iat**
     - REQUIRED. Unix Timestamp, representing the time at which the JWT was issued.
   * - **exp**
     - REQUIRED. Unix Timestamp, representing the expiration time on or after which the JWT MUST NOT be valid anymore (:ref:`RPR-94 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).

.. warning::
  The ``response_uri`` parameter is subject to :ref:`endpoint-mix-up-protection` (:ref:`WP_091a <wallet-credential-presentation-testcases>` and :ref:`RPR-95 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).

.. note::
  When ``transaction_data`` is present, the Wallet Instance binds the transaction details to the Authorization Response using the Credential format mechanism.

  - **dc+sd-jwt**: the Wallet Instance MUST return ``transaction_data_hashes`` and, when applicable, ``transaction_data_hashes_alg`` inside the Key Binding JWT (KB-JWT). See `OpenID4VP`_ Appendix B.3.3.
  - **mso_mdoc**: the Wallet Instance MUST bind the data through mdoc device authentication, as defined in `OpenID4VP`_ Appendix B.2.1. If the ``type`` is not supported by the document type or is not authorized by the issuer (KeyAuthorizations), the Wallet Instance MUST reject the request.

.. note::
  The ``state`` parameter binds the Authorization Request to the response and lets the Relying Party recognize the session. It is used to prevent Cross-Site Request Forgery (CSRF) attacks by including a unique and unpredictable value.

.. note::

  ``client_metadata`` and ``client_metadata.jwks`` are required on both profiled paths because every request supplies a request-specific ephemeral response-encryption public key [`ETSI TS 119 472-2`_].
  On the National path, the Wallet Unit MUST obtain the verifier metadata from the Trust Chain (:ref:`RPR-96 <test-plans-remote-presentation:Remote Credential Verifier Test Matrix>`).
  ``client_metadata`` MUST NOT replace that metadata.
  ``client_metadata.jwks`` and the response-encryption parameters carry the request-specific ephemeral key.

Authorization Response
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
After obtaining the User authorization and consent for the presentation of the Digital Credentials, the Wallet Instance sends the Authorization Response to the Relying Party ``response_uri`` endpoint using an HTTP POST (:ref:`WP_091 <wallet-credential-presentation-testcases>`).

When the Wallet Instance uses a batch Credential, the Wallet Instance SHOULD implement a Credential selection logic, for example based on the earliest expiring Credential. The Wallet Instance MUST mark the selected Credential as consumed. At the end of the flow, the Wallet Instance MUST decrease the number of available Credentials in the batch. The Wallet Instance can use that number to control when it needs to obtain a new batch of Credentials. 

Every successful response MUST be encrypted using the request-specific ephemeral public key selected from ``client_metadata.jwks`` by its unique ``kid`` (:ref:`WP_092 <wallet-credential-presentation-testcases>`).
Every successful response MUST use ``direct_post.jwt``.
The Verifier MUST support both ``A128GCM`` and ``A256GCM``.
The Wallet Instance MUST support at least one of ``A128GCM`` and ``A256GCM``.
The Wallet Instance SHOULD prefer ``A256GCM`` when both are available [`ETSI TS 119 472-2`_].

.. note:: Why the response is encrypted?

    The response sent from the Wallet Instance to the Relying Party is encrypted to prevent a malicious agent from gaining access to the plaintext information transmitted within the Relying Party's network. This is only possible if the network environment of the Relying Party employs `TLS termination <https://www.f5.com/glossary/ssl-termination>`_. Such technique employs a termination proxy that acts as an intermediary between the client and the webserver and handles all TLS-related operations. In this manner, the proxy deciphers the transmission's content and either forwards it in plaintext or by negotiates an internal TLS session with the actual webserver's intended target. In the first scenario, any malicious actor within the network segment could intercept the transmitted data and obtain sensitive information, such as an unencrypted response, by sniffing the transmitted data.

Where the following parameters are used (:ref:`WP_093 <wallet-credential-presentation-testcases>`):

.. list-table::
   :class: longtable
   :widths: 25 50
   :header-rows: 1

   * - **Name**
     - **Description**
   * - **vp_token**
     - This object MUST contain the presented Digital Credential(s), keyed by the Credential ``id`` values from the ``dcql_query`` in the Authorization Request.
       The ``vp_token`` MUST be a JSON Object where each key corresponds to a requested Credential id, and each value is either a single presentation or an array of one or more presentations for that Credential. The encoding of each presentation depends on the Credential format, for example:

       - **dc+sd-jwt**: a compact-serialized SD-JWT VC string. The Wallet MUST append a KB-JWT whenever the presentation is cryptographically holder-bound (:ref:`WP_093a <wallet-credential-presentation-testcases>`).
       - **mso_mdoc**: a base64url-encoded CBOR ``DeviceResponse`` corresponding to the requested mdoc presentation (see `OpenID4VP`_ Appendix B.2). When multiple mdoc presentations are returned, each MUST be carried in a separate ``DeviceResponse`` aligned with the corresponding DCQL query item. In this case, the ``vp_token`` value for that Credential id MUST be an array of ``DeviceResponse`` values.

   * - **state**
     - Unique identifier provided by the Relying Party within the Authorization Request.

.. note::
    Although `OpenID4VP`_ considers SD-JWT-based Verifiable Credentials (SD-JWT VC) draft -10, the IT Wallet specification considers SD-JWT VC draft -13 (`SD-JWT-VC`_) to be in line with the version identified in `OpenID4VCI`_.

SD-JWT defines how a Holder can present a Digital Credential to a Relying Party, proving the legitimate possession of the Digital Credential. To do this, the Holder MUST include the ``KB-JWT`` in the SD-JWT by appending the ``KB-JWT`` at the end of the SD-JWT (:ref:`WP_093b <wallet-credential-presentation-testcases>`), as represented in the example below

.. code-block:: text

  <Issuer-Signed-JWT>~<Disclosure 1>~<Disclosure 2>~...~<Disclosure N>~<KB-JWT>

To validate the signature on the Key Binding JWT, the Relying Party MUST use the key material included in the Issuer-Signed-JWT. The Key Binding JWT (KB-JWT) signature validation MUST use the public key included in the SD-JWT, using the cnf parameter contained in the Issuer-Signed-JWT.

When an SD-JWT is presented, its KB-JWT MUST contain the following parameters in the JWT header (:ref:`WP_093c <wallet-credential-presentation-testcases>`):

.. list-table::
   :class: longtable
   :widths: 25 50
   :header-rows: 1

   * - **Claim**
     - **Description**
   * - **typ**
     - REQUIRED. MUST be ``kb+jwt``, which explicitly types the Key Binding JWT as recommended in Section 3.11 of :rfc:`8725`.
   * - **alg**
     - REQUIRED. Signature Algorithm using one of the specified in the Section :ref:`algorithms:Cryptographic Algorithms`.

When an SD-JWT is presented, the KB-JWT signature MUST be verified by the same public key included in the SD-JWT within the `cnf` parameter. The KB-JWT MUST contain the following parameters in the JWT payload:

.. list-table::
   :class: longtable
   :widths: 25 50
   :header-rows: 1

   * - **Claim**
     - **Description**
   * - **iat**
     - REQUIRED. The value of this claim MUST be the time at which the Key Binding JWT was issued, using the syntax defined in :rfc:`7519`.
   * - **aud**
     - REQUIRED. The intended receiver of the Key Binding JWT. The value MUST be the Client Identifier (``client_id``) of the Relying Party, including its Client Identifier Prefix (``openid_federation`` or ``x509_hash``). For example, ``openid_federation:https://relying-party.example.org``.
   * - **nonce**
     - REQUIRED. Ensures the freshness of the signature. The value type of this claim MUST be a string. The value MUST match with the one provided in the request object.
   * - **sd_hash**
     - REQUIRED. The base64url-encoded hash digest over the Issuer-signed JWT and the selected disclosures.
   * - **transaction_data_hashes**
     - REQUIRED when the request includes ``transaction_data``. Non-empty array of base64url-encoded hashes. Each hash is computed over the exact string value of the corresponding ``transaction_data`` item.
   * - **transaction_data_hashes_alg**
     - REQUIRED only when the corresponding ``transaction_data`` object includes ``transaction_data_hashes_alg``. String naming the hash algorithm actually used to compute ``transaction_data_hashes``. If that parameter was not provided, the hash function MUST be ``sha-256``.


Authorization Response Errors
"""""""""""""""""""""""""""""

There are cases where the Wallet Instance cannot validate the Request Object or the Request Object results invalid. This error occurs if the Request Object is successfully fetched from the url provided in the parameter ``request_uri`` but fails the validation checks. This could be due to incorrect signatures, malformed claims, or other validation failures, such as the revocation of the Relying Party.

If the Wallet Instance encounters an error during evaluation, it MUST send an Authorization Error Response only after the selected trust path has authenticated the applicable ``response_uri``.
If the request or endpoint has not been authenticated, the Wallet Instance MUST terminate locally.
The Wallet Instance MUST notify the User.
The Wallet Instance MUST NOT disclose Wallet or Credential availability (:ref:`WP_090 <wallet-credential-presentation-testcases>`).
For an authenticated redirect flow, the Wallet Instance sends the Authorization Error Response to the Relying Party ``response_uri`` endpoint using an HTTP POST request.
The error response MAY be unencrypted only where `OpenID4VP`_ permits it (:ref:`WP_090 <wallet-credential-presentation-testcases>`).
The Authorization Error Response MUST be encoded in the request body using the format defined by the ``application/x-www-form-urlencoded`` content type.

Below is a non-normative example of an Authorization Error Response.

.. literalinclude:: ../../examples/shared/remote-flow-12.http
   :language: http

.. warning::
  An error from one trust path is handled as specified in :ref:`trust-evaluation:Failure Handling`.

In the following table are listed error codes and descriptions that are supported for the Authorization Error Response:

.. list-table::
   :class: longtable
   :widths: 20 60
   :header-rows: 1

   * - **Error Code**
     - **Description**
   * - ``invalid_request_uri``
     - The `request_uri` in the authorization request returns an error, contains invalid data, or is otherwise malformed. :rfc:`9101`
   * - ``vp_formats_not_supported``
     - The Wallet Instance does not support any of the vp formats required by the Relying Party. `OpenID4VP`_
   * - ``invalid_request_uri_method``
     - The value of the ``request_uri_method`` parameter is neither ``get`` nor ``post``. `OpenID4VP`_
   * - ``invalid_request``
     - The request is malformed or inconsistent (e.g., it uses the ``vp_token`` Response Type but it does not include a ``dcql_query`` parameter), the Client Identifier Prefix is unsupported, or requirements of a prefix are violated (e.g., ``client_id`` with the ``x509_hash`` prefix without the required ``client_metadata``). `OpenID4VP`_
   * - ``access_denied``
     - The Wallet did not have the requested Credential, the User did not consent, or the Wallet failed to authenticate the User. `OpenID4VP`_
   * - ``invalid_client``
     - The selected Relying Party trust path cannot authenticate or authorize the Relying Party. See :ref:`trust-evaluation:Failure Handling`. `OID-FED`_ and `OpenID4VP`_
   * - ``invalid_transaction_data``
     - One or more objects in the ``transaction_data`` structure are invalid. For instance, those objects contain unknown or unsupported types, malformed (e.g., it is an object of a known type but containing unknown fields or contains fields of the wrong type for the transaction data type) or missing fields, invalid values (e.g., the ``credential_ids`` does not match), or references to unavailable Credentials. `OpenID4VP`_

Relying Party Response
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

As defined in Section 8.2. (Response Mode ``direct_post``) of the `OpenID4VP`_ specification, if the Response URI has successfully processed the Authorization Response or Authorization Error Response, it MUST respond with an HTTP status code of 200 with ``Content-Type`` of ``application/json`` and a JSON object in the response body.

In every successful redirect-based **Same Device Flow**, the Relying Party MUST add the ``redirect_uri`` parameter to the JSON object in the response body. Upon receiving the ``redirect_uri``, the Wallet Instance MUST perform a redirect to the URL specified by the ``redirect_uri``. The Relying Party MUST reject an absent ``redirect_uri``. The Relying Party MUST reject a return in a different initiating user session.
This redirect allows the Relying Party to seamlessly resume interaction with the User on the device which initiated the flow, after the Wallet Instance has transmitted the Authorization Response to the designated ``response_uri``.

The Relying Party MUST include a response code within the ``redirect_uri``. The response code is a fresh, cryptographically random number used to ensure only the receiver of the redirect can fetch and process the Authorization Response. The number could be added as a path component, as a parameter or as a fragment to the URL. It is RECOMMENDED to use a cryptographic random value of 128 bits or more at the time of the writing of this specification.
Even if an adversary manages to steal the random value used in the request to the status endpoint, their user-agent would be rejected due to the missing cookie in the request.

.. warning::
  The ``redirect_uri`` parameter is subject to :ref:`endpoint-mix-up-protection` (:ref:`WP_094a <wallet-credential-presentation-testcases>`).

Relying Party Response Errors
"""""""""""""""""""""""""""""

If any validation check, performed by the Relying Party on the Authorization Response from the Wallet Instance, fails, the Response URI endpoint MUST return an error response. The structure of this error response depends on the specific nature of the error encountered. The response MUST use ``application/json`` as the content type.
The response MUST include the following parameters:

* ``error``: The error code.
* ``error_description``: Text in human-readable form providing further details to clarify the nature of the error encountered.

The following table lists the HTTP Status Codes and related error codes that MUST be supported for the error response:

.. list-table::
   :class: longtable
   :widths: 20 20 60
   :header-rows: 1

   * - **Status Code**
     - **Error Code**
     - **Description**
   * - ``400 Bad Request``
     - ``invalid_request``
     - The response cannot be processed because it is missing required parameters, contains invalid parameters or is otherwise malformed.
   * - ``400 Bad Request``
     - ``invalid_request``
     - The Credentials presented are malformed, invalid or revoked.
   * - ``400 Bad Request``
     - ``invalid_request``
     - The Credential presentation, contained in the ``vp_token`` object, is malformed, doesn't have the required parameters or is incorrectly formatted.
   * - ``400 Bad Request``
     - ``invalid_request``
     - The "sd-jwt" returned is malformed, missing required parameters or incorrectly formatted.
   * - ``403 Forbidden``
     - ``invalid_request``
     - The signature of the KB-JWT is invalid or does not match the associated public key (JWK) referenced in the Issuer signed SD-JWT.
   * - ``403 Forbidden``
     - ``invalid_request``
     - The nonce value provided is incorrect or otherwise malformed.
   * - ``403 Forbidden``
     - ``invalid_request``
     - Trust could not be established with the Credential Issuer.
   * - ``500 Internal Server Error``
     - ``server_error``
     - The request cannot be fulfilled because the Response URI Endpoint encountered an internal problem.
   * - ``503 Service Unavailable``
     - ``temporarily_unavailable``
     - The request cannot be fulfilled because the Response URI Endpoint is temporarily unavailable (e.g., due to maintenance or overload).

Below there are two examples of HTTP responses using ``application/json`` that include both the ``error`` and ``error_description`` members:

.. literalinclude:: ../../examples/shared/remote-flow-13.http
   :language: http


.. literalinclude:: ../../examples/shared/remote-flow-14.http
   :language: http


Status Endpoint
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

This specification introduces the Relying Party Status Endpoint for implementations that choose to use it. This endpoint is an internal security feature of the implementation and is not required for interoperability.

When the Relying Party provides the Status Endpoint, this check MAY be implemented in the form of JavaScript code, within the page that shows the QR Code or the href button pointing to the request URL.
The JavaScript code makes the user-agent check the status endpoint using either a polling strategy (in seconds) or a push strategy (e.g., WebSocket).

Since the HTML page and the status endpoint are implemented by the Relying Party, the implementation details of this solution are the responsibility of the Relying Party, as this is related to the Relying Party's internal API. However, the text below describes an example implementation.

The Relying Party binds the request of the user-agent, with a session cookie marked as ``Secure`` and ``HttpOnly``, with the issued request.
The request url SHOULD include a parameter with a random value. The HTTP response returned by this status endpoint MAY contain the HTTP status codes listed below:

* **201 Created**. The signed Request Object was issued by the Relying Party that waits to be downloaded by the Wallet Instance at the ``request_uri`` endpoint.
* **202 Accepted**. This response is given when the signed Request Object was obtained by the Wallet Instance.
* **200 OK**. The Wallet Instance has provided the presentation to the Relying Party's ``response_uri`` endpoint and the User authentication is successful. The Relying Party updates the session cookie allowing the user-agent to access to the protected resource. A redirect URL is provided carrying the location where the user-agent is intended to navigate.

Status Endpoint Errors
""""""""""""""""""""""

If instead any validation check performed by the Relying Party fails, the QRCode page SHOULD be updated with an error message. Moreover, the status endpoint MUST return an error response, whose structure depends on the nature of the error. The response MUST use ``application/json`` as the content type.
The response MUST include the following parameters:

* ``error``: The error code.
* ``error_description``: Text in human-readable form providing further details to clarify the nature of the error encountered.

The following table lists the HTTP Status Codes and related error codes that MUST be supported for the error response:

.. list-table::
   :class: longtable
   :widths: 20 20 60
   :header-rows: 1

   * - **Status Code**
     - **Error Code**
     - **Description**
   * - ``401 Unauthorized``
     - ``authentication_failed``
     - The Wallet Instance or its User have rejected the request, the request is expired, or other errors prevented the authentication.
   * - ``403 Forbidden``
     - ``invalid_session``
     - Either the session id provided in the request is invalid.


Redirect URI
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
The ``redirect_uri`` value MUST be used with an HTTP method GET by the user-agent to redirect the User to a specific Relying Party's endpoint in order to complete the process.


Redirect URI Errors
"""""""""""""""""""

When the user-agent is redirected to the Redirect URI provided by the Relying Party, several errors may occur that prevent the successful completion of the process. These errors are critical as they directly impact the User experience by hindering the seamless flow of information between the Wallet Instance and the Relying Party. Handling these errors requires clear communication to the User within the returned navigation web page. Relying Party MUST implement the error handling and validation mechanisms for Redirect URIs defined in this specification. Below are potential errors related to the Redirect URI. The error response MUST use ``application/json`` as the content type.
The response MUST include the following parameters:

    - ``error``: The error code.
    - ``error_description``: Text in human-readable form providing further details to clarify the nature of the error encountered.

The following table lists the HTTP Status Codes and related error codes that MUST be supported for the error response:

.. list-table::
   :class: longtable
   :widths: 20 20 60
   :header-rows: 1

   * - **Status Code**
     - **Error Code**
     - **Description**
   * - ``403 Forbidden``
     - ``invalid_request``
     - The Redirect URI provided by the Relying Party does not match any of the URIs linked with the User session. (:rfc:`6749#section-4.1.2.1`)
   * - ``403 Forbidden``
     - ``invalid_request``
     - The User session is invalid or expired.
   * - ``500 Internal Server Error``
     - ``server_error``
     - The request cannot be fulfilled due to an internal server error. (:rfc:`6749#section-4.1.2.1`).
   * - ``503 Service Unavailable``
     - ``temporarily_unavailable``
     - The request cannot be fulfilled because the service is temporarily unavailable (e.g., due to maintenance or overload). (:rfc:`6749#section-4.1.2.1`).

API-Mediated Presentation
-------------------------

API-mediated presentation uses the :term:`Digital Credentials API` (DC API) defined in [`W3C Digital Credentials`_]. The API mediates the exchange between the Relying Party Frontend and the Wallet Instance. The selected presentation profile specifies the requirements for that exchange.

Annex XII, point (1), of [`CIR2026/1731`_] specifies two profiles for API-mediated presentation:

- **OpenID4VP**, as defined in Appendix A of [`OpenID4VP`_] and profiled by Section 5.2 of [`OPENID4VC-HAIP`_]. It exchanges presentation requests and responses according to [`OpenID4VP`_] and can carry SD-JWT VC or mdoc-CBOR presentations.
- **ISO/IEC-mdoc**, as defined in Annex C of [`ISO18013-7`_]. It uses the ``DeviceRequest`` and ``DeviceResponse`` structures defined in [`ISO18013-5`_] for Credentials in mdoc-CBOR format.

.. _fig_dc_api_presentation:

.. plantuml:: plantuml/credential-presentation-dc-api-flow.puml
   :width: 99%
   :alt: The figure illustrates the API-Mediated Presentation flow.
   :caption: `High Level API-Mediated Protocol Flow. <https://www.plantuml.com/plantuml/svg/ZLHDRnen4BtxLumumKfKJT8lxQ5AInKLgP5GegWzv6Ay0rXuxQt72oM_lcDxsOKMLJs1F6_UU_Dcu9Q2zA6j3NpLwmrymnqQ-BIOJ--nqZ9W1GkFX3R8e9s5E-FsGj1MsqPwMKCjVzqZaLpZetv1kBfvVL9SCBDMkf4sB6HLQRk6Qo6a2ix3w8dGZq0IjA8PS33wBet1y6pdbfrPXGcpFySqHeQLytMgEJeljamyPKCsP7fvNdv0SuXEehd3ixtppWQqLSBwPlLFy6UfjWDsAKGBqu-nguIhLr0KPr4zuCyMAHG5ZEEim7FpyqGmF7SjIqZXG_3IKYvpTTbN6u_i1kFdGEipxG1SbPS1Hw5Mbd0TtV5MOMvtJYLSKOXMnhgZomGWRGMAjn43S5wljHN2KQ8iuIOofhaMw6jD53jZnoCQL5a0nWpvKHGbLDmTf07biM8T7RzkdEFsISumcg3KIJ3hGMEQi3Baau3ZHIIPDMV6sAONFthRb_0cUklYXozez0xz8Thvpp4dGkmxghUHwa_zsGRLbZZ03ECqtlLfp9oD4gV3ftULtu4u0hJTr2mWsx1XrHSa3ecKSTHwx8XZAEylt1KraOprkst8lnQO4Ts2qud4vVDxQuR3I3Vs8MTrSkOyGjtmlDqABp9FpkwKuzMhGr_CYMOIl7pSgwv9gvutEZjUR0ck3Sp0GTpoxut_dSHl>`_

The following steps describe the high-level flow of a successful presentation using the API defined in [`W3C Digital Credentials`_], as shown in :ref:`fig_dc_api_presentation`.

  1. **Presentation Request**: following a User action, the Relying Party prepares the presentation request data for the transaction according to the selected profile. For OpenID4VP, it is the Request Object specified in :ref:`remote-flow:OpenID4VP Profile`. For ISO/IEC-mdoc, it is the request specified in :ref:`remote-flow:ISO/IEC-mdoc Profile`.

  2. **API Invocation**: the Relying Party Frontend invokes the DC API by calling ``navigator.credentials.get()``. The user-agent passes the presentation request and the calling origin, which identifies the website that invoked the API, to the platform (see :ref:`remote-flow:DC API Request and Response`).

  3. **User Permission and Selection**: using available EAA type information, the platform presents the digital credential chooser, which shows the User the Credentials that satisfy the presentation request, or the Wallet Instances that can fulfil it. The User selects the Credential(s) to present, or the Wallet Instance, and grants permission to proceed.

  4. **Request Delivery**: the platform passes the presentation request and the calling origin to the selected Wallet Instance, or to the Wallet Instance holding the selected Credential(s).

  5. **Wallet Instance Checks**: the Wallet Instance validates the presentation request and checks the calling origin as specified for the selected profile. Relying Party authentication and authorization follow :ref:`trust-evaluation:Selection at Presentation` and :ref:`trust-evaluation:Authorization Decision and Override Rules`, respectively.

     .. note::
       When the Age Verification attestation is the only credential requested, the Wallet Instance does not authenticate or authorize the Relying Party. See :ref:`age-verification-zkp:Verifier-Trust Exemption`.

  6. **User Consent**: the Wallet Instance shows the User the data to be disclosed and asks for consent to release it to the Relying Party, following the :ref:`User consent procedure <remote-presentation-consent>`. This consent, given in the Wallet Instance, authorizes the release of the requested data.

  7. **Presentation Response**: after the User authorizes disclosure, the Wallet Instance returns the encrypted presentation response through the platform and the user-agent to the Relying Party Frontend, as specified for the selected profile.

  8. **Relying Party Completion**: the Relying Party Frontend extracts the encrypted presentation response from the DC API result and forwards it to the Relying Party Backend for the transaction initiated in the user-agent. The Relying Party Backend verifies the response as specified for the selected profile, completes the transaction and returns its verification result to the Relying Party Frontend, which informs the User of the outcome.

The Wallet Instance records the transaction, including the outcome it can observe, according to the logging requirements defined for :ref:`non-API-mediated presentation <remote-presentation-logging>`, applying them to the equivalent phases of API-mediated presentation.

.. note::

   The high-level flow shows logical interactions for Same Device and supported Cross Device Flows. In the Cross Device Flow, the user-agent and the Wallet Instance run on different devices, and the platform shown in the figure represents the platforms of both devices. The user-agent communicates with the device hosting the Wallet Instance through a cross-device protocol that establishes a secure channel and enforces physical proximity, as described in Section 10.6 of [`W3C Digital Credentials`_].

.. note::

  This section covers invocation of the DC API by the Relying Party Frontend through the user-agent. Invocation by a native Relying Party application through equivalent platform APIs, such as Android Credential Manager, is outside the scope of this section.

The following subsections specify the flow in detail. :ref:`remote-flow:DC API Request and Response` specifies how the presentation request and response pass through the DC API and how a failed call is handled. :ref:`remote-flow:OpenID4VP Profile` and :ref:`remote-flow:ISO/IEC-mdoc Profile` specify, for each profile, the content of the presentation request and response, protocol errors and the related checks.

DC API Request and Response
^^^^^^^^^^^^^^^^^^^^^^^^^^^

Following a User action, the Relying Party Frontend MUST call ``navigator.credentials.get()`` as specified in [`W3C Digital Credentials`_]. Each entry in ``digital.requests`` contains a ``protocol`` identifier and the corresponding request in ``data``, constructed as specified by the selected profile.

The following non-normative example shows the structure of the invocation.

.. literalinclude:: ../../examples/shared/dc-api-request-structure.js
   :language: javascript

On success, the user-agent returns a ``DigitalCredential`` to the Relying Party Frontend as defined in [`W3C Digital Credentials`_]. Its ``protocol`` member identifies which of the protocols offered in ``digital.requests`` was used, and ``data.response`` contains the encrypted presentation response.

The following non-normative example shows the structure of the ``DigitalCredential`` result.

.. literalinclude:: ../../examples/shared/dc-api-response-structure.json
   :language: json

Instead of returning a ``DigitalCredential``, the DC API call can fail with an error, as specified in [`W3C Digital Credentials`_]. This happens, for example, when the User cancels the digital credential chooser or the Wallet Instance cancels the flow. Since these cancellations cannot be distinguished from other failures, a failed call does not tell the Relying Party whether the User has a Wallet Instance or a matching Credential. A protocol error is different: it is returned inside a ``DigitalCredential`` result, as specified by the selected profile.

Before accepting a presentation, the Relying Party Backend decrypts and verifies the response for the pending transaction as specified by the selected profile. The status check is specified in :ref:`credential-revocation:Checking Credentials Statuses`.

OpenID4VP Profile
^^^^^^^^^^^^^^^^^

In the OpenID4VP profile, the presentation request carries a signed Request Object and the presentation response carries an encrypted Authorization Response.

The following non-normative example shows how the Relying Party Frontend invokes the DC API with a signed National Request Object.

.. literalinclude:: ../../examples/shared/dc-api-invocation.js
   :language: javascript

In accordance with Section 5.2 of [`OPENID4VC-HAIP`_], Wallet Solutions MUST support both signed requests using JWS Compact Serialization (``openid4vp-v1-signed``) and multisigned requests using JWS JSON Serialization (``openid4vp-v1-multisigned``), as defined in Appendix A.3.2 of [`OpenID4VP`_], and Relying Parties MUST support at least one of these request types. In accordance with OIDFVP-HAIP-API-03 in clause 6.5.1 of [`ETSI TS 119 472-2`_], as applied by Annex XII of [`CIR2026/1731`_], Wallet Solutions MUST NOT support unsigned requests (``openid4vp-v1-unsigned``) for presentations under this profile.

The Relying Party MUST construct the Request Object using the parameters described in :ref:`remote-flow:Request Object` and the adaptations and encoding specified in Appendices A.2 and A.3.2 of [`OpenID4VP`_].

The Relying Party MUST set ``response_mode`` to ``dc_api.jwt`` and include ``expected_origins`` as a non-empty array of origin strings identifying the Relying Party Frontends permitted to invoke the API with the Request Object.

The following non-normative example shows the decoded header and payload of the signed National Request Object passed in ``data.request`` of the preceding invocation example.

.. literalinclude:: ../../examples/shared/remote-flow-4.json
   :language: json

.. literalinclude:: ../../examples/shared/dc-api-national-request-payload.json
   :language: json

The Wallet Instance MUST process the Request Object according to Appendix A.3.2 of [`OpenID4VP`_] and validate the calling origin against ``expected_origins`` according to Appendix A.2.

.. note::

   Section 5.2 of [`OPENID4VC-HAIP`_] also requires wallets to support unsigned requests. The exclusion of unsigned requests in this profile applies because Annex XII of [`CIR2026/1731`_] modifies [`OPENID4VC-HAIP`_] on this point.

.. _dc-api-multisigned-parameter-placement:

.. note::

   The placement of ``verifier_info`` in multisigned requests is subject to conflicting requirements. OpenID4VP Appendix A.3.2.2 requires this parameter, when present, exclusively in the respective signature's protected header. However, [`ETSI TS 119 472-2`_], as applied by Annex XII of [`CIR2026/1731`_], requires it in the Request Object's JWT body. Clarification is therefore needed on its placement in multisigned requests.

If the Wallet Instance cannot fulfil the request, it can return a protocol error instead of a successful Authorization Response. The Wallet Instance and the Relying Party MUST handle protocol errors according to Appendix A.4 and the privacy considerations in Section 15.9.2 of [`OpenID4VP`_]. When a protocol error is returned through the API, ``data.error`` contains the error code.

The following non-normative example shows the ``data`` object containing a protocol error.

.. literalinclude:: ../../examples/shared/dc-api-error.json
   :language: json

The Wallet Instance MUST create the successful Authorization Response according to Appendix A.4 of [`OpenID4VP`_]. The encrypted Authorization Response uses JWE Compact Serialization.

The Wallet Instance MUST encrypt the successful Authorization Response according to Section 8.3 of [`OpenID4VP`_] and the response-encryption requirements in Section 5 of [`OPENID4VC-HAIP`_]. The metadata retrieval, validation and key-identification requirements in :ref:`remote-flow:Request Object` and the response-encryption algorithm requirements in :ref:`remote-flow:Authorization Response` apply.

The following non-normative example shows the ``DigitalCredential`` result returned to the Relying Party Frontend. The encrypted response is truncated.

.. literalinclude:: ../../examples/shared/dc-api-response.json
   :language: json

The encrypted Authorization Response contains ``vp_token``, which carries the requested presentations. The requirements for ``vp_token`` content, Credential encoding and batch Credential handling in :ref:`remote-flow:Authorization Response` apply.

The Wallet Instance MUST construct, and the Relying Party MUST verify, the format-specific presentation bindings defined in Appendices A.4, B.2.6.2 and B.3.6 of [`OpenID4VP`_]. For SD-JWT VC, the KB-JWT contains the request nonce, and its audience is the calling origin prefixed with ``origin:``. For mdoc-CBOR, the Session Transcript contains a DC API handover with the calling origin, the request nonce and the JWK thumbprint of the response encryption key.

The following non-normative example shows the KB-JWT claims corresponding to the preceding request example.

.. literalinclude:: ../../examples/shared/dc-api-kb-jwt-payload.json
   :language: json

The following non-normative example shows the handover information for an mdoc presentation. It uses CBOR diagnostic notation and includes the calculated JWK thumbprint and handover-information hash.

.. literalinclude:: ../../examples/shared/dc-api-mdoc-handover.txt
   :language: text

The Relying Party Backend MUST apply the :ref:`Relying Party verification procedure <remote-presentation-verification>`. The Relying Party Backend MUST validate the presentation bindings against the expected origin and nonce stored for the pending transaction. Reuse of an accepted presentation is prevented as specified in Section 14.1 and Appendix A.5 of [`OpenID4VP`_].

ISO/IEC-mdoc Profile
^^^^^^^^^^^^^^^^^^^^

In the ISO/IEC-mdoc profile, the presentation request carries a ``DeviceRequest`` and the presentation response carries an encrypted ``DeviceResponse``. The DC API protocol of the ISO/IEC-mdoc profile is ``org-iso-mdoc``.

The Relying Party MUST construct the request as specified in Annex C of [`ISO18013-7`_]. Its ``data`` member contains ``deviceRequest``, carrying the encoded ``DeviceRequest``, and ``encryptionInfo``, carrying the nonce and the Relying Party's public key used to encrypt the response.

In accordance with clause 5.3.2 of [`ETSI TS 119 472-2`_], as applied by Annex XII of [`CIR2026/1731`_], each ``DocRequest`` in the ``DeviceRequest`` MUST contain ``readerAuth`` signed with the Wallet-Relying Party Access Certificate, and each ``ItemsRequest`` MUST contain ``requestInfo`` with ``euWrprc`` carrying the Wallet-Relying Party Registration Certificate. The structure of these members is described in :ref:`proximity-flow:mdoc Request`.

.. note::
  When the Age Verification attestation is the only credential requested, ``readerAuth`` and ``euWrprc`` are not required. See :ref:`age-verification-zkp:Verifier-Trust Exemption`.

The following non-normative example shows how the Relying Party Frontend invokes the DC API with an ISO/IEC-mdoc request.

.. literalinclude:: ../../examples/shared/dc-api-mdoc-invocation.js
   :language: javascript

The Wallet Instance MUST process the request as specified in Annex C of [`ISO18013-7`_]. The Session Transcript defined there includes the calling origin and is used for response encryption, mdoc authentication and mdoc reader authentication. Relying Party authentication follows :ref:`trust-evaluation:Selection at Presentation`.

.. note::
  When the Age Verification attestation is the only credential requested, the Wallet Instance does not authenticate the Relying Party. See :ref:`age-verification-zkp:Verifier-Trust Exemption`.

The Wallet Instance MUST create and encrypt the ``DeviceResponse`` as specified in Annex C of [`ISO18013-7`_], and returns the resulting ``EncryptedResponse`` in ``data.response``. Errors related to the request are also reported in the ``DeviceResponse``, through ``status``, ``documentErrors`` and ``errors``, as described in :ref:`proximity-flow:mdoc Response`. The ``DigitalCredential`` result therefore always contains ``data.response``.

The following non-normative example shows the ``DigitalCredential`` result returned to the Relying Party Frontend.

.. literalinclude:: ../../examples/shared/dc-api-mdoc-response.json
   :language: json

The Relying Party MUST decrypt the response as specified in Annex C of [`ISO18013-7`_] and MUST verify the presentation according to the applicable verification procedures in [`ISO18013-5`_].