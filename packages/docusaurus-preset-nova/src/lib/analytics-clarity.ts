import {
  callTracker,
  clearTrackerCookies,
  loadTrackerScript,
  runTrackerBootstrap,
} from './analytics-trackers.js';

import type {
  Lib_AnalyticsClarity_Bootstrap,
  Lib_AnalyticsClarity_Browser,
  Lib_AnalyticsClarity_Id,
  Lib_AnalyticsClarity_Loading,
  Lib_AnalyticsClarity_Runner_Constructor_Browser,
  Lib_AnalyticsClarity_Runner_Constructor_Id,
  Lib_AnalyticsClarity_Runner_Load_Returns,
  Lib_AnalyticsClarity_Runner_Start_Returns,
  Lib_AnalyticsClarity_Runner_Stop_Returns,
  Lib_AnalyticsClarity_Running,
} from '../types/lib/analytics-clarity.d.ts';

/**
 * Lib - Analytics Clarity - Bootstrap.
 *
 * Microsoft Clarity's own command queue from its snippet, without its loader,
 * so the loader can wait for consent.
 *
 * @since 0.65.0
 */
const bootstrap: Lib_AnalyticsClarity_Bootstrap = '(function(c,a){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)}})(window,"clarity");';

/**
 * Lib - Analytics Clarity.
 *
 * Loads Clarity only after a grant and turns it on and off with Clarity's
 * consent command, which also clears its cookies.
 *
 * @since 0.65.0
 */
export class Runner {
  /**
   * Lib - Analytics Clarity - Browser.
   *
   * Window that receives the Clarity script and command queue. Tests pass a
   * fake window.
   *
   * @private
   *
   * @since 0.65.0
   */
  readonly #browser: Lib_AnalyticsClarity_Browser;

  /**
   * Lib - Analytics Clarity - Id.
   *
   * Project ID from the preset options. It selects the Clarity tag script to
   * load.
   *
   * @private
   *
   * @since 0.65.0
   */
  readonly #id: Lib_AnalyticsClarity_Id;

  /**
   * Lib - Analytics Clarity - Loading.
   *
   * The pending or finished tag script load, kept so the script is added once
   * however often consent changes.
   *
   * @private
   *
   * @since 0.65.0
   */
  #loading: Lib_AnalyticsClarity_Loading = undefined;

  /**
   * Lib - Analytics Clarity - Running.
   *
   * Whether Clarity may track right now. Start does nothing twice in a
   * row.
   *
   * @private
   *
   * @since 0.65.0
   */
  #running: Lib_AnalyticsClarity_Running = false;

  /**
   * Lib - Analytics Clarity - Constructor.
   *
   * Stores the window and the project ID. Nothing loads until consent starts
   * it.
   *
   * @param {Lib_AnalyticsClarity_Runner_Constructor_Browser} browser - Browser.
   * @param {Lib_AnalyticsClarity_Runner_Constructor_Id}      id      - Id.
   *
   * @since 0.65.0
   */
  public constructor(browser: Lib_AnalyticsClarity_Runner_Constructor_Browser, id: Lib_AnalyticsClarity_Runner_Constructor_Id) {
    this.#browser = browser;
    this.#id = id;

    return;
  }

  /**
   * Lib - Analytics Clarity - Load.
   *
   * Adds the command queue and the Clarity tag script once, only after a
   * grant.
   *
   * @returns {Lib_AnalyticsClarity_Runner_Load_Returns}
   *
   * @since 0.65.0
   */
  public load(): Lib_AnalyticsClarity_Runner_Load_Returns {
    if (this.#loading === undefined) {
      if (typeof Reflect.get(this.#browser, 'clarity') !== 'function') {
        runTrackerBootstrap(this.#browser, bootstrap);
      }

      this.#loading = loadTrackerScript(this.#browser, `https://www.clarity.ms/tag/${encodeURIComponent(this.#id)}`);
    }

    return this.#loading;
  }

  /**
   * Lib - Analytics Clarity - Start.
   *
   * Grants Clarity consent. Clarity follows route changes in single-page apps
   * itself.
   *
   * @returns {Lib_AnalyticsClarity_Runner_Start_Returns}
   *
   * @since 0.65.0
   */
  public start(): Lib_AnalyticsClarity_Runner_Start_Returns {
    if (this.#running === true) {
      return undefined;
    }

    this.#running = true;
    callTracker(this.#browser, 'clarity', ['consent']);

    return undefined;
  }

  /**
   * Lib - Analytics Clarity - Stop.
   *
   * Withdraws Clarity consent, which stops tracking until a new grant, and
   * expires the `_clck` and `_clsk` cookies.
   *
   * @returns {Lib_AnalyticsClarity_Runner_Stop_Returns}
   *
   * @since 0.65.0
   */
  public stop(): Lib_AnalyticsClarity_Runner_Stop_Returns {
    this.#running = false;
    callTracker(this.#browser, 'clarity', [
      'consent',
      false,
    ]);
    clearTrackerCookies(this.#browser, [
      '_clck',
      '_clsk',
    ]);

    return undefined;
  }
}
