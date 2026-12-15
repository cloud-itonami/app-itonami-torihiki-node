import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EpochRecord } from './EpochRecord.js';
import type { OperatorHost } from './OperatorHost.js';
import type { GovernedUpgrade } from './GovernedUpgrade.js';
import type { EquivocationEvidence } from './EquivocationEvidence.js';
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

export namespace ValidatorSet {
  export type PropertyKeys =
    | 'activatedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'epochId'
    | 'epochIndex'
    | 'evidenceId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hostId'
    | 'isActive'
    | 'memberCount'
    | 'quorumThreshold'
    | 'updatedAt'
    | 'upgradeId'
    | 'validationDigest'
    | 'validatorSetId';

  export interface Links {
    readonly epochRecord: $SingleLinkAccessor<EpochRecord>;
    readonly equivocationEvidence: $SingleLinkAccessor<EquivocationEvidence>;
    readonly governedUpgrade: $SingleLinkAccessor<GovernedUpgrade>;
    readonly operatorHost: $SingleLinkAccessor<OperatorHost>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActivatedAt'
     */
    readonly activatedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'EpochId'
     */
    readonly epochId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EpochIndex'
     */
    readonly epochIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceId'
     */
    readonly evidenceId: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberCount'
     */
    readonly memberCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuorumThreshold'
     */
    readonly quorumThreshold: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpgradeId'
     */
    readonly upgradeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidatorSetId'
     */
    readonly validatorSetId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ValidatorSet, ValidatorSet.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ValidatorSet.Props = keyof ValidatorSet.Props,
  > = $Osdk.Instance<ValidatorSet, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ValidatorSet.Props = keyof ValidatorSet.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ValidatorSet extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ValidatorSet';
  primaryKeyApiName: 'validatorSetId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ValidatorSet.ObjectSet;
    props: ValidatorSet.Props;
    linksType: ValidatorSet.Links;
    strictProps: ValidatorSet.StrictProps;
    requiredProps: 'validatorSetId';
    apiName: 'ValidatorSet';
    description: 'A BFT validator set tracked as chain state, governing which nodes participate in consensus for a given epoch.';
    displayName: 'Validator Set';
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
      epochRecord: $ObjectMetadata.Link<EpochRecord, false>;
      equivocationEvidence: $ObjectMetadata.Link<EquivocationEvidence, false>;
      governedUpgrade: $ObjectMetadata.Link<GovernedUpgrade, false>;
      operatorHost: $ObjectMetadata.Link<OperatorHost, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'validatorSetId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActivatedAt'
       */
      activatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EpochId'
       */
      epochId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EpochIndex'
       */
      epochIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceId'
       */
      evidenceId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberCount'
       */
      memberCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuorumThreshold'
       */
      quorumThreshold: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpgradeId'
       */
      upgradeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidatorSetId'
       */
      validatorSetId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.ValidatorSet';
    status: 'ACTIVE';
    titleProperty: 'validatorSetId';
    type: 'object';
    visibility: undefined;
  };
}

export const ValidatorSet = {
  type: 'object',
  apiName: 'ValidatorSet',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'validatorSetId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ValidatorSet',
  },
} satisfies ValidatorSet & { internalDoNotUseMetadata: { rid: string } } as ValidatorSet;
