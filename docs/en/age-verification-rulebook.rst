.. include:: ../common/common_definitions.rst
.. Included via rulebooks.rst at title level '=' (document title).


Age Verification Attestation Rulebook
=====================================

This rulebook defines the Age Verification attestation, which is the Proof of Age attestation of [`AV-BLUEPRINT-ANNEX-A`_]. The data model of the attestation is specified in [`AV-BLUEPRINT-ANNEX-A`_], and its architecture in [`AV-BLUEPRINT-ARCHITECTURE`_]. This rulebook cites them instead of duplicating their content. The structure of this rulebook follows the EUDI attestation rulebook template, version 1.6 [`EUDI-RULEBOOK-TEMPLATE`_].

Introduction
------------

Scope
^^^^^

The Age Verification attestation confirms whether the User is over an age threshold.

Role Mapping
^^^^^^^^^^^^

This rulebook maps the roles of the EU Age Verification Blueprint to the roles of this specification. The Attestation Provider is the Credential Issuer. The Age Verification App Instance is the Wallet Instance.

Attestation Attributes and Metadata
-----------------------------------

This chapter lists the attributes of the Age Verification attestation, in the namespace ``eu.europa.ec.av.1``.

Mandatory Attributes
^^^^^^^^^^^^^^^^^^^^

.. _table_av_mandatory_attributes:
.. list-table:: Mandatory Attributes of the Age Verification Attestation
    :widths: 25 55 20
    :header-rows: 1

    * - **Data Identifier**
      - **Definition**
      - **Data Type**
    * - ``age_over_18``
      - As defined in Section A.4.2 of [`AV-BLUEPRINT-ANNEX-A`_].
      - boolean

Optional Attributes
^^^^^^^^^^^^^^^^^^^

.. _table_av_optional_attributes:
.. list-table:: Optional Attributes of the Age Verification Attestation
    :widths: 25 55 20
    :header-rows: 1

    * - **Data Identifier**
      - **Definition**
      - **Data Type**
    * - ``age_over_NN``
      - As defined in Section A.4.2 of [`AV-BLUEPRINT-ANNEX-A`_].
      - boolean

Conditional Attributes and Metadata
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The Age Verification attestation defines no conditional attributes and no metadata, so its attributes are those of the tables above.

Attestation Encoding
--------------------

The encoding of the Proof of Age attestation of [`AV-BLUEPRINT-ANNEX-A`_] for IT-Wallet is as follows.

The Age Verification attestation MUST be encoded in mdoc-CBOR format and MUST adopt unchanged the document type and namespace ``eu.europa.ec.av.1``, the attribute set and the crypto suites of Sections A.4.1, A.4.2 and A.7 of [`AV-BLUEPRINT-ANNEX-A`_]. For the document type and the attribute set, Section A.4 of [`AV-BLUEPRINT-ANNEX-A`_] prevails over :ref:`credential-data-model:mdoc-CBOR Credential Format`, so the Age Verification attestation carries no ``issuing_*`` element. The rest of the mdoc-CBOR Credential Format applies.

The following non-normative example is an Age Verification attestation in mdoc-CBOR, in CBOR diagnostic notation. It is taken from Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_], with the certificate bytes and the signature abbreviated as ``...``, and it carries the single attribute ``age_over_18`` set to ``true``.

.. literalinclude:: ../../examples/av-attestation-mdoc.txt
   :language: text

Attestation Usage
-----------------

The usage of the Proof of Age attestation of [`AV-BLUEPRINT-ANNEX-A`_] for IT-Wallet is set out by role. The requirements of the Relying Party are in :ref:`age-verification-rulebook:Relying Party`, those of the Wallet Instance in :ref:`age-verification-rulebook:Wallet Instance`, those of the Attestation Provider in :ref:`age-verification-rulebook:Attestation Provider`, and those of the Federation Trust Anchor in :ref:`age-verification-rulebook:Federation Trust Anchor`.

Relying Party
^^^^^^^^^^^^^

A Zero-Knowledge Proof is the preferred mechanism to present the Age Verification attestation, as defined in Sections A.6 and A.8 of [`AV-BLUEPRINT-ANNEX-A`_].

The Relying Party Backend MUST be able to verify both a Zero-Knowledge Proof presentation and a plain mdoc presentation. The Relying Party Backend does not reject a plain mdoc presentation only because it is not a Zero-Knowledge Proof, as stated in Section A.9 of [`AV-BLUEPRINT-ANNEX-A`_].

The Relying Party MUST set ``zkRequired`` to ``false``, so that the plain mdoc fallback remains available.

Wallet Instance
^^^^^^^^^^^^^^^

The Wallet Instance MUST support the presentation of the Age Verification attestation with a Longfellow Zero-Knowledge Proof, as specified in :ref:`zk-proof-systems:Longfellow`. When the Wallet Instance cannot generate a Zero-Knowledge Proof, or the Relying Party does not request one, the Wallet Instance MUST present the Age Verification attestation as a plain mdoc, as specified in :ref:`remote-flow:Remote Flow` and :ref:`proximity-flow:Proximity Flow`.

Relying Party-Trust Exemption
"""""""""""""""""""""""""""""

Section A.6 of [`AV-BLUEPRINT-ANNEX-A`_] does not require reader authentication or client authentication for the Age Verification attestation, and this specification exempts the Relying Party from the Relying Party trust checks accordingly. The exemption applies only when the Age Verification attestation is the sole credential requested, that is, when every ``DocRequest`` of a ``DeviceRequest``, and every Credential Query of a DCQL query, including every alternative of a ``credential_sets``, is for the ``docType`` ``eu.europa.ec.av.1``. For a request that asks for any other credential, the Wallet Instance MUST apply the normal checks to the whole request.

The exemption applies to the zero-knowledge presentation and to the plain mdoc presentation, in the following flows:

- The remote DC API flow of :ref:`remote-flow:API-Mediated Presentation`.
- The remote OpenID4VP Same Device and Cross Device flows of :ref:`remote-flow:Non-API-Mediated Presentation`.
- The proximity flow of :ref:`proximity-flow:Proximity Flow`.

The Wallet Instance MUST NOT require the Relying Party to authenticate or to be registered, and MUST NOT reject the request because a signed Request Object, a ``readerAuth``, a WRPAC, a WRPRC or a Trust Chain is absent. When these elements are present, the Wallet Instance MUST ignore them.

The Wallet Instance MUST show the User that the Relying Party is not verified, together with the identifier it has: the origin for the DC API, the ``client_id`` for OpenID4VP, and none for the proximity flow.

.. note::
  The display to the User of unverified Relying Parties is an open point.

Section A.3 of [`AV-BLUEPRINT-ANNEX-A`_] leaves proximity presentation out of scope. The extension of the exemption to the proximity flow and to the remote OpenID4VP flows, and the display to the User, are therefore choices of this specification.

Attestation Provider
^^^^^^^^^^^^^^^^^^^^

The Attestation Provider MUST issue the Age Verification attestation, as defined in Annex A of [`AV-BLUEPRINT-ANNEX-A`_], in batches with a ``batch_size`` of at least 10. Section 3.4.1 of [`AV-BLUEPRINT-ARCHITECTURE`_] requires the system to support the issuance of attestations in batches.

The ``batch_size`` in ``batch_credential_issuance`` is one value per Credential Issuer, as specified in :ref:`credential-issuer-metadata:Metadata for openid_credential_issuer`. A Credential Issuer that issues the Age Verification attestation MUST issue this Credential type in batches. Because this rulebook requires batch issuance, the ``batch_credential_issuance`` parameter is REQUIRED in the metadata of the Credential Issuer, as specified in the same section.

Federation Trust Anchor
^^^^^^^^^^^^^^^^^^^^^^^

The Federation Trust Anchor MUST list in the ``zkSystemIds`` of the Catalog entry of ``eu.europa.ec.av.1`` at least one ``ACTIVE`` ZK Registry entry, and only entries whose ``system`` is ``longfellow-libzk-v1``, as specified in :ref:`registry:Digital Credentials Catalog Structure`.

Trust Anchors
-------------

This chapter specifies the trust anchor of the Age Verification attestation. The Relying Party uses it to validate the Attestation Provider, as specified in :ref:`age-verification-rulebook:Issuer Validation`.

Issuer Validation
^^^^^^^^^^^^^^^^^

The Relying Party MUST validate that the Attestation Provider of a presented Age Verification attestation is authorized, using the Trusted List of Attestation Providers of the European Commission. The requirement applies to the plain mdoc presentation and to the zero-knowledge presentation, where the Relying Party validates the ``msoX5chain``. The registration of Attestation Providers and the deployment of the Trusted List are specified in Sections 3.2.4 and 4.5 of [`AV-BLUEPRINT-ARCHITECTURE`_].

.. note::
  The validation of the certificate chain of the issuer, and any arrangement that applies for the Trusted List, are left to [`AV-BLUEPRINT-ARCHITECTURE`_].

Revocation
----------

This chapter describes the revocation of the Proof of Age attestation of [`AV-BLUEPRINT-ANNEX-A`_] for IT-Wallet. The Age Verification attestation defines no revocation mechanism. Section 3.4.3 of [`AV-BLUEPRINT-ARCHITECTURE`_] states that attestation revocation is not required for age verification purposes. Section A.3 of [`AV-BLUEPRINT-ANNEX-A`_] lists the revocation of Proof of Age attestations among the items out of scope.

