import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RccmEntity } from './RccmEntity.js';
import type { ComplianceGovernorCheck } from './ComplianceGovernorCheck.js';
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

export namespace ProcurementBid {
  export type PropertyKeys =
    | 'bidAmount'
    | 'bidId'
    | 'createdAt'
    | 'egressPermitted'
    | 'engagementFeeAmount'
    | 'engagementFeePaid'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'status'
    | 'submittedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly appliedChecks: ComplianceGovernorCheck.ObjectSet;
    readonly submittingEntity: $SingleLinkAccessor<RccmEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BidAmount'
     */
    readonly bidAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BidId'
     */
    readonly bidId: $PropType['string'];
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
     *   display name: 'EngagementFeeAmount'
     */
    readonly engagementFeeAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngagementFeePaid'
     */
    readonly engagementFeePaid: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProcurementBid, ProcurementBid.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementBid.Props = keyof ProcurementBid.Props,
  > = $Osdk.Instance<ProcurementBid, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementBid.Props = keyof ProcurementBid.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementBid extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementBid';
  primaryKeyApiName: 'bidId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementBid.ObjectSet;
    props: ProcurementBid.Props;
    linksType: ProcurementBid.Links;
    strictProps: ProcurementBid.StrictProps;
    requiredProps: 'bidId';
    apiName: 'ProcurementBid';
    description: 'A bid submitted by an entity to participate in a CNMP-governed public procurement process under Loi n°53/AN/09/6ème L.';
    displayName: 'Public Procurement Bid';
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
      appliedChecks: $ObjectMetadata.Link<ComplianceGovernorCheck, true>;
      submittingEntity: $ObjectMetadata.Link<RccmEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bidId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BidAmount'
       */
      bidAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BidId'
       */
      bidId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'EngagementFeeAmount'
       */
      engagementFeeAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngagementFeePaid'
       */
      engagementFeePaid: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ProcurementBid';
    status: 'ACTIVE';
    titleProperty: 'bidId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementBid = {
  type: 'object',
  apiName: 'ProcurementBid',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bidId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementBid',
  },
} satisfies ProcurementBid & { internalDoNotUseMetadata: { rid: string } } as ProcurementBid;
