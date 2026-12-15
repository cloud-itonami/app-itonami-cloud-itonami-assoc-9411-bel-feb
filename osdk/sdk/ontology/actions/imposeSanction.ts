import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace imposeSanction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appealable: {
      displayName: 'Appealable';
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
    durationDays: {
      displayName: 'DurationDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enterpriseId: {
      displayName: 'EnterpriseId';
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
    imposedDate: {
      displayName: 'ImposedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    resolutionStatus: {
      displayName: 'ResolutionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sanctionId: {
      displayName: 'SanctionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sanctionType: {
      displayName: 'SanctionType';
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
   * Records a disciplinary sanction against a member enterprise for non-compliance with an obligation.
   */
  export interface Params {
    readonly appealable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationDays: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enterpriseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly imposedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly resolutionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly sanctionId: ActionParam.PrimitiveType<'string'>;

    readonly sanctionType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a disciplinary sanction against a member enterprise for non-compliance with an obligation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: imposeSanction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<imposeSanction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a disciplinary sanction against a member enterprise for non-compliance with an obligation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [appealable]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} durationDays
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [enterpriseId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} imposedDate
 * @param {ActionParam.PrimitiveType<"string">} [resolutionStatus]
 * @param {ActionParam.PrimitiveType<"string">} sanctionId
 * @param {ActionParam.PrimitiveType<"string">} sanctionType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface imposeSanction extends ActionDefinition<imposeSanction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'imposeSanction';
    description: 'Records a disciplinary sanction against a member enterprise for non-compliance with an obligation.';
    displayName: 'Impose Sanction';
    modifiedEntities: {
      SanctionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: imposeSanction.ParamsDefinition;
    rid: 'ri.action.impose-sanction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'impose-sanction';

    signatures: imposeSanction.Signatures;
  };
  apiName: 'imposeSanction';
  type: 'action';
  unsanitizedApiName: 'impose-sanction';
  osdkMetadata: typeof $osdkMetadata;
}

export const imposeSanction: imposeSanction = {
  apiName: 'imposeSanction',
  type: 'action',
  unsanitizedApiName: 'impose-sanction',
  osdkMetadata: $osdkMetadata,
};
