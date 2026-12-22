.. include:: ../common/common_definitions.rst


Technical References
====================

This section details the technical references, grouped by scope, that are part of the current implementation profile.
This section includes international and national standards, draft specifications, architecture references and other relevant technical documents foundational for the interoperability and the compliance with industry standards.


Wallet Architecture and Reference Frameworks
--------------------------------------------

.. list-table::
    :widths: 25 75
    :header-rows: 0

    * - `EIDAS-ARF`_
      - EUDI Wallet Architecture and Reference Framework (ARF) v3.0.0.


EUDI Wallet Standards and Technical Specifications
--------------------------------------------------

.. list-table::
    :widths: 25 75
    :header-rows: 0

    * - `EUDI-TS 3`_
      - Specification of Wallet Unit Attestations (WUA) used in issuance of PID and Attestations.
    * - `EUDI-TS 5`_
      - Common Formats and API for Relying Party Registration Information, version 1.5 (2026-08-20). This version aligns the Register data model and API with [`CIR2026/1730`_], which amends [`CIR2025/848`_].
    * - `EUDI-TS 10`_
      - Data Portability and Download (Export).
    * - `EUDI-TS 12`_
      - Specification of Strong Customer Authentication (SCA) Implementation with the Wallet.


Infrastructure of Trust
-----------------------

.. list-table::
    :widths: 25 75
    :header-rows: 0

    * - :rfc:`5280`
      - Cooper, D., Santesson, S., Farrell, S., Boeyen, S., Housley, R., and W. Polk, "Internet X.509 Public Key Infrastructure Certificate and Certificate Revocation List (CRL) Profile", RFC 5280, May 2008.
    * - `OID-FED-WALLET`_
      - De Marco, G., Hedberg, R., Jones, M.B., Bradley, J., Dzhuvinov, V., "OpenID Federation Wallet Architectures 1.0", October 2024, Draft 03.
    * - `OID-FED`_
      - Hedberg, R., Jones, M.B., Solberg, A.A., Bradley, J., De Marco, G., Dzhuvinov, V., "OpenID Federation 1.0", February 2026, Final.
    * - `OID-FED-SUBORDINATE-EVENTS`_
      - De Marco, G., Jones, M.B., "OpenID Federation Subordinate Events Endpoint 1.0", January 2026, Draft 00.
    * - `ACME-OIDFED`_
      - De Marco, G., Pitman, B., "Automatic Certificate Management Environment (ACME) with OpenID Federation 1.0", December 2025, Draft 00.
    * - `ETSI TS 119 461`_
      - ETSI TS 119 461 v1.1.1 - Electronic Signatures and Trust Infrastructures (ESI); Policy and security requirements for trust service components providing identity proofing of trust service subjects.
    * - `ETSI EN 319 411-1`_
      - ETSI EN 319 411-1 v1.5.1 - Electronic Signatures and Trust Infrastructures (ESI); Policy and security requirements for Trust Service Providers issuing certificates; Part 1: General requirements. IT-Wallet adopts v1.5.1, which does not introduce breaking changes with respect to v1.4.1 referenced by CIR (EU) 2025/848.
    * - `ETSI EN 319 411-2`_
      - ETSI EN 319 411-2 v2.5.1 - Electronic Signatures and Trust Infrastructures (ESI); Policy and security requirements for Trust Service Providers issuing certificates; Part 2: Requirements for trust service providers issuing EU qualified certificates.
    * - `ETSI TS 119 411-8`_
      - ETSI TS 119 411-8 v1.1.1 - Electronic Signatures and Trust Infrastructures (ESI); Policy and security requirements for trust service providers issuing certificates; Part 8: Access certificate policy for EUDI Wallet Relying Parties.
    * - `ETSI EN 319 412-1`_
      - ETSI EN 319 412-1 v1.7.0 - Electronic Signatures and Infrastructures (ESI); Certificate Profiles; Part 1: Overview and common data structures.
    * - `ETSI EN 319 412-2`_
      - ETSI EN 319 412-2 v2.4.1 - Electronic Signatures and Infrastructures (ESI); Certificate Profiles; Part 2: Certificate profile for certificates issued to natural persons.
    * - `ETSI EN 319 412-3`_
      - ETSI EN 319 412-3 v1.3.1 - Electronic Signatures and Infrastructures (ESI); Certificate Profiles; Part 3: Certificate profile for certificates issued to legal persons.
    * - `ETSI EN 319 412-5`_
      - ETSI EN 319 412-5 v2.6.0 (draft) - Electronic Signatures and Trust Infrastructures (ESI); Certificate Profiles; Part 5: QCStatements.
    * - `ETSI TS 119 412-6`_
      - ETSI TS 119 412-6 v1.2.1 - Electronic Signatures and Infrastructures (ESI); Certificate Profiles; Part 6: Certificate profile requirements for PID, Wallet, EAA, QEAA, and PSBEAA providers.
    * - `ETSI TS 119 475`_
      - ETSI TS 119 475 v1.2.1 - Electronic Signatures and Trust Infrastructures (ESI); Relying party attributes supporting EUDI Wallet user's authorisation decisions.
    * - `ETSI TS 119 602`_
      - ETSI TS 119 602 v1.1.1 - Electronic Signatures and Trust Infrastructures (ESI); Trusted lists; Data model.
    * - `ETSI TS 119 612`_
      - ETSI TS 119 612 v2.4.1 - Electronic Signatures and Infrastructures (ESI); Trusted Lists.
    * - `ETSI TS 119 615`_
      - ETSI TS 119 615 v1.3.1 - Electronic Signatures and Trust Infrastructures (ESI); Trusted lists; Procedures for using and interpreting European Union Member States national trusted lists.
    * - `ETSI EN 319 102-1`_
      - ETSI EN 319 102-1 v1.4.1 - Electronic Signatures and Trust Infrastructures (ESI); Procedures for Creation and Validation of AdES Digital Signatures; Part 1: Creation and Validation.
    * - `ETSI EN 319 132-1`_
      - ETSI EN 319 132-1 v1.3.1 - Electronic Signatures and Infrastructures (ESI); XAdES digital signatures; Part 1: Building blocks and XAdES baseline signatures.
    * - `ETSI TS 119 182-1`_
      - ETSI TS 119 182-1 v1.2.1 - Electronic Signatures and Infrastructures (ESI); JAdES digital signatures; Part 1: Building blocks and JAdES baseline signatures.


Digital Credential Data Format
------------------------------

.. list-table::
    :widths: 25 75
    :header-rows: 0

    * - `SD-JWT-VC`_
      - O. Terbu, D.Fett, B. Campbell, "SD-JWT-based Verifiable Credentials (SD-JWT VC)", November 2025, Draft 13.
    * - `ETSI TS 119 472-1`_
      - ETSI TS 119 472-1 v1.2.1 - Electronic Signatures and Trust Infrastructures (ESI); Profiles for Electronic Attestation of Attributes; Part 1: General requirements.
    * - `ISO18013-5`_
      - ISO/IEC 18013-5 2020. Information technology — Personal identification — ISO-compliant driving license — Part 5: Mobile driving license (mDL) application.
    * - `ISO-IEC-23220-2`_
      - ISO/IEC TS 23220-2. Cards and security devices for personal identification — Building blocks for identity management via mobile devices — Part 2: Data objects and encoding rules for generic eID systems.
    * - `AV-BLUEPRINT-ANNEX-A`_
      - EU Age Verification Blueprint, Annex A "Age Verification Profile" (normative). No version label.
    * - `AV-BLUEPRINT-ARCHITECTURE`_
      - EU Age Verification Blueprint, "Operational, Security, Product, and Architecture Specifications". No version label.
    * - `EUDI-RULEBOOK-TEMPLATE`_
      - EUDI Wallet attestation rulebook template, version 1.6.


Digital Credential Issuance
---------------------------

.. list-table::
    :widths: 25 75
    :header-rows: 0

    * - `OpenID4VCI`_
      - Lodderstedt, T., Yasuda, K., Looker, T., Bastian, P., "OpenID for Verifiable Credential Issuance 1.0", September 2025.
    * - `OPENID4VC-HAIP`_
      - K. Yasuda, Lodderstedt, T., Bormann, C., Heenan, J., "OpenID4VC High Assurance Interoperability Profile 1.0", December 2025, Final Specification.
    * - `OAUTH-ATTESTATION-CLIENT-AUTH`_
      - Looker, T., Bastian, P., Bormann, C., "OAuth 2.0 Attestation-Based Client Authentication", September 2025, Draft 7.
    * - `OAUTH-MULT-RESP-TYPE`_
      - de Medeiros, B., Scurtescu, M., Tarjan, P., Jones, M., "OAuth 2.0 Multiple Response Type Encoding Practices", February 2014.
    * - `ETSI TS 119 472-3`_
      - ETSI TS 119 472-3 v1.1.1 - Electronic Signatures and Trust Infrastructures (ESI); Profiles for Electronic Attestation of Attributes; Part 3: Profiles for issuance of EAA or PID.

Digital Credential Presentation
-------------------------------

.. list-table::
    :widths: 25 75
    :header-rows: 0

    * - `OpenID4VP`_
      - Terbu, O., Lodderstedt, T., Yasuda, K., Fett, D., Heenan, J., "OpenID for Verifiable Presentations 1.0", July 2025.
    * - `W3C Digital Credentials`_
      - Caceres, M., Cappalli, T., Yosef, M. A., "Digital Credentials", W3C Working Draft, 03 December 2026.
    * - `OAuthCrossDeviceSec`_
      - Kasselman, P., Fett, D., Skokan, F., "Cross-Device Flows: Security Best Current Practice", July 2024, Draft 8.
    * - `OPENID4VC-HAIP`_
      - K. Yasuda, Lodderstedt, T., Bormann, C., Heenan, J., "OpenID4VC High Assurance Interoperability Profile 1.0", December 2025, Final Specification.
    * - `ISO18013-5`_
      - ISO/IEC 18013-5 2020. Information technology — Personal identification — ISO-compliant driving license — Part 5: Mobile driving license (mDL) application.
    * - `ISO18013-7`_
      - ISO/IEC TS 18013-7. Personal identification — ISO-compliant driving licence — Part 7: Mobile driving licence (mDL) add-on functions. Third-edition draft, November 2025.
    * - `ISO18013-5-2ED`_
      - ISO/IEC 18013-5 second edition, Working Draft, CD ballot resolution v3, 2025-07-25. Personal identification — ISO-compliant driving licence — Part 5: Mobile driving licence (mDL) application. Cited as a draft: the field names ``zkRequest`` and ``zkDocuments`` follow this draft and may change.
    * - `AV-BLUEPRINT-ANNEX-A`_
      - EU Age Verification Blueprint, Annex A "Age Verification Profile" (normative). No version label.
    * - `OIDC-RP-Metadata`_
      - Jones, M.B., Hedberg, R., Bradley, J., Skokan, F., "OpenID Connect Relying Party Metadata Choices 1.0", March 2026.
    * - `ETSI TS 119 472-2`_
      - ETSI TS 119 472-2 v1.2.1 - Electronic Signatures and Trust Infrastructures (ESI); Profiles for Electronic Attestation of Attributes; Part 2: Profiles for EAA/PID Presentations to Relying Party.
    * - `LONGFELLOW`_
      - Frigo, M., shelat, a., "Longfellow ZK", October 2026, Internet-Draft draft-irtf-cfrg-longfellow-00.
    * - `LONGFELLOW-LIBRARY`_
      - google/longfellow-zk, commit 1424f50e4eacd50354f6743e57fb7a3a390ca7d7, 2026-11-19. Used for the circuit parameters, in the file ``lib/circuits/mdoc/mdoc_zk.h``, and for the computation of ``circuit_hash``, in the files ``lib/sumcheck/circuit_id.h`` and ``lib/circuits/mdoc/mdoc_circuit_id.cc``.

Digital Credential Revocation Check Mechanisms
----------------------------------------------

.. list-table::
    :widths: 25 75
    :header-rows: 0

    * - `TOKEN-STATUS-LIST`_
      - Looker, T., Bastian, P., Bormann, C., "Token Status List (TSL)", June 2026, Draft 21.

National Data Interoperability Platform Specifications
------------------------------------------------------

.. list-table::
   :widths: 25 75
   :header-rows: 0

   * - `MODI`_
     - "Linee Guida sull'interoperabilità tecnica delle Pubbliche Amministrazioni", November 2023, Version 1.2.
   * - `PDND`_
     - "Linee Guida sull'infrastruttura tecnologica della Piattaforma Digitale Nazionale Dati per l'interoperabilità dei sistemi informativi e delle basi di dati", June 2025, Version 2.0.
   * - `OAS3`_
     - OpenAPI 3.0 API Specification.

National Digital Identity Platform Specifications
-------------------------------------------------

.. list-table::
    :widths: 25 75
    :header-rows: 0

    * - `SPID/CIE-OpenID-Connect-Specifications`_
      - SPID/CIE OpenID Connect.


Security and Protection Profiles
--------------------------------

.. list-table::
    :widths: 25 75
    :header-rows: 0

    * - `UNI CEI EN ISO/IEC 27001:2024`
      - Information security, cybersecurity and privacy protection — Information security management systems — Requirement


