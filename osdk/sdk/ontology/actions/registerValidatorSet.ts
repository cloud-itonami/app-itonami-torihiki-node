import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerValidatorSet {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activatedAt: {
      displayName: 'ActivatedAt';
      multiplicity: false;
      nullable: true;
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
    epochId: {
      displayName: 'EpochId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    epochIndex: {
      displayName: 'EpochIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    evidenceId: {
      displayName: 'EvidenceId';
      multiplicity: false;
      nullable: true;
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
    hostId: {
      displayName: 'HostId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    quorumThreshold: {
      displayName: 'QuorumThreshold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
      nullable: true;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validatorSetId: {
      displayName: 'ValidatorSetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new validator set for an epoch, recording member count and quorum threshold.
   */
  export interface Params {
    readonly activatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly epochId?: ActionParam.PrimitiveType<'string'> | null;

    readonly epochIndex: ActionParam.PrimitiveType<'integer'>;

    readonly evidenceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly quorumThreshold: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly upgradeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validatorSetId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new validator set for an epoch, recording member count and quorum threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerValidatorSet.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerValidatorSet.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new validator set for an epoch, recording member count and quorum threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [epochId]
 * @param {ActionParam.PrimitiveType<"integer">} epochIndex
 * @param {ActionParam.PrimitiveType<"string">} [evidenceId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [hostId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"integer">} quorumThreshold
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [upgradeId]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} validatorSetId
 */
export interface registerValidatorSet extends ActionDefinition<registerValidatorSet.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerValidatorSet';
    description: 'Register a new validator set for an epoch, recording member count and quorum threshold.';
    displayName: 'Register Validator Set';
    modifiedEntities: {
      ValidatorSet: {
        created: true;
        modified: false;
      };
    };
    parameters: registerValidatorSet.ParamsDefinition;
    rid: 'ri.action.register-validator-set';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-validator-set';

    signatures: registerValidatorSet.Signatures;
  };
  apiName: 'registerValidatorSet';
  type: 'action';
  unsanitizedApiName: 'register-validator-set';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerValidatorSet: registerValidatorSet = {
  apiName: 'registerValidatorSet',
  type: 'action',
  unsanitizedApiName: 'register-validator-set',
  osdkMetadata: $osdkMetadata,
};
