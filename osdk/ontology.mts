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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-dji under ADR-2608130100 and ADR-0093.",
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

export const objRccmEntity = defineObject({
  apiName: "RccmEntity",
  displayName: "RCCM Commercial Entity",
  pluralDisplayName: "RCCM Commercial Entitys",
  description: "A business entity registered in Djibouti's Registre du Commerce et du Crédit Mobilier, the national commercial and business registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    registrationDate: ts(),
    registrationVerified: bool(),
    entityType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementBid = defineObject({
  apiName: "ProcurementBid",
  displayName: "Public Procurement Bid",
  pluralDisplayName: "Public Procurement Bids",
  description: "A bid submitted by an entity to participate in a CNMP-governed public procurement process under Loi n°53/AN/09/6ème L.",
  primaryKeyPropertyApiName: "bidId",
  titlePropertyApiName: "bidId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bidId: str(),
    submittedAt: ts(),
    bidAmount: dbl(),
    engagementFeePaid: bool(),
    engagementFeeAmount: dbl(),
    status: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorCheck = defineObject({
  apiName: "ComplianceGovernorCheck",
  displayName: "Compliance Governor Check",
  pluralDisplayName: "Compliance Governor Checks",
  description: "A single check within the 7-check Market-Entry Compliance Governor pipeline, evaluating a bid against regulatory requirements.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkName: str(),
    passed: bool(),
    evaluatedAt: ts(),
    confidenceScore: dbl(),
    bidId: str(),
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
  description: "An immutable, append-only record in the compliance audit ledger capturing state transitions and decisions.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    recordedAt: ts(),
    actionTaken: str(),
    phaseNumber: int(),
    immutable: bool(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRolloutPhase = defineObject({
  apiName: "RolloutPhase",
  displayName: "Rollout Phase Gate",
  pluralDisplayName: "Rollout Phase Gates",
  description: "A phase in the 0-to-3 phased rollout gate controlling which compliance checks are active and which actions are permitted.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    activatedAt: ts(),
    gatesEnabled: bool(),
    approvalRequired: bool(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A cultural or regulatory fact entry from the culture catalog (ADR-2607171400 addendum 2, Wave 1) used to ground compliance checks.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    factCategory: str(),
    sourceUrl: str(),
    verified: bool(),
    lastVerifiedAt: ts(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntitySubmittedBid = defineLink({
  apiName: "entitySubmittedBid",
  one: {
    object: objRccmEntity,
    metadata: {
      apiName: "submittedBids",
      displayName: "submittedBids",
      pluralDisplayName: "submittedBids",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementBid,
    metadata: {
      apiName: "submittingEntity",
      displayName: "submittingEntity",
      pluralDisplayName: "submittingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBidEvaluatedByCheck = defineLink({
  apiName: "bidEvaluatedByCheck",
  one: {
    object: objProcurementBid,
    metadata: {
      apiName: "appliedChecks",
      displayName: "appliedChecks",
      pluralDisplayName: "appliedChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "evaluatedBid",
      displayName: "evaluatedBid",
      pluralDisplayName: "evaluatedBid",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bidId",
});

export const linkCheckRecordedInLedger = defineLink({
  apiName: "checkRecordedInLedger",
  one: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceCheck",
      displayName: "sourceCheck",
      pluralDisplayName: "sourceCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkLedgerEntryInPhase = defineLink({
  apiName: "ledgerEntryInPhase",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "phaseEntries",
      displayName: "phaseEntries",
      pluralDisplayName: "phaseEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRolloutPhase,
    metadata: {
      apiName: "recordedPhase",
      displayName: "recordedPhase",
      pluralDisplayName: "recordedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkCheckGroundedByFact = defineLink({
  apiName: "checkGroundedByFact",
  one: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "groundingFacts",
      displayName: "groundingFacts",
      pluralDisplayName: "groundingFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "groundedCheck",
      displayName: "groundedCheck",
      pluralDisplayName: "groundedCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const actionRegisterRccmEntity = defineCreateObjectAction({
  objectType: objRccmEntity,
  apiName: "register-rccm-entity",
  displayName: "Register RCCM Entity",
  description: "Register a new business entity in the RCCM commercial registry and initiate verification of its registration status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationDate: reqTs(),
    registrationVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitProcurementBid = defineCreateObjectAction({
  objectType: objProcurementBid,
  apiName: "submit-procurement-bid",
  displayName: "Submit Procurement Bid",
  description: "Submit a bid to a CNMP-governed public procurement process, triggering the MarketEntry-LLM advisor pipeline and the 7-check compliance governor.",
  status: "active",
  parameterConfiguration: {
    bidId: reqStr(),
    submittedAt: reqTs(),
    bidAmount: reqDbl(),
    engagementFeePaid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateComplianceCheck = defineCreateObjectAction({
  objectType: objComplianceGovernorCheck,
  apiName: "evaluate-compliance-check",
  displayName: "Evaluate Compliance Check",
  description: "Run a single compliance governor check against a procurement bid, producing a pass/fail result with confidence scoring.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkName: reqStr(),
    passed: reqBool(),
    evaluatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "commit-audit-ledger-entry",
  displayName: "Commit Audit Ledger Entry",
  description: "Append an immutable entry to the audit ledger recording a state transition or decision outcome.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    recordedAt: reqTs(),
    actionTaken: reqStr(),
    phaseNumber: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRolloutPhase = defineCreateObjectAction({
  objectType: objRolloutPhase,
  apiName: "activate-rollout-phase",
  displayName: "Activate Rollout Phase",
  description: "Advance the compliance system to the next rollout phase (0-3), enabling or disabling actuation gates and approval requirements.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    activatedAt: reqTs(),
    gatesEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCultureCatalogFact = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "verify-culture-catalog-fact",
  displayName: "Verify Culture Catalog Fact",
  description: "Re-verify a cultural or regulatory fact against authoritative sources (.dj government domains, ILO NATLEX) and update the verification timestamp.",
  status: "active",
  parameterConfiguration: {
    catalogEntryId: reqStr(),
    factCategory: reqStr(),
    sourceUrl: reqStr(),
    verified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
