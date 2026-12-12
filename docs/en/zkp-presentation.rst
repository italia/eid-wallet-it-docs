.. include:: ../common/common_definitions.rst
.. Included via credential-presentation.rst at title level '=' (document title).


Zero-Knowledge Proof Presentation
=================================

The **ZKP Presentation** is a profile of the ``DeviceRequest`` and ``DeviceResponse`` of [`ISO18013-5-2ED`_], as used by the :ref:`remote-flow:ISO/IEC-mdoc Profile` of the DC API and by the :ref:`proximity-flow:Proximity Flow`, for mdoc-CBOR Credentials.

This section applies when the Wallet Instance can produce a Zero-Knowledge Proof for a requested document and the Relying Party can verify it.

The content of ``deviceSigned``, the public inputs and the proof checks of each ZK system are specified in its section of :ref:`zk-proof-systems:Zero-Knowledge Proof Systems`.

.. note::
  [`OpenID4VP`_] is out of scope, because no ZK request is defined for it.

``zkRequest``
-------------

The ``zkRequest`` is defined in Section 10.2.7 of [`ISO18013-5-2ED`_], and the ZKP Presentation adds the following rules.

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

The ``zkDocuments`` are defined in Section 10.3.4 of [`ISO18013-5-2ED`_], and the ZKP Presentation adds the following rules.

The Wallet Instance returns the proof in the ``zkDocuments`` of the ``DeviceResponse``, as specified for the DC API in :ref:`remote-flow:ISO/IEC-mdoc Profile` and for the proximity flow in :ref:`proximity-flow:Proximity Flow`.

The Wallet Instance MUST include the ``msoX5chain`` in the ``documentData`` of each ``ZkDocument``. The ``msoX5chain`` is needed because the issuer public key is a public input of the proof.

The Wallet Instance MUST set the ``zkSystemId`` of the ``documentData`` to the ``zkSystemId`` of one ``ZkSystemSpec`` of the request.

.. note::
  Section 10.3.4 of [`ISO18013-5-2ED`_] adds the member ``docRequestIds`` to ``ZkDocument``, with the positions of the ``DocRequest`` elements that the ``ZkDocument`` satisfies, and recommends its presence. This section does not profile ``docRequestIds``, and the example below omits it.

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

The output variables are:

- ``RemainingZkSystemSpecs``: the ``ZkSystemSpec`` elements of the ``ZkSystemSpecs`` that are not discarded by steps 1 to 4.
- ``Result``: ``PASSED`` when ``RemainingZkSystemSpecs`` holds at least one ``ZkSystemSpec``, and ``FAILED`` when it holds none.

The consequence of the result ``FAILED`` for the presentation is not specified in this section.

Steps
^^^^^

Steps 1 to 4 run for each ``ZkSystemSpec`` of the ``ZkSystemSpecs``. A ``ZkSystemSpec`` that fails a step is discarded, and the remaining steps are not run for it. The algorithm continues with the other ``ZkSystemSpec`` elements.

1. **Select the entry.** Select the entry of the ``Registry`` whose ``zkSystemId`` equals the ``zkSystemId`` of the ``ZkSystemSpec``, as specified in :ref:`registry:ZK Registry Structure`. If no entry matches, the ``ZkSystemSpec`` is discarded.
2. **Check the state.** The Wallet Instance MUST check that the ``state`` of the ``Entry`` is ``ACTIVE``, as specified in :ref:`registry:ZK Registry Entry State`. If the ``state`` is not ``ACTIVE``, the ``ZkSystemSpec`` is discarded.
3. **Check the system.** The Wallet Instance MUST check that the ``system`` of the ``ZkSystemSpec`` matches the ``system`` of the ``Entry``. If they do not match, the ``ZkSystemSpec`` is discarded.
4. **Check the parameters.** The Wallet Instance MUST check that the ``params`` of the ``ZkSystemSpec`` match the ``params`` of the ``Entry``. If they do not match, the ``ZkSystemSpec`` is discarded.
5. **Return the result.** The Result is ``PASSED`` or ``FAILED``, as defined in Outputs.

ZK Proof Verification
---------------------

The checks profile the inspection procedure for ``ZkDocument`` of Section 12.8 of [`ISO18013-5-2ED`_].

The Relying Party Backend MUST perform the following checks on each ``ZkDocument`` returned in the ``zkDocuments``, in this order.

1. **Check the request.** The ``zkSystemId`` of the ``documentData`` is one of the ``zkSystemId`` values of the ``zkRequest``. That ``zkSystemId`` references an ``ACTIVE`` entry of the :ref:`registry:ZK Registry`.
2. **Check the document type.** The ``docType`` of the ``documentData`` equals the ``docType`` of the corresponding ``DocRequest``.
3. **Check the timestamp.** The ``timestamp`` of the ``documentData`` differs from the clock of the Relying Party Backend by at most five minutes.
4. **Check the issuer.** The ``msoX5chain`` of the ``documentData`` validates against the signing trust anchor of the Credential type, as its rulebook specifies. The Relying Party Backend takes the issuer public key from the validated ``msoX5chain``.
5. **Verify the proof.** The ``proof`` is verified as specified in the section of the ZK system of the entry in :ref:`zk-proof-systems:Zero-Knowledge Proof Systems`. For ``longfellow-libzk-v1``, this is specified in :ref:`zk-proof-systems:Longfellow`.

Session Transcript
------------------

The Relying Party MUST build the session transcript embedded in the ``DeviceAuthentication`` from the flow in use. The Relying Party MUST NOT take the session transcript from the response.

For the DC API, the session transcript is as specified in :ref:`remote-flow:ISO/IEC-mdoc Profile`, with the handover of Annex C of [`ISO18013-7`_].

For the proximity flow, the session transcript is the ``SessionTranscript`` of Section 9.1.5.1 "Session transcript" of [`ISO18013-5`_], as used in :ref:`proximity-flow:Proximity Flow`.
