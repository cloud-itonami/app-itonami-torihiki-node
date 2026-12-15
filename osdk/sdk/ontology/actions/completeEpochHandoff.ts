import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeEpochHandoff {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blockHeight: {
      displayName: 'BlockHeight';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    endedAt: {
      displayName: 'EndedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    epochId: {
      displayName: 'EpochId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    epochNumber: {
      displayName: 'EpochNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    handoffCompleted: {
      displayName: 'HandoffCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark an epoch as having completed its validator set handoff to the next epoch.
   */
  export interface Params {
    readonly blockHeight?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly epochId: ActionParam.PrimitiveType<'string'>;

    readonly epochNumber: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoffCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an epoch as having completed its validator set handoff to the next epoch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeEpochHandoff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeEpochHandoff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an epoch as having completed its validator set handoff to the next epoch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [blockHeight]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endedAt
 * @param {ActionParam.PrimitiveType<"string">} epochId
 * @param {ActionParam.PrimitiveType<"integer">} epochNumber
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [handoffCompleted]
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeEpochHandoff extends ActionDefinition<completeEpochHandoff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeEpochHandoff';
    description: 'Mark an epoch as having completed its validator set handoff to the next epoch.';
    displayName: 'Complete Epoch Handoff';
    modifiedEntities: {
      EpochRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: completeEpochHandoff.ParamsDefinition;
    rid: 'ri.action.complete-epoch-handoff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-epoch-handoff';

    signatures: completeEpochHandoff.Signatures;
  };
  apiName: 'completeEpochHandoff';
  type: 'action';
  unsanitizedApiName: 'complete-epoch-handoff';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeEpochHandoff: completeEpochHandoff = {
  apiName: 'completeEpochHandoff',
  type: 'action',
  unsanitizedApiName: 'complete-epoch-handoff',
  osdkMetadata: $osdkMetadata,
};
