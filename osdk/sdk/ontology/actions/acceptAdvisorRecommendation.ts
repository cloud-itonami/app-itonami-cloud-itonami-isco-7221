import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acceptAdvisorRecommendation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorModelVersion: {
      displayName: 'AdvisorModelVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAccepted: {
      displayName: 'IsAccepted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    recommendationText: {
      displayName: 'RecommendationText';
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
   * Marks an AdvisorRecommendation as accepted by the governor, triggering downstream task or supply actions.
   */
  export interface Params {
    readonly advisorModelVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAccepted: ActionParam.PrimitiveType<'boolean'>;

    readonly recommendationText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an AdvisorRecommendation as accepted by the governor, triggering downstream task or supply actions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acceptAdvisorRecommendation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acceptAdvisorRecommendation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an AdvisorRecommendation as accepted by the governor, triggering downstream task or supply actions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [advisorModelVersion]
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAccepted
 * @param {ActionParam.PrimitiveType<"string">} recommendationText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acceptAdvisorRecommendation extends ActionDefinition<acceptAdvisorRecommendation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acceptAdvisorRecommendation';
    description: 'Marks an AdvisorRecommendation as accepted by the governor, triggering downstream task or supply actions.';
    displayName: 'Accept Advisor Recommendation';
    modifiedEntities: {
      AdvisorRecommendation: {
        created: true;
        modified: false;
      };
    };
    parameters: acceptAdvisorRecommendation.ParamsDefinition;
    rid: 'ri.action.accept-advisor-recommendation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'accept-advisor-recommendation';

    signatures: acceptAdvisorRecommendation.Signatures;
  };
  apiName: 'acceptAdvisorRecommendation';
  type: 'action';
  unsanitizedApiName: 'accept-advisor-recommendation';
  osdkMetadata: typeof $osdkMetadata;
}

export const acceptAdvisorRecommendation: acceptAdvisorRecommendation = {
  apiName: 'acceptAdvisorRecommendation',
  type: 'action',
  unsanitizedApiName: 'accept-advisor-recommendation',
  osdkMetadata: $osdkMetadata,
};
