import type { Shared_CookieGateApi } from '../shared.d.ts';

/**
 * Lib - Cookie Gate.
 *
 * @since 0.65.0
 */
export type Lib_CookieGate_CookieGateTagDefaultsKey = string;

export type Lib_CookieGate_CookieGateTagDefaults = {
  googleAnalytics: Lib_CookieGate_CookieGateTagDefaultsKey;
  metaPixel: Lib_CookieGate_CookieGateTagDefaultsKey;
  clarity: Lib_CookieGate_CookieGateTagDefaultsKey;
};

/**
 * Lib - Cookie Gate - Can Watch Cookie Gate Consent.
 *
 * @since 0.65.0
 */
export type Lib_CookieGate_CanWatchCookieGateConsent_Browser = Window;

export type Lib_CookieGate_CanWatchCookieGateConsent_Returns = boolean;

export type Lib_CookieGate_CanWatchCookieGateConsent_Api = Shared_CookieGateApi | undefined;

/**
 * Lib - Cookie Gate - Cookie Gate Api.
 *
 * @since 0.65.0
 */
export type Lib_CookieGate_CookieGateApi_Browser = Window;

export type Lib_CookieGate_CookieGateApi_Returns = Shared_CookieGateApi | undefined;

export type Lib_CookieGate_CookieGateApi_Api = Shared_CookieGateApi | null | undefined;

/**
 * Lib - Cookie Gate - Has Cookie Gate Consent.
 *
 * @since 0.65.0
 */
export type Lib_CookieGate_HasCookieGateConsent_Browser = Window;

export type Lib_CookieGate_HasCookieGateConsent_Tag = string;

export type Lib_CookieGate_HasCookieGateConsent_Returns = boolean;

export type Lib_CookieGate_HasCookieGateConsent_Api = Shared_CookieGateApi | undefined;

/**
 * Lib - Cookie Gate - Open Cookie Preferences.
 *
 * @since 0.63.0
 */
export type Lib_CookieGate_OpenCookiePreferences_Returns = boolean;

export type Lib_CookieGate_OpenCookiePreferences_Api = Shared_CookieGateApi | undefined;

/**
 * Lib - Cookie Gate - Watch Cookie Gate Consent.
 *
 * @since 0.65.0
 */
export type Lib_CookieGate_WatchCookieGateConsent_Browser = Window;

export type Lib_CookieGate_WatchCookieGateConsent_Tag = string;

export type Lib_CookieGate_WatchCookieGateConsent_Start = () => () => void;

export type Lib_CookieGate_WatchCookieGateConsent_Returns = boolean;

export type Lib_CookieGate_WatchCookieGateConsent_Api = Shared_CookieGateApi | undefined;
