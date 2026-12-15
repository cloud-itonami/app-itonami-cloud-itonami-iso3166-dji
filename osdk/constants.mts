export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-dji" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.djimarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Dji" as const;
export const ONTOLOGY_DISPLAY_NAME = "Djibouti Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Djibouti's public-sector market-entry and procurement compliance pipeline, covering RCCM registration, CNMP procurement governance, and the 7-check compliance governor with append-only au" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dji-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RccmEntity": "entityId",
  "ProcurementBid": "bidId",
  "ComplianceGovernorCheck": "checkId",
  "AuditLedgerEntry": "entryId",
  "RolloutPhase": "phaseId",
  "CultureCatalogEntry": "catalogEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-rccm-entity": {
    "objectType": "RccmEntity",
    "primaryKey": "entityId"
  },
  "submit-procurement-bid": {
    "objectType": "ProcurementBid",
    "primaryKey": "bidId"
  },
  "evaluate-compliance-check": {
    "objectType": "ComplianceGovernorCheck",
    "primaryKey": "checkId"
  },
  "commit-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "activate-rollout-phase": {
    "objectType": "RolloutPhase",
    "primaryKey": "phaseId"
  },
  "verify-culture-catalog-fact": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "catalogEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
