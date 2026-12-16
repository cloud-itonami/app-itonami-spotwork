import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShiftOffering = defineObject({
  apiName: "ShiftOffering",
  displayName: "Shift Offering",
  pluralDisplayName: "Shift Offerings",
  description: "A single gig shift posting that workers can apply to.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    wageRate: dbl(),
    location: str(),
    isActive: bool(),
    postedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerCohort = defineObject({
  apiName: "WorkerCohort",
  displayName: "Worker Cohort",
  pluralDisplayName: "Worker Cohorts",
  description: "A ranked group of workers eligible for a shift, scored deterministically.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cohortRank: int(),
    matchScore: dbl(),
    isEligible: bool(),
    lastEvaluatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTimeWindow = defineObject({
  apiName: "TimeWindow",
  displayName: "Time Window",
  pluralDisplayName: "Time Windows",
  description: "A wall-clock time window associated with a shift offering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startAt: ts(),
    endAt: ts(),
    durationHours: dbl(),
    isOvernight: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulationArticle = defineObject({
  apiName: "RegulationArticle",
  displayName: "Regulation Article",
  pluralDisplayName: "Regulation Articles",
  description: "A catalogue entry from labour law, employment security law, or data protection law.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    articleCode: str(),
    jurisdiction: str(),
    thresholdValue: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceVerdict = defineObject({
  apiName: "ComplianceVerdict",
  displayName: "Compliance Verdict",
  pluralDisplayName: "Compliance Verdicts",
  description: "An independent governor verdict of pass, hold, or block for a matching proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictCode: str(),
    reasonCode: str(),
    isEgressPermitted: bool(),
    issuedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProposalRecord = defineObject({
  apiName: "ProposalRecord",
  displayName: "Proposal Record",
  pluralDisplayName: "Proposal Records",
  description: "A single governed proposal row in the ledger, binding a shift to a cohort with a verdict.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isFinalized: bool(),
    statusLabel: str(),
    domainRef: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkShiftHasTimeWindow = defineLink({
  apiName: "shiftHasTimeWindow",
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

export const linkShiftMatchedToCohort = defineLink({
  apiName: "shiftMatchedToCohort",
  one: {
    object: objShiftOffering,
    metadata: {
      apiName: "matchedCohorts",
      displayName: "matchedCohorts",
      pluralDisplayName: "matchedCohorts",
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

export const linkCohortEvaluatedByVerdict = defineLink({
  apiName: "cohortEvaluatedByVerdict",
  one: {
    object: objWorkerCohort,
    metadata: {
      apiName: "complianceVerdicts",
      displayName: "complianceVerdicts",
      pluralDisplayName: "complianceVerdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceVerdict,
    metadata: {
      apiName: "workerCohort",
      displayName: "workerCohort",
      pluralDisplayName: "workerCohort",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerdictReferencesArticle = defineLink({
  apiName: "verdictReferencesArticle",
  one: {
    object: objComplianceVerdict,
    metadata: {
      apiName: "regulationArticles",
      displayName: "regulationArticles",
      pluralDisplayName: "regulationArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulationArticle,
    metadata: {
      apiName: "complianceVerdict",
      displayName: "complianceVerdict",
      pluralDisplayName: "complianceVerdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalBoundToVerdict = defineLink({
  apiName: "proposalBoundToVerdict",
  one: {
    object: objProposalRecord,
    metadata: {
      apiName: "complianceVerdicts",
      displayName: "complianceVerdicts",
      pluralDisplayName: "complianceVerdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceVerdict,
    metadata: {
      apiName: "proposalRecord",
      displayName: "proposalRecord",
      pluralDisplayName: "proposalRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "spotworkGovernedMatchingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "spotworkGovernedMatchingGovernedRecords",
      displayName: "spotworkGovernedMatchingGovernedRecords",
      pluralDisplayName: "spotworkGovernedMatchingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiftOffering,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "spotworkGovernedMatchingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "spotworkGovernedMatchingDomainItems",
      displayName: "spotworkGovernedMatchingDomainItems",
      pluralDisplayName: "spotworkGovernedMatchingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiftOffering,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIssueGovernedProposal = defineCreateObjectAction({
  objectType: objProposalRecord,
  apiName: "issue-governed-proposal",
  displayName: "Issue Governed Proposal",
  description: "Creates a new proposal record binding a shift offering to a ranked worker cohort, gated by a compliance verdict.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isFinalized: reqBool(),
    statusLabel: reqStr(),
    domainRef: reqStr(),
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
  displayName: "Validate Proposal Record",
  description: "Runs validation checks on an existing proposal record and computes the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isFinalized: reqBool(),
    statusLabel: reqStr(),
    domainRef: reqStr(),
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
  displayName: "Apply Compliance Verdict",
  description: "Applies a pass, hold, or block verdict to a worker cohort based on regulation article evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictCode: reqStr(),
    reasonCode: reqStr(),
    isEgressPermitted: reqBool(),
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
  displayName: "Evaluate Cohort Eligibility",
  description: "Recomputes the deterministic match score and eligibility flag for a worker cohort against a shift offering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cohortRank: reqInt(),
    matchScore: reqDbl(),
    isEligible: reqBool(),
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
  displayName: "Compute Content Fingerprint",
  description: "Generates a SHA-256 fingerprint of the shift offering content for change detection and audit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    wageRate: reqDbl(),
    location: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
