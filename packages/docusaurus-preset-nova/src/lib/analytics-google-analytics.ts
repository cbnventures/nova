import {
  callTracker,
  clearTrackerCookies,
  loadTrackerScript,
  runTrackerBootstrap,
} from './analytics-trackers.js';

import type {
  Lib_AnalyticsGoogleAnalytics_Bootstrap,
  Lib_AnalyticsGoogleAnalytics_Browser,
  Lib_AnalyticsGoogleAnalytics_Configured,
  Lib_AnalyticsGoogleAnalytics_Id,
  Lib_AnalyticsGoogleAnalytics_Loading,
  Lib_AnalyticsGoogleAnalytics_Runner_Constructor_Browser,
  Lib_AnalyticsGoogleAnalytics_Runner_Constructor_Id,
  Lib_AnalyticsGoogleAnalytics_Runner_Load_Returns,
  Lib_AnalyticsGoogleAnalytics_Runner_Start_Returns,
  Lib_AnalyticsGoogleAnalytics_Runner_Stop_ContainerId,
  Lib_AnalyticsGoogleAnalytics_Runner_Stop_Returns,
  Lib_AnalyticsGoogleAnalytics_Running,
} from '../types/lib/analytics-google-analytics.d.ts';

/**
 * Lib - Analytics Google Analytics - Bootstrap.
 *
 * Google's own command queue. gtag.js reads `arguments` objects from the data
 * layer, so the queue keeps Google's snippet instead of a rewrite.
 *
 * @since 0.65.0
 */
const bootstrap: Lib_AnalyticsGoogleAnalytics_Bootstrap = 'window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}';

/**
 * Lib - Analytics Google Analytics.
 *
 * Loads gtag.js only after a grant, then turns collection on and off with
 * Google's documented opt-out flag and consent updates.
 *
 * @since 0.65.0
 */
export class Runner {
  /**
   * Lib - Analytics Google Analytics - Browser.
   *
   * Window that receives the gtag.js script, the command queue and the opt-out
   * flag. Tests pass a fake window.
   *
   * @private
   *
   * @since 0.65.0
   */
  readonly #browser: Lib_AnalyticsGoogleAnalytics_Browser;

  /**
   * Lib - Analytics Google Analytics - Id.
   *
   * Measurement ID from the preset options. It names the opt-out flag and the
   * `_ga_<container>` cookie.
   *
   * @private
   *
   * @since 0.65.0
   */
  readonly #id: Lib_AnalyticsGoogleAnalytics_Id;

  /**
   * Lib - Analytics Google Analytics - Loading.
   *
   * The pending or finished gtag.js load, kept so the script is added once
   * however often consent changes.
   *
   * @private
   *
   * @since 0.65.0
   */
  #loading: Lib_AnalyticsGoogleAnalytics_Loading = undefined;

  /**
   * Lib - Analytics Google Analytics - Configured.
   *
   * Whether the property was configured. Configuring again would count the
   * page twice, so later grants send one page view instead.
   *
   * @private
   *
   * @since 0.65.0
   */
  #configured: Lib_AnalyticsGoogleAnalytics_Configured = false;

  /**
   * Lib - Analytics Google Analytics - Running.
   *
   * Whether collection is on right now. Start and page views do nothing twice
   * or while it is off.
   *
   * @private
   *
   * @since 0.65.0
   */
  #running: Lib_AnalyticsGoogleAnalytics_Running = false;

  /**
   * Lib - Analytics Google Analytics - Constructor.
   *
   * Stores the window and the measurement ID. Nothing loads until consent
   * starts it.
   *
   * @param {Lib_AnalyticsGoogleAnalytics_Runner_Constructor_Browser} browser - Browser.
   * @param {Lib_AnalyticsGoogleAnalytics_Runner_Constructor_Id}      id      - Id.
   *
   * @since 0.65.0
   */
  public constructor(browser: Lib_AnalyticsGoogleAnalytics_Runner_Constructor_Browser, id: Lib_AnalyticsGoogleAnalytics_Runner_Constructor_Id) {
    this.#browser = browser;
    this.#id = id;

    return;
  }

  /**
   * Lib - Analytics Google Analytics - Load.
   *
   * Adds the command queue and gtag.js once. Nothing is sent until start
   * configures the property.
   *
   * @returns {Lib_AnalyticsGoogleAnalytics_Runner_Load_Returns}
   *
   * @since 0.65.0
   */
  public load(): Lib_AnalyticsGoogleAnalytics_Runner_Load_Returns {
    if (this.#loading === undefined) {
      if (typeof Reflect.get(this.#browser, 'gtag') !== 'function') {
        runTrackerBootstrap(this.#browser, bootstrap);
      }

      this.#loading = loadTrackerScript(this.#browser, `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(this.#id)}`);
    }

    return this.#loading;
  }

  /**
   * Lib - Analytics Google Analytics - Start.
   *
   * Configures the property on the first grant, which also counts the page.
   * Later grants lift the opt-out and count the current page again.
   *
   * @returns {Lib_AnalyticsGoogleAnalytics_Runner_Start_Returns}
   *
   * @since 0.65.0
   */
  public start(): Lib_AnalyticsGoogleAnalytics_Runner_Start_Returns {
    if (this.#running === true) {
      return undefined;
    }

    this.#running = true;
    Reflect.set(this.#browser, `ga-disable-${this.#id}`, false);

    if (this.#configured === false) {
      this.#configured = true;
      callTracker(this.#browser, 'gtag', [
        'consent',
        'default',
        {
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: 'granted',
        },
      ]);
      callTracker(this.#browser, 'gtag', [
        'js',
        new Date(),
      ]);
      callTracker(this.#browser, 'gtag', [
        'config',
        this.#id,
      ]);

      return undefined;
    }

    callTracker(this.#browser, 'gtag', [
      'consent',
      'update',
      { analytics_storage: 'granted' },
    ]);
    callTracker(this.#browser, 'gtag', [
      'event',
      'page_view',
    ]);

    return undefined;
  }

  /**
   * Lib - Analytics Google Analytics - Stop.
   *
   * Sets Google's opt-out flag, denies analytics storage and expires the
   * `_ga` and `_ga_<container>` cookies.
   *
   * @returns {Lib_AnalyticsGoogleAnalytics_Runner_Stop_Returns}
   *
   * @since 0.65.0
   */
  public stop(): Lib_AnalyticsGoogleAnalytics_Runner_Stop_Returns {
    const containerId: Lib_AnalyticsGoogleAnalytics_Runner_Stop_ContainerId = (this.#id.startsWith('G-') === true) ? this.#id.slice(2) : this.#id;

    this.#running = false;
    Reflect.set(this.#browser, `ga-disable-${this.#id}`, true);

    callTracker(this.#browser, 'gtag', [
      'consent',
      'update',
      { analytics_storage: 'denied' },
    ]);
    clearTrackerCookies(this.#browser, [
      '_ga',
      `_ga_${containerId}`,
    ]);

    return undefined;
  }
}
