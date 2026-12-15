export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3339" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-333-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.businessservicesagencyisco3339" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3339" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-3339 Business Services Agency Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for an independent business-services agency where a document-handling robot performs record scanning and filing under actor proposals and human oversight." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/business-services-agency-isco-3339-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AgencyPractice": "entityId",
  "DocumentRecord": "entityId",
  "GovernorPolicy": "entityId",
  "ActorProposal": "entityId",
  "TransactionLedger": "entityId",
  "RobotTask": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "scan-document-record": {
    "objectType": "DocumentRecord",
    "primaryKey": "entityId"
  },
  "file-document-record": {
    "objectType": "DocumentRecord",
    "primaryKey": "entityId"
  },
  "approve-actor-proposal": {
    "objectType": "ActorProposal",
    "primaryKey": "entityId"
  },
  "record-ledger-transaction": {
    "objectType": "TransactionLedger",
    "primaryKey": "entityId"
  },
  "assign-robot-task": {
    "objectType": "RobotTask",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
