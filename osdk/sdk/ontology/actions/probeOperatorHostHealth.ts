import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace probeOperatorHostHealth {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hostname: {
      displayName: 'Hostname';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHealthCheck: {
      displayName: 'LastHealthCheck';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    region: {
      displayName: 'Region';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    uptimeSeconds: {
      displayName: 'UptimeSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Executes a health probe against an operator host and updates its status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostname: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHealthCheck: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly region: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uptimeSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a health probe against an operator host and updates its status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: probeOperatorHostHealth.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<probeOperatorHostHealth.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a health probe against an operator host and updates its status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hostname
 * @param {ActionParam.PrimitiveType<"boolean">} [isHealthy]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastHealthCheck
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} region
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [uptimeSeconds]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface probeOperatorHostHealth extends ActionDefinition<probeOperatorHostHealth.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'probeOperatorHostHealth';
    description: 'Executes a health probe against an operator host and updates its status.';
    displayName: 'Probe Operator Host Health';
    modifiedEntities: {
      OperatorHost: {
        created: true;
        modified: false;
      };
    };
    parameters: probeOperatorHostHealth.ParamsDefinition;
    rid: 'ri.action.probe-operator-host-health';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'probe-operator-host-health';

    signatures: probeOperatorHostHealth.Signatures;
  };
  apiName: 'probeOperatorHostHealth';
  type: 'action';
  unsanitizedApiName: 'probe-operator-host-health';
  osdkMetadata: typeof $osdkMetadata;
}

export const probeOperatorHostHealth: probeOperatorHostHealth = {
  apiName: 'probeOperatorHostHealth',
  type: 'action',
  unsanitizedApiName: 'probe-operator-host-health',
  osdkMetadata: $osdkMetadata,
};
