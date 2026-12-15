import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueGovernedProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deterministicHash: {
      displayName: 'DeterministicHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedTimestamp: {
      displayName: 'IssuedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isValidated: {
      displayName: 'IsValidated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalStatus: {
      displayName: 'ProposalStatus';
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
   * Generate a deterministic proposal record for a shift offering after governor verdict is pass.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deterministicHash: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isValidated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a deterministic proposal record for a shift offering after governor verdict is pass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueGovernedProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueGovernedProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a deterministic proposal record for a shift offering after governor verdict is pass.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deterministicHash
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isValidated]
 * @param {ActionParam.PrimitiveType<"string">} proposalStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueGovernedProposal extends ActionDefinition<issueGovernedProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueGovernedProposal';
    description: 'Generate a deterministic proposal record for a shift offering after governor verdict is pass.';
    displayName: '提案発行';
    modifiedEntities: {
      ProposalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: issueGovernedProposal.ParamsDefinition;
    rid: 'ri.action.issue-governed-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-governed-proposal';

    signatures: issueGovernedProposal.Signatures;
  };
  apiName: 'issueGovernedProposal';
  type: 'action';
  unsanitizedApiName: 'issue-governed-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueGovernedProposal: issueGovernedProposal = {
  apiName: 'issueGovernedProposal',
  type: 'action',
  unsanitizedApiName: 'issue-governed-proposal',
  osdkMetadata: $osdkMetadata,
};
