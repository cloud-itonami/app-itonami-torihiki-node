import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernedUpgrade {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalCount: {
      displayName: 'ApprovalCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    upgradeVersion: {
      displayName: 'UpgradeVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a validator approval toward a governed protocol upgrade.
   */
  export interface Params {
    readonly approvalCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly approvedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly upgradeVersion: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a validator approval toward a governed protocol upgrade.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernedUpgrade.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernedUpgrade.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a validator approval toward a governed protocol upgrade.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [approvalCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} approvedAt
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} upgradeVersion
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernedUpgrade extends ActionDefinition<approveGovernedUpgrade.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernedUpgrade';
    description: 'Records a validator approval toward a governed protocol upgrade.';
    displayName: 'Approve Governed Upgrade';
    modifiedEntities: {
      GovernedUpgrade: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernedUpgrade.ParamsDefinition;
    rid: 'ri.action.approve-governed-upgrade';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governed-upgrade';

    signatures: approveGovernedUpgrade.Signatures;
  };
  apiName: 'approveGovernedUpgrade';
  type: 'action';
  unsanitizedApiName: 'approve-governed-upgrade';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernedUpgrade: approveGovernedUpgrade = {
  apiName: 'approveGovernedUpgrade',
  type: 'action',
  unsanitizedApiName: 'approve-governed-upgrade',
  osdkMetadata: $osdkMetadata,
};
