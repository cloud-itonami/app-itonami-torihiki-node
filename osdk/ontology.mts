import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-torihiki-node under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objValidatorSet = defineObject({
  apiName: "ValidatorSet",
  displayName: "Validator Set",
  pluralDisplayName: "Validator Sets",
  description: "A BFT validator set tracked as chain state, governing which nodes participate in consensus for a given epoch.",
  primaryKeyPropertyApiName: "validatorSetId",
  titlePropertyApiName: "validatorSetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    validatorSetId: str(),
    epochIndex: int(),
    memberCount: int(),
    quorumThreshold: int(),
    isActive: bool(),
    activatedAt: ts(),
    epochId: str(),
    hostId: str(),
    upgradeId: str(),
    evidenceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEpochRecord = defineObject({
  apiName: "EpochRecord",
  displayName: "Epoch Record",
  pluralDisplayName: "Epoch Records",
  description: "A record of a consensus epoch including its handoff state, validator transitions, and timing.",
  primaryKeyPropertyApiName: "epochId",
  titlePropertyApiName: "epochId",
  implementsInterfaces: interfaceMapping,
  properties: {
    epochId: str(),
    epochNumber: int(),
    startedAt: ts(),
    endedAt: ts(),
    handoffCompleted: bool(),
    blockHeight: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBridgeSigner = defineObject({
  apiName: "BridgeSigner",
  displayName: "Bridge Signer",
  pluralDisplayName: "Bridge Signers",
  description: "A bridge watcher/signer instance responsible for cross-chain attestation and relay signing.",
  primaryKeyPropertyApiName: "bridgeSignerId",
  titlePropertyApiName: "bridgeSignerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bridgeSignerId: str(),
    signingKeyFingerprint: str(),
    relayEndpoint: str(),
    lastSignedAt: ts(),
    isOperational: bool(),
    chainId: str(),
    hostId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernedUpgrade = defineObject({
  apiName: "GovernedUpgrade",
  displayName: "Governed Upgrade",
  pluralDisplayName: "Governed Upgrades",
  description: "A proposal or execution of a governed upgrade to the node software, requiring validator set approval.",
  primaryKeyPropertyApiName: "upgradeId",
  titlePropertyApiName: "upgradeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    upgradeId: str(),
    targetVersion: str(),
    proposedAt: ts(),
    approvedAt: ts(),
    executedAt: ts(),
    approvalVotes: int(),
    isExecuted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquivocationEvidence = defineObject({
  apiName: "EquivocationEvidence",
  displayName: "Equivocation Evidence",
  pluralDisplayName: "Equivocation Evidences",
  description: "Cryptographic evidence of a validator signing conflicting blocks or messages, used for slashing.",
  primaryKeyPropertyApiName: "evidenceId",
  titlePropertyApiName: "evidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceId: str(),
    offendingValidatorId: str(),
    blockHeightA: int(),
    blockHeightB: int(),
    detectedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorHost = defineObject({
  apiName: "OperatorHost",
  displayName: "Operator Host",
  pluralDisplayName: "Operator Hosts",
  description: "A physical or virtual host running a torihiki peer node, tracked for deployment and health.",
  primaryKeyPropertyApiName: "hostId",
  titlePropertyApiName: "hostId",
  implementsInterfaces: interfaceMapping,
  properties: {
    hostId: str(),
    hostname: str(),
    deploymentUnit: str(),
    lastHealthCheckAt: ts(),
    isHealthy: bool(),
    nodeVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEpochValidatorSet = defineLink({
  apiName: "epochValidatorSet",
  one: {
    object: objEpochRecord,
    metadata: {
      apiName: "validatorSets",
      displayName: "validatorSets",
      pluralDisplayName: "validatorSets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidatorSet,
    metadata: {
      apiName: "epochRecord",
      displayName: "epochRecord",
      pluralDisplayName: "epochRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "epochId",
});

export const linkHostValidatorSet = defineLink({
  apiName: "hostValidatorSet",
  one: {
    object: objOperatorHost,
    metadata: {
      apiName: "validatorSets",
      displayName: "validatorSets",
      pluralDisplayName: "validatorSets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidatorSet,
    metadata: {
      apiName: "operatorHost",
      displayName: "operatorHost",
      pluralDisplayName: "operatorHost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "hostId",
});

export const linkUpgradeValidatorSet = defineLink({
  apiName: "upgradeValidatorSet",
  one: {
    object: objGovernedUpgrade,
    metadata: {
      apiName: "validatorSets",
      displayName: "validatorSets",
      pluralDisplayName: "validatorSets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidatorSet,
    metadata: {
      apiName: "governedUpgrade",
      displayName: "governedUpgrade",
      pluralDisplayName: "governedUpgrade",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "upgradeId",
});

export const linkEvidenceValidator = defineLink({
  apiName: "evidenceValidator",
  one: {
    object: objEquivocationEvidence,
    metadata: {
      apiName: "validatorSets",
      displayName: "validatorSets",
      pluralDisplayName: "validatorSets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidatorSet,
    metadata: {
      apiName: "equivocationEvidence",
      displayName: "equivocationEvidence",
      pluralDisplayName: "equivocationEvidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "evidenceId",
});

export const linkHostBridgeSigner = defineLink({
  apiName: "hostBridgeSigner",
  one: {
    object: objOperatorHost,
    metadata: {
      apiName: "bridgeSigners",
      displayName: "bridgeSigners",
      pluralDisplayName: "bridgeSigners",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBridgeSigner,
    metadata: {
      apiName: "operatorHost",
      displayName: "operatorHost",
      pluralDisplayName: "operatorHost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "hostId",
});

export const actionRegisterValidatorSet = defineCreateObjectAction({
  objectType: objValidatorSet,
  apiName: "register-validator-set",
  displayName: "Register Validator Set",
  description: "Register a new validator set for an epoch, recording member count and quorum threshold.",
  status: "active",
  parameterConfiguration: {
    validatorSetId: reqStr(),
    epochIndex: reqInt(),
    memberCount: reqInt(),
    quorumThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteEpochHandoff = defineCreateObjectAction({
  objectType: objEpochRecord,
  apiName: "complete-epoch-handoff",
  displayName: "Complete Epoch Handoff",
  description: "Mark an epoch as having completed its validator set handoff to the next epoch.",
  status: "active",
  parameterConfiguration: {
    epochId: reqStr(),
    epochNumber: reqInt(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernedUpgrade = defineCreateObjectAction({
  objectType: objGovernedUpgrade,
  apiName: "approve-governed-upgrade",
  displayName: "Approve Governed Upgrade",
  description: "Record a validator approval vote against a proposed governed upgrade.",
  status: "active",
  parameterConfiguration: {
    upgradeId: reqStr(),
    targetVersion: reqStr(),
    proposedAt: reqTs(),
    approvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileEquivocationEvidence = defineCreateObjectAction({
  objectType: objEquivocationEvidence,
  apiName: "file-equivocation-evidence",
  displayName: "File Equivocation Evidence",
  description: "Submit cryptographic evidence of a validator signing conflicting messages.",
  status: "active",
  parameterConfiguration: {
    evidenceId: reqStr(),
    offendingValidatorId: reqStr(),
    blockHeightA: reqInt(),
    blockHeightB: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProbeOperatorHostHealth = defineCreateObjectAction({
  objectType: objOperatorHost,
  apiName: "probe-operator-host-health",
  displayName: "Probe Operator Host Health",
  description: "Run a health check against an operator host and update its health status.",
  status: "active",
  parameterConfiguration: {
    hostId: reqStr(),
    hostname: reqStr(),
    deploymentUnit: reqStr(),
    lastHealthCheckAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotateBridgeSigningKey = defineCreateObjectAction({
  objectType: objBridgeSigner,
  apiName: "rotate-bridge-signing-key",
  displayName: "Rotate Bridge Signing Key",
  description: "Rotate the signing key fingerprint for a bridge signer instance.",
  status: "active",
  parameterConfiguration: {
    bridgeSignerId: reqStr(),
    signingKeyFingerprint: reqStr(),
    relayEndpoint: reqStr(),
    lastSignedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
