import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerFacility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityUnits: {
      displayName: 'CapacityUnits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    commissionedAt: {
      displayName: 'CommissionedAt';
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
    facilityName: {
      displayName: 'FacilityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    floorAreaSquareMeters: {
      displayName: 'FloorAreaSquareMeters';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Registers a new ForgeShopFacility record with capacity, area, and operational status for ISCO-08 7221 operations.
   */
  export interface Params {
    readonly capacityUnits: ActionParam.PrimitiveType<'integer'>;

    readonly commissionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly floorAreaSquareMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new ForgeShopFacility record with capacity, area, and operational status for ISCO-08 7221 operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerFacility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerFacility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new ForgeShopFacility record with capacity, area, and operational status for ISCO-08 7221 operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacityUnits
 * @param {ActionParam.PrimitiveType<"timestamp">} [commissionedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"double">} [floorAreaSquareMeters]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerFacility extends ActionDefinition<registerFacility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerFacility';
    description: 'Registers a new ForgeShopFacility record with capacity, area, and operational status for ISCO-08 7221 operations.';
    displayName: 'Register Forge Shop Facility';
    modifiedEntities: {
      ForgeShopFacility: {
        created: true;
        modified: false;
      };
    };
    parameters: registerFacility.ParamsDefinition;
    rid: 'ri.action.register-facility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-facility';

    signatures: registerFacility.Signatures;
  };
  apiName: 'registerFacility';
  type: 'action';
  unsanitizedApiName: 'register-facility';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerFacility: registerFacility = {
  apiName: 'registerFacility',
  type: 'action',
  unsanitizedApiName: 'register-facility',
  osdkMetadata: $osdkMetadata,
};
