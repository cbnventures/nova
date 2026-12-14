import {
  cloudflareEnvelopeSchema,
  cloudflareWorkerDomainsSchema,
  cloudflareZonesSchema,
} from './schema.js';

import type {
  Lib_Cloudflare_ApiBase,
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
  Lib_Cloudflare_Runner_FindZone_Response,
  Lib_Cloudflare_Runner_FindZone_Returns,
  Lib_Cloudflare_Runner_FindZone_Token,
  Lib_Cloudflare_Runner_FindZone_Zones,
  Lib_Cloudflare_Runner_HasPermission_Data,
  Lib_Cloudflare_Runner_HasPermission_Envelope,
  Lib_Cloudflare_Runner_HasPermission_Path,
  Lib_Cloudflare_Runner_HasPermission_Response,
  Lib_Cloudflare_Runner_HasPermission_Returns,
  Lib_Cloudflare_Runner_HasPermission_Token,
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
  Lib_Cloudflare_Runner_VerifyToken_Data,
  Lib_Cloudflare_Runner_VerifyToken_Envelope,
  Lib_Cloudflare_Runner_VerifyToken_Response,
  Lib_Cloudflare_Runner_VerifyToken_Returns,
  Lib_Cloudflare_Runner_VerifyToken_Token,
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
   * Calls the Cloudflare token verification endpoint to confirm the provided
   * API token is active before attempting deployment steps.
   *
   * @param {Lib_Cloudflare_Runner_VerifyToken_Token} token - Token.
   *
   * @returns {Lib_Cloudflare_Runner_VerifyToken_Returns}
   *
   * @since 0.0.0
   */
  public static async verifyToken(token: Lib_Cloudflare_Runner_VerifyToken_Token): Lib_Cloudflare_Runner_VerifyToken_Returns {
    const response: Lib_Cloudflare_Runner_VerifyToken_Response = await fetch(`${CLOUDFLARE_API_BASE}/user/tokens/verify`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response['ok'] === false) {
      return false;
    }

    const data: Lib_Cloudflare_Runner_VerifyToken_Data = await response.json();
    const envelope: Lib_Cloudflare_Runner_VerifyToken_Envelope = cloudflareEnvelopeSchema.parse(data);

    return envelope['success'] === true;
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
    const response: Lib_Cloudflare_Runner_FindZone_Response = await fetch(`${CLOUDFLARE_API_BASE}/zones?name=${encodeURIComponent(name)}`, {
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

    const zones: Lib_Cloudflare_Runner_FindZone_Zones = cloudflareZonesSchema.parse(envelope['result']);
    const firstZone: Lib_Cloudflare_Runner_FindZone_FirstZone = zones[0];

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
   * Cloudflare - Find Missing Permissions.
   *
   * Probes the Cloudflare permission scopes required for Worker deployment
   * and returns human-readable labels for every missing permission.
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
    const messages: Lib_Cloudflare_Runner_DescribeErrors_Messages = envelope['errors'].map((entry) => entry['message']);

    return (messages.length > 0) ? messages.join('; ') : 'Unknown Cloudflare API error.';
  }
}
