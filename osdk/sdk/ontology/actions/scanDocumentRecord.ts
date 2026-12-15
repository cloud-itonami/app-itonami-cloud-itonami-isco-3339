import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scanDocumentRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filedAt: {
      displayName: 'FiledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSensitive: {
      displayName: 'IsSensitive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pageCount: {
      displayName: 'PageCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    recordTitle: {
      displayName: 'RecordTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scanStatus: {
      displayName: 'ScanStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates a robot-driven scan of a document record, transitioning its scanStatus to in-progress.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSensitive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pageCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly recordTitle: ActionParam.PrimitiveType<'string'>;

    readonly scanStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a robot-driven scan of a document record, transitioning its scanStatus to in-progress.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scanDocumentRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scanDocumentRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a robot-driven scan of a document record, transitioning its scanStatus to in-progress.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} filedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSensitive]
 * @param {ActionParam.PrimitiveType<"integer">} [pageCount]
 * @param {ActionParam.PrimitiveType<"string">} recordTitle
 * @param {ActionParam.PrimitiveType<"string">} scanStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scanDocumentRecord extends ActionDefinition<scanDocumentRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scanDocumentRecord';
    description: 'Initiates a robot-driven scan of a document record, transitioning its scanStatus to in-progress.';
    displayName: 'Scan Document Record';
    modifiedEntities: {
      DocumentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: scanDocumentRecord.ParamsDefinition;
    rid: 'ri.action.scan-document-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'scan-document-record';

    signatures: scanDocumentRecord.Signatures;
  };
  apiName: 'scanDocumentRecord';
  type: 'action';
  unsanitizedApiName: 'scan-document-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const scanDocumentRecord: scanDocumentRecord = {
  apiName: 'scanDocumentRecord',
  type: 'action',
  unsanitizedApiName: 'scan-document-record',
  osdkMetadata: $osdkMetadata,
};
