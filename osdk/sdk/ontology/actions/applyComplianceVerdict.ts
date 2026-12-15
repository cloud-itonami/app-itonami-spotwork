import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyComplianceVerdict {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    evaluatedTimestamp: {
      displayName: 'EvaluatedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isBlocking: {
      displayName: 'IsBlocking';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    regulationArticle: {
      displayName: 'RegulationArticle';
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
    verdictCode: {
      displayName: 'VerdictCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Apply a governor verdict (pass/hold/block) to a shift offering based on regulation articles.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluatedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBlocking: ActionParam.PrimitiveType<'boolean'>;

    readonly regulationArticle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdictCode: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply a governor verdict (pass/hold/block) to a shift offering based on regulation articles.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyComplianceVerdict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyComplianceVerdict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply a governor verdict (pass/hold/block) to a shift offering based on regulation articles.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isBlocking
 * @param {ActionParam.PrimitiveType<"string">} regulationArticle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdictCode
 */
export interface applyComplianceVerdict extends ActionDefinition<applyComplianceVerdict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyComplianceVerdict';
    description: 'Apply a governor verdict (pass/hold/block) to a shift offering based on regulation articles.';
    displayName: 'コンプライアンス判定適用';
    modifiedEntities: {
      ComplianceVerdict: {
        created: true;
        modified: false;
      };
    };
    parameters: applyComplianceVerdict.ParamsDefinition;
    rid: 'ri.action.apply-compliance-verdict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-compliance-verdict';

    signatures: applyComplianceVerdict.Signatures;
  };
  apiName: 'applyComplianceVerdict';
  type: 'action';
  unsanitizedApiName: 'apply-compliance-verdict';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyComplianceVerdict: applyComplianceVerdict = {
  apiName: 'applyComplianceVerdict',
  type: 'action',
  unsanitizedApiName: 'apply-compliance-verdict',
  osdkMetadata: $osdkMetadata,
};
