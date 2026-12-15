import type {
  Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_Lines,
  Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_Options,
  Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_Returns,
  Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_SerializedOptions,
  Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_SerializedRuntimePath,
} from '../types/lib/analytics-consent-module.d.ts';

/**
 * Lib - Analytics Consent Module - Generate Analytics Consent Client Module.
 *
 * Builds the client module that hands the configured trackers to CookieGate,
 * so no tracker code sits in `<head>`.
 *
 * @param {Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_Options} options - Options.
 *
 * @returns {Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_Returns}
 *
 * @since 0.65.0
 */
export function generateAnalyticsConsentClientModule(options: Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_Options): Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_Returns {
  const serializedOptions: Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_SerializedOptions = JSON.stringify({ trackers: options['trackers'] }).replaceAll('<', '\\u003c');
  const serializedRuntimePath: Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_SerializedRuntimePath = JSON.stringify(options['runtimePath']);
  const lines: Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_Lines = [
    `import { Runner as LibAnalyticsConsent } from ${serializedRuntimePath};`,
    '',
    `const runner = (typeof window !== 'undefined') ? new LibAnalyticsConsent(window, ${serializedOptions}) : undefined;`,
    '',
    'if (runner !== undefined) {',
    '  runner.mount();',
    '}',
    '',
  ];

  return lines.join('\n');
}
