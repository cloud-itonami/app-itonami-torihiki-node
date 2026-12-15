import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperatorHost } from './OperatorHost.js';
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

export namespace BridgeSigner {
  export type PropertyKeys =
    | 'bridgeSignerId'
    | 'chainId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hostId'
    | 'isOperational'
    | 'lastSignedAt'
    | 'relayEndpoint'
    | 'signingKeyFingerprint'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operatorHost: $SingleLinkAccessor<OperatorHost>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BridgeSignerId'
     */
    readonly bridgeSignerId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ChainId'
     */
    readonly chainId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
    readonly hostId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSignedAt'
     */
    readonly lastSignedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelayEndpoint'
     */
    readonly relayEndpoint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SigningKeyFingerprint'
     */
    readonly signingKeyFingerprint: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BridgeSigner, BridgeSigner.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BridgeSigner.Props = keyof BridgeSigner.Props,
  > = $Osdk.Instance<BridgeSigner, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BridgeSigner.Props = keyof BridgeSigner.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BridgeSigner extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BridgeSigner';
  primaryKeyApiName: 'bridgeSignerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BridgeSigner.ObjectSet;
    props: BridgeSigner.Props;
    linksType: BridgeSigner.Links;
    strictProps: BridgeSigner.StrictProps;
    requiredProps: 'bridgeSignerId';
    apiName: 'BridgeSigner';
    description: 'A bridge watcher/signer instance responsible for cross-chain attestation and relay signing.';
    displayName: 'Bridge Signer';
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
      operatorHost: $ObjectMetadata.Link<OperatorHost, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bridgeSignerId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BridgeSignerId'
       */
      bridgeSignerId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChainId'
       */
      chainId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      hostId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSignedAt'
       */
      lastSignedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelayEndpoint'
       */
      relayEndpoint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SigningKeyFingerprint'
       */
      signingKeyFingerprint: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.BridgeSigner';
    status: 'ACTIVE';
    titleProperty: 'bridgeSignerId';
    type: 'object';
    visibility: undefined;
  };
}

export const BridgeSigner = {
  type: 'object',
  apiName: 'BridgeSigner',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bridgeSignerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BridgeSigner',
  },
} satisfies BridgeSigner & { internalDoNotUseMetadata: { rid: string } } as BridgeSigner;
