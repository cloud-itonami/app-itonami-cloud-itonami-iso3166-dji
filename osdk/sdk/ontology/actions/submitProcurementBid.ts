import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitProcurementBid {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bidAmount: {
      displayName: 'BidAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    bidId: {
      displayName: 'BidId';
      multiplicity: false;
      nullable: false;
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
    engagementFeeAmount: {
      displayName: 'EngagementFeeAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    engagementFeePaid: {
      displayName: 'EngagementFeePaid';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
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
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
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
   * Submit a bid to a CNMP-governed public procurement process, triggering the MarketEntry-LLM advisor pipeline and the 7-check compliance governor.
   */
  export interface Params {
    readonly bidAmount: ActionParam.PrimitiveType<'double'>;

    readonly bidId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementFeeAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly engagementFeePaid: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a bid to a CNMP-governed public procurement process, triggering the MarketEntry-LLM advisor pipeline and the 7-check compliance governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitProcurementBid.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitProcurementBid.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a bid to a CNMP-governed public procurement process, triggering the MarketEntry-LLM advisor pipeline and the 7-check compliance governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} bidAmount
 * @param {ActionParam.PrimitiveType<"string">} bidId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [engagementFeeAmount]
 * @param {ActionParam.PrimitiveType<"boolean">} engagementFeePaid
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitProcurementBid extends ActionDefinition<submitProcurementBid.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitProcurementBid';
    description: 'Submit a bid to a CNMP-governed public procurement process, triggering the MarketEntry-LLM advisor pipeline and the 7-check compliance governor.';
    displayName: 'Submit Procurement Bid';
    modifiedEntities: {
      ProcurementBid: {
        created: true;
        modified: false;
      };
    };
    parameters: submitProcurementBid.ParamsDefinition;
    rid: 'ri.action.submit-procurement-bid';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-procurement-bid';

    signatures: submitProcurementBid.Signatures;
  };
  apiName: 'submitProcurementBid';
  type: 'action';
  unsanitizedApiName: 'submit-procurement-bid';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitProcurementBid: submitProcurementBid = {
  apiName: 'submitProcurementBid',
  type: 'action',
  unsanitizedApiName: 'submit-procurement-bid',
  osdkMetadata: $osdkMetadata,
};
