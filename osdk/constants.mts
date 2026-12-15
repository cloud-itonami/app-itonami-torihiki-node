export const REPO_FULL_NAME = "cloud-itonami/app-itonami-torihiki-node" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-torihiki-node-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.torihikinodeontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTorihikiNode" as const;
export const ONTOLOGY_DISPLAY_NAME = "Torihiki Peer Node Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the torihiki peer-node: BFT consensus, validator sets, epoch handoffs, bridge signing, and governed upgrades across independent operator hosts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/torihiki-node-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ValidatorSet": "validatorSetId",
  "EpochRecord": "epochId",
  "BridgeSigner": "bridgeSignerId",
  "GovernedUpgrade": "upgradeId",
  "EquivocationEvidence": "evidenceId",
  "OperatorHost": "hostId"
} as const;
export const ACTION_BINDINGS = {
  "register-validator-set": {
    "objectType": "ValidatorSet",
    "primaryKey": "validatorSetId"
  },
  "complete-epoch-handoff": {
    "objectType": "EpochRecord",
    "primaryKey": "epochId"
  },
  "approve-governed-upgrade": {
    "objectType": "GovernedUpgrade",
    "primaryKey": "upgradeId"
  },
  "file-equivocation-evidence": {
    "objectType": "EquivocationEvidence",
    "primaryKey": "evidenceId"
  },
  "probe-operator-host-health": {
    "objectType": "OperatorHost",
    "primaryKey": "hostId"
  },
  "rotate-bridge-signing-key": {
    "objectType": "BridgeSigner",
    "primaryKey": "bridgeSignerId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
