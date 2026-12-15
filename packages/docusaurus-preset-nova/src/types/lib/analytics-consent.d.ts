import type { Runner as LibAnalyticsClarity } from '../../lib/analytics-clarity.js';
import type { Runner as LibAnalyticsGoogleAnalytics } from '../../lib/analytics-google-analytics.js';
import type { Runner as LibAnalyticsMetaPixel } from '../../lib/analytics-meta-pixel.js';
import type {
  Shared_AnalyticsConsentEntry,
  Shared_AnalyticsConsentTracker,
} from '../shared.d.ts';

/**
 * Lib - Analytics Consent.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsConsent_Browser = Window;

export type Lib_AnalyticsConsent_Entries = Shared_AnalyticsConsentEntry[];

export type Lib_AnalyticsConsent_Connected = boolean;

export type Lib_AnalyticsConsent_Settled = boolean;

/**
 * Lib - Analytics Consent - Connect.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsConsent_Runner_Connect_Returns = boolean;

/**
 * Lib - Analytics Consent - Constructor.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsConsent_Runner_Constructor_Browser = Window;

export type Lib_AnalyticsConsent_Runner_Constructor_OptionsTrackers = Shared_AnalyticsConsentTracker[];

export type Lib_AnalyticsConsent_Runner_Constructor_Options = {
  trackers: Lib_AnalyticsConsent_Runner_Constructor_OptionsTrackers;
};

/**
 * Lib - Analytics Consent - Create Tracker.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsConsent_Runner_CreateTracker_Tracker = Shared_AnalyticsConsentTracker;

export type Lib_AnalyticsConsent_Runner_CreateTracker_Returns = LibAnalyticsGoogleAnalytics | LibAnalyticsMetaPixel | LibAnalyticsClarity;

/**
 * Lib - Analytics Consent - Granted.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsConsent_Runner_Granted_Tag = string;

export type Lib_AnalyticsConsent_Runner_Granted_Returns = boolean;

/**
 * Lib - Analytics Consent - Mount.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsConsent_Runner_Mount_Returns = undefined;

/**
 * Lib - Analytics Consent - Mount - DOM Content Loaded.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsConsent_Runner_Mount_DOMContentLoaded_Returns = undefined;

/**
 * Lib - Analytics Consent - Mount - Load.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsConsent_Runner_Mount_Load_Returns = undefined;

/**
 * Lib - Analytics Consent - Start.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsConsent_Runner_Start_Entry = Shared_AnalyticsConsentEntry;

export type Lib_AnalyticsConsent_Runner_Start_Returns = () => void;

export type Lib_AnalyticsConsent_Runner_Start_Generation = number;

/**
 * Lib - Analytics Consent - Stop.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsConsent_Runner_Stop_Entry = Shared_AnalyticsConsentEntry;

export type Lib_AnalyticsConsent_Runner_Stop_Returns = undefined;
