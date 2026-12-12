.. include:: ../common/common_definitions.rst
.. Included via credential-presentation.rst at title level '=' (document title).


Zero-Knowledge Proof Presentation
=================================

The **ZKP Presentation** is a profile of the ``DeviceRequest`` and ``DeviceResponse`` of [`ISO18013-5-2ED`_], as used by the :ref:`remote-flow:ISO/IEC-mdoc Profile` of the DC API and by the :ref:`proximity-flow:Proximity Flow`, for mdoc-CBOR Credentials.

This section applies when the Wallet Instance can produce a Zero-Knowledge Proof for a requested document and the Relying Party can verify it.

The sections that follow specify the request, the response, Wallet Instance Processing, and the ZK Proof Verification. Morever these specify a the Proof System subsection.

.. note::
  [`OpenID4VP`_] is out of scope, because no ZK request is defined for it.

``zkRequest``
-------------

This section profiles the ``zkRequest`` of Section 10.2.7 of [`ISO18013-5-2ED`_] for the ZKP Presentation.

The Relying Party sends the ``zkRequest``, and the Wallet Instance receives it.

A Relying Party that requests a Zero-Knowledge Proof carries the ``zkRequest`` in the ``requestInfo`` of each ``ItemsRequest`` of the ``DeviceRequest``. The ``zkRequest`` is used in the DC API, as specified in :ref:`remote-flow:ISO/IEC-mdoc Profile`, and in the proximity flow, as specified in :ref:`proximity-flow:Proximity Flow`.

The ``zkSystemId`` of each ``ZkSystemSpec`` is the identifier of an entry of the :ref:`registry:ZK Registry`.

The Relying Party MUST list only the ZK Registry entries that are ``ACTIVE``, as specified in :ref:`registry:ZK Registry Entry State`, and that are referenced by the ``zkSystemIds`` of the Catalog entry of the Credential type, as specified in :ref:`registry:Digital Credentials Catalog Structure`. For each listed entry, the Relying Party MUST copy its ``system`` and ``params`` into the ``ZkSystemSpec``.

The following non-normative example shows a ``DeviceRequest`` with a ``zkRequest``, in CBOR diagnostic notation. The values are taken from the Age Verification use case, as in Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_]. The third and fourth ``ZkSystemSpec`` are omitted.

.. literalinclude:: ../../examples/shared/av-zkp-device-request.txt
   :language: text

.. note::
  The example keeps the ``version`` ``"1.0"`` of Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_]. Section 10.2.2 of [`ISO18013-5-2ED`_] requires the ``version`` ``"1.1"`` when any ``DocRequestInfo`` element, including ``zkRequest``, is present, and in that case requires a ``deviceRequestInfo`` that contains ``useCases``. A ``DeviceRequest`` that carries a ``zkRequest`` therefore has ``version`` ``"1.1"`` and a ``deviceRequestInfo`` under [`ISO18013-5-2ED`_].

``zkDocuments``
---------------

This section profiles the ``zkDocuments`` of Section 10.3.4 of [`ISO18013-5-2ED`_] for the ZKP Presentation.

The Wallet Instance returns the ``zkDocuments``, and the Relying Party receives them.

The Wallet Instance returns the proof in the ``zkDocuments`` of the ``DeviceResponse``. The DC API uses the ``zkDocuments`` as specified in :ref:`remote-flow:ISO/IEC-mdoc Profile`, and the proximity flow uses them as specified in :ref:`proximity-flow:Proximity Flow`.

The Wallet Instance MUST include the ``msoX5chain`` in the ``documentData`` of each ``ZkDocument``. The ``msoX5chain`` is needed because the issuer public key is a public input of the proof.

The Wallet Instance MUST set the ``zkSystemId`` of the ``documentData`` to the ``zkSystemId`` of one ``ZkSystemSpec`` of the request.

Which content of ``deviceSigned`` and which public inputs are carried is left to each ZK system.

.. note::
  Section 10.3.4 of [`ISO18013-5-2ED`_] adds the member ``docRequestIds`` to ``ZkDocument``, with the positions of the ``DocRequest`` elements that the ``ZkDocument`` satisfies, and recommends its presence. This section does not profile ``docRequestIds`` yet, and the example below does not carry it.

The following non-normative example shows a ``DeviceResponse`` with ``zkDocuments``, in CBOR diagnostic notation. The values are taken from the Age Verification use case, as in Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_]. The example omits ``deviceSigned``, and it abbreviates the certificate chain and the proof.

.. literalinclude:: ../../examples/shared/av-zkp-device-response.txt
   :language: text

Wallet Instance Processing
--------------------------

The Wallet Instance runs this algorithm before proving, to decide whether each ``ZkSystemSpec`` of the ``zkRequest`` references a ZK Registry entry that it can use for the proof. The algorithm applies to the ``zkRequest`` of the DC API, as specified in :ref:`remote-flow:ISO/IEC-mdoc Profile`, and of the proximity flow, as specified in :ref:`proximity-flow:Proximity Flow`.

Inputs
^^^^^^

- ``ZkSystemSpecs``: the list of ``ZkSystemSpec`` elements of the ``zkRequest``, as specified in :ref:`zkp-presentation:\`\`zkRequest\`\``.
- ``Registry``: the content of the ZK Registry, as specified in :ref:`registry:ZK Registry`.

The Wallet Instance and the Relying Party MAY keep the content of the ``Registry`` for at most 24 hours, and MAY use the kept content instead of retrieving the ``Registry`` for each presentation.

Outputs
^^^^^^^

The working variable is:

- ``Entry``: the entry of the ``Registry`` selected for the ``ZkSystemSpec`` under evaluation, as specified in step 1.

The output variable is:

- ``Result``: ``PASSED`` when steps 1 to 4 pass for every ``ZkSystemSpec``, and ``FAILED`` when a step fails.

The consequence of the result ``FAILED`` for the presentation is not specified in this section.

Steps
^^^^^

Steps 1 to 4 run for each ``ZkSystemSpec`` of the ``ZkSystemSpecs``. A failed step stops the algorithm with the Result ``FAILED``.

1. **Select the entry.** Select the entry of the ``Registry`` whose ``zkSystemId`` equals the ``zkSystemId`` of the ``ZkSystemSpec``, as specified in :ref:`registry:ZK Registry Structure`. If no entry matches, the Result is ``FAILED``.
2. **Check the state.** The Wallet Instance MUST check that the ``state`` of the ``Entry`` is ``ACTIVE``, as specified in :ref:`registry:ZK Registry Entry State`. If the ``state`` is not ``ACTIVE``, the Result is ``FAILED``.
3. **Check the system.** The Wallet Instance MUST check that the ``system`` of the ``ZkSystemSpec`` matches the ``system`` of the ``Entry``. If they do not match, the Result is ``FAILED``.
4. **Check the parameters.** The Wallet Instance MUST check that the ``params`` of the ``ZkSystemSpec`` match the ``params`` of the ``Entry``. If they do not match, the Result is ``FAILED``.
5. **Return the result.** When steps 1 to 4 pass for every ``ZkSystemSpec``, the Result is ``PASSED``.

ZK Proof Verification
---------------------

This section profiles the inspection procedure for ``ZkDocument`` of Section 12.8 of [`ISO18013-5-2ED`_].

The Relying Party Backend MUST perform the following checks on each ``ZkDocument`` returned in the ``zkDocuments``, in this order.

1. **Check the request.** The ``zkSystemId`` of the ``documentData`` is one of the ``zkSystemId`` values of the ``zkRequest``. That ``zkSystemId`` references an ``ACTIVE`` entry of the :ref:`registry:ZK Registry`.
2. **Check the document type.** The ``docType`` of the ``documentData`` equals the ``docType`` of the corresponding ``DocRequest``.
3. **Check the timestamp.** The ``timestamp`` of the ``documentData`` differs from the clock of the Relying Party Backend by at most five minutes.
4. **Check the issuer.** The ``msoX5chain`` of the ``documentData`` validates against the signing trust anchor of the Credential type, as its rulebook specifies. The Relying Party Backend takes the issuer public key from the validated ``msoX5chain``.
5. **Verify the proof.** The ``proof`` is verified as specified by the ZK system of the entry. For ``longfellow-libzk-v1``, this is specified in :ref:`zkp-presentation:Longfellow`.

Longfellow
----------

This section profiles the Longfellow zero-knowledge proof system of [`LONGFELLOW`_] for the ZKP Presentation of mdoc-CBOR Credentials.

Proof System
^^^^^^^^^^^^

The ``system`` of the ZK Registry entries and of the ``ZkSystemSpec`` elements for this proof system is ``longfellow-libzk-v1``. Its ``params`` and the construction of its ``zkSystemId`` are as specified in :ref:`registry:ZK Registry Structure`.

The ``proof`` is serialized as specified in Section 7 of [`LONGFELLOW`_].

Disclosed Elements
^^^^^^^^^^^^^^^^^^

The Wallet Instance MUST carry the disclosed elements in ``issuerSigned`` in the ``documentData`` of each ``ZkDocument``. The values in ``issuerSigned`` are a public input of the proof, and the Relying Party cannot know them from its request.

The Wallet Instance MUST NOT include ``deviceSigned`` in the ``documentData``. Longfellow supports no device-signed elements, because its circuit signs the ``DeviceAuthentication`` with an empty ``DeviceNameSpaces``, as defined in ``lib/circuits/mdoc/mdoc_witness.h`` of [`LONGFELLOW-LIBRARY`_].

.. note::
  The example of Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_] carries ``deviceSigned`` as an empty map. An empty map is not valid under Section 10.3.4 of [`ISO18013-5-2ED`_], because ``ZkNameSpaces`` contains at least one namespace. The example of :ref:`zkp-presentation:\`\`zkDocuments\`\`` omits ``deviceSigned``, as this subsection requires.

Session Transcript
^^^^^^^^^^^^^^^^^^

The Relying Party MUST build the session transcript embedded in the ``DeviceAuthentication`` from the flow in use. The Relying Party MUST NOT take the session transcript from the response.

For the DC API, the session transcript is as specified in :ref:`remote-flow:ISO/IEC-mdoc Profile`, with the handover of Annex C of [`ISO18013-7`_].

For the proximity flow, the session transcript is the ``SessionTranscript`` of Section 9.1.5.1 "Session transcript" of [`ISO18013-5`_], as used in :ref:`proximity-flow:Proximity Flow`.

Wallet Instance Verifications
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The Wallet Instance performs the following verifications for the Longfellow system before it generates the proof, in this order, as part of :ref:`zkp-presentation:Wallet Instance Processing`.

1. **Select the ZkSystemSpec.** The Wallet Instance MUST select a ``ZkSystemSpec`` whose ``num_attributes`` equals the number of disclosed elements.
2. **Verify the integrity of the circuit file.** The Wallet Instance runs the :ref:`registry:Longfellow Circuit Identifier Check` on each circuit file of the entry of the selected ``ZkSystemSpec`` before it uses the file. The Wallet Instance MUST verify the integrity digest of the file bytes against the integrity suffix of the ``uri``, as defined in :ref:`registry:Circuit File Distribution`. A circuit file that fails this check MUST NOT be used.
3. **Recompute the circuit identifier.** The recomputation of ``circuit_hash`` from the circuits contained in the file, as defined in ``lib/sumcheck/circuit_id.h`` and ``lib/circuits/mdoc/mdoc_circuit_id.cc`` of [`LONGFELLOW-LIBRARY`_], is RECOMMENDED for the Wallet Instance.
4. **Compare the circuit identifier.** When the Wallet Instance recomputes ``circuit_hash``, the recomputed value MUST equal the ``circuit_bundle_id`` of the entry. A circuit file whose ``circuit_hash`` differs from the ``circuit_bundle_id`` MUST NOT be used.

Relying Party Verifications
^^^^^^^^^^^^^^^^^^^^^^^^^^^

The Relying Party Backend performs the following verifications on each ``ZkDocument`` that uses the Longfellow system, in this order, as part of :ref:`zkp-presentation:ZK Proof Verification`.

1. **Check the circuit hash.** The ``circuit_hash`` of the entry that the ``zkSystemId`` of the ``documentData`` references is accepted by the ZK Registry, as specified in :ref:`registry:ZK Registry`.
2. **Verify the integrity of the circuit file.** The Relying Party Backend runs the :ref:`registry:Longfellow Circuit Identifier Check` on each circuit file of that entry that it uses, before it uses the file. The Relying Party Backend MUST verify the integrity digest of the file bytes against the integrity suffix of the ``uri``, as defined in :ref:`registry:Circuit File Distribution`. A circuit file that fails this check MUST NOT be used.
3. **Recompute the circuit identifier.** The recomputation of ``circuit_hash`` from the circuits contained in the file, as defined in ``lib/sumcheck/circuit_id.h`` and ``lib/circuits/mdoc/mdoc_circuit_id.cc`` of [`LONGFELLOW-LIBRARY`_], is RECOMMENDED for the Relying Party Backend.
4. **Compare the circuit identifier.** When the Relying Party Backend recomputes ``circuit_hash``, the recomputed value MUST equal the ``circuit_bundle_id`` of the entry. A circuit file whose ``circuit_hash`` differs from the ``circuit_bundle_id`` MUST NOT be used.
5. **Verify the proof.** The ``proof`` verifies with the disclosed elements of ``issuerSigned``, the issuer public key, the session transcript built by the Relying Party and the ``timestamp`` as public inputs.
