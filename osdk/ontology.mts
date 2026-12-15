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
  description: "Common governed interface for cloud-itonami/app-itonami-spotwork under ADR-2608130100 and ADR-0093.",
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

export const objShiftOffering = defineObject({
  apiName: "ShiftOffering",
  displayName: "単発シフト求人",
  pluralDisplayName: "単発シフト求人s",
  description: "A single-shift gig posting that is the subject of matching and governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    jurisdictionCode: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    hourlyRateYen: int(),
    contentFingerprint: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerCohort = defineObject({
  apiName: "WorkerCohort",
  displayName: "ワーカーコホート",
  pluralDisplayName: "ワーカーコホートs",
  description: "A ranked cohort of workers eligible for a given shift offering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cohortRank: int(),
    eligibilityScore: dbl(),
    isEligible: bool(),
    lastEvaluatedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceVerdict = defineObject({
  apiName: "ComplianceVerdict",
  displayName: "コンプライアンス判定",
  pluralDisplayName: "コンプライアンス判定s",
  description: "Governor verdict on a shift offering against labor law, employment security law, and personal data protection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictCode: str(),
    regulationArticle: str(),
    isBlocking: bool(),
    evaluatedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProposalRecord = defineObject({
  apiName: "ProposalRecord",
  displayName: "提案台帳行",
  pluralDisplayName: "提案台帳行s",
  description: "A single ledger row representing a governed proposal for a shift-to-cohort match.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalStatus: str(),
    deterministicHash: str(),
    issuedTimestamp: ts(),
    isValidated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulationArticle = defineObject({
  apiName: "RegulationArticle",
  displayName: "条文カタログ条目",
  pluralDisplayName: "条文カタログ条目s",
  description: "A single legal article entry from the jurisdiction-specific regulation catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    articleCode: str(),
    jurisdictionCode: str(),
    numericThreshold: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTimeWindow = defineObject({
  apiName: "TimeWindow",
  displayName: "時刻窓",
  pluralDisplayName: "時刻窓s",
  description: "A wall-clock time window used for shift boundary calculations without timezone handling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    windowStart: ts(),
    windowEnd: ts(),
    durationMinutes: int(),
    isOvernight: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkShiftOfferingHasCohort = defineLink({
  apiName: "shiftOfferingHasCohort",
  one: {
    object: objShiftOffering,
    metadata: {
      apiName: "cohortMembers",
      displayName: "cohortMembers",
      pluralDisplayName: "cohortMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerCohort,
    metadata: {
      apiName: "shiftOffering",
      displayName: "shiftOffering",
      pluralDisplayName: "shiftOffering",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftOfferingHasVerdict = defineLink({
  apiName: "shiftOfferingHasVerdict",
  one: {
    object: objShiftOffering,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceVerdict,
    metadata: {
      apiName: "shiftOffering",
      displayName: "shiftOffering",
      pluralDisplayName: "shiftOffering",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceVerdictReferencesArticle = defineLink({
  apiName: "complianceVerdictReferencesArticle",
  one: {
    object: objComplianceVerdict,
    metadata: {
      apiName: "referencedArticles",
      displayName: "referencedArticles",
      pluralDisplayName: "referencedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulationArticle,
    metadata: {
      apiName: "verdict",
      displayName: "verdict",
      pluralDisplayName: "verdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftOfferingYieldsProposal = defineLink({
  apiName: "shiftOfferingYieldsProposal",
  one: {
    object: objShiftOffering,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProposalRecord,
    metadata: {
      apiName: "shiftOffering",
      displayName: "shiftOffering",
      pluralDisplayName: "shiftOffering",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftOfferingHasTimeWindow = defineLink({
  apiName: "shiftOfferingHasTimeWindow",
  one: {
    object: objShiftOffering,
    metadata: {
      apiName: "timeWindows",
      displayName: "timeWindows",
      pluralDisplayName: "timeWindows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTimeWindow,
    metadata: {
      apiName: "shiftOffering",
      displayName: "shiftOffering",
      pluralDisplayName: "shiftOffering",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIssueGovernedProposal = defineCreateObjectAction({
  objectType: objProposalRecord,
  apiName: "issue-governed-proposal",
  displayName: "提案発行",
  description: "Generate a deterministic proposal record for a shift offering after governor verdict is pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalStatus: reqStr(),
    deterministicHash: reqStr(),
    issuedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCohortEligibility = defineCreateObjectAction({
  objectType: objWorkerCohort,
  apiName: "evaluate-cohort-eligibility",
  displayName: "コホート適格性評価",
  description: "Run deterministic scoring on a worker cohort against a shift offering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cohortRank: reqInt(),
    eligibilityScore: reqDbl(),
    isEligible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyComplianceVerdict = defineCreateObjectAction({
  objectType: objComplianceVerdict,
  apiName: "apply-compliance-verdict",
  displayName: "コンプライアンス判定適用",
  description: "Apply a governor verdict (pass/hold/block) to a shift offering based on regulation articles.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictCode: reqStr(),
    regulationArticle: reqStr(),
    isBlocking: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeContentFingerprint = defineCreateObjectAction({
  objectType: objShiftOffering,
  apiName: "compute-content-fingerprint",
  displayName: "内容指紋算出",
  description: "Compute or refresh the content fingerprint for re-review necessity detection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    jurisdictionCode: reqStr(),
    startTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateProposalRecord = defineCreateObjectAction({
  objectType: objProposalRecord,
  apiName: "validate-proposal-record",
  displayName: "提案台帳検証",
  description: "Structurally validate a proposal record row and return result without throwing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalStatus: reqStr(),
    deterministicHash: reqStr(),
    issuedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
