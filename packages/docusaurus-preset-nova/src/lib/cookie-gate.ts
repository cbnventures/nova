import type {
  Lib_CookieGate_CanWatchCookieGateConsent_Api,
  Lib_CookieGate_CanWatchCookieGateConsent_Browser,
  Lib_CookieGate_CanWatchCookieGateConsent_Returns,
  Lib_CookieGate_CookieGateApi_Api,
  Lib_CookieGate_CookieGateApi_Browser,
  Lib_CookieGate_CookieGateApi_Returns,
  Lib_CookieGate_CookieGateTagDefaults,
  Lib_CookieGate_HasCookieGateConsent_Api,
  Lib_CookieGate_HasCookieGateConsent_Browser,
  Lib_CookieGate_HasCookieGateConsent_Returns,
  Lib_CookieGate_HasCookieGateConsent_Tag,
  Lib_CookieGate_OpenCookiePreferences_Api,
  Lib_CookieGate_OpenCookiePreferences_Returns,
  Lib_CookieGate_WatchCookieGateConsent_Api,
  Lib_CookieGate_WatchCookieGateConsent_Browser,
  Lib_CookieGate_WatchCookieGateConsent_Returns,
  Lib_CookieGate_WatchCookieGateConsent_Start,
  Lib_CookieGate_WatchCookieGateConsent_Tag,
} from '../types/lib/cookie-gate.d.ts';

/**
 * Lib - Cookie Gate - Cookie Gate Tag Defaults.
 *
 * Tag keys that gate each preset tracker when the site sets none. `google_analytics`
 * and `microsoft_clarity` match CookieGate's default banner tags; `meta_pixel` does not.
 *
 * @since 0.65.0
 */
export const cookieGateTagDefaults: Lib_CookieGate_CookieGateTagDefaults = {
  googleAnalytics: 'google_analytics',
  metaPixel: 'meta_pixel',
  clarity: 'microsoft_clarity',
};

/**
 * Lib - Cookie Gate - Cookie Gate API.
 *
 * The one place that reads `window.CookieGate`. Returns the banner API, or
 * undefined before the banner script has run.
 *
 * @param {Lib_CookieGate_CookieGateApi_Browser} browser - Browser.
 *
 * @returns {Lib_CookieGate_CookieGateApi_Returns}
 *
 * @since 0.65.0
 */
function cookieGateApi(browser: Lib_CookieGate_CookieGateApi_Browser): Lib_CookieGate_CookieGateApi_Returns {
  const api: Lib_CookieGate_CookieGateApi_Api = Reflect.get(browser, 'CookieGate');

  return (typeof api === 'object' && api !== null) ? api : undefined;
}

/**
 * Lib - Cookie Gate - Can Watch Cookie Gate Consent.
 *
 * Whether the banner script has run and offers `onConsent`, so trackers can
 * wait for a grant.
 *
 * @param {Lib_CookieGate_CanWatchCookieGateConsent_Browser} browser - Browser.
 *
 * @returns {Lib_CookieGate_CanWatchCookieGateConsent_Returns}
 *
 * @since 0.65.0
 */
export function canWatchCookieGateConsent(browser: Lib_CookieGate_CanWatchCookieGateConsent_Browser): Lib_CookieGate_CanWatchCookieGateConsent_Returns {
  const api: Lib_CookieGate_CanWatchCookieGateConsent_Api = cookieGateApi(browser);

  return api !== undefined && typeof api['onConsent'] === 'function';
}

/**
 * Lib - Cookie Gate - Watch Cookie Gate Consent.
 *
 * Registers a start handler for one tag with CookieGate's `onConsent`. Returns
 * false, registering nothing, when the API is missing.
 *
 * @param {Lib_CookieGate_WatchCookieGateConsent_Browser} browser - Browser.
 * @param {Lib_CookieGate_WatchCookieGateConsent_Tag}     tag     - Tag.
 * @param {Lib_CookieGate_WatchCookieGateConsent_Start}   start   - Start.
 *
 * @returns {Lib_CookieGate_WatchCookieGateConsent_Returns}
 *
 * @since 0.65.0
 */
export function watchCookieGateConsent(browser: Lib_CookieGate_WatchCookieGateConsent_Browser, tag: Lib_CookieGate_WatchCookieGateConsent_Tag, start: Lib_CookieGate_WatchCookieGateConsent_Start): Lib_CookieGate_WatchCookieGateConsent_Returns {
  const api: Lib_CookieGate_WatchCookieGateConsent_Api = cookieGateApi(browser);

  if (api === undefined || typeof api['onConsent'] !== 'function') {
    return false;
  }

  api.onConsent(tag, start);

  return true;
}

/**
 * Lib - Cookie Gate - Has Cookie Gate Consent.
 *
 * Asks CookieGate whether a tag is effectively granted on the current page.
 * Without the API, nothing counts as granted.
 *
 * @param {Lib_CookieGate_HasCookieGateConsent_Browser} browser - Browser.
 * @param {Lib_CookieGate_HasCookieGateConsent_Tag}     tag     - Tag.
 *
 * @returns {Lib_CookieGate_HasCookieGateConsent_Returns}
 *
 * @since 0.65.0
 */
export function hasCookieGateConsent(browser: Lib_CookieGate_HasCookieGateConsent_Browser, tag: Lib_CookieGate_HasCookieGateConsent_Tag): Lib_CookieGate_HasCookieGateConsent_Returns {
  const api: Lib_CookieGate_HasCookieGateConsent_Api = cookieGateApi(browser);

  if (api === undefined || typeof api['hasConsent'] !== 'function') {
    return false;
  }

  return api.hasConsent(tag) === true;
}

/**
 * Lib - Cookie Gate - Open Cookie Preferences.
 *
 * Looks up the API on every click so visitors can retry after the script loads.
 * CookieGate exposes its API before configuration loads, when opening does
 * nothing. Keep retry feedback until the banner is ready and opens safely.
 *
 * @returns {Lib_CookieGate_OpenCookiePreferences_Returns}
 *
 * @since 0.63.0
 */
export function openCookiePreferences(): Lib_CookieGate_OpenCookiePreferences_Returns {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    const api: Lib_CookieGate_OpenCookiePreferences_Api = cookieGateApi(window);

    if (
      api === undefined
      || typeof api['getState'] !== 'function'
      || typeof api['openPreferences'] !== 'function'
      || api.getState()['status'] !== 'ready'
    ) {
      return false;
    }

    api.openPreferences();

    return true;
  } catch {
    return false;
  }
}
