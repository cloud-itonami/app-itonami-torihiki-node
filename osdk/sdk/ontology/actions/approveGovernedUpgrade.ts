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
    approvalVotes: {
      displayName: 'ApprovalVotes';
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
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isExecuted: {
      displayName: 'IsExecuted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetVersion: {
      displayName: 'TargetVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    upgradeId: {
      displayName: 'UpgradeId';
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
   * Record a validator approval vote against a proposed governed upgrade.
   */
  export interface Params {
    readonly approvalVotes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly approvedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExecuted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly upgradeId: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a validator approval vote against a proposed governed upgrade.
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
 * Record a validator approval vote against a proposed governed upgrade.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [approvalVotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} approvedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isExecuted]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedAt
 * @param {ActionParam.PrimitiveType<"string">} targetVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} upgradeId
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernedUpgrade extends ActionDefinition<approveGovernedUpgrade.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernedUpgrade';
    description: 'Record a validator approval vote against a proposed governed upgrade.';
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
