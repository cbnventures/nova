import type { Shared_AnalyticsConsentTracker } from '../shared.d.ts';

/**
 * Lib - Analytics Consent Module - Generate Analytics Consent Client Module.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_OptionsRuntimePath = string;

export type Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_OptionsTrackers = Shared_AnalyticsConsentTracker[];

export type Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_Options = {
  runtimePath: Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_OptionsRuntimePath;
  trackers: Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_OptionsTrackers;
};

export type Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_Returns = string;

export type Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_SerializedOptions = string;

export type Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_SerializedRuntimePath = string;

export type Lib_AnalyticsConsentModule_GenerateAnalyticsConsentClientModule_Lines = string[];
