import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeContentFingerprint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contentFingerprint: {
      displayName: 'ContentFingerprint';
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
    endTimestamp: {
      displayName: 'EndTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    hourlyRateYen: {
      displayName: 'HourlyRateYen';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startTimestamp: {
      displayName: 'StartTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    title: {
      displayName: 'Title';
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
   * Compute or refresh the content fingerprint for re-review necessity detection.
   */
  export interface Params {
    readonly contentFingerprint?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hourlyRateYen?: ActionParam.PrimitiveType<'integer'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly startTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compute or refresh the content fingerprint for re-review necessity detection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeContentFingerprint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeContentFingerprint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compute or refresh the content fingerprint for re-review necessity detection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [contentFingerprint]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [endTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [hourlyRateYen]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} startTimestamp
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeContentFingerprint extends ActionDefinition<computeContentFingerprint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeContentFingerprint';
    description: 'Compute or refresh the content fingerprint for re-review necessity detection.';
    displayName: '内容指紋算出';
    modifiedEntities: {
      ShiftOffering: {
        created: true;
        modified: false;
      };
    };
    parameters: computeContentFingerprint.ParamsDefinition;
    rid: 'ri.action.compute-content-fingerprint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-content-fingerprint';

    signatures: computeContentFingerprint.Signatures;
  };
  apiName: 'computeContentFingerprint';
  type: 'action';
  unsanitizedApiName: 'compute-content-fingerprint';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeContentFingerprint: computeContentFingerprint = {
  apiName: 'computeContentFingerprint',
  type: 'action',
  unsanitizedApiName: 'compute-content-fingerprint',
  osdkMetadata: $osdkMetadata,
};
