import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceObligation } from './ComplianceObligation.js';
import type { SanctionRecord } from './SanctionRecord.js';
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

export namespace MemberEnterprise {
  export type PropertyKeys =
    | 'complianceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'enterpriseId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isicCode'
    | 'legalName'
    | 'membershipTier'
    | 'registrationDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly obligations: ComplianceObligation.ObjectSet;
    readonly sanctions: SanctionRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComplianceScore'
     */
    readonly complianceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
    readonly enterpriseId: $PropType['string'];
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
     *   display name: 'IsicCode'
     */
    readonly isicCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegalName'
     */
    readonly legalName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MembershipTier'
     */
    readonly membershipTier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MemberEnterprise, MemberEnterprise.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemberEnterprise.Props = keyof MemberEnterprise.Props,
  > = $Osdk.Instance<MemberEnterprise, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemberEnterprise.Props = keyof MemberEnterprise.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MemberEnterprise extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MemberEnterprise';
  primaryKeyApiName: 'enterpriseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MemberEnterprise.ObjectSet;
    props: MemberEnterprise.Props;
    linksType: MemberEnterprise.Links;
    strictProps: MemberEnterprise.StrictProps;
    requiredProps: 'enterpriseId';
    apiName: 'MemberEnterprise';
    description: 'A business entity registered as a member of FEB/VBO.';
    displayName: 'Member Enterprise';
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
      obligations: $ObjectMetadata.Link<ComplianceObligation, true>;
      sanctions: $ObjectMetadata.Link<SanctionRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'enterpriseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComplianceScore'
       */
      complianceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      enterpriseId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsicCode'
       */
      isicCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegalName'
       */
      legalName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MembershipTier'
       */
      membershipTier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.MemberEnterprise';
    status: 'ACTIVE';
    titleProperty: 'enterpriseId';
    type: 'object';
    visibility: undefined;
  };
}

export const MemberEnterprise = {
  type: 'object',
  apiName: 'MemberEnterprise',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'enterpriseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MemberEnterprise',
  },
} satisfies MemberEnterprise & { internalDoNotUseMetadata: { rid: string } } as MemberEnterprise;
