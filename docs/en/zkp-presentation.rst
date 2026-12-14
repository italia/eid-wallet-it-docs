.. include:: ../common/common_definitions.rst
.. Included via credential-presentation.rst at title level '=' (document title).


Zero-Knowledge Proof Presentation
=================================

The **ZKP Presentation** profiles the Zero-Knowledge Proof extension of the ``DeviceRequest`` and ``DeviceResponse`` of [`ISO18013-5-2ED`_] for mdoc-CBOR Credentials. It applies to the :ref:`remote-flow:ISO/IEC-mdoc Profile` of the DC API and to the :ref:`proximity-flow:Proximity Flow`, when the Wallet Instance can produce a Zero-Knowledge Proof for a requested document and the Relying Party can verify it.

In a ZKP Presentation, the Relying Party lists in the request the ZK systems that it accepts. The Wallet Instance selects one of them, and returns the disclosed elements together with a proof that they come from a valid Credential bound to the Wallet Instance, instead of the Mobile Security Object and the issuer signature. The Relying Party verifies the proof against the issuer public key and the session transcript.

Each ZK system is an entry of the :ref:`registry:ZK Registry`. Its proof system specifies the content of ``issuerSigned`` and ``deviceSigned``, the public inputs and the proof verification, in its section of :ref:`zk-proof-systems:Zero-Knowledge Proof Systems`. Whether a Credential type requires a Zero-Knowledge Proof is specified in its rulebook.

.. note::
  [`OpenID4VP`_] is out of scope, because it defines no Zero-Knowledge Proof request.

``zkRequest``
-------------

A Relying Party that requests a Zero-Knowledge Proof MUST carry a ``zkRequest``, as defined in Section 10.2.7 of [`ISO18013-5-2ED`_], in the ``requestInfo`` of each ``ItemsRequest`` of the ``DeviceRequest``. The table below defines the ``zkRequest`` data elements.

.. list-table:: ``zkRequest`` members
    :widths: 25 75
    :header-rows: 1

    * - **Member**
      - **Description**
    * - ``systemSpecs``
      - REQUIRED. Non-empty array of ``ZkSystemSpec``, one for each accepted ZK Registry entry.
    * - ``zkRequired``
      - REQUIRED. Boolean. If ``true``, only a ``ZkDocument`` satisfies the ``DocRequest``. It MUST be set as the rulebook of the Credential type requires.
    * - ``ZkSystemSpec.zkSystemId``
      - REQUIRED. String. It MUST be set to the ``zkSystemId`` of the ZK Registry entry. Two ``ZkSystemSpec`` with a different ``system`` or ``params`` MUST NOT have the same ``zkSystemId`` within a ``DeviceRequest``.
    * - ``ZkSystemSpec.system``
      - REQUIRED. String. It MUST be set to the ``system`` of the ZK Registry entry.
    * - ``ZkSystemSpec.params``
      - REQUIRED. Map. It MUST be set to the ``params`` of the ZK Registry entry. [`ISO18013-5-2ED`_] makes it optional; this specification requires it, because ``params`` identifies the circuit.

The Relying Party MUST list only the ZK Registry entries that are ``ACTIVE``, as specified in :ref:`registry:ZK Registry Entry State`, and that the Catalog entry of the Credential type references in ``zkSystemIds``, as specified in :ref:`registry:Digital Credentials Catalog Structure`.

The following non-normative example is a ``DeviceRequest`` with a ``zkRequest``, in CBOR diagnostic notation. It is taken from Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_] for the Age Verification attestation, and omits the third and fourth ``ZkSystemSpec``.

.. literalinclude:: ../../examples/shared/av-zkp-device-request.txt
   :language: text

.. note::
  The example keeps the ``version`` ``"1.0"`` of Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_]. Section 10.2.2 of [`ISO18013-5-2ED`_] requires the ``version`` ``"1.1"`` and a ``deviceRequestInfo`` that contains ``useCases`` when any ``DocRequestInfo`` element, such as ``zkRequest``, is present.

Wallet Instance Processing
--------------------------

Prior to generating the response, the Wallet Instance runs the following algorithm on the ``zkRequest`` to select the ``ZkSystemSpec`` elements that reference a ZK Registry entry it can use.

Inputs
^^^^^^

- ``ZkSystemSpecs``: the ``ZkSystemSpec`` elements of the ``zkRequest``.
- ``Registry``: the content of the :ref:`registry:ZK Registry`.

The Wallet Instance and the Relying Party MAY keep the content of the ``Registry`` for at most 24 hours, and MAY use it instead of retrieving the ``Registry`` for each presentation.

Outputs
^^^^^^^

- ``RemainingZkSystemSpecs``: the ``ZkSystemSpec`` elements that pass steps 1 to 4.
- ``Result``: ``PASSED`` when ``RemainingZkSystemSpecs`` is not empty, ``FAILED`` otherwise. The consequence of ``FAILED`` is specified in the rulebook of the Credential type.

Steps
^^^^^

Steps 1 to 4 run for each ``ZkSystemSpec``. A ``ZkSystemSpec`` that fails a step is discarded, and the algorithm continues with the next one.

1. **Select the entry.** The Wallet Instance selects the ``Entry`` of the ``Registry`` whose ``zkSystemId`` equals the ``zkSystemId`` of the ``ZkSystemSpec``. If none matches, the ``ZkSystemSpec`` is discarded.
2. **Check the state.** The Wallet Instance MUST check that the ``state`` of the ``Entry`` is ``ACTIVE``, as specified in :ref:`registry:ZK Registry Entry State`.
3. **Check the system.** The Wallet Instance MUST check that the ``system`` of the ``ZkSystemSpec`` equals the ``system`` of the ``Entry``.
4. **Check the parameters.** The Wallet Instance MUST check that the ``params`` of the ``ZkSystemSpec`` equal the ``params`` of the ``Entry``.
5. **Return the result.** The Wallet Instance returns ``RemainingZkSystemSpecs`` and ``Result``.

The Wallet Instance then applies the checks of the proof system of the selected entry, in its section of :ref:`zk-proof-systems:Zero-Knowledge Proof Systems`.

``zkDocuments``
---------------

The Wallet Instance MUST returns each proven in Zero-Knowledge document as a ``ZkDocument`` in the ``zkDocuments`` array of the ``DeviceResponse``, as defined in Section 10.3.4 of [`ISO18013-5-2ED`_]. As required there, the Wallet Instance MAY return a ``ZkDocument`` instead of a ``Document`` only when the ``zkRequest`` of the ``DocRequest`` lists the ZK system used. The table below defines the ``zkDocuments`` data structure.

.. list-table:: ``ZkDocument`` members
    :widths: 25 75
    :header-rows: 1

    * - **Member**
      - **Description**
    * - ``documentData``
      - REQUIRED. ``ZkDocumentData`` encoded as tagged CBOR bytes (``#6.24``). It contains the members below, over which the proof is computed.
    * - ``documentData.docType``
      - REQUIRED. String. It MUST be set to the ``docType`` of the satisfied ``DocRequest``.
    * - ``documentData.zkSystemId``
      - REQUIRED. String. It MUST be set to the ``zkSystemId`` of one ``ZkSystemSpec`` of the ``zkRequest``.
    * - ``documentData.timestamp``
      - REQUIRED. ``tdate``. Time at which the Wallet Instance performs the time-dependent validity checks of the Credential.
    * - ``documentData.issuerSigned``
      - OPTIONAL. Disclosed issuer-signed elements, each as ``elementIdentifier`` and ``elementValue``. The proof system specifies whether it is present.
    * - ``documentData.deviceSigned``
      - OPTIONAL. Disclosed device-signed elements. The proof system specifies whether it is present.
    * - ``documentData.msoX5chain``
      - REQUIRED. Certificate chain of the issuer. [`ISO18013-5-2ED`_] makes it optional; this specification requires it, because the issuer public key is a public input of the proof.
    * - ``proof``
      - REQUIRED. Byte string. The proof, encoded as its proof system specifies.
    * - ``docRequestIds``
      - OPTIONAL. Positions of the ``DocRequest`` elements that the ``ZkDocument`` satisfies. Section 10.3.4 of [`ISO18013-5-2ED`_] recommends it. This specification does not profile it yet.

The following non-normative example is a ``DeviceResponse`` with ``zkDocuments``, in CBOR diagnostic notation. It is taken from Section A.11 of [`AV-BLUEPRINT-ANNEX-A`_] for the Age Verification attestation. It omits ``deviceSigned`` and ``docRequestIds``, and abbreviates the certificate chain and the proof.

.. literalinclude:: ../../examples/shared/av-zkp-device-response.txt
   :language: text

ZK Proof Verification
---------------------

The Relying Party Backend MUST perform the following checks on each ``ZkDocument``, in this order. They profile the inspection procedure for ``ZkDocument`` of Section 12.8 of [`ISO18013-5-2ED`_].

1. **Check the request.** The ``zkSystemId`` of the ``documentData`` is one of those of the ``zkRequest``, and references an ``ACTIVE`` entry of the :ref:`registry:ZK Registry`.
2. **Check the document type.** The ``docType`` of the ``documentData`` equals the ``docType`` of the corresponding ``DocRequest``.
3. **Check the timestamp.** The ``timestamp`` of the ``documentData`` differs from the clock of the Relying Party Backend by at most five minutes.
4. **Check the issuer.** The ``msoX5chain`` validates against the trust anchor that the rulebook of the Credential type specifies. The issuer public key is taken from the validated ``msoX5chain``.
5. **Verify the proof.** The ``proof`` verifies as its proof system specifies in :ref:`zk-proof-systems:Zero-Knowledge Proof Systems`, with the session transcript of :ref:`zkp-presentation:Session Transcript`.

Session Transcript
^^^^^^^^^^^^^^^^^^

The proof covers the ``DeviceAuthentication``, which embeds the session transcript. The Relying Party MUST build the session transcript from the flow in use:

- for the DC API, as specified in :ref:`remote-flow:ISO/IEC-mdoc Profile`, with the handover of Annex C of [`ISO18013-7`_];
- for the proximity flow, as the ``SessionTranscript`` of Section 9.1.5.1 of [`ISO18013-5`_].
