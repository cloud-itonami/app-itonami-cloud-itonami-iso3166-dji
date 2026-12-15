import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateRolloutPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activatedAt: {
      displayName: 'ActivatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    approvalRequired: {
      displayName: 'ApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    entryId: {
      displayName: 'EntryId';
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
    gatesEnabled: {
      displayName: 'GatesEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseName: {
      displayName: 'PhaseName';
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
   * Advance the compliance system to the next rollout phase (0-3), enabling or disabling actuation gates and approval requirements.
   */
  export interface Params {
    readonly activatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly approvalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gatesEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phaseId: ActionParam.PrimitiveType<'string'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance the compliance system to the next rollout phase (0-3), enabling or disabling actuation gates and approval requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateRolloutPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateRolloutPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance the compliance system to the next rollout phase (0-3), enabling or disabling actuation gates and approval requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} activatedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [approvalRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} gatesEnabled
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} phaseId
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateRolloutPhase extends ActionDefinition<activateRolloutPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateRolloutPhase';
    description: 'Advance the compliance system to the next rollout phase (0-3), enabling or disabling actuation gates and approval requirements.';
    displayName: 'Activate Rollout Phase';
    modifiedEntities: {
      RolloutPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: activateRolloutPhase.ParamsDefinition;
    rid: 'ri.action.activate-rollout-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-rollout-phase';

    signatures: activateRolloutPhase.Signatures;
  };
  apiName: 'activateRolloutPhase';
  type: 'action';
  unsanitizedApiName: 'activate-rollout-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateRolloutPhase: activateRolloutPhase = {
  apiName: 'activateRolloutPhase',
  type: 'action',
  unsanitizedApiName: 'activate-rollout-phase',
  osdkMetadata: $osdkMetadata,
};
