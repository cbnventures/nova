import type {
  Lib_Schema_CloudflareEnvelope,
  Lib_Schema_CloudflareWorkerDomain,
  Lib_Schema_CloudflareZone,
} from './schema.d.ts';

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_ApiBase = string;

export type Lib_Cloudflare_ZoneInfo = {
  zoneId: string;
  accountId: string;
  zoneName: string;
};

export type Lib_Cloudflare_WorkerDomain = {
  hostname: string;
  workerName: string;
};

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_Runner_VerifyToken_Token = string;

export type Lib_Cloudflare_Runner_VerifyToken_Response = Response;

export type Lib_Cloudflare_Runner_VerifyToken_Data = unknown;

export type Lib_Cloudflare_Runner_VerifyToken_Envelope = Lib_Schema_CloudflareEnvelope;

export type Lib_Cloudflare_Runner_VerifyToken_Returns = Promise<boolean>;

/**
 * Cloudflare.
 *
 * @since 0.0.0
 */
export type Lib_Cloudflare_Runner_FindZone_Token = string;

export type Lib_Cloudflare_Runner_FindZone_Name = string;

export type Lib_Cloudflare_Runner_FindZone_Response = Response;

export type Lib_Cloudflare_Runner_FindZone_Data = unknown;

export type Lib_Cloudflare_Runner_FindZone_Envelope = Lib_Schema_CloudflareEnvelope;

export type Lib_Cloudflare_Runner_FindZone_Zones = Lib_Schema_CloudflareZone[];

export type Lib_Cloudflare_Runner_FindZone_FirstZone = Lib_Schema_CloudflareZone | undefined;

export type Lib_Cloudflare_Runner_FindZone_Returns = Promise<Lib_Cloudflare_ZoneInfo | undefined>;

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
