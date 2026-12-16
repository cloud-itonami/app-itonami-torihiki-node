<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-torihiki-node — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-torihiki-node-v1`
- **Display Name**: Torihiki Node Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `torihikiNodeOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `torihikiNodeOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ValidatorSet` (PK: `entityId`) — A registered set of validators participating in BFT consensus for the torihiki network.
- `EpochRecord` (PK: `entityId`) — A record of a consensus epoch including its handoff state and validator transitions.
- `BridgeSigner` (PK: `entityId`) — A bridge watcher/signer entity responsible for cross-chain attestation signing.
- `GovernedUpgrade` (PK: `entityId`) — A proposal or record of a governed protocol upgrade requiring quorum approval.
- `OperatorHost` (PK: `entityId`) — A physical or virtual host running a torihiki node instance.
- `EquivocationEvidence` (PK: `entityId`) — A record of detected validator equivocation used for slashing and governance.
