.. include:: ../common/common_definitions.rst
.. Included via appendix.rst at title level '=' (document title).


Cybersecurity Component Decomposition
=====================================

This annex guides the EUDIW-IT-Cyber certification scheme of the Agenzia per la Cybersicurezza Nazionale (ACN). It covers the decomposition of the PID Provider, the Wallet Solution, and the Electronic Identification Scheme services and processes involving both providers. Certification scope follows Annex A of EUDIW-IT-Cyber draft v1.9.2.
The functional requirements stay in the sections cited by the Standards column. This annex does not restate them and does not add requirements.


PID Provider
------------

The PID Provider is the Credential Issuer that issues the PID. The Authentic Source that supplies the PID attributes is outside the certification scope of the PID Provider. The PID Provider components that retrieve those attributes are inside that scope.

.. _table_pid_provider_decomposition:
.. list-table:: PID Provider decomposition
   :class: longtable
   :widths: 14 16 14 20 18 18
   :header-rows: 1

   * - **Scope**
     - **Sub-components**
     - **Certification scope**
     - **Standards**
     - **Risks**
     - **Controls**
   * - Identity proofing
     - User authentication for PID issuance
     - In scope
     - :ref:`credential-issuance-endpoint:User Authentication Method Selection`
     - Issuance to a User who has not been authenticated at the assurance required for the PID
     - User authentication for PID issuance, as specified in :ref:`credential-issuance-endpoint:User Authentication Method Selection`
   * - PID issuance
     - Credential Issuer component and Authorization Server
     - In scope
     - [`OpenID4VCI`_], [`ETSI TS 119 472-3`_], [`CIR2024/2982`_]
     - Issuance to a Wallet Unit that is not authentic, or whose PID key is not bound to that Wallet Unit
     - Wallet Instance Attestation and Key Attestation checks in :ref:`credential-issuance:Digital Credential Issuance`
   * - PID management
     - Lifecycle of the issued PID
     - In scope
     - :ref:`credential-revocation:Digital Credential Lifecycle`
     - Use of a PID that is expired, suspended, or no longer bound to the Wallet Instance
     - Expiry, suspension, and revocation in :ref:`credential-revocation:Digital Credential Lifecycle`
   * - PID status management
     - Publication of the Token Status List for the PID
     - In scope
     - `TOKEN-STATUS-LIST`_, :ref:`credential-revocation:Token Status List (Digital Credentials Profile)`
     - Presentation of a revoked PID
     - Status evaluation in :ref:`credential-revocation:Token Status List (Digital Credentials Profile)`
   * - Audit logging
     - Audit trail of PID issuance and lifecycle events
     - In scope
     - :ref:`log-retention-policy:General Log Retention Policies`
     - Misuse of the issuance service without a retained record
     - Audit logging required by :ref:`credential-issuer-solution:Credential Issuer Requirements` and :ref:`log-retention-policy:General Log Retention Policies`
   * - Authentic Sources interaction
     - Retrieval of PID attributes from the Authentic Source
     - In scope. The Authentic Source is out of scope
     - :ref:`authentic-sources:Authentic Sources`
     - Issuance of PID attributes that do not come from the Authentic Source
     - Retrieval through the Authentic Source interface in :ref:`authentic-sources:Authentic Sources`
   * - PID signature
     - Backend Crypto Module
     - In scope
     - :ref:`infrastructure-trust:X.509 Certificate Profile`, :ref:`infrastructure-trust:EUDIW Trust Artifacts`
     - A PID signed with a key that Relying Parties cannot anchor to the PID Provider
     - Sign/Seal trust anchor published in the PID Providers LoTE, as specified in :ref:`infrastructure-trust:EUDIW Trust Artifacts`
   * - Processes and ICT Systems
     - ICT systems and processes used to provide the PID
     - In scope
     - :ref:`credential-issuer-solution:Credential Issuer Requirements`
     - \-
     - As specified in :ref:`credential-issuer-solution:Credential Issuer Requirements`
   * - (Q)EAA Provider
     - Attribute attestation provider
     - Out of scope
     - \-
     - \-
     - \-
   * - Relying Party
     - Relying Party
     - Out of scope
     - \-
     - \-
     - \-
   * - Qualified signature or seal
     - Qualified signature or seal creation device
     - Out of scope
     - \-
     - \-
     - \-


Wallet Solution
---------------

This table covers the services provided by the Wallet Provider, as defined in Annex A of EUDIW-IT-Cyber, and does not add requirements. The certification scope reflects the EUDIW-IT-Cyber certification scheme and is independent of the coverage of this version of the specification.

The Wallet Solution requirements remain those in :ref:`wallet-solution-requirements:Wallet Solution Requirements` and :ref:`wallet-solution-components:Wallet Solution Components`. Wallet-to-Wallet interaction and qualified electronic signature creation are outside this version of the specification, as specified in :ref:`wallet-solution-requirements:Wallet Solution Requirements`.

.. _table_wallet_solution_decomposition:
.. list-table:: Wallet Solution decomposition
   :class: longtable
   :widths: 20 25 15 40
   :header-rows: 1

   * - **Scope**
     - **Sub-components**
     - **Certification scope**
     - **Standards**
   * - Wallet Instance
     - Non Wallet related application logic
     - Out of scope
     - \-
   * - Wallet Instance 
     - Application Logic
     - In scope
     - :ref:`wallet-instance-functionalities:Wallet Instance Functionalities`
   * - Wallet Instance 
     - Local Data management
     - In scope
     - :ref:`wallet-solution-requirements:Wallet Solution Requirements`, :ref:`wallet-solution-components:Backup and Restore Component`, :ref:`wallet-solution-components:Dashboard and Transaction Log`
   * - Wallet Instance
     - User Interface
     - In scope
     - :ref:`wallet-solution-components:User Interface`
   * - Wallet Instance 
     - Wallet Provider Interface 
     - In scope
     - :ref:`wallet-solution-components:Wallet Instance Lifecycle Management Component`, :ref:`wallet-provider-endpoint:Wallet Provider Endpoints`
   * - Wallet Instance 
     - Onboarding
     - In scope
     - :ref:`wallet-instance-registration:Wallet Instance Initialization and Registration`
   * - Wallet Instance
     - Attestation Issuance Component
     - In scope
     - :ref:`wallet-solution-components:Issuer Component`, [`OpenID4VCI`_]
   * - Wallet Instance
     - Presentation Component
     - In scope
     - :ref:`wallet-solution-components:Presentation Component`, [`OpenID4VP`_], [`ISO18013-5`_]
   * - Wallet Instance 
     - Secure Cryptographic Interface 
     - In scope
     - :ref:`wallet-solution-components:Keystore`, :ref:`wallet-solution-components:WSCA/WSCD Interface`
   * - Wallet Instance 
     - Remote/Local Signing or Sealing Interface
     - In Scope
     - \-
   * - Wallet Instance
     - Signature Creation Application
     - In scope
     - \-
   * - WSCD
     - Hardware Secure Element
     - In scope
     - :ref:`wallet-solution-requirements:WSCA/WSCD Requirements`
   * - WSCD
     - WSCD Firmware
     - In scope
     - \-
   * - WSCD
     - Secure Key Storage System
     - In scope
     - :ref:`wallet-solution-requirements:WSCA/WSCD Requirements`, :ref:`wallet-solution-requirements:Key Attestation Requirements`
   * - WSCA
     - WSCA - WSCD Interface
     - In scope
     - \-
   * - WSCA
     - WSCA Authentication
     - In scope
     - :ref:`wallet-solution-requirements:WSCA/WSCD Requirements`
   * - WSCA
     - Cryptographic Keys and Functions Manager
     - In scope
     - :ref:`wallet-solution-requirements:WSCA/WSCD Requirements`
   * - Wallet Backend
     - API Interface
     - In scope
     - :ref:`wallet-solution-components:API Interface`, :ref:`wallet-provider-endpoint:Wallet Provider Endpoints`
   * - Wallet Backend
     - Wallet Instance Lifecycle Management
     - In scope
     - :ref:`wallet-solution-components:Wallet Instance Lifecycle Management`, :ref:`wallet-solution-requirements:Wallet Instance Attestation Requirements`, :ref:`wallet-solution-requirements:Key Attestation Requirements`
   * - Wallet Backend
     - Trust & Security Component
     - In scope
     - :ref:`wallet-solution-components:Trust & Security Component`
   * - Wallet Backend
     - Fraud Detection
     - In scope
     - \-
   * - Wallet Backend
     - Backend Crypto Module
     - In scope
     - \-
   * - Wallet Backend
     - Wallet Unit management
     - In scope
     - :ref:`wallet-solution-components:Frontend Component`, :ref:`wallet-provider-endpoint:Wallet Instance Management Endpoint`, :ref:`wallet-instance-lifecycle:Wallet Instance Lifecycle`
   * - Processes and ICT Systems
     - Processes and supporting ICT systems, subject to the Wallet Provider's defined scope
     - In scope
     - :ref:`log-retention-policy:General Log Retention Policies`, :ref:`log-retention-policy:ISO/IEC 27001 Logging General Requirements` (partial coverage)



Electronic Identification Scheme
--------------------------------

This table covers the Electronic Identification Scheme (eID Scheme) services and processes involving both the Wallet Provider and the PID Provider, in accordance with Annex A of EUDIW-IT-Cyber and Commission Implementing Regulation (EU) 2015/1502. It complements the PID Provider and Wallet Solution decomposition tables and does not add requirements.

.. _table_eid_scheme_decomposition:
.. list-table:: Electronic Identification Scheme decomposition
   :class: longtable
   :widths: 20 25 15 40
   :header-rows: 1

   * - **Scope**
     - **Sub-components**
     - **Certification scope**
     - **Standards**
   * - eID Scheme
     - eID means
     - In scope
     - :ref:`credential-data-model-pid:PID Data Model`, :ref:`credential-presentation:Digital Credential Presentation`
   * - eID Scheme
     - Enrolment
     - In scope
     - :ref:`wallet-instance-registration:Wallet Instance Initialization and Registration`, :ref:`credential-issuance-high-level:High-Level PID flow`
   * - eID Scheme
     - Electronic identification means management
     - In scope
     - :ref:`wallet-instance-lifecycle:Wallet Instance Lifecycle`, :ref:`credential-revocation:Digital Credential Lifecycle`
   * - eID Scheme
     - Authentication
     - In scope
     - :ref:`credential-issuance-endpoint:User Authentication Method Selection`, :ref:`credential-presentation:Digital Credential Presentation`
   * - eID Scheme
     - Management and organisation
     - In scope
     - :ref:`onboarding-system:Eligibility and Compliance Preconditions`, :ref:`log-retention-policy:ISO/IEC 27001 Logging General Requirements` (partial coverage)