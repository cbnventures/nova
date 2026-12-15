import {
  cloudflareAccountsSchema,
  cloudflareEnvelopeSchema,
  cloudflareTokenVerifySchema,
  cloudflareWorkerDomainsSchema,
  cloudflareWorkersSubdomainSchema,
  cloudflareZonesSchema,
} from './schema.js';
import { removeControlCharacters } from './text.js';

import type {
  Lib_Cloudflare_AccountsMaxPages,
  Lib_Cloudflare_AccountsPageSize,
  Lib_Cloudflare_ApiBase,
  Lib_Cloudflare_Runner_CollectAccounts_Accounts,
  Lib_Cloudflare_Runner_CollectAccounts_HasMore,
  Lib_Cloudflare_Runner_CollectAccounts_Page,
  Lib_Cloudflare_Runner_CollectAccounts_PageAccounts,
  Lib_Cloudflare_Runner_CollectAccounts_Parsed,
  Lib_Cloudflare_Runner_CollectAccounts_Path,
  Lib_Cloudflare_Runner_CollectAccounts_ResultInfo,
  Lib_Cloudflare_Runner_CollectAccounts_Returns,
  Lib_Cloudflare_Runner_CollectAccounts_Sent,
  Lib_Cloudflare_Runner_CollectAccounts_Token,
  Lib_Cloudflare_Runner_CollectAccounts_TotalPages,
  Lib_Cloudflare_Runner_DescribeErrors_Envelope,
  Lib_Cloudflare_Runner_DescribeErrors_Messages,
  Lib_Cloudflare_Runner_DescribeErrors_Returns,
  Lib_Cloudflare_Runner_FindMissingPermissions_AccountId,
  Lib_Cloudflare_Runner_FindMissingPermissions_HasWorkersRoutes,
  Lib_Cloudflare_Runner_FindMissingPermissions_HasWorkersScripts,
  Lib_Cloudflare_Runner_FindMissingPermissions_Missing,
  Lib_Cloudflare_Runner_FindMissingPermissions_Returns,
  Lib_Cloudflare_Runner_FindMissingPermissions_Token,
  Lib_Cloudflare_Runner_FindMissingPermissions_ZoneId,
  Lib_Cloudflare_Runner_FindZone_Data,
  Lib_Cloudflare_Runner_FindZone_Envelope,
  Lib_Cloudflare_Runner_FindZone_FirstZone,
  Lib_Cloudflare_Runner_FindZone_Name,
  Lib_Cloudflare_Runner_FindZone_Parsed,
  Lib_Cloudflare_Runner_FindZone_Path,
  Lib_Cloudflare_Runner_FindZone_Response,
  Lib_Cloudflare_Runner_FindZone_Returns,
  Lib_Cloudflare_Runner_FindZone_Token,
  Lib_Cloudflare_Runner_GetWorkersSubdomain_AccountId,
  Lib_Cloudflare_Runner_GetWorkersSubdomain_NotRegistered,
  Lib_Cloudflare_Runner_GetWorkersSubdomain_Parsed,
  Lib_Cloudflare_Runner_GetWorkersSubdomain_Path,
  Lib_Cloudflare_Runner_GetWorkersSubdomain_Returns,
  Lib_Cloudflare_Runner_GetWorkersSubdomain_Sent,
  Lib_Cloudflare_Runner_GetWorkersSubdomain_Token,
  Lib_Cloudflare_Runner_HasPermission_Data,
  Lib_Cloudflare_Runner_HasPermission_Envelope,
  Lib_Cloudflare_Runner_HasPermission_Path,
  Lib_Cloudflare_Runner_HasPermission_Response,
  Lib_Cloudflare_Runner_HasPermission_Returns,
  Lib_Cloudflare_Runner_HasPermission_Token,
  Lib_Cloudflare_Runner_IsTokenActive_Data,
  Lib_Cloudflare_Runner_IsTokenActive_Envelope,
  Lib_Cloudflare_Runner_IsTokenActive_Parsed,
  Lib_Cloudflare_Runner_IsTokenActive_Path,
  Lib_Cloudflare_Runner_IsTokenActive_Response,
  Lib_Cloudflare_Runner_IsTokenActive_Returns,
  Lib_Cloudflare_Runner_IsTokenActive_Token,
  Lib_Cloudflare_Runner_ListAccounts_Listed,
  Lib_Cloudflare_Runner_ListAccounts_Returns,
  Lib_Cloudflare_Runner_ListAccounts_Token,
  Lib_Cloudflare_Runner_ListWorkerDomains_AccountId,
  Lib_Cloudflare_Runner_ListWorkerDomains_Domains,
  Lib_Cloudflare_Runner_ListWorkerDomains_Path,
  Lib_Cloudflare_Runner_ListWorkerDomains_Returns,
  Lib_Cloudflare_Runner_ListWorkerDomains_Sent,
  Lib_Cloudflare_Runner_ListWorkerDomains_Token,
  Lib_Cloudflare_Runner_ListWorkerDomains_ZoneId,
  Lib_Cloudflare_Runner_Send_Body,
  Lib_Cloudflare_Runner_Send_Envelope,
  Lib_Cloudflare_Runner_Send_Headers,
  Lib_Cloudflare_Runner_Send_Method,
  Lib_Cloudflare_Runner_Send_Path,
  Lib_Cloudflare_Runner_Send_Response,
  Lib_Cloudflare_Runner_Send_ResponseData,
  Lib_Cloudflare_Runner_Send_Returns,
  Lib_Cloudflare_Runner_Send_Token,
  Lib_Cloudflare_Runner_VerifyToken_Listed,
  Lib_Cloudflare_Runner_VerifyToken_Returns,
  Lib_Cloudflare_Runner_VerifyToken_Token,
  Lib_Cloudflare_WorkersSubdomainMissingCode,
} from '../types/lib/cloudflare.d.ts';

/**
 * Cloudflare - API Base.
 *
 * Base URL for the Cloudflare REST v4 API used for token verification, zone
 * lookups, permission probes, and Worker custom domain discovery.
 *
 * @since 0.0.0
 */
const CLOUDFLARE_API_BASE: Lib_Cloudflare_ApiBase = 'https://api.cloudflare.com/client/v4';

/**
 * Cloudflare - Accounts Page Size.
 *
 * Number of accounts requested per GET /accounts page. A full page means
 * another page may follow.
 *
 * @since 0.0.0
 */
const CLOUDFLARE_ACCOUNTS_PAGE_SIZE: Lib_Cloudflare_AccountsPageSize = 50;

/**
 * Cloudflare - Accounts Max Pages.
 *
 * Most GET /accounts pages to read before giving up, so a list that never ends
 * can't keep the CLI looping.
 *
 * @since 0.0.0
 */
const CLOUDFLARE_ACCOUNTS_MAX_PAGES: Lib_Cloudflare_AccountsMaxPages = 100;

/**
 * Cloudflare - Workers Subdomain Missing Code.
 *
 * Cloudflare error code returned when an account has not registered a
 * workers.dev subdomain yet.
 *
 * @since 0.0.0
 */
const CLOUDFLARE_WORKERS_SUBDOMAIN_MISSING_CODE: Lib_Cloudflare_WorkersSubdomainMissingCode = 10007;

/**
 * Cloudflare.
 *
 * Project-owned adapter around the Cloudflare REST v4 API. Keeps endpoints,
 * auth headers, and Zod response validation isolated behind one module.
 *
 * @since 0.0.0
 */
export class Runner {
  /**
   * Cloudflare - Verify Token.
   *
   * Confirms the API token is active before deploying. User tokens verify at
   * /user/tokens/verify; account tokens only verify under an account they own.
   *
   * @param {Lib_Cloudflare_Runner_VerifyToken_Token} token - Token.
   *
   * @returns {Lib_Cloudflare_Runner_VerifyToken_Returns}
   *
   * @since 0.0.0
   */
  public static async verifyToken(token: Lib_Cloudflare_Runner_VerifyToken_Token): Lib_Cloudflare_Runner_VerifyToken_Returns {
    if (await Runner.isTokenActive(token, '/user/tokens/verify') === true) {
      return true;
    }

    const listed: Lib_Cloudflare_Runner_VerifyToken_Listed = await Runner.collectAccounts(token);

    if (listed['refused'] === true) {
      return false;
    }

    for (const account of listed['accounts']) {
      if (await Runner.isTokenActive(token, `/accounts/${encodeURIComponent(account['id'])}/tokens/verify`) === true) {
        return true;
      }
    }

    return false;
  }

  /**
   * Cloudflare - Find Zone.
   *
   * Looks up a Cloudflare zone by exact domain name and returns its zone ID,
   * account ID, and canonical name, or undefined if not found or inaccessible.
   *
   * @param {Lib_Cloudflare_Runner_FindZone_Token} token - Token.
   * @param {Lib_Cloudflare_Runner_FindZone_Name}  name  - Name.
   *
   * @returns {Lib_Cloudflare_Runner_FindZone_Returns}
   *
   * @since 0.0.0
   */
  public static async findZone(
    token: Lib_Cloudflare_Runner_FindZone_Token,
    name: Lib_Cloudflare_Runner_FindZone_Name,
  ): Lib_Cloudflare_Runner_FindZone_Returns {
    const path: Lib_Cloudflare_Runner_FindZone_Path = `/zones?name=${encodeURIComponent(name)}`;
    const response: Lib_Cloudflare_Runner_FindZone_Response = await fetch(`${CLOUDFLARE_API_BASE}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response['ok'] === false) {
      return undefined;
    }

    const data: Lib_Cloudflare_Runner_FindZone_Data = await response.json();
    const envelope: Lib_Cloudflare_Runner_FindZone_Envelope = cloudflareEnvelopeSchema.parse(data);

    if (envelope['success'] === false) {
      return undefined;
    }

    const parsed: Lib_Cloudflare_Runner_FindZone_Parsed = cloudflareZonesSchema.safeParse(envelope['result']);

    if (parsed['success'] === false) {
      throw new Error(`Cloudflare API GET ${path} returned a zone list that could not be read.`);
    }

    const firstZone: Lib_Cloudflare_Runner_FindZone_FirstZone = parsed['data'][0];

    if (firstZone === undefined) {
      return undefined;
    }

    return {
      zoneId: firstZone['id'],
      accountId: firstZone['account']['id'],
      zoneName: firstZone['name'],
    };
  }

  /**
   * Cloudflare - List Accounts.
   *
   * Lists every Cloudflare account the token can reach, page by page. Deploy
   * uses it to find the account when no custom domain zone names one.
   *
   * @param {Lib_Cloudflare_Runner_ListAccounts_Token} token - Token.
   *
   * @returns {Lib_Cloudflare_Runner_ListAccounts_Returns}
   *
   * @since 0.0.0
   */
  public static async listAccounts(token: Lib_Cloudflare_Runner_ListAccounts_Token): Lib_Cloudflare_Runner_ListAccounts_Returns {
    const listed: Lib_Cloudflare_Runner_ListAccounts_Listed = await Runner.collectAccounts(token);

    if (listed['refused'] === true) {
      throw new Error(`Cloudflare API GET ${listed['path']} failed: ${Runner.describeErrors(listed['envelope'])}`);
    }

    return listed['accounts'];
  }

  /**
   * Cloudflare - Get Workers Subdomain.
   *
   * Reads the account's workers.dev subdomain, the "<subdomain>" part of
   * <worker>.<subdomain>.workers.dev. Returns undefined when none is registered.
   *
   * @param {Lib_Cloudflare_Runner_GetWorkersSubdomain_Token}     token     - Token.
   * @param {Lib_Cloudflare_Runner_GetWorkersSubdomain_AccountId} accountId - Account id.
   *
   * @returns {Lib_Cloudflare_Runner_GetWorkersSubdomain_Returns}
   *
   * @since 0.0.0
   */
  public static async getWorkersSubdomain(
    token: Lib_Cloudflare_Runner_GetWorkersSubdomain_Token,
    accountId: Lib_Cloudflare_Runner_GetWorkersSubdomain_AccountId,
  ): Lib_Cloudflare_Runner_GetWorkersSubdomain_Returns {
    const path: Lib_Cloudflare_Runner_GetWorkersSubdomain_Path = `/accounts/${encodeURIComponent(accountId)}/workers/subdomain`;
    const sent: Lib_Cloudflare_Runner_GetWorkersSubdomain_Sent = await Runner.send(token, 'GET', path, undefined);

    if (sent['envelope']['success'] === false) {
      const notRegistered: Lib_Cloudflare_Runner_GetWorkersSubdomain_NotRegistered = sent['status'] === 404
        || sent['envelope']['errors'].some((entry) => entry['code'] === CLOUDFLARE_WORKERS_SUBDOMAIN_MISSING_CODE);

      if (notRegistered === true) {
        return undefined;
      }

      throw new Error(`Cloudflare API GET ${path} failed: ${Runner.describeErrors(sent['envelope'])}`);
    }

    const parsed: Lib_Cloudflare_Runner_GetWorkersSubdomain_Parsed = cloudflareWorkersSubdomainSchema.safeParse(sent['envelope']['result']);

    if (parsed['success'] === false) {
      throw new Error(`Cloudflare API GET ${path} returned a workers.dev subdomain that could not be read.`);
    }

    return parsed['data']['subdomain'];
  }

  /**
   * Cloudflare - Find Missing Permissions.
   *
   * Sends a read request for each permission deploying needs and returns the
   * label of each one that fails. A token with Read but not Edit passes here.
   *
   * @param {Lib_Cloudflare_Runner_FindMissingPermissions_Token}     token     - Token.
   * @param {Lib_Cloudflare_Runner_FindMissingPermissions_ZoneId}    zoneId    - Zone id.
   * @param {Lib_Cloudflare_Runner_FindMissingPermissions_AccountId} accountId - Account id.
   *
   * @returns {Lib_Cloudflare_Runner_FindMissingPermissions_Returns}
   *
   * @since 0.0.0
   */
  public static async findMissingPermissions(
    token: Lib_Cloudflare_Runner_FindMissingPermissions_Token,
    zoneId: Lib_Cloudflare_Runner_FindMissingPermissions_ZoneId,
    accountId: Lib_Cloudflare_Runner_FindMissingPermissions_AccountId,
  ): Lib_Cloudflare_Runner_FindMissingPermissions_Returns {
    const encodedAccountId: Lib_Cloudflare_Runner_FindMissingPermissions_AccountId = encodeURIComponent(accountId);
    const hasWorkersScripts: Lib_Cloudflare_Runner_FindMissingPermissions_HasWorkersScripts = await Runner.hasPermission(token, `/accounts/${encodedAccountId}/workers/scripts`);
    const hasWorkersRoutes: Lib_Cloudflare_Runner_FindMissingPermissions_HasWorkersRoutes = (zoneId !== undefined) ? await Runner.hasPermission(token, `/zones/${encodeURIComponent(zoneId)}/workers/routes`) : true;
    const missing: Lib_Cloudflare_Runner_FindMissingPermissions_Missing = [];

    if (hasWorkersScripts === false) {
      missing.push('Account > Workers Scripts > Edit');
    }

    if (hasWorkersRoutes === false) {
      missing.push('Zone > Workers Routes > Edit');
    }

    return missing;
  }

  /**
   * Cloudflare - List Worker Domains.
   *
   * Lists custom domains attached to Workers within the specified zone so
   * deployment flows can verify hostname bindings.
   *
   * @param {Lib_Cloudflare_Runner_ListWorkerDomains_Token}     token     - Token.
   * @param {Lib_Cloudflare_Runner_ListWorkerDomains_AccountId} accountId - Account id.
   * @param {Lib_Cloudflare_Runner_ListWorkerDomains_ZoneId}    zoneId    - Zone id.
   *
   * @returns {Lib_Cloudflare_Runner_ListWorkerDomains_Returns}
   *
   * @since 0.0.0
   */
  public static async listWorkerDomains(
    token: Lib_Cloudflare_Runner_ListWorkerDomains_Token,
    accountId: Lib_Cloudflare_Runner_ListWorkerDomains_AccountId,
    zoneId: Lib_Cloudflare_Runner_ListWorkerDomains_ZoneId,
  ): Lib_Cloudflare_Runner_ListWorkerDomains_Returns {
    const path: Lib_Cloudflare_Runner_ListWorkerDomains_Path = `/accounts/${encodeURIComponent(accountId)}/workers/domains?zone_id=${encodeURIComponent(zoneId)}`;
    const sent: Lib_Cloudflare_Runner_ListWorkerDomains_Sent = await Runner.send(token, 'GET', path, undefined);

    if (sent['envelope']['success'] === false) {
      throw new Error(`Cloudflare API GET ${path} failed: ${Runner.describeErrors(sent['envelope'])}`);
    }

    const domains: Lib_Cloudflare_Runner_ListWorkerDomains_Domains = cloudflareWorkerDomainsSchema.parse(sent['envelope']['result']);

    return domains.map((domain) => ({
      hostname: domain['hostname'],
      workerName: domain['service'],
    }));
  }

  /**
   * Cloudflare - Collect Accounts.
   *
   * Reads every GET /accounts page. When Cloudflare refuses a page, returns the
   * refusal instead of throwing; network and response errors still throw.
   *
   * @param {Lib_Cloudflare_Runner_CollectAccounts_Token} token - Token.
   *
   * @private
   *
   * @returns {Lib_Cloudflare_Runner_CollectAccounts_Returns}
   *
   * @since 0.0.0
   */
  private static async collectAccounts(token: Lib_Cloudflare_Runner_CollectAccounts_Token): Lib_Cloudflare_Runner_CollectAccounts_Returns {
    const accounts: Lib_Cloudflare_Runner_CollectAccounts_Accounts = [];
    let page: Lib_Cloudflare_Runner_CollectAccounts_Page = 1;
    let hasMore: Lib_Cloudflare_Runner_CollectAccounts_HasMore = true;

    while (hasMore === true) {
      if (page > CLOUDFLARE_ACCOUNTS_MAX_PAGES) {
        throw new Error(`Stopped listing Cloudflare accounts after ${String(CLOUDFLARE_ACCOUNTS_MAX_PAGES)} pages because the list did not end.`);
      }

      const path: Lib_Cloudflare_Runner_CollectAccounts_Path = `/accounts?page=${String(page)}&per_page=${String(CLOUDFLARE_ACCOUNTS_PAGE_SIZE)}`;
      const sent: Lib_Cloudflare_Runner_CollectAccounts_Sent = await Runner.send(token, 'GET', path, undefined);

      if (sent['envelope']['success'] === false) {
        return {
          refused: true,
          path,
          envelope: sent['envelope'],
        };
      }

      const parsed: Lib_Cloudflare_Runner_CollectAccounts_Parsed = cloudflareAccountsSchema.safeParse(sent['envelope']['result']);

      if (parsed['success'] === false) {
        throw new Error(`Cloudflare API GET ${path} returned an account list that could not be read.`);
      }

      const pageAccounts: Lib_Cloudflare_Runner_CollectAccounts_PageAccounts = parsed['data'];
      const resultInfo: Lib_Cloudflare_Runner_CollectAccounts_ResultInfo = sent['envelope']['result_info'];
      const totalPages: Lib_Cloudflare_Runner_CollectAccounts_TotalPages = (resultInfo !== undefined) ? resultInfo['total_pages'] : undefined;

      accounts.push(...pageAccounts.map((account) => ({
        id: account['id'],
        name: account['name'],
      })));

      hasMore = (totalPages !== undefined) ? page < totalPages : pageAccounts.length >= CLOUDFLARE_ACCOUNTS_PAGE_SIZE;
      page += 1;
    }

    return {
      refused: false,
      accounts,
    };
  }

  /**
   * Cloudflare - Has Permission.
   *
   * Issues a lightweight GET probe against one Cloudflare endpoint to confirm
   * whether the active token holds the required permission scope.
   *
   * @param {Lib_Cloudflare_Runner_HasPermission_Token} token - Token.
   * @param {Lib_Cloudflare_Runner_HasPermission_Path}  path  - Path.
   *
   * @private
   *
   * @returns {Lib_Cloudflare_Runner_HasPermission_Returns}
   *
   * @since 0.0.0
   */
  private static async hasPermission(
    token: Lib_Cloudflare_Runner_HasPermission_Token,
    path: Lib_Cloudflare_Runner_HasPermission_Path,
  ): Lib_Cloudflare_Runner_HasPermission_Returns {
    const response: Lib_Cloudflare_Runner_HasPermission_Response = await fetch(`${CLOUDFLARE_API_BASE}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response['ok'] === false) {
      return false;
    }

    const data: Lib_Cloudflare_Runner_HasPermission_Data = await response.json();
    const envelope: Lib_Cloudflare_Runner_HasPermission_Envelope = cloudflareEnvelopeSchema.parse(data);

    return envelope['success'] === true;
  }

  /**
   * Cloudflare - Is Token Active.
   *
   * Calls one Cloudflare token verify endpoint and returns true only when the
   * request succeeds and Cloudflare reports the token status as "active".
   *
   * @param {Lib_Cloudflare_Runner_IsTokenActive_Token} token - Token.
   * @param {Lib_Cloudflare_Runner_IsTokenActive_Path}  path  - Path.
   *
   * @private
   *
   * @returns {Lib_Cloudflare_Runner_IsTokenActive_Returns}
   *
   * @since 0.0.0
   */
  private static async isTokenActive(
    token: Lib_Cloudflare_Runner_IsTokenActive_Token,
    path: Lib_Cloudflare_Runner_IsTokenActive_Path,
  ): Lib_Cloudflare_Runner_IsTokenActive_Returns {
    const response: Lib_Cloudflare_Runner_IsTokenActive_Response = await fetch(`${CLOUDFLARE_API_BASE}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response['ok'] === false) {
      return false;
    }

    const data: Lib_Cloudflare_Runner_IsTokenActive_Data = await response.json();
    const envelope: Lib_Cloudflare_Runner_IsTokenActive_Envelope = cloudflareEnvelopeSchema.parse(data);

    if (envelope['success'] === false) {
      return false;
    }

    const parsed: Lib_Cloudflare_Runner_IsTokenActive_Parsed = cloudflareTokenVerifySchema.safeParse(envelope['result']);

    return parsed['success'] === true && parsed['data']['status'] === 'active';
  }

  /**
   * Cloudflare - Send.
   *
   * Executes one authenticated Cloudflare REST v4 call and parses the outer
   * response envelope via Zod before returning status and parsed data.
   *
   * @param {Lib_Cloudflare_Runner_Send_Token}  token  - Token.
   * @param {Lib_Cloudflare_Runner_Send_Method} method - Method.
   * @param {Lib_Cloudflare_Runner_Send_Path}   path   - Path.
   * @param {Lib_Cloudflare_Runner_Send_Body}   body   - Body.
   *
   * @private
   *
   * @returns {Lib_Cloudflare_Runner_Send_Returns}
   *
   * @since 0.0.0
   */
  private static async send(
    token: Lib_Cloudflare_Runner_Send_Token,
    method: Lib_Cloudflare_Runner_Send_Method,
    path: Lib_Cloudflare_Runner_Send_Path,
    body: Lib_Cloudflare_Runner_Send_Body,
  ): Lib_Cloudflare_Runner_Send_Returns {
    const headers: Lib_Cloudflare_Runner_Send_Headers = {
      Authorization: `Bearer ${token}`,
      ...((body !== undefined) ? { 'Content-Type': 'application/json' } : {}),
    };
    const response: Lib_Cloudflare_Runner_Send_Response = await fetch(`${CLOUDFLARE_API_BASE}${path}`, {
      method,
      headers,
      ...((body !== undefined) ? { body: JSON.stringify(body) } : {}),
    });
    const responseData: Lib_Cloudflare_Runner_Send_ResponseData = await response.json();
    const envelope: Lib_Cloudflare_Runner_Send_Envelope = cloudflareEnvelopeSchema.parse(responseData);

    return {
      status: response['status'],
      envelope,
    };
  }

  /**
   * Cloudflare - Describe Errors.
   *
   * Formats Cloudflare API error entries into a readable diagnostic string
   * without leaking tokens or internal transport details.
   *
   * @param {Lib_Cloudflare_Runner_DescribeErrors_Envelope} envelope - Envelope.
   *
   * @private
   *
   * @returns {Lib_Cloudflare_Runner_DescribeErrors_Returns}
   *
   * @since 0.0.0
   */
  private static describeErrors(envelope: Lib_Cloudflare_Runner_DescribeErrors_Envelope): Lib_Cloudflare_Runner_DescribeErrors_Returns {
    const messages: Lib_Cloudflare_Runner_DescribeErrors_Messages = envelope['errors'].map((entry) => removeControlCharacters(entry['message']));

    return (messages.length > 0) ? messages.join('; ') : 'Unknown Cloudflare API error.';
  }
}
