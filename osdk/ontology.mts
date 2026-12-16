import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objValidatorSet = defineObject({
  apiName: "ValidatorSet",
  displayName: "Validator Set",
  pluralDisplayName: "Validator Sets",
  description: "A registered set of validators participating in BFT consensus for the torihiki network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    setEpoch: int(),
    memberCount: int(),
    quorumThreshold: dbl(),
    registeredAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEpochRecord = defineObject({
  apiName: "EpochRecord",
  displayName: "Epoch Record",
  pluralDisplayName: "Epoch Records",
  description: "A record of a consensus epoch including its handoff state and validator transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    epochNumber: int(),
    startedAt: ts(),
    completedAt: ts(),
    handoffComplete: bool(),
    validatorCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBridgeSigner = defineObject({
  apiName: "BridgeSigner",
  displayName: "Bridge Signer",
  pluralDisplayName: "Bridge Signers",
  description: "A bridge watcher/signer entity responsible for cross-chain attestation signing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signingKeyId: str(),
    keyRotatedAt: ts(),
    chainId: str(),
    watcherActive: bool(),
    attestationsSigned: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernedUpgrade = defineObject({
  apiName: "GovernedUpgrade",
  displayName: "Governed Upgrade",
  pluralDisplayName: "Governed Upgrades",
  description: "A proposal or record of a governed protocol upgrade requiring quorum approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    upgradeVersion: str(),
    proposedAt: ts(),
    approvedAt: ts(),
    approvalCount: int(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorHost = defineObject({
  apiName: "OperatorHost",
  displayName: "Operator Host",
  pluralDisplayName: "Operator Hosts",
  description: "A physical or virtual host running a torihiki node instance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostname: str(),
    region: str(),
    lastHealthCheck: ts(),
    isHealthy: bool(),
    uptimeSeconds: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquivocationEvidence = defineObject({
  apiName: "EquivocationEvidence",
  displayName: "Equivocation Evidence",
  pluralDisplayName: "Equivocation Evidences",
  description: "A record of detected validator equivocation used for slashing and governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    offendingValidatorId: str(),
    evidenceDigest: str(),
    filedAt: ts(),
    epochNumber: int(),
    isConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkValidatorSetEpoch = defineLink({
  apiName: "validatorSetEpoch",
  one: {
    object: objValidatorSet,
    metadata: {
      apiName: "epochRecords",
      displayName: "epochRecords",
      pluralDisplayName: "epochRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEpochRecord,
    metadata: {
      apiName: "validatorSet",
      displayName: "validatorSet",
      pluralDisplayName: "validatorSet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBridgeSignerHost = defineLink({
  apiName: "bridgeSignerHost",
  one: {
    object: objBridgeSigner,
    metadata: {
      apiName: "operatorHosts",
      displayName: "operatorHosts",
      pluralDisplayName: "operatorHosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorHost,
    metadata: {
      apiName: "bridgeSigners",
      displayName: "bridgeSigners",
      pluralDisplayName: "bridgeSigners",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedUpgradeApprover = defineLink({
  apiName: "governedUpgradeApprover",
  one: {
    object: objGovernedUpgrade,
    metadata: {
      apiName: "approvingValidatorSets",
      displayName: "approvingValidatorSets",
      pluralDisplayName: "approvingValidatorSets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidatorSet,
    metadata: {
      apiName: "governedUpgrades",
      displayName: "governedUpgrades",
      pluralDisplayName: "governedUpgrades",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquivocationValidatorSet = defineLink({
  apiName: "equivocationValidatorSet",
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
      apiName: "equivocationEvidences",
      displayName: "equivocationEvidences",
      pluralDisplayName: "equivocationEvidences",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorHostEpoch = defineLink({
  apiName: "operatorHostEpoch",
  one: {
    object: objOperatorHost,
    metadata: {
      apiName: "epochRecords",
      displayName: "epochRecords",
      pluralDisplayName: "epochRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEpochRecord,
    metadata: {
      apiName: "operatorHosts",
      displayName: "operatorHosts",
      pluralDisplayName: "operatorHosts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "torihikiNodeOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "torihikiNodeOntologyGovernedRecords",
      displayName: "torihikiNodeOntologyGovernedRecords",
      pluralDisplayName: "torihikiNodeOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidatorSet,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "torihikiNodeOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "torihikiNodeOntologyDomainItems",
      displayName: "torihikiNodeOntologyDomainItems",
      pluralDisplayName: "torihikiNodeOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidatorSet,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterValidatorSet = defineCreateObjectAction({
  objectType: objValidatorSet,
  apiName: "register-validator-set",
  displayName: "Register Validator Set",
  description: "Registers a new validator set for a given epoch with quorum parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    setEpoch: reqInt(),
    memberCount: reqInt(),
    quorumThreshold: reqDbl(),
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
  description: "Marks an epoch record as having completed its validator handoff.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    epochNumber: reqInt(),
    startedAt: reqTs(),
    completedAt: reqTs(),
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
  description: "Files cryptographic proof of validator equivocation for governance review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    offendingValidatorId: reqStr(),
    evidenceDigest: reqStr(),
    filedAt: reqTs(),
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
  description: "Executes a health probe against an operator host and updates its status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostname: reqStr(),
    region: reqStr(),
    lastHealthCheck: reqTs(),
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
  description: "Initiates a key rotation for the bridge signer's attestation key.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signingKeyId: reqStr(),
    keyRotatedAt: reqTs(),
    chainId: reqStr(),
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
  description: "Records a validator approval toward a governed protocol upgrade.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    upgradeVersion: reqStr(),
    proposedAt: reqTs(),
    approvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
