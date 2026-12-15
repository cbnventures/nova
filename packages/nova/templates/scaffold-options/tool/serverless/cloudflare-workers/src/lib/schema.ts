import { z } from 'zod';

import { cloudflareAccountIdPattern, cloudflareZoneIdPattern, dnsLabelPattern } from './regex.js';

import type {
  Lib_Schema_CloudflareAccountsSchema,
  Lib_Schema_CloudflareEnvelopeSchema,
  Lib_Schema_CloudflareTokenVerifySchema,
  Lib_Schema_CloudflareWorkerDomainsSchema,
  Lib_Schema_CloudflareWorkersSubdomainSchema,
  Lib_Schema_CloudflareZonesSchema,
  Lib_Schema_ConfigSchema,
  Lib_Schema_CreateDefaultConfig_Returns,
  Lib_Schema_ParseConfig_Input,
  Lib_Schema_ParseConfig_Returns,
  Lib_Schema_SettingsSchema,
} from '../types/lib/schema.d.ts';

/**
 * Schema - Settings Schema.
 *
 * Validates the Worker name and optional custom base domain configured in
 * config.json before generating wrangler.toml or deploying.
 *
 * @since 0.0.0
 */
const settingsSchema: Lib_Schema_SettingsSchema = z.object({
  worker_name: z.string().trim().min(1, 'settings.worker_name is required.'),
  base_domain: z.string().trim().default(''),
});

/**
 * Schema - Config Schema.
 *
 * Strict root schema for config.json so typos or unknown top-level keys are
 * caught during validation and generation.
 *
 * @since 0.0.0
 */
const configSchema: Lib_Schema_ConfigSchema = z.object({
  settings: settingsSchema,
}).strict();

/**
 * Schema - Cloudflare Envelope Schema.
 *
 * Validates the standard Cloudflare REST v4 response envelope before reading
 * result payloads or formatting API error diagnostics.
 *
 * @since 0.0.0
 */
const cloudflareEnvelopeSchema: Lib_Schema_CloudflareEnvelopeSchema = z.object({
  success: z.boolean(),
  errors: z.array(z.object({
    code: z.number().optional(),
    message: z.string(),
  })).default([]),
  result: z.unknown().optional(),
  result_info: z.object({
    total_pages: z.number().int().optional(),
  }).optional(),
});

/**
 * Schema - Cloudflare Accounts Schema.
 *
 * Validates one page of the account list returned by Cloudflare's GET
 * /accounts endpoint, used when no custom domain zone names the account.
 *
 * @since 0.0.0
 */
const cloudflareAccountsSchema: Lib_Schema_CloudflareAccountsSchema = z.array(z.object({
  id: z.string().regex(cloudflareAccountIdPattern),
  name: z.string(),
}));

/**
 * Schema - Cloudflare Workers Subdomain Schema.
 *
 * Validates the account subdomain returned by Cloudflare's GET
 * /accounts/{account_id}/workers/subdomain endpoint as one DNS label.
 *
 * @since 0.0.0
 */
const cloudflareWorkersSubdomainSchema: Lib_Schema_CloudflareWorkersSubdomainSchema = z.object({
  subdomain: z.string().regex(dnsLabelPattern),
});

/**
 * Schema - Cloudflare Zones Schema.
 *
 * Validates the zone list returned by Cloudflare's GET /zones endpoint.
 * Ensures zone and account identifiers are present before deployment checks.
 *
 * @since 0.0.0
 */
const cloudflareZonesSchema: Lib_Schema_CloudflareZonesSchema = z.array(z.object({
  id: z.string().regex(cloudflareZoneIdPattern),
  name: z.string(),
  account: z.object({
    id: z.string().regex(cloudflareAccountIdPattern),
  }),
}));

/**
 * Schema - Cloudflare Token Verify Schema.
 *
 * Validates the result of Cloudflare's GET /user/tokens/verify and
 * /accounts/{account_id}/tokens/verify endpoints, which report the token status.
 *
 * @since 0.0.0
 */
const cloudflareTokenVerifySchema: Lib_Schema_CloudflareTokenVerifySchema = z.object({
  status: z.string(),
});

/**
 * Schema - Cloudflare Worker Domains Schema.
 *
 * Validates custom domain bindings returned by Cloudflare's Workers domains
 * endpoint.
 *
 * @since 0.0.0
 */
const cloudflareWorkerDomainsSchema: Lib_Schema_CloudflareWorkerDomainsSchema = z.array(z.object({
  hostname: z.string(),
  service: z.string(),
}));

/**
 * Schema - Parse Config.
 *
 * Validates raw JSON input against the strict config schema and returns the
 * typed configuration object.
 *
 * @param {Lib_Schema_ParseConfig_Input} input - Input.
 *
 * @returns {Lib_Schema_ParseConfig_Returns}
 *
 * @since 0.0.0
 */
function parseConfig(input: Lib_Schema_ParseConfig_Input): Lib_Schema_ParseConfig_Returns {
  return configSchema.parse(input);
}

/**
 * Schema - Create Default Config.
 *
 * Returns a fresh starter config object for new XDG worker folders or
 * fallback initialization.
 *
 * @returns {Lib_Schema_CreateDefaultConfig_Returns}
 *
 * @since 0.0.0
 */
function createDefaultConfig(): Lib_Schema_CreateDefaultConfig_Returns {
  return {
    settings: {
      worker_name: '[__WORKSPACE_PACKAGE_NAME__]',
      base_domain: '',
    },
  };
}

export {
  cloudflareAccountsSchema,
  cloudflareEnvelopeSchema,
  cloudflareTokenVerifySchema,
  cloudflareWorkerDomainsSchema,
  cloudflareWorkersSubdomainSchema,
  cloudflareZonesSchema,
  configSchema,
  createDefaultConfig,
  parseConfig,
  settingsSchema,
};
