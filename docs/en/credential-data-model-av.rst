.. include:: ../common/common_definitions.rst
.. Included via digital-credential-management.rst at title level '=' (document title).


Age Verification Attestation Data Model
=======================================

This section profiles the Proof of Age attestation of [`AV-BLUEPRINT-ANNEX-A`_] for IT-Wallet.

Age Verification Attestation
----------------------------

The Age Verification attestation MUST be encoded in mdoc-CBOR format.

The Age Verification attestation adopts unchanged the document type and namespace ``eu.europa.ec.av.1``, the attribute set and the crypto suites of Sections A.4.1, A.4.2 and A.7 of [`AV-BLUEPRINT-ANNEX-A`_]. For the document type and the attribute set, Section A.4 of [`AV-BLUEPRINT-ANNEX-A`_] prevails over :ref:`credential-data-model:mdoc-CBOR Credential Format`, so the Age Verification attestation carries no ``issuing_*`` element. The rest of the mdoc-CBOR Credential Format applies.

Issuer Validation
-----------------

The Relying Party MUST validate that the Attestation Provider of a presented Age Verification attestation is authorised, using the Trusted List of Attestation Providers of the European Commission. The requirement applies to the plain mdoc presentation and to the zero-knowledge presentation, where the Relying Party validates the ``msoX5chain``. The registration of Attestation Providers and the deployment of the Trusted List are specified in Sections 3.2.4 and 4.5 of [`AV-BLUEPRINT-ARCHITECTURE`_].

.. note::
  The validation of the certificate chain of the issuer, and any arrangement that applies until the Trusted List is available, are left to [`AV-BLUEPRINT-ARCHITECTURE`_].

Age Verification Attestation Example
------------------------------------

The following non-normative example is an Age Verification attestation in mdoc-CBOR, in CBOR diagnostic notation. It is taken from Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_], with the certificate bytes and the signature abbreviated as ``...``, and it carries the single attribute ``age_over_18`` set to ``true``.

.. literalinclude:: ../../examples/av-attestation-mdoc.txt
   :language: text
