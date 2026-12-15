import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ForgeCrewMember } from './ForgeCrewMember.js';
import type { ForgeTaskRecord } from './ForgeTaskRecord.js';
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

export namespace ForgeShopFacility {
  export type PropertyKeys =
    | 'capacityUnits'
    | 'commissionedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'facilityName'
    | 'floorAreaSquareMeters'
    | 'governanceStatus'
    | 'isActive'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly hostedCrewMembers: ForgeCrewMember.ObjectSet;
    readonly operatedTasks: ForgeTaskRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapacityUnits'
     */
    readonly capacityUnits: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommissionedAt'
     */
    readonly commissionedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FacilityName'
     */
    readonly facilityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FloorAreaSquareMeters'
     */
    readonly floorAreaSquareMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ForgeShopFacility, ForgeShopFacility.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForgeShopFacility.Props = keyof ForgeShopFacility.Props,
  > = $Osdk.Instance<ForgeShopFacility, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForgeShopFacility.Props = keyof ForgeShopFacility.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ForgeShopFacility extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ForgeShopFacility';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ForgeShopFacility.ObjectSet;
    props: ForgeShopFacility.Props;
    linksType: ForgeShopFacility.Links;
    strictProps: ForgeShopFacility.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ForgeShopFacility';
    description: 'A physical forge-shop location or workshop that hosts crews, tasks, and equipment for ISCO-08 7221 operations.';
    displayName: 'Forge Shop Facility';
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
      hostedCrewMembers: $ObjectMetadata.Link<ForgeCrewMember, true>;
      operatedTasks: $ObjectMetadata.Link<ForgeTaskRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapacityUnits'
       */
      capacityUnits: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommissionedAt'
       */
      commissionedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityName'
       */
      facilityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FloorAreaSquareMeters'
       */
      floorAreaSquareMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.ForgeShopFacility';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ForgeShopFacility = {
  type: 'object',
  apiName: 'ForgeShopFacility',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ForgeShopFacility',
  },
} satisfies ForgeShopFacility & { internalDoNotUseMetadata: { rid: string } } as ForgeShopFacility;
