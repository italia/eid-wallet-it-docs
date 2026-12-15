.. include:: ../common/common_definitions.rst
.. Included via appendix.rst at title level '=' (document title).


Zero-Knowledge Proof Systems
============================

This appendix specifies the mechanisms of the proof systems that the :ref:`zkp-presentation:Zero-Knowledge Proof Presentation` uses. A ``ZkSystemSpec`` refers to a proof system through an entry of the :ref:`registry:ZK Registry`.

Longfellow
----------

The Longfellow proof system of [`LONGFELLOW`_] applies to mdoc-CBOR Credentials in the ZKP Presentation.

Longfellow Parameters
^^^^^^^^^^^^^^^^^^^^^

The ``system`` of the ZK Registry entries and of the ``ZkSystemSpec`` elements for this proof system is ``longfellow-libzk-v1``. Its ``params`` contain the members that apply to every proof system, as specified in :ref:`registry:ZK Registry Structure`, profiled as follows:

- **circuit_hash**: SHA-256 digest that identifies the circuit, in hexadecimal, computed as defined in the files ``lib/sumcheck/circuit_id.h`` and ``lib/circuits/mdoc/mdoc_circuit_id.cc`` of [`LONGFELLOW-LIBRARY`_].
- **num_attributes**: REQUIRED. Number of attributes that the circuit supports, as defined by the ``num_attributes`` field of ``ZkSpecStruct`` in ``lib/circuits/mdoc/mdoc_zk.h`` of [`LONGFELLOW-LIBRARY`_]. It MUST equal the number of requested attributes.

The ``params`` also contain the following members, as listed in Section A.8 of [`AV-BLUEPRINT-ANNEX-A`_] and defined by the fields of the same name of ``ZkSpecStruct`` in ``lib/circuits/mdoc/mdoc_zk.h`` of [`LONGFELLOW-LIBRARY`_]:

- **version**: REQUIRED. Integer. Version of the circuit.
- **block_enc_hash** and **block_enc_sig**: REQUIRED. Integer. Parameters of the circuit, which identify it together with ``circuit_hash`` and ``version``.

Longfellow Request and Response
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The ``params`` of each ``ZkSystemSpec`` are the ones of the ZK Registry entry, as specified in :ref:`zk-proof-systems:Longfellow Parameters`.

The ``proof`` is serialized as specified in Section 7 of [`LONGFELLOW`_].

The Wallet Instance MUST carry the disclosed elements in ``issuerSigned`` in the ``documentData`` of each ``ZkDocument``. The values in ``issuerSigned`` are a public input of the proof.

The Wallet Instance MUST NOT include ``deviceSigned`` in the ``documentData``. Longfellow supports no device-signed elements, because its arithmetic circuit already uses the signed ``DeviceAuthentication`` as defined in ``lib/circuits/mdoc/mdoc_witness.h`` of [`LONGFELLOW-LIBRARY`_].

.. note::
  The example of Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_] carries ``deviceSigned`` as an empty map. An empty map is not valid under Section 10.3.4 of [`ISO18013-5-2ED`_], because ``ZkNameSpaces`` contains at least one namespace. The example of :ref:`zkp-presentation:ZKResponse` omits ``deviceSigned``, as this subsection requires.

Longfellow Circuit Identifier Check
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The Wallet Instance and the Relying Party run this check on the circuit file of an entry whose ``system`` is ``longfellow-libzk-v1``, before they use the file. The check takes the circuit file, and the ``circuit_uri`` and the ``circuit_hash`` of the ``params`` of the entry. The computation of the circuit identifier ``circuit_hash`` is defined in [`LONGFELLOW-LIBRARY`_], and the proof system and the proof format are defined in [`LONGFELLOW`_].

1. The Wallet Instance and the Relying Party MUST verify the integrity digest of the file bytes against the integrity suffix of the ``circuit_uri``, as defined in :ref:`registry:Circuit File Distribution`. A circuit file that fails this check MUST NOT be used.
2. It is RECOMMENDED that the Wallet Instance and the Relying Party recompute ``circuit_hash`` from the circuits contained in the file, as defined in the files ``lib/sumcheck/circuit_id.h`` and ``lib/circuits/mdoc/mdoc_circuit_id.cc`` of [`LONGFELLOW-LIBRARY`_].
3. When ``circuit_hash`` is recomputed, its value MUST equal the ``circuit_hash`` of the ``params`` of the entry. A circuit file whose recomputed ``circuit_hash`` differs from it MUST NOT be used.

Longfellow Wallet Instance Verifications
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The Wallet Instance performs the following verifications for the Longfellow system before it generates the proof, in this order, as part of :ref:`zkp-presentation:Wallet Instance Processing`.

1. **Select the ZkSystemSpec.** The Wallet Instance MUST select a ``ZkSystemSpec`` whose ``num_attributes`` equals the number of requested elements. When no ``ZkSystemSpec`` passes this step, the ``Result`` of :ref:`zkp-presentation:Wallet Instance Processing` is ``FAILED``.
2. **Check the circuit file.** The Wallet Instance runs the :ref:`zk-proof-systems:Longfellow Circuit Identifier Check` on the circuit file of the entry of the selected ``ZkSystemSpec``, before it uses the file.

Longfellow Relying Party Verifications
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The Relying Party Backend performs the following verifications on each ``ZkDocument`` that uses the Longfellow system, in this order, as part of :ref:`zkp-presentation:ZK Proof Verification`.

1. **Check the circuit file.** The Relying Party Backend runs the :ref:`zk-proof-systems:Longfellow Circuit Identifier Check` on the circuit file of the entry that the ``zkSystemId`` of the ``documentData`` references, before it uses the file.
2. **Check the number of disclosed elements.** The number of elements in ``issuerSigned`` MUST equal the ``num_attributes`` of that entry.
3. **Verify the proof.** The ``proof`` verifies with the disclosed elements of ``issuerSigned``, the issuer public key, the session transcript built as specified in :ref:`zkp-presentation:Session Transcript` and the ``timestamp`` as public inputs.
