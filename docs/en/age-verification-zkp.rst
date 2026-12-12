.. include:: ../common/common_definitions.rst
.. Included via appendix.rst at title level '=' (document title).


Age Verification with Zero-Knowledge Proofs
======================================================

This appendix specifies how the Wallet Instance presents the Age Verification attestation with a Zero-Knowledge Proof over the Digital Credentials API (DC API). The presentation uses the DC API with the ISO/IEC-mdoc Profile only, and not OpenID4VP.

The invocation of the DC API, the ``DeviceRequest``, the ``DeviceResponse``, the handover and the HPKE encryption of the response are specified in :ref:`remote-flow:DC API Request and Response` and in :ref:`remote-flow:ISO/IEC-mdoc Profile`. This appendix adds only the Zero-Knowledge Proof elements on top of them.

A Zero-Knowledge Proof is the preferred mechanism to present the Age Verification attestation, as defined in Sections A.6 and A.8 of [`AV-BLUEPRINT-ANNEX-A`_].

The Wallet Instance MUST support the presentation of the Age Verification attestation with a Longfellow Zero-Knowledge Proof, as specified in this appendix. When the Wallet Instance cannot generate a Zero-Knowledge Proof, or the Relying Party does not request one, the Wallet Instance MUST present the Age Verification attestation as a plain mdoc, as specified in :ref:`remote-flow:Remote Flow` and :ref:`proximity-flow:Proximity Flow`.

The Relying Party Backend MUST be able to verify both a Zero-Knowledge Proof presentation and a plain mdoc presentation.

Request
-------

``zkRequest``
^^^^^^^^^^^^^

A Relying Party that requests a Zero-Knowledge Proof carries the ``zkRequest`` defined in Section 10.2.7 of [`ISO18013-5-2ED`_] and Section A.8 of [`AV-BLUEPRINT-ANNEX-A`_] in the ``requestInfo`` of each ``ItemsRequest`` of the ``DeviceRequest``. The ``system`` of each ``ZkSystemSpec`` is ``longfellow-libzk-v1``, and its ``zkSystemId`` is the identifier of an entry of the :ref:`registry:ZK Registry`.

.. note::
  The ``zkSystemId`` ``longfellow-libzk-v1_6_1_4096_2945_137e5a75ce72735a37c8a72da1a8a0a5df8d13365c2ae3d2c2bd6a0e7197c7c6`` of the example below follows the template of :ref:`registry:ZK Registry Structure`. ``longfellow-libzk-v1`` is the ``system``. ``6``, ``1``, ``4096`` and ``2945`` are the ``params`` ``version``, ``num_attributes``, ``block_enc_hash`` and ``block_enc_sig`` of the circuit, i.e. the fields of the ``ZkSpecStruct`` of the circuit in ``lib/circuits/mdoc/mdoc_zk.h`` of [`LONGFELLOW-LIBRARY`_]. Longfellow proves the hash and the signature of the credential with two circuits, and ``block_enc_hash`` and ``block_enc_sig`` are the parameters of each. The last part is the ``circuit_bundle_id``, which for Longfellow is the ``circuit_hash`` computed as defined in ``lib/sumcheck/circuit_id.h`` and ``lib/circuits/mdoc/mdoc_circuit_id.cc`` of [`LONGFELLOW-LIBRARY`_].

The Relying Party MUST set ``zkRequired`` to ``false``, so that the plain mdoc fallback remains available.

The Relying Party MUST list only the ZK Registry entries that are ``ACTIVE``, as specified in :ref:`registry:ZK Registry Entry State`, and that the ``zkSystemIds`` of the Catalog entry of the Age Verification attestation reference, as specified in :ref:`registry:Digital Credentials Catalog Structure`. For each listed entry, the Relying Party MUST copy its ``system`` and ``params`` into the ``ZkSystemSpec``.

The following non-normative example shows a ``DeviceRequest`` with a ``zkRequest``, in CBOR diagnostic notation. The values are those of Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_], and the third and fourth ``ZkSystemSpec`` are omitted.

.. literalinclude:: ../../examples/shared/av-zkp-device-request.txt
   :language: text

.. note::
  The example keeps the ``version`` ``"1.0"`` of Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_]. Section 10.2.2 of [`ISO18013-5-2ED`_] requires the ``version`` ``"1.1"`` when any ``DocRequestInfo`` element, including ``zkRequest``, is present, and in that case requires a ``deviceRequestInfo`` that contains ``useCases``. A ``DeviceRequest`` that carries a ``zkRequest`` therefore has ``version`` ``"1.1"`` and a ``deviceRequestInfo`` under [`ISO18013-5-2ED`_].

Response and Processing
-----------------------

``zkDocuments``
^^^^^^^^^^^^^^^

The Wallet Instance returns the proof in the ``zkDocuments`` of the ``DeviceResponse`` defined in Section 10.3.4 of [`ISO18013-5-2ED`_] and Section A.8 of [`AV-BLUEPRINT-ANNEX-A`_]. In the ``documentData`` of each ``ZkDocument``, the Wallet Instance MUST include ``msoX5chain`` and MUST set ``zkSystemId`` to the ``zkSystemId`` of one ``ZkSystemSpec`` of the request. The ``msoX5chain`` is needed because the issuer public key is a public input of the proof.

In the ``documentData``, the Wallet Instance MUST carry the disclosed elements in ``issuerSigned`` and MUST NOT include ``deviceSigned``. The values in ``issuerSigned`` are a public input of the proof, and the Relying Party does not know them from its request. Longfellow supports no device-signed elements, because its circuit signs the ``DeviceAuthentication`` with an empty ``DeviceNameSpaces``, as defined in ``lib/circuits/mdoc/mdoc_witness.h`` of [`LONGFELLOW-LIBRARY`_]. The Relying Party MUST build the session transcript embedded in the ``DeviceAuthentication`` from the transport, as specified in :ref:`remote-flow:ISO/IEC-mdoc Profile`, and MUST NOT take it from the response.

The ``proof`` is serialized as specified in Section 7 of [`LONGFELLOW`_].

.. note::
  Section 10.3.4 of [`ISO18013-5-2ED`_] adds the member ``docRequestIds`` to ``ZkDocument``, with the positions of the ``DocRequest`` elements that the ``ZkDocument`` satisfies, and recommends its presence. This appendix does not profile ``docRequestIds`` yet, and the example below does not carry it.

The following non-normative example shows a ``DeviceResponse`` with ``zkDocuments``, in CBOR diagnostic notation. The values are those of Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_], except ``deviceSigned``, and the certificate chain and the proof are abbreviated.

.. literalinclude:: ../../examples/shared/av-zkp-device-response.txt
   :language: text

.. note::
  The example of Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_] carries ``deviceSigned`` as an empty map, presumably to mirror the empty ``DeviceNameSpaces`` that the Longfellow circuit signs in the ``DeviceAuthentication``. An empty map is not valid under Section 10.3.4 of [`ISO18013-5-2ED`_], because ``ZkNameSpaces`` contains at least one namespace. The example above omits ``deviceSigned``, as required in :ref:`age-verification-zkp:\`\`zkDocuments\`\``.

Wallet Instance Processing
^^^^^^^^^^^^^^^^^^^^^^^^^^

Before proving, the Wallet Instance MUST check each ``ZkSystemSpec`` of the ``zkRequest`` against the ZK Registry: the entry is ``ACTIVE``, and the ``system`` and ``params`` of the ``ZkSystemSpec`` match those of the entry. The Wallet Instance MUST then select a ``ZkSystemSpec`` whose ``num_attributes`` equals the number of disclosed elements. When the Wallet Instance cannot generate the proof, it presents the Age Verification attestation as a plain mdoc, as stated in :ref:`age-verification-zkp:Age Verification with Zero-Knowledge Proofs`.

The Wallet Instance and the Relying Party MAY cache the content of the ZK Registry for at most 24 hours instead of retrieving it for each presentation.

ZK Proof Verification
^^^^^^^^^^^^^^^^^^^^^

The Relying Party Backend MUST perform the following checks on each ``ZkDocument`` of Section 10.3.4 of [`ISO18013-5-2ED`_] and Section A.8 of [`AV-BLUEPRINT-ANNEX-A`_], in this order. The checks profile the inspection procedure for ``ZkDocument`` of Section 12.8 of [`ISO18013-5-2ED`_].

1. The ``zkSystemId`` of the ``documentData`` is one of the ``zkSystemId`` values of the request, and it references an ``ACTIVE`` entry of the ZK Registry.
2. The ``docType`` of the ``documentData`` equals the ``docType`` of the corresponding ``DocRequest``, i.e. ``eu.europa.ec.av.1``.
3. The ``circuit_hash`` of that entry is accepted by the ZK Registry, as specified in :ref:`registry:ZK Registry`.
4. The ``timestamp`` of the ``documentData`` differs from the clock of the Relying Party Backend by at most five minutes.
5. The ``msoX5chain`` of the ``documentData`` validates against the Trusted List of Attestation Providers, as specified in :ref:`credential-data-model-av:Issuer Validation`. The Relying Party Backend takes the issuer public key from the validated ``msoX5chain``.
6. The ``proof`` verifies with the disclosed elements of ``issuerSigned``, the issuer public key, the session transcript built by the Relying Party and the ``timestamp`` as public inputs.

Notice that the Relying Party Backend does not reject a plain mdoc presentation only because it is not a Zero-Knowledge Proof, as stated in Section A.9 of [`AV-BLUEPRINT-ANNEX-A`_].

Verifier Trust
--------------

Verifier-Trust Exemption
^^^^^^^^^^^^^^^^^^^^^^^^

Section A.6 of [`AV-BLUEPRINT-ANNEX-A`_] does not require reader authentication or client authentication for the Age Verification attestation, and this specification exempts the Relying Party from the Verifier trust checks accordingly. The exemption applies only when the Age Verification attestation is the sole credential requested, i.e. when every ``DocRequest`` of a ``DeviceRequest``, and every Credential Query of a DCQL query including every alternative of a ``credential_sets``, is for the ``docType`` ``eu.europa.ec.av.1``. For a request that asks for any other credential, the Wallet Instance MUST apply the normal checks to the whole request.

The exemption applies to the zero-knowledge presentation and to the plain mdoc presentation, in the following flows:

- The remote DC API flow of :ref:`remote-flow:API-Mediated Presentation`.
- The remote OpenID4VP Same Device and Cross Device flows of :ref:`remote-flow:Non-API-Mediated Presentation`.
- The proximity flow of :ref:`proximity-flow:Proximity Flow`.

The Wallet Instance MUST NOT require the Relying Party to authenticate or to be registered, and MUST NOT reject the request because a signed Request Object, a ``readerAuth``, a WRPAC, a WRPRC or a Trust Chain is absent. When these elements are present, the Wallet Instance MUST ignore them.

The Wallet Instance MUST show the User that the Relying Party is not verified, together with the identifier it has: the origin for the DC API, the ``client_id`` for OpenID4VP, and none for the proximity flow.

.. note::
  The display to the User of unverified Relying Parties is an open point.

Section A.3 of [`AV-BLUEPRINT-ANNEX-A`_] leaves proximity presentation out of scope. Therefore, the extension of the exemption to the proximity flow and to the remote OpenID4VP flows, and the display to the User, are choices of this specification.
