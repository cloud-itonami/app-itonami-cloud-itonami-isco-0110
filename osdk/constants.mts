export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-0110" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-011-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco0110commissionedofficeradmin" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco0110" as const;
export const ONTOLOGY_DISPLAY_NAME = "Commissioned Officer Administrative Assistant Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for administrative back-office operations of ISCO-08 0110 commissioned armed forces officers, covering training schedules, readiness reporting, correspondence, and leave reques" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco-0110-commissioned-officer-admin-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TrainingSchedule": "scheduleId",
  "ReadinessReport": "reportId",
  "CorrespondenceRecord": "correspondenceId",
  "LeaveRequest": "requestId",
  "GovernorPolicy": "policyId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-training-enrollment": {
    "objectType": "TrainingSchedule",
    "primaryKey": "scheduleId"
  },
  "file-readiness-report": {
    "objectType": "ReadinessReport",
    "primaryKey": "reportId"
  },
  "draft-correspondence": {
    "objectType": "CorrespondenceRecord",
    "primaryKey": "correspondenceId"
  },
  "submit-leave-request": {
    "objectType": "LeaveRequest",
    "primaryKey": "requestId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
