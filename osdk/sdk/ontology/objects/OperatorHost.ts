import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ValidatorSet } from './ValidatorSet.js';
import type { BridgeSigner } from './BridgeSigner.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace OperatorHost {
  export type PropertyKeys =
    | 'createdAt'
    | 'deploymentUnit'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hostId'
    | 'hostname'
    | 'isHealthy'
    | 'lastHealthCheckAt'
    | 'nodeVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly bridgeSigners: BridgeSigner.ObjectSet;
    readonly validatorSets: ValidatorSet.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeploymentUnit'
     */
    readonly deploymentUnit: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HostId'
     */
    readonly hostId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Hostname'
     */
    readonly hostname: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsHealthy'
     */
    readonly isHealthy: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHealthCheckAt'
     */
    readonly lastHealthCheckAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeVersion'
     */
    readonly nodeVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OperatorHost, OperatorHost.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OperatorHost.Props = keyof OperatorHost.Props,
  > = $Osdk.Instance<OperatorHost, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OperatorHost.Props = keyof OperatorHost.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OperatorHost extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OperatorHost';
  primaryKeyApiName: 'hostId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OperatorHost.ObjectSet;
    props: OperatorHost.Props;
    linksType: OperatorHost.Links;
    strictProps: OperatorHost.StrictProps;
    requiredProps: 'hostId';
    apiName: 'OperatorHost';
    description: 'A physical or virtual host running a torihiki peer node, tracked for deployment and health.';
    displayName: 'Operator Host';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      bridgeSigners: $ObjectMetadata.Link<BridgeSigner, true>;
      validatorSets: $ObjectMetadata.Link<ValidatorSet, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'hostId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeploymentUnit'
       */
      deploymentUnit: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HostId'
       */
      hostId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Hostname'
       */
      hostname: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHealthy'
       */
      isHealthy: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHealthCheckAt'
       */
      lastHealthCheckAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeVersion'
       */
      nodeVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.OperatorHost';
    status: 'ACTIVE';
    titleProperty: 'hostId';
    type: 'object';
    visibility: undefined;
  };
}

export const OperatorHost = {
  type: 'object',
  apiName: 'OperatorHost',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'hostId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OperatorHost',
  },
} satisfies OperatorHost & { internalDoNotUseMetadata: { rid: string } } as OperatorHost;
