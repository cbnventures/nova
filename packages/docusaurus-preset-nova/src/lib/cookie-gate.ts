import type {
  Lib_CookieGate_OpenCookiePreferences_Browser,
  Lib_CookieGate_OpenCookiePreferences_Returns,
} from '../types/lib/cookie-gate.d.ts';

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
    const browser: Lib_CookieGate_OpenCookiePreferences_Browser = window;

    if (
      browser['CookieGate'] === undefined
      || typeof browser['CookieGate']['getState'] !== 'function'
      || typeof browser['CookieGate']['openPreferences'] !== 'function'
      || browser['CookieGate'].getState()['status'] !== 'ready'
    ) {
      return false;
    }

    browser['CookieGate'].openPreferences();

    return true;
  } catch {
    return false;
  }
}
