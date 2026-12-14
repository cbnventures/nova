import type { z } from 'zod';

/**
 * Schema.
 *
 * @since 0.0.0
 */
export type Lib_Schema_Settings = {
  worker_name: string;
  base_domain: string;
};

export type Lib_Schema_Config = {
  settings: Lib_Schema_Settings;
};

export type Lib_Schema_SettingsSchema = z.ZodObject<{
  worker_name: z.ZodString;
  base_domain: z.ZodDefault<z.ZodString>;
}>;

export type Lib_Schema_ConfigSchema = z.ZodObject<{
  settings: Lib_Schema_SettingsSchema;
}>;

export type Lib_Schema_CloudflareError = {
  message: string;
};

export type Lib_Schema_CloudflareEnvelope = {
  success: boolean;
  errors: Lib_Schema_CloudflareError[];
  result?: unknown;
};

export type Lib_Schema_CloudflareEnvelopeSchema = z.ZodObject<{
  success: z.ZodBoolean;
  errors: z.ZodDefault<z.ZodArray<z.ZodObject<{
    message: z.ZodString;
  }>>>;
  result: z.ZodOptional<z.ZodUnknown>;
}>;

export type Lib_Schema_CloudflareZone = {
  id: string;
  name: string;
  account: {
    id: string;
  };
};

export type Lib_Schema_CloudflareZonesSchema = z.ZodArray<z.ZodObject<{
  id: z.ZodString;
  name: z.ZodString;
  account: z.ZodObject<{
    id: z.ZodString;
  }>;
}>>;

export type Lib_Schema_CloudflareWorkerDomain = {
  hostname: string;
  service: string;
};

export type Lib_Schema_CloudflareWorkerDomainsSchema = z.ZodArray<z.ZodObject<{
  hostname: z.ZodString;
  service: z.ZodString;
}>>;

export type Lib_Schema_ParseConfig_Input = unknown;

export type Lib_Schema_ParseConfig_Returns = Lib_Schema_Config;

export type Lib_Schema_CreateDefaultConfig_Returns = Lib_Schema_Config;
