import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-bel-feb under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRegulatoryRule = defineObject({
  apiName: "RegulatoryRule",
  displayName: "Regulatory Rule",
  pluralDisplayName: "Regulatory Rules",
  description: "A self-regulatory rule or code of conduct published by FEB/VBO governing member enterprises.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    governanceBodyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberEnterprise = defineObject({
  apiName: "MemberEnterprise",
  displayName: "Member Enterprise",
  pluralDisplayName: "Member Enterprises",
  description: "A business entity registered as a member of FEB/VBO.",
  primaryKeyPropertyApiName: "enterpriseId",
  titlePropertyApiName: "enterpriseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    enterpriseId: str(),
    legalName: str(),
    isicCode: str(),
    membershipTier: str(),
    registrationDate: ts(),
    complianceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific obligation imposed on a member enterprise by a regulatory rule.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    obligationDescription: str(),
    deadline: ts(),
    penaltyAmount: dbl(),
    isFulfilled: bool(),
    verificationMethod: str(),
    ruleId: str(),
    enterpriseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record of an audit or verification event against a compliance obligation.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    auditTimestamp: ts(),
    auditorName: str(),
    auditResult: str(),
    evidenceHash: str(),
    notes: str(),
    obligationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceBody = defineObject({
  apiName: "GovernanceBody",
  displayName: "Governance Body",
  pluralDisplayName: "Governance Bodys",
  description: "An internal committee or board within FEB/VBO responsible for rule-making and oversight.",
  primaryKeyPropertyApiName: "governanceBodyId",
  titlePropertyApiName: "governanceBodyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governanceBodyId: str(),
    bodyName: str(),
    jurisdictionScope: str(),
    memberCount: int(),
    lastConvened: ts(),
    quorumRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSanctionRecord = defineObject({
  apiName: "SanctionRecord",
  displayName: "Sanction Record",
  pluralDisplayName: "Sanction Records",
  description: "A record of a sanction or disciplinary measure applied to a member enterprise.",
  primaryKeyPropertyApiName: "sanctionId",
  titlePropertyApiName: "sanctionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sanctionId: str(),
    sanctionType: str(),
    imposedDate: ts(),
    durationDays: int(),
    appealable: bool(),
    resolutionStatus: str(),
    enterpriseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleImposesObligation = defineLink({
  apiName: "ruleImposesObligation",
  one: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "imposedObligations",
      displayName: "imposedObligations",
      pluralDisplayName: "imposedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceRule",
      displayName: "sourceRule",
      pluralDisplayName: "sourceRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkEnterpriseSubjectToObligation = defineLink({
  apiName: "enterpriseSubjectToObligation",
  one: {
    object: objMemberEnterprise,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "subjectEnterprise",
      displayName: "subjectEnterprise",
      pluralDisplayName: "subjectEnterprise",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "enterpriseId",
});

export const linkObligationVerifiedByAudit = defineLink({
  apiName: "obligationVerifiedByAudit",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "verifiedObligation",
      displayName: "verifiedObligation",
      pluralDisplayName: "verifiedObligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "obligationId",
});

export const linkGovernanceBodyOverseesRule = defineLink({
  apiName: "governanceBodyOverseesRule",
  one: {
    object: objGovernanceBody,
    metadata: {
      apiName: "overseenRules",
      displayName: "overseenRules",
      pluralDisplayName: "overseenRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "oversightBody",
      displayName: "oversightBody",
      pluralDisplayName: "oversightBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governanceBodyId",
});

export const linkEnterpriseSanctionedForObligation = defineLink({
  apiName: "enterpriseSanctionedForObligation",
  one: {
    object: objMemberEnterprise,
    metadata: {
      apiName: "sanctions",
      displayName: "sanctions",
      pluralDisplayName: "sanctions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSanctionRecord,
    metadata: {
      apiName: "sanctionedEnterprise",
      displayName: "sanctionedEnterprise",
      pluralDisplayName: "sanctionedEnterprise",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "enterpriseId",
});

export const actionPublishRegulatoryRule = defineCreateObjectAction({
  objectType: objRegulatoryRule,
  apiName: "publish-regulatory-rule",
  displayName: "Publish Regulatory Rule",
  description: "Creates or updates a regulatory rule in the FEB/VBO catalog, setting its effective date and category.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMemberEnterprise = defineCreateObjectAction({
  objectType: objMemberEnterprise,
  apiName: "register-member-enterprise",
  displayName: "Register Member Enterprise",
  description: "Registers a new business entity as a member of FEB/VBO with its ISIC classification and membership tier.",
  status: "active",
  parameterConfiguration: {
    enterpriseId: reqStr(),
    legalName: reqStr(),
    isicCode: reqStr(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditVerification = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-verification",
  displayName: "Record Audit Verification",
  description: "Logs an immutable audit entry against a compliance obligation, including evidence hash and result.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    auditTimestamp: reqTs(),
    auditorName: reqStr(),
    auditResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionImposeSanction = defineCreateObjectAction({
  objectType: objSanctionRecord,
  apiName: "impose-sanction",
  displayName: "Impose Sanction",
  description: "Records a disciplinary sanction against a member enterprise for non-compliance with an obligation.",
  status: "active",
  parameterConfiguration: {
    sanctionId: reqStr(),
    sanctionType: reqStr(),
    imposedDate: reqTs(),
    durationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConveneGovernanceSession = defineCreateObjectAction({
  objectType: objGovernanceBody,
  apiName: "convene-governance-session",
  displayName: "Convene Governance Session",
  description: "Updates the last-convened timestamp and member attendance for a governance body session.",
  status: "active",
  parameterConfiguration: {
    governanceBodyId: reqStr(),
    bodyName: reqStr(),
    jurisdictionScope: reqStr(),
    memberCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
