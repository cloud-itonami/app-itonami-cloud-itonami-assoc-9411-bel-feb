import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MemberEnterprise } from './MemberEnterprise.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SanctionRecord {
  export type PropertyKeys =
    | 'appealable'
    | 'createdAt'
    | 'durationDays'
    | 'egressPermitted'
    | 'enterpriseId'
    | 'executionMode'
    | 'governanceStatus'
    | 'imposedDate'
    | 'resolutionStatus'
    | 'sanctionId'
    | 'sanctionType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sanctionedEnterprise: $SingleLinkAccessor<MemberEnterprise>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Appealable'
     */
    readonly appealable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationDays'
     */
    readonly durationDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnterpriseId'
     */
    readonly enterpriseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ImposedDate'
     */
    readonly imposedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolutionStatus'
     */
    readonly resolutionStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SanctionId'
     */
    readonly sanctionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SanctionType'
     */
    readonly sanctionType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SanctionRecord, SanctionRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SanctionRecord.Props = keyof SanctionRecord.Props,
  > = $Osdk.Instance<SanctionRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SanctionRecord.Props = keyof SanctionRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SanctionRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SanctionRecord';
  primaryKeyApiName: 'sanctionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SanctionRecord.ObjectSet;
    props: SanctionRecord.Props;
    linksType: SanctionRecord.Links;
    strictProps: SanctionRecord.StrictProps;
    requiredProps: 'sanctionId';
    apiName: 'SanctionRecord';
    description: 'A record of a sanction or disciplinary measure applied to a member enterprise.';
    displayName: 'Sanction Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      sanctionedEnterprise: $ObjectMetadata.Link<MemberEnterprise, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sanctionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Appealable'
       */
      appealable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationDays'
       */
      durationDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnterpriseId'
       */
      enterpriseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ImposedDate'
       */
      imposedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolutionStatus'
       */
      resolutionStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SanctionId'
       */
      sanctionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SanctionType'
       */
      sanctionType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SanctionRecord';
    status: 'ACTIVE';
    titleProperty: 'sanctionId';
    type: 'object';
    visibility: undefined;
  };
}

export const SanctionRecord = {
  type: 'object',
  apiName: 'SanctionRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sanctionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SanctionRecord',
  },
} satisfies SanctionRecord & { internalDoNotUseMetadata: { rid: string } } as SanctionRecord;
