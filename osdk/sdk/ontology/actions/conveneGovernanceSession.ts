import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conveneGovernanceSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyName: {
      displayName: 'BodyName';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceBodyId: {
      displayName: 'GovernanceBodyId';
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
    jurisdictionScope: {
      displayName: 'JurisdictionScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastConvened: {
      displayName: 'LastConvened';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    quorumRequired: {
      displayName: 'QuorumRequired';
      multiplicity: false;
      nullable: true;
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
   * Updates the last-convened timestamp and member attendance for a governance body session.
   */
  export interface Params {
    readonly bodyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceBodyId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionScope: ActionParam.PrimitiveType<'string'>;

    readonly lastConvened?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly quorumRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the last-convened timestamp and member attendance for a governance body session.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conveneGovernanceSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conveneGovernanceSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the last-convened timestamp and member attendance for a governance body session.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceBodyId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastConvened]
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"boolean">} [quorumRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conveneGovernanceSession extends ActionDefinition<conveneGovernanceSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conveneGovernanceSession';
    description: 'Updates the last-convened timestamp and member attendance for a governance body session.';
    displayName: 'Convene Governance Session';
    modifiedEntities: {
      GovernanceBody: {
        created: true;
        modified: false;
      };
    };
    parameters: conveneGovernanceSession.ParamsDefinition;
    rid: 'ri.action.convene-governance-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'convene-governance-session';

    signatures: conveneGovernanceSession.Signatures;
  };
  apiName: 'conveneGovernanceSession';
  type: 'action';
  unsanitizedApiName: 'convene-governance-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const conveneGovernanceSession: conveneGovernanceSession = {
  apiName: 'conveneGovernanceSession',
  type: 'action',
  unsanitizedApiName: 'convene-governance-session',
  osdkMetadata: $osdkMetadata,
};
