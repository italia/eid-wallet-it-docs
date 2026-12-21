.. include:: ../common/common_definitions.rst
.. Included via digital-credential-management.rst at title level '=' (document title).


PID Data Model
==============================

The Person Identification Data (PID) is issued by the PID Provider according to national laws and it MUST be provided in both SD-JWT VC and mdoc-CBOR data format.

.. _pid-until-notification:

PID issuance before EUDIW notification
--------------------------------------

.. warning::

   The PID MUST NOT be issued, stored or presented until the IT-Wallet is fully operational and notified as a European Digital Identity Wallet under [`CIR2024/2980`_].
   Until that notification, national identification uses the :term:`IT-Wallet ID`.

PID attributes
--------------

The main scope of the PID is allowing natural persons to be authenticated for access to a service or to a protected resource.
The PID MUST be provided according to data model requirements defined in `EU_2024/2977`_ and **Section 2 of the ARF PID Rulebook v1.3** [`EIDAS-ARF`_]. The User attributes provided within the Italian PID are the ones listed below.

- Current Family Name.
- Current First Name.
- Date of Birth.
- Place of Birth.
- Nationality.
- Portrait.
- Personal administrative number.

In addition to the User attributes listed above, the PID includes also the following metadata attributes (`EU_2024/2977`_ and **Section 2 of the ARF PID Rulebook v1.3** [`EIDAS-ARF`_]).

- Issuing authority.
- Issuing country.
- Expiry Date.
- Validity status information.
- Identity and data proofing information.

Some attributes, such as the *identity and data proofing information*, are provided as **domestic extensions** defined by the Italian IT-Wallet specification. The identity and data proofing information is NOT part of the ARF PID Rulebook (Annex 3.01, PID Rulebook v1.3). The identity and data proofing information is permitted under ARF requirement PID_06. PID_06 allows Member States to define additional domestic attributes beyond those specified in Commission Implementing Regulation (CIR) 2024/2977 (`EU_2024/2977`_). In particular, the identity proofing information is REQUIRED for Italian PIDs to ensure:

- The evaluation of User authentication method used.
- The level of Assurance compliance of identity proofing during the enrollment process, according to the LoA defined by the eIDAS Regulation.
- The auditability upon the User attributes verification processes.

Attributes that are **domestic extensions** MUST be included in the **domestic namespaces** that are defined in Section :ref:`credential-data-model-pid:PID Data Model in SD-JWT VC Format` and Section :ref:`credential-data-model-pid:PID Data Model in mdoc-CBOR Format` for SD-JWT VC and mdoc-CBOR PIDs respectively.

PID Data Model in SD-JWT VC Format
-----------------------------------

The SD-JWT VC PID defined in this specification MUST use the ``vct`` claim value set with ``urn:eudi:pid:it:1``. That value follows the domestic PID extensions defined in the ARF PID Rulebook v1.3 (see also ARF HLR **PID_14**, Section 4.2, extending the base type ``urn:eudi:pid:``).

.. note:: Transitional Phase

   During the transitional phase before full EUDIW operability, national implementations MAY use the ``vct`` value ``urn:it-wallet:pid:1``. Upon reaching full EUDIW operability, all implementations MUST transition to the EUDI-compliant identifier ``urn:eudi:pid:it:1`` specified above.

According to `EU_2024/2977`_ and **Section 4 of the ARF PID Rulebook v1.3** [`EIDAS-ARF`_], the PID in SD-JWT VC format includes the following User Attributes:

.. _table_sd-jwt-vc_pid_parameters:
.. list-table::
    :class: longtable
    :widths: 20 60 20
    :header-rows: 1

    * - **Claim**
      - **Description**
      - **Reference**
    * - **given_name**
      - REQUIRED. *String*. Current First Name.
      - Section 5.1 of `OIDC`_ and Commission Implementing Regulation `EU_2024/2977`_
    * - **family_name**
      - REQUIRED. *String*. Current Family Name.
      - Section 5.1 of `OIDC`_ and Commission Implementing Regulation `EU_2024/2977`_
    * - **birthdate**
      - REQUIRED. *String*. Date of Birth. It MUST be set according to ISO8601-1 (YYYY-MM-DD format).
      - Commission Implementing Regulation `EU_2024/2977`_
    * - **place_of_birth**
      - REQUIRED. *JSON Object*. Place of Birth. At least one of `country`, `region`, `locality` MUST be present.
      - Commission Implementing Regulation `EU_2024/2977`_
    * - **nationalities**
      - REQUIRED. *Array of strings*. One or more alpha-2 country codes as specified in ISO 3166-1.
      - Commission Implementing Regulation `EU_2024/2977`_
    * - **picture**
      - REQUIRED. *String*. Facial image encoded as a data URL containing the base64-encoded JPEG portrait, compliant with the quality requirements for a full frontal image type as set out in ISO/IEC 39794-5 or, for backward compatibility, ISO/IEC 19794-5, clauses 8.2, 8.3 and 8.4. It MUST NOT include the headers or blocks specified in clause 5 of ISO/IEC 19794-5, except for the image data itself. Before the end of the 24-month period following the entry into force of Commission Implementing Regulation `EU_2026/1731`_ (11 August 2028), the value MAY be set to empty.
      - Commission Implementing Regulation `EU_2026/1731`_ (Annex I), `EU_2024/2977`_ and ARF PID Rulebook
    * - **personal_administrative_number**
      - OPTIONAL. *String*. National unique identifier of a natural person. It MUST be set according to ETSI EN 319 412-1 Section 5.1.3. The only natural person semantic identifiers (**NAT-5.1.3-03**) supported whithin IT-Wallet are ``PNO`` and ``TIN``. For IDANPR, ``PNO`` MUST be used, while for Fiscal Code, ``TIN`` MUST be used. 
      - Commission Implementing Regulation `EU_2024/2977`_

.. note:: Identity Matching and Identity Reconciliation

   For the PID, ``personal_administrative_number`` is OPTIONAL. The identity matching and identity reconciliation rules are specified in :ref:`identity-matching`.

All the User attributed listed above MUST be selectively disclosable.
In addition to the mandatory metadata attributes defined in :ref:`SD-JWT header JOSE Parameters Table <table_sd-jwt-vc_jose_header>` and :ref:`SD-JWT Parameters Table <table_sd-jwt-vc_parameters>`, the following metadata attributes are REQUIRED for a PID.

  - **date_of_expiry**.
  - **sub** (domestic extension).
  - **iat**.
  - **cnf**.
  - **status**.
  - **verification** (domestic extension).

SD-JWT-VC PID Non-Normative Example
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

In the following, the non-normative example of the payload of a PID represented in JSON format.

.. literalinclude:: ../../examples/pid-json-example-payload.json
   :language: JSON

The corresponding SD-JWT version for PID is given by

.. literalinclude:: ../../examples/pid-sd-jwt-example-header.json
   :language: JSON

.. literalinclude:: ../../examples/pid-sd-jwt-example-payload.json
   :language: JSON

The disclosure list is presented below.

**Claim** ``given_name``.

 * SHA-256 Hash: ``Jkbj8aLr-z2_c-HVxCbiw6YXFNHiyLSv1xGjN8lRogI``
 * Disclosure:
   ``WyJrZ2h0ZTVNRE5IYlFmZEpIcDg4cENBIiwgImdpdmVuX25hbWUiLCAiTWFy``
   ``aW8iXQ``
 * Contents:
   ``["kghte5MDNHbQfdJHp88pCA", "given_name", "Mario"]``


**Claim** ``family_name``.

 * SHA-256 Hash: ``MWJufQz_DFWc9cR4yxq8XqmTZfglkg2D2Sxa3UFN4Qk``
 * Disclosure:
   ``WyJoWDFURXpfejg3N19YQXRyM0NPYVdnIiwgImZhbWlseV9uYW1lIiwgIlJv``
   ``c3NpIl0``
 * Contents:
   ``["hX1TEz_z877_XAtr3COaWg", "family_name", "Rossi"]``


**Claim** ``birthdate``.

 * SHA-256 Hash: ``uIapUlDTKsB5wN7BF6xuBNTtl74gl5iCu_aQ5nj3YL8``
 * Disclosure:
   ``WyJZV3RJMDZ4RGRDeXZUYWxjSW5URTNBIiwgImJpcnRoZGF0ZSIsICIxOTgw``
   ``LTAxLTEwIl0``
 * Contents:
   ``["YWtI06xDdCyvTalcInTE3A", "birthdate", "1980-01-10"]``


**Claim** ``place_of_birth``.

 * SHA-256 Hash: ``tI5s2A_Ez6oZv6plZzUPjYAL-SJGiAUFyRbhzLsluGU``
 * Disclosure:
   ``WyJYY1hsUFZDcWpITnZlQkNubFZQWWdBIiwgInBsYWNlX29mX2JpcnRoIiwg``
   ``eyJsb2NhbGl0eSI6ICJSb21hIn1d``
 * Contents:
   ``["XcXlPVCqjHNveBCnlVPYgA", "place_of_birth", {"locality":``
   ``"Roma"}]``


**Claim** ``nationalities``.

 * SHA-256 Hash: ``GHYjuGUthjtB4q4Oz_ZSGPmCokLOpv2kpFNzz1LfFUY``
 * Disclosure:
   ``WyJLTmM1LUdrOUNRaF9UZEdicUJLSTdBIiwgIm5hdGlvbmFsaXRpZXMiLCBb``
   ``IklUIl1d``
 * Contents:
   ``["KNc5-Gk9CQh_TdGbqBKI7A", "nationalities", ["IT"]]``

**Claim** ``picture``.

 * SHA-256 Hash: ``8evq2fytCrW1iT8OrMZgLIrFWxr0onWztgOdTdiTJ4Q``
 * Disclosure:
   ``WyJRaDhMbU40eFI3dlAyY0tqVDVzWllBIiwgInBpY3R1cmUiLCAiZGF0``
   ``YTppbWFnZS9qcGVnO2Jhc2U2NCwvOWovNEFBUVNrWkpSZ0FCQVFBQUFR``
   ``QUJBQUQvMndCREFCUU9EeElQRFJRU0VCSVhGUlFZSGpJaEhod2NIajBz``
   ``TGlReVNVQk1TMGRBUmtWUVduTmlVRlZ0VmtWR1pJaGxiWGQ3Z1lLQlRt``
   ``Q05sNHg5bG5OK2dYei8yd0JEQVJVWEZ4NGFIanNoSVR0OFUwWlRmSHg4``
   ``Zkh4OGZIeDhmSHg4Zkh4OGZIeDhmSHg4Zkh4OGZIeDhmSHg4Zkh4OGZI``
   ``eDhmSHg4Zkh4OGZIeDhmSHg4Zkh6L3dBQVJDQUFCQUFFREFTSUFBaEVC``
   ``QXhFQi84UUFId0FBQVFVQkFRRUJBUUVBQUFBQUFBQUFBQUVDQXdRRkJn``
   ``Y0lDUW9MLzhRQXRSQUFBZ0VEQXdJRUF3VUZCQVFBQUFGOUFRSURBQVFS``
   ``QlJJaE1VRUdFMUZoQnlKeEZES0JrYUVJSTBLeHdSVlMwZkFrTTJKeWdn``
   ``a0tGaGNZR1JvbEppY29LU28wTlRZM09EazZRMFJGUmtkSVNVcFRWRlZX``
   ``VjFoWldtTmtaV1puYUdscWMzUjFkbmQ0ZVhxRGhJV0doNGlKaXBLVGxK``
   ``V1dsNWlabXFLanBLV21wNmlwcXJLenRMVzJ0N2k1dXNMRHhNWEd4OGpK``
   ``eXRMVDFOWFcxOWpaMnVIaTQrVGw1dWZvNmVyeDh2UDA5ZmIzK1BuNi84``
   ``UUFId0VBQXdFQkFRRUJBUUVCQVFBQUFBQUFBQUVDQXdRRkJnY0lDUW9M``
   ``LzhRQXRSRUFBZ0VDQkFRREJBY0ZCQVFBQVFKM0FBRUNBeEVFQlNFeEJo``
   ``SkJVUWRoY1JNaU1vRUlGRUtSb2JIQkNTTXpVdkFWWW5MUkNoWWtOT0Vs``
   ``OFJjWUdSb21KeWdwS2pVMk56ZzVPa05FUlVaSFNFbEtVMVJWVmxkWVdW``
   ``cGpaR1ZtWjJocGFuTjBkWFozZUhsNmdvT0VoWWFIaUltS2twT1VsWmFY``
   ``bUptYW9xT2twYWFucUttcXNyTzB0YmEzdUxtNndzUEV4Y2JIeU1uSzB0``
   ``UFUxZGJYMk5uYTR1UGs1ZWJuNk9ucTh2UDA5ZmIzK1BuNi85b0FEQU1C``
   ``QUFJUkF4RUFQd0ROb29vcm1QYlAvOWs9Il0``
 * Contents:
   ``["Qh8LmN4xR7vP2cKjT5sZYA", "picture",``
   ``"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBD``
   ``ABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVt``
   ``VkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZT``
   ``fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8``
   ``fHx8fHx8fHz/wAARCAABAAEDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEA``
   ``AAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQID``
   ``AAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRol``
   ``JicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4``
   ``eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXG``
   ``x8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEB``
   ``AQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQA``
   ``AQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYk``
   ``NOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hp``
   ``anN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3``
   ``uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oA``
   ``DAMBAAIRAxEAPwDNooormPbP/9k="]``

The combined format for the PID issuance is given by:

.. literalinclude:: ../../examples/pid-sd-jwt-example-combined.txt
   :language: text


PID Data Model in mdoc-CBOR Format
----------------------------------------

The PID in mdoc-CBOR format MUST use the **docType** ``eu.europa.ec.eudi.pid.1`` in compliance with ARF HLR **PID_04**.

The PID attributes MUST be encoded as specified in **Section 3 of the ARF PID Rulebook v1.3** [`EIDAS-ARF`_]. The PID attributes are organized in the following namespaces.

- **Standard ARF PID attributes**: namespace ``eu.europa.ec.eudi.pid.1``.
- **Italian domestic extensions**: namespace ``eu.europa.ec.eudi.pid.it.1``.

According to `EU_2024/2977`_ and **Section 3 of the ARF PID Rulebook v1.3** [`EIDAS-ARF`_], the PID in mdoc-CBOR format includes the following User Attributes.

.. _table_mdoc-cbor_pid_attributes:
.. list-table::
    :class: longtable
    :widths: 20 60 20
    :header-rows: 1

    * - **elementIdentifier**
      - **Description**
      - **Namespace**
    * - **given_name**
      - REQUIRED. *(tstr)*. Current First Name.
      - ``eu.europa.ec.eudi.pid.1``
    * - **family_name**
      - REQUIRED. *(tstr)*. Current Family Name.
      - ``eu.europa.ec.eudi.pid.1``
    * - **birth_date**
      - REQUIRED. *(full-date)*. Date of Birth. It MUST be encoded as full-date string according to :rfc:`8949`.
      - ``eu.europa.ec.eudi.pid.1``
    * - **place_of_birth**
      - REQUIRED. *(map)*. Place of Birth. At least one of ``country``, ``region``, ``locality`` MUST be present.
      - ``eu.europa.ec.eudi.pid.1``
    * - **nationality**
      - REQUIRED. *(array of tstr)*. One or more Alpha-2 country codes as specified in ISO 3166-1. Encoded as CDDL type ``nationalities`` (array of country codes).
      - ``eu.europa.ec.eudi.pid.1``
    * - **portrait**
      - REQUIRED. *(bstr)*. Facial image in JPEG format, compliant with the quality requirements for a full frontal image type as set out in ISO/IEC 39794-5 or, for backward compatibility, ISO/IEC 19794-5, clauses 8.2, 8.3 and 8.4. It MUST NOT include the headers or blocks specified in clause 5 of ISO/IEC 19794-5, except for the image data itself. Before the end of the 24-month period following the entry into force of Commission Implementing Regulation `EU_2026/1731`_ (11 August 2028), the value MAY be set to empty.
      - ``eu.europa.ec.eudi.pid.1``
    * - **personal_administrative_number**
      - OPTIONAL. *(tstr)*. National unique identifier of a natural person generated by ANPR.
      - ``eu.europa.ec.eudi.pid.1``


In addition to the mandatory metadata attributes defined in :ref:`MobileSecurityObject Table <table_MobileSecurityObject_attributes>` and :ref:`mdoc-CBOR Metadata Attributes Table <table_element_identifiers_mdoc>`, the following metadata attributes are REQUIRED for a PID:

.. list-table::
    :class: longtable
    :widths: 50 50
    :header-rows: 1

    * - **Attribute**
      - **Location**
    * - **expiry_date**
      - ``eu.europa.ec.eudi.pid.1`` namespace
    * - **sub**
      - ``eu.europa.ec.eudi.pid.it.1`` namespace
    * - **validityInfo.signed**
      - MobileSecurityObject
    * - **verification**
      - ``eu.europa.ec.eudi.pid.it.1`` namespace
    * - **status**
      - MobileSecurityObject (as defined in Section 6.3 of `TOKEN-STATUS-LIST`_)

.. note:: Key differences from SD-JWT encoding

   The ARF PID Rulebook v1.3 uses different claim names between SD-JWT and mdoc-CBOR formats.

   - mdoc uses ``birth_date`` (not ``birthdate`` as in SD-JWT)
   - mdoc uses ``expiry_date`` (not ``date_of_expiry`` as in SD-JWT)
   - mdoc uses ``nationality`` (not ``nationalities`` as in SD-JWT). Note: both formats encode the value as an array of country codes.
   - mdoc uses ``portrait`` (not ``picture`` as in SD-JWT). Note: SD-JWT encodes the value as a data URL; mdoc encodes the JPEG bytes as ``bstr``.

   See Section 3.1.1 (mdoc encoding) and Section 4.1.1 (SD-JWT encoding) of the ARF PID Rulebook v1.3 for the complete mapping.


mdoc-CBOR PID Non-Normative Example
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

A non-normative example of a PID in mdoc-CBOR format (diagnostic notation) is shown below:

.. literalinclude:: ../../examples/pid-mdoc-cbor-example.txt
   :language: text


