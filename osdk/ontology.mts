import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objAgencyPractice = defineObject({
  apiName: "AgencyPractice",
  displayName: "Agency Practice",
  pluralDisplayName: "Agency Practices",
  description: "An independent business-services agency practice governed under ISCO-08 code 3339, holding its own transaction records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    practiceName: str(),
    iscoCode: str(),
    licenseType: str(),
    foundedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentRecord = defineObject({
  apiName: "DocumentRecord",
  displayName: "Document Record",
  pluralDisplayName: "Document Records",
  description: "A scanned and filed document record handled by the document-handling robot during agency transactions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordTitle: str(),
    scanStatus: str(),
    filedAt: ts(),
    pageCount: int(),
    isSensitive: bool(),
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
  description: "A policy rule enforced by the Business Services Governor to gate actor-proposed actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    riskLevel: str(),
    requiresHumanSignoff: bool(),
    thresholdValue: dbl(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorProposal = defineObject({
  apiName: "ActorProposal",
  displayName: "Actor Proposal",
  pluralDisplayName: "Actor Proposals",
  description: "An action proposed by the autonomous actor for governor review before execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    proposedAt: ts(),
    status: str(),
    confidenceScore: dbl(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransactionLedger = defineObject({
  apiName: "TransactionLedger",
  displayName: "Transaction Ledger",
  pluralDisplayName: "Transaction Ledgers",
  description: "An immutable audit ledger recording all agency transactions for accountability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionType: str(),
    amount: dbl(),
    recordedAt: ts(),
    isVerified: bool(),
    ledgerSequence: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotTask = defineObject({
  apiName: "RobotTask",
  displayName: "Robot Task",
  pluralDisplayName: "Robot Tasks",
  description: "A discrete task assigned to the document-handling robot for physical domain work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskType: str(),
    assignedAt: ts(),
    completedAt: ts(),
    errorCount: int(),
    isAutonomous: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPracticeHasDocumentRecords = defineLink({
  apiName: "practiceHasDocumentRecords",
  one: {
    object: objAgencyPractice,
    metadata: {
      apiName: "documentRecords",
      displayName: "documentRecords",
      pluralDisplayName: "documentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentRecord,
    metadata: {
      apiName: "practice",
      displayName: "practice",
      pluralDisplayName: "practice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPracticeHasGovernorPolicies = defineLink({
  apiName: "practiceHasGovernorPolicies",
  one: {
    object: objAgencyPractice,
    metadata: {
      apiName: "governorPolicies",
      displayName: "governorPolicies",
      pluralDisplayName: "governorPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "practice",
      displayName: "practice",
      pluralDisplayName: "practice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorProposalGatedByPolicy = defineLink({
  apiName: "actorProposalGatedByPolicy",
  one: {
    object: objActorProposal,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentRecordLedgerEntry = defineLink({
  apiName: "documentRecordLedgerEntry",
  one: {
    object: objDocumentRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransactionLedger,
    metadata: {
      apiName: "documentRecord",
      displayName: "documentRecord",
      pluralDisplayName: "documentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotTaskProcessesRecord = defineLink({
  apiName: "robotTaskProcessesRecord",
  one: {
    object: objRobotTask,
    metadata: {
      apiName: "processedRecords",
      displayName: "processedRecords",
      pluralDisplayName: "processedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentRecord,
    metadata: {
      apiName: "robotTask",
      displayName: "robotTask",
      pluralDisplayName: "robotTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionScanDocumentRecord = defineCreateObjectAction({
  objectType: objDocumentRecord,
  apiName: "scan-document-record",
  displayName: "Scan Document Record",
  description: "Initiates a robot-driven scan of a document record, transitioning its scanStatus to in-progress.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordTitle: reqStr(),
    scanStatus: reqStr(),
    filedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileDocumentRecord = defineCreateObjectAction({
  objectType: objDocumentRecord,
  apiName: "file-document-record",
  displayName: "File Document Record",
  description: "Files a completed document record into the agency archive, setting filedAt and marking scanStatus as completed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordTitle: reqStr(),
    scanStatus: reqStr(),
    filedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveActorProposal = defineCreateObjectAction({
  objectType: objActorProposal,
  apiName: "approve-actor-proposal",
  displayName: "Approve Actor Proposal",
  description: "Human sign-off approving a pending actor proposal, transitioning its status to approved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalType: reqStr(),
    proposedAt: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordLedgerTransaction = defineCreateObjectAction({
  objectType: objTransactionLedger,
  apiName: "record-ledger-transaction",
  displayName: "Record Ledger Transaction",
  description: "Appends a new immutable entry to the transaction ledger with verified status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionType: reqStr(),
    amount: reqDbl(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignRobotTask = defineCreateObjectAction({
  objectType: objRobotTask,
  apiName: "assign-robot-task",
  displayName: "Assign Robot Task",
  description: "Assigns a new task to the document-handling robot and sets assignedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskType: reqStr(),
    assignedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
