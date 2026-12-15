export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-bel-feb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.belfebindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411BelFe" as const;
export const ONTOLOGY_DISPLAY_NAME = "FEB/VBO Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking self-regulatory rules, compliance obligations, and membership governance of the Fédération des Entreprises de Belgique (FEB/VBO) aligned to ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bel-feb-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "ruleId",
  "MemberEnterprise": "enterpriseId",
  "ComplianceObligation": "obligationId",
  "AuditLedgerEntry": "ledgerEntryId",
  "GovernanceBody": "governanceBodyId",
  "SanctionRecord": "sanctionId"
} as const;
export const ACTION_BINDINGS = {
  "publish-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "ruleId"
  },
  "register-member-enterprise": {
    "objectType": "MemberEnterprise",
    "primaryKey": "enterpriseId"
  },
  "record-audit-verification": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "impose-sanction": {
    "objectType": "SanctionRecord",
    "primaryKey": "sanctionId"
  },
  "convene-governance-session": {
    "objectType": "GovernanceBody",
    "primaryKey": "governanceBodyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
