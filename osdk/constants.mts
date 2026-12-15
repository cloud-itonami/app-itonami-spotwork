export const REPO_FULL_NAME = "cloud-itonami/app-itonami-spotwork" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-spotwork-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.spotworkgovernedmatching" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSpotwork" as const;
export const ONTOLOGY_DISPLAY_NAME = "Spotwork Shift Matching Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for single-shift gig matching with cohort-first ranking, labor-law compliance gating, and deterministic proposal generation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/spotwork-governed-matching-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShiftOffering": "entityId",
  "WorkerCohort": "entityId",
  "ComplianceVerdict": "entityId",
  "ProposalRecord": "entityId",
  "RegulationArticle": "entityId",
  "TimeWindow": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "issue-governed-proposal": {
    "objectType": "ProposalRecord",
    "primaryKey": "entityId"
  },
  "evaluate-cohort-eligibility": {
    "objectType": "WorkerCohort",
    "primaryKey": "entityId"
  },
  "apply-compliance-verdict": {
    "objectType": "ComplianceVerdict",
    "primaryKey": "entityId"
  },
  "compute-content-fingerprint": {
    "objectType": "ShiftOffering",
    "primaryKey": "entityId"
  },
  "validate-proposal-record": {
    "objectType": "ProposalRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
