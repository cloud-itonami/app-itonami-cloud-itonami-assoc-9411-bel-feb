import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAuditVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditorName: {
      displayName: 'AuditorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditResult: {
      displayName: 'AuditResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditTimestamp: {
      displayName: 'AuditTimestamp';
      multiplicity: false;
      nullable: false;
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
    evidenceHash: {
      displayName: 'EvidenceHash';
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
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    obligationId: {
      displayName: 'ObligationId';
      multiplicity: false;
      nullable: true;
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
   * Logs an immutable audit entry against a compliance obligation, including evidence hash and result.
   */
  export interface Params {
    readonly auditorName: ActionParam.PrimitiveType<'string'>;

    readonly auditResult: ActionParam.PrimitiveType<'string'>;

    readonly auditTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ledgerEntryId: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly obligationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs an immutable audit entry against a compliance obligation, including evidence hash and result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAuditVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAuditVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs an immutable audit entry against a compliance obligation, including evidence hash and result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} auditorName
 * @param {ActionParam.PrimitiveType<"string">} auditResult
 * @param {ActionParam.PrimitiveType<"timestamp">} auditTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [evidenceHash]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntryId
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"string">} [obligationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAuditVerification extends ActionDefinition<recordAuditVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAuditVerification';
    description: 'Logs an immutable audit entry against a compliance obligation, including evidence hash and result.';
    displayName: 'Record Audit Verification';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAuditVerification.ParamsDefinition;
    rid: 'ri.action.record-audit-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-audit-verification';

    signatures: recordAuditVerification.Signatures;
  };
  apiName: 'recordAuditVerification';
  type: 'action';
  unsanitizedApiName: 'record-audit-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAuditVerification: recordAuditVerification = {
  apiName: 'recordAuditVerification',
  type: 'action',
  unsanitizedApiName: 'record-audit-verification',
  osdkMetadata: $osdkMetadata,
};
