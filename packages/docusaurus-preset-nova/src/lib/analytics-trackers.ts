import type {
  Lib_AnalyticsTrackers_CallTracker_Args,
  Lib_AnalyticsTrackers_CallTracker_Browser,
  Lib_AnalyticsTrackers_CallTracker_Handler,
  Lib_AnalyticsTrackers_CallTracker_Name,
  Lib_AnalyticsTrackers_CallTracker_Returns,
  Lib_AnalyticsTrackers_ClearTrackerCookies_Browser,
  Lib_AnalyticsTrackers_ClearTrackerCookies_Domains,
  Lib_AnalyticsTrackers_ClearTrackerCookies_Labels,
  Lib_AnalyticsTrackers_ClearTrackerCookies_Names,
  Lib_AnalyticsTrackers_ClearTrackerCookies_Returns,
  Lib_AnalyticsTrackers_LoadTrackerScript_Browser,
  Lib_AnalyticsTrackers_LoadTrackerScript_Executor,
  Lib_AnalyticsTrackers_LoadTrackerScript_Executor_Script,
  Lib_AnalyticsTrackers_LoadTrackerScript_Returns,
  Lib_AnalyticsTrackers_LoadTrackerScript_Source,
  Lib_AnalyticsTrackers_RunTrackerBootstrap_Browser,
  Lib_AnalyticsTrackers_RunTrackerBootstrap_Returns,
  Lib_AnalyticsTrackers_RunTrackerBootstrap_Script,
  Lib_AnalyticsTrackers_RunTrackerBootstrap_Text,
} from '../types/lib/analytics-trackers.d.ts';

/**
 * Lib - Analytics Trackers - Call Tracker.
 *
 * Calls a tracker's global command function when it exists. Every call to a
 * third-party tracker goes through this adapter.
 *
 * @param {Lib_AnalyticsTrackers_CallTracker_Browser} browser - Browser.
 * @param {Lib_AnalyticsTrackers_CallTracker_Name}    name    - Name.
 * @param {Lib_AnalyticsTrackers_CallTracker_Args}    args    - Args.
 *
 * @returns {Lib_AnalyticsTrackers_CallTracker_Returns}
 *
 * @since 0.65.0
 */
export function callTracker(browser: Lib_AnalyticsTrackers_CallTracker_Browser, name: Lib_AnalyticsTrackers_CallTracker_Name, args: Lib_AnalyticsTrackers_CallTracker_Args): Lib_AnalyticsTrackers_CallTracker_Returns {
  const handler: Lib_AnalyticsTrackers_CallTracker_Handler = Reflect.get(browser, name);

  if (typeof handler !== 'function') {
    return false;
  }

  Reflect.apply(handler, browser, args);

  return true;
}

/**
 * Lib - Analytics Trackers - Run Tracker Bootstrap.
 *
 * Runs a tracker's command queue snippet as an inline script, the same way
 * the preset adds trackers without CookieGate.
 *
 * @param {Lib_AnalyticsTrackers_RunTrackerBootstrap_Browser} browser - Browser.
 * @param {Lib_AnalyticsTrackers_RunTrackerBootstrap_Text}    text    - Text.
 *
 * @returns {Lib_AnalyticsTrackers_RunTrackerBootstrap_Returns}
 *
 * @since 0.65.0
 */
export function runTrackerBootstrap(browser: Lib_AnalyticsTrackers_RunTrackerBootstrap_Browser, text: Lib_AnalyticsTrackers_RunTrackerBootstrap_Text): Lib_AnalyticsTrackers_RunTrackerBootstrap_Returns {
  const script: Lib_AnalyticsTrackers_RunTrackerBootstrap_Script = browser['document'].createElement('script');

  script.text = text;
  browser['document']['head'].appendChild(script);

  return undefined;
}

/**
 * Lib - Analytics Trackers - Load Tracker Script.
 *
 * Adds an async tracker script and resolves true once it loads, or false
 * when it fails, so callers can recheck consent before they start it.
 *
 * @param {Lib_AnalyticsTrackers_LoadTrackerScript_Browser} browser - Browser.
 * @param {Lib_AnalyticsTrackers_LoadTrackerScript_Source}  source  - Source.
 *
 * @returns {Lib_AnalyticsTrackers_LoadTrackerScript_Returns}
 *
 * @since 0.65.0
 */
export function loadTrackerScript(browser: Lib_AnalyticsTrackers_LoadTrackerScript_Browser, source: Lib_AnalyticsTrackers_LoadTrackerScript_Source): Lib_AnalyticsTrackers_LoadTrackerScript_Returns {
  /**
   * Lib - Analytics Trackers - Load Tracker Script - Executor.
   *
   * Appends the script and settles the promise from its load or error
   * event, so a failed load never throws.
   *
   * @param {Lib_AnalyticsTrackers_LoadTrackerScript_ExecutorResolve} resolve - Resolve.
   *
   * @returns {undefined}
   *
   * @since 0.65.0
   */
  const executor: Lib_AnalyticsTrackers_LoadTrackerScript_Executor = (resolve) => {
    const script: Lib_AnalyticsTrackers_LoadTrackerScript_Executor_Script = browser['document'].createElement('script');

    script.async = true;
    script.src = source;
    script.addEventListener('load', () => {
      resolve(true);

      return undefined;
    });
    script.addEventListener('error', () => {
      resolve(false);

      return undefined;
    });

    browser['document']['head'].appendChild(script);

    return undefined;
  };

  return new Promise(executor);
}

/**
 * Lib - Analytics Trackers - Clear Tracker Cookies.
 *
 * Expires optional tracker cookies on the current host and each parent
 * domain, where trackers usually set them. Cookies of other sites stay.
 *
 * @param {Lib_AnalyticsTrackers_ClearTrackerCookies_Browser} browser - Browser.
 * @param {Lib_AnalyticsTrackers_ClearTrackerCookies_Names}   names   - Names.
 *
 * @returns {Lib_AnalyticsTrackers_ClearTrackerCookies_Returns}
 *
 * @since 0.65.0
 */
export function clearTrackerCookies(browser: Lib_AnalyticsTrackers_ClearTrackerCookies_Browser, names: Lib_AnalyticsTrackers_ClearTrackerCookies_Names): Lib_AnalyticsTrackers_ClearTrackerCookies_Returns {
  const labels: Lib_AnalyticsTrackers_ClearTrackerCookies_Labels = browser['location']['hostname'].split('.');
  const domains: Lib_AnalyticsTrackers_ClearTrackerCookies_Domains = [''];

  for (let index = 0; index < labels.length - 1; index += 1) {
    domains.push(`; domain=.${labels.slice(index).join('.')}`);
  }

  for (const name of names) {
    for (const domain of domains) {
      Reflect.set(browser['document'], 'cookie', `${name}=; Max-Age=0; path=/${domain}`);
    }
  }

  return undefined;
}
