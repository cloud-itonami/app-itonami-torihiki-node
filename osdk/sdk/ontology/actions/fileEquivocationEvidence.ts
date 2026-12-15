import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileEquivocationEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blockHeightA: {
      displayName: 'BlockHeightA';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    blockHeightB: {
      displayName: 'BlockHeightB';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evidenceId: {
      displayName: 'EvidenceId';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    offendingValidatorId: {
      displayName: 'OffendingValidatorId';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submit cryptographic evidence of a validator signing conflicting messages.
   */
  export interface Params {
    readonly blockHeightA: ActionParam.PrimitiveType<'integer'>;

    readonly blockHeightB: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly offendingValidatorId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit cryptographic evidence of a validator signing conflicting messages.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileEquivocationEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileEquivocationEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit cryptographic evidence of a validator signing conflicting messages.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} blockHeightA
 * @param {ActionParam.PrimitiveType<"integer">} blockHeightB
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} offendingValidatorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileEquivocationEvidence extends ActionDefinition<fileEquivocationEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileEquivocationEvidence';
    description: 'Submit cryptographic evidence of a validator signing conflicting messages.';
    displayName: 'File Equivocation Evidence';
    modifiedEntities: {
      EquivocationEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: fileEquivocationEvidence.ParamsDefinition;
    rid: 'ri.action.file-equivocation-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-equivocation-evidence';

    signatures: fileEquivocationEvidence.Signatures;
  };
  apiName: 'fileEquivocationEvidence';
  type: 'action';
  unsanitizedApiName: 'file-equivocation-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileEquivocationEvidence: fileEquivocationEvidence = {
  apiName: 'fileEquivocationEvidence',
  type: 'action',
  unsanitizedApiName: 'file-equivocation-evidence',
  osdkMetadata: $osdkMetadata,
};
