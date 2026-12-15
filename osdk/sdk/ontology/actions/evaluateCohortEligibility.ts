import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateCohortEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cohortRank: {
      displayName: 'CohortRank';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    eligibilityScore: {
      displayName: 'EligibilityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isEligible: {
      displayName: 'IsEligible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastEvaluatedTimestamp: {
      displayName: 'LastEvaluatedTimestamp';
      multiplicity: false;
      nullable: true;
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
   * Run deterministic scoring on a worker cohort against a shift offering.
   */
  export interface Params {
    readonly cohortRank: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eligibilityScore: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligible: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEvaluatedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run deterministic scoring on a worker cohort against a shift offering.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateCohortEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateCohortEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run deterministic scoring on a worker cohort against a shift offering.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} cohortRank
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} eligibilityScore
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEligible
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateCohortEligibility extends ActionDefinition<evaluateCohortEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateCohortEligibility';
    description: 'Run deterministic scoring on a worker cohort against a shift offering.';
    displayName: 'コホート適格性評価';
    modifiedEntities: {
      WorkerCohort: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateCohortEligibility.ParamsDefinition;
    rid: 'ri.action.evaluate-cohort-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-cohort-eligibility';

    signatures: evaluateCohortEligibility.Signatures;
  };
  apiName: 'evaluateCohortEligibility';
  type: 'action';
  unsanitizedApiName: 'evaluate-cohort-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateCohortEligibility: evaluateCohortEligibility = {
  apiName: 'evaluateCohortEligibility',
  type: 'action',
  unsanitizedApiName: 'evaluate-cohort-eligibility',
  osdkMetadata: $osdkMetadata,
};
