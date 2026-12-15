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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-0110 under ADR-2608130100 and ADR-0093.",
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

export const objTrainingSchedule = defineObject({
  apiName: "TrainingSchedule",
  displayName: "Training Schedule",
  pluralDisplayName: "Training Schedules",
  description: "A scheduled training event or course enrollment managed by the administrative assistant robot.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    courseName: str(),
    scheduledDate: ts(),
    durationMinutes: int(),
    enrollmentStatus: str(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReadinessReport = defineObject({
  apiName: "ReadinessReport",
  displayName: "Readiness Report",
  pluralDisplayName: "Readiness Reports",
  description: "Administrative readiness status log entry capturing personnel and equipment availability for reporting purposes.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportDate: ts(),
    personnelAvailable: int(),
    equipmentOperational: int(),
    overallReadinessScore: dbl(),
    isSubmitted: bool(),
    scheduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorrespondenceRecord = defineObject({
  apiName: "CorrespondenceRecord",
  displayName: "Correspondence Record",
  pluralDisplayName: "Correspondence Records",
  description: "Administrative correspondence item drafted, filed, and tracked by the assistant robot.",
  primaryKeyPropertyApiName: "correspondenceId",
  titlePropertyApiName: "correspondenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    correspondenceId: str(),
    subjectLine: str(),
    createdDate: ts(),
    filingStatus: str(),
    priorityLevel: int(),
    isUrgent: bool(),
    reportId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeaveRequest = defineObject({
  apiName: "LeaveRequest",
  displayName: "Leave Request",
  pluralDisplayName: "Leave Requests",
  description: "Administrative leave or administrative request intake record managed through the governor-gated workflow.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    requestType: str(),
    startDate: ts(),
    endDate: ts(),
    approvalStatus: str(),
    daysRequested: int(),
    correspondenceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "Governance policy definition that constrains and gates administrative actions within the ontology.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    constraintExpression: str(),
    isActive: bool(),
    lastModified: ts(),
    enforcementLevel: str(),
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
  description: "Immutable audit record capturing every governed action for transparency and accountability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionTimestamp: ts(),
    actorIdentity: str(),
    actionType: str(),
    governorDecision: str(),
    isTamperEvident: bool(),
    policyId: str(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScheduleBelongsToReport = defineLink({
  apiName: "scheduleBelongsToReport",
  one: {
    object: objTrainingSchedule,
    metadata: {
      apiName: "trainingSchedules",
      displayName: "trainingSchedules",
      pluralDisplayName: "trainingSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReadinessReport,
    metadata: {
      apiName: "readinessReport",
      displayName: "readinessReport",
      pluralDisplayName: "readinessReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkCorrespondenceFiledUnderRequest = defineLink({
  apiName: "correspondenceFiledUnderRequest",
  one: {
    object: objCorrespondenceRecord,
    metadata: {
      apiName: "correspondenceRecords",
      displayName: "correspondenceRecords",
      pluralDisplayName: "correspondenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeaveRequest,
    metadata: {
      apiName: "leaveRequest",
      displayName: "leaveRequest",
      pluralDisplayName: "leaveRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "correspondenceId",
});

export const linkPolicyGovernsAction = defineLink({
  apiName: "policyGovernsAction",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedLedgerEntries",
      displayName: "governedLedgerEntries",
      pluralDisplayName: "governedLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkReportInformsCorrespondence = defineLink({
  apiName: "reportInformsCorrespondence",
  one: {
    object: objReadinessReport,
    metadata: {
      apiName: "relatedCorrespondence",
      displayName: "relatedCorrespondence",
      pluralDisplayName: "relatedCorrespondence",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorrespondenceRecord,
    metadata: {
      apiName: "sourceReport",
      displayName: "sourceReport",
      pluralDisplayName: "sourceReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const linkRequestTriggersAudit = defineLink({
  apiName: "requestTriggersAudit",
  one: {
    object: objLeaveRequest,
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
      apiName: "triggeringRequest",
      displayName: "triggeringRequest",
      pluralDisplayName: "triggeringRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const actionRegisterTrainingEnrollment = defineCreateObjectAction({
  objectType: objTrainingSchedule,
  apiName: "register-training-enrollment",
  displayName: "Register Training Enrollment",
  description: "Creates or updates a training schedule enrollment record, gated by the active governor policy.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    courseName: reqStr(),
    scheduledDate: reqTs(),
    durationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileReadinessReport = defineCreateObjectAction({
  objectType: objReadinessReport,
  apiName: "file-readiness-report",
  displayName: "File Readiness Report",
  description: "Submits a new administrative readiness report with personnel and equipment status data.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportDate: reqTs(),
    personnelAvailable: reqInt(),
    equipmentOperational: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftCorrespondence = defineCreateObjectAction({
  objectType: objCorrespondenceRecord,
  apiName: "draft-correspondence",
  displayName: "Draft Correspondence",
  description: "Initiates a new administrative correspondence draft for review and filing.",
  status: "active",
  parameterConfiguration: {
    correspondenceId: reqStr(),
    subjectLine: reqStr(),
    createdDate: reqTs(),
    filingStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitLeaveRequest = defineCreateObjectAction({
  objectType: objLeaveRequest,
  apiName: "submit-leave-request",
  displayName: "Submit Leave Request",
  description: "Intakes a new administrative leave or request for governor approval processing.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    requestType: reqStr(),
    startDate: reqTs(),
    endDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable tamper-evident entry to the audit ledger for any governed action.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionTimestamp: reqTs(),
    actorIdentity: reqStr(),
    actionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enables or disables enforcement of a governor policy constraint.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    constraintExpression: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
