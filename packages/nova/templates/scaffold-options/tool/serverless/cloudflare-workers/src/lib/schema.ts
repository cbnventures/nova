import { z } from 'zod';

import type {
  Lib_Schema_CloudflareEnvelopeSchema,
  Lib_Schema_CloudflareWorkerDomainsSchema,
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
    message: z.string(),
  })).default([]),
  result: z.unknown().optional(),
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
  id: z.string(),
  name: z.string(),
  account: z.object({
    id: z.string(),
  }),
}));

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
  cloudflareEnvelopeSchema,
  cloudflareWorkerDomainsSchema,
  cloudflareZonesSchema,
  configSchema,
  createDefaultConfig,
  parseConfig,
  settingsSchema,
};
