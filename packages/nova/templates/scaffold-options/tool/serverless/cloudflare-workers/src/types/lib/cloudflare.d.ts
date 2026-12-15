import type {
  Lib_Schema_CloudflareAccount,
  Lib_Schema_CloudflareAccountsSchema,
  Lib_Schema_CloudflareEnvelope,
  Lib_Schema_CloudflareResultInfo,
  Lib_Schema_CloudflareTokenVerifySchema,
  Lib_Schema_CloudflareWorkerDomain,
  Lib_Schema_CloudflareWorkersSubdomainSchema,
  Lib_Schema_CloudflareZone,
  Lib_Schema_CloudflareZonesSchema,
} from './schema.d.ts';

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_ApiBase = string;

export type Lib_Cloudflare_AccountsPageSize = number;

export type Lib_Cloudflare_AccountsMaxPages = number;

export type Lib_Cloudflare_WorkersSubdomainMissingCode = number;

export type Lib_Cloudflare_Account = {
  id: string;
  name: string;
};

export type Lib_Cloudflare_ZoneInfo = {
  zoneId: string;
  accountId: string;
  zoneName: string;
};

export type Lib_Cloudflare_WorkerDomain = {
  hostname: string;
  workerName: string;
};

export type Lib_Cloudflare_ListedAccounts = {
  refused: false;
  accounts: Lib_Cloudflare_Account[];
} | {
  refused: true;
  path: string;
  envelope: Lib_Schema_CloudflareEnvelope;
};

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_Runner_VerifyToken_Token = string;

export type Lib_Cloudflare_Runner_VerifyToken_Listed = Lib_Cloudflare_ListedAccounts;

export type Lib_Cloudflare_Runner_VerifyToken_Returns = Promise<boolean>;

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_Runner_FindZone_Token = string;

export type Lib_Cloudflare_Runner_FindZone_Name = string;

export type Lib_Cloudflare_Runner_FindZone_Path = string;

export type Lib_Cloudflare_Runner_FindZone_Response = Response;

export type Lib_Cloudflare_Runner_FindZone_Data = unknown;

export type Lib_Cloudflare_Runner_FindZone_Envelope = Lib_Schema_CloudflareEnvelope;

export type Lib_Cloudflare_Runner_FindZone_Parsed = ReturnType<Lib_Schema_CloudflareZonesSchema['safeParse']>;

export type Lib_Cloudflare_Runner_FindZone_FirstZone = Lib_Schema_CloudflareZone | undefined;

export type Lib_Cloudflare_Runner_FindZone_Returns = Promise<Lib_Cloudflare_ZoneInfo | undefined>;

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_Runner_ListAccounts_Token = string;

export type Lib_Cloudflare_Runner_ListAccounts_Listed = Lib_Cloudflare_ListedAccounts;

export type Lib_Cloudflare_Runner_ListAccounts_Returns = Promise<Lib_Cloudflare_Account[]>;

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_Runner_GetWorkersSubdomain_Token = string;

export type Lib_Cloudflare_Runner_GetWorkersSubdomain_AccountId = string;

export type Lib_Cloudflare_Runner_GetWorkersSubdomain_Path = string;

export type Lib_Cloudflare_Runner_GetWorkersSubdomain_Sent = {
  status: number;
  envelope: Lib_Schema_CloudflareEnvelope;
};

export type Lib_Cloudflare_Runner_GetWorkersSubdomain_NotRegistered = boolean;

export type Lib_Cloudflare_Runner_GetWorkersSubdomain_Parsed = ReturnType<Lib_Schema_CloudflareWorkersSubdomainSchema['safeParse']>;

export type Lib_Cloudflare_Runner_GetWorkersSubdomain_Returns = Promise<string | undefined>;

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_Runner_FindMissingPermissions_Token = string;

export type Lib_Cloudflare_Runner_FindMissingPermissions_ZoneId = string | undefined;

export type Lib_Cloudflare_Runner_FindMissingPermissions_AccountId = string;

export type Lib_Cloudflare_Runner_FindMissingPermissions_HasWorkersScripts = boolean;

export type Lib_Cloudflare_Runner_FindMissingPermissions_HasWorkersRoutes = boolean;

export type Lib_Cloudflare_Runner_FindMissingPermissions_Missing = string[];

export type Lib_Cloudflare_Runner_FindMissingPermissions_Returns = Promise<string[]>;

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_Runner_ListWorkerDomains_Token = string;

export type Lib_Cloudflare_Runner_ListWorkerDomains_AccountId = string;

export type Lib_Cloudflare_Runner_ListWorkerDomains_ZoneId = string;

export type Lib_Cloudflare_Runner_ListWorkerDomains_Path = string;

export type Lib_Cloudflare_Runner_ListWorkerDomains_Sent = {
  status: number;
  envelope: Lib_Schema_CloudflareEnvelope;
};

export type Lib_Cloudflare_Runner_ListWorkerDomains_Domains = Lib_Schema_CloudflareWorkerDomain[];

export type Lib_Cloudflare_Runner_ListWorkerDomains_Returns = Promise<Lib_Cloudflare_WorkerDomain[]>;

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_Runner_CollectAccounts_Token = string;

export type Lib_Cloudflare_Runner_CollectAccounts_Accounts = Lib_Cloudflare_Account[];

export type Lib_Cloudflare_Runner_CollectAccounts_Page = number;

export type Lib_Cloudflare_Runner_CollectAccounts_HasMore = boolean;

export type Lib_Cloudflare_Runner_CollectAccounts_Path = string;

export type Lib_Cloudflare_Runner_CollectAccounts_Sent = {
  status: number;
  envelope: Lib_Schema_CloudflareEnvelope;
};

export type Lib_Cloudflare_Runner_CollectAccounts_Parsed = ReturnType<Lib_Schema_CloudflareAccountsSchema['safeParse']>;

export type Lib_Cloudflare_Runner_CollectAccounts_PageAccounts = Lib_Schema_CloudflareAccount[];

export type Lib_Cloudflare_Runner_CollectAccounts_ResultInfo = Lib_Schema_CloudflareResultInfo | undefined;

export type Lib_Cloudflare_Runner_CollectAccounts_TotalPages = number | undefined;

export type Lib_Cloudflare_Runner_CollectAccounts_Returns = Promise<Lib_Cloudflare_ListedAccounts>;

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_Runner_HasPermission_Token = string;

export type Lib_Cloudflare_Runner_HasPermission_Path = string;

export type Lib_Cloudflare_Runner_HasPermission_Response = Response;

export type Lib_Cloudflare_Runner_HasPermission_Data = unknown;

export type Lib_Cloudflare_Runner_HasPermission_Envelope = Lib_Schema_CloudflareEnvelope;

export type Lib_Cloudflare_Runner_HasPermission_Returns = Promise<boolean>;

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_Runner_IsTokenActive_Token = string;

export type Lib_Cloudflare_Runner_IsTokenActive_Path = string;

export type Lib_Cloudflare_Runner_IsTokenActive_Response = Response;

export type Lib_Cloudflare_Runner_IsTokenActive_Data = unknown;

export type Lib_Cloudflare_Runner_IsTokenActive_Envelope = Lib_Schema_CloudflareEnvelope;

export type Lib_Cloudflare_Runner_IsTokenActive_Parsed = ReturnType<Lib_Schema_CloudflareTokenVerifySchema['safeParse']>;

export type Lib_Cloudflare_Runner_IsTokenActive_Returns = Promise<boolean>;

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_Runner_Send_Token = string;

export type Lib_Cloudflare_Runner_Send_Method = 'DELETE' | 'GET' | 'PATCH' | 'POST' | 'PUT';

export type Lib_Cloudflare_Runner_Send_Path = string;

export type Lib_Cloudflare_Runner_Send_Body = Record<string, unknown> | undefined;

export type Lib_Cloudflare_Runner_Send_Headers = Record<string, string>;

export type Lib_Cloudflare_Runner_Send_Response = Response;

export type Lib_Cloudflare_Runner_Send_ResponseData = unknown;

export type Lib_Cloudflare_Runner_Send_Envelope = Lib_Schema_CloudflareEnvelope;

export type Lib_Cloudflare_Runner_Send_Returns = Promise<{
  status: number;
  envelope: Lib_Schema_CloudflareEnvelope;
}>;

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_Runner_DescribeErrors_Envelope = Lib_Schema_CloudflareEnvelope;

export type Lib_Cloudflare_Runner_DescribeErrors_Messages = string[];

export type Lib_Cloudflare_Runner_DescribeErrors_Returns = string;
