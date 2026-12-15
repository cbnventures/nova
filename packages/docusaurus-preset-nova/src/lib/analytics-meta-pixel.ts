import {
  callTracker,
  clearTrackerCookies,
  loadTrackerScript,
  runTrackerBootstrap,
} from './analytics-trackers.js';

import type {
  Lib_AnalyticsMetaPixel_Bootstrap,
  Lib_AnalyticsMetaPixel_Browser,
  Lib_AnalyticsMetaPixel_Id,
  Lib_AnalyticsMetaPixel_Initialized,
  Lib_AnalyticsMetaPixel_Loading,
  Lib_AnalyticsMetaPixel_Runner_Constructor_Browser,
  Lib_AnalyticsMetaPixel_Runner_Constructor_Id,
  Lib_AnalyticsMetaPixel_Runner_Load_Returns,
  Lib_AnalyticsMetaPixel_Runner_Start_Returns,
  Lib_AnalyticsMetaPixel_Runner_Stop_Returns,
  Lib_AnalyticsMetaPixel_Running,
} from '../types/lib/analytics-meta-pixel.d.ts';

/**
 * Lib - Analytics Meta Pixel - Bootstrap.
 *
 * Meta's own command queue from the pixel base code, without its loader, so
 * the loader can wait for consent.
 *
 * @since 0.65.0
 */
const bootstrap: Lib_AnalyticsMetaPixel_Bootstrap = [
  '!function(f){if(f.fbq)return;var n=f.fbq=function(){n.callMethod?',
  'n.callMethod.apply(n,arguments):n.queue.push(arguments)};',
  'if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version=\'2.0\';n.queue=[]}(window);',
].join('');

/**
 * Lib - Analytics Meta Pixel.
 *
 * Loads the pixel only after a grant with automatic configuration off, and
 * turns it on and off with Meta's consent commands.
 *
 * @since 0.65.0
 */
export class Runner {
  /**
   * Lib - Analytics Meta Pixel - Browser.
   *
   * Window that receives the pixel script and command queue. Tests pass a fake
   * window.
   *
   * @private
   *
   * @since 0.65.0
   */
  readonly #browser: Lib_AnalyticsMetaPixel_Browser;

  /**
   * Lib - Analytics Meta Pixel - Id.
   *
   * Pixel ID from the preset options, used for automatic configuration and
   * for init.
   *
   * @private
   *
   * @since 0.65.0
   */
  readonly #id: Lib_AnalyticsMetaPixel_Id;

  /**
   * Lib - Analytics Meta Pixel - Loading.
   *
   * The pending or finished fbevents.js load, kept so the script is added once
   * however often consent changes.
   *
   * @private
   *
   * @since 0.65.0
   */
  #loading: Lib_AnalyticsMetaPixel_Loading = undefined;

  /**
   * Lib - Analytics Meta Pixel - Initialized.
   *
   * Whether the pixel was initialized. Meta expects init once per page, so
   * later grants only grant consent again.
   *
   * @private
   *
   * @since 0.65.0
   */
  #initialized: Lib_AnalyticsMetaPixel_Initialized = false;

  /**
   * Lib - Analytics Meta Pixel - Running.
   *
   * Whether the pixel may send events right now. Start does nothing twice in a
   * row.
   *
   * @private
   *
   * @since 0.65.0
   */
  #running: Lib_AnalyticsMetaPixel_Running = false;

  /**
   * Lib - Analytics Meta Pixel - Constructor.
   *
   * Stores the window and the pixel ID. Nothing loads until consent starts
   * it.
   *
   * @param {Lib_AnalyticsMetaPixel_Runner_Constructor_Browser} browser - Browser.
   * @param {Lib_AnalyticsMetaPixel_Runner_Constructor_Id}      id      - Id.
   *
   * @since 0.65.0
   */
  public constructor(browser: Lib_AnalyticsMetaPixel_Runner_Constructor_Browser, id: Lib_AnalyticsMetaPixel_Runner_Constructor_Id) {
    this.#browser = browser;
    this.#id = id;

    return;
  }

  /**
   * Lib - Analytics Meta Pixel - Load.
   *
   * Adds the command queue and fbevents.js once. Nothing is sent until start
   * initializes the pixel.
   *
   * @returns {Lib_AnalyticsMetaPixel_Runner_Load_Returns}
   *
   * @since 0.65.0
   */
  public load(): Lib_AnalyticsMetaPixel_Runner_Load_Returns {
    if (this.#loading === undefined) {
      if (typeof Reflect.get(this.#browser, 'fbq') !== 'function') {
        runTrackerBootstrap(this.#browser, bootstrap);
      }

      this.#loading = loadTrackerScript(this.#browser, 'https://connect.facebook.net/en_US/fbevents.js');
    }

    return this.#loading;
  }

  /**
   * Lib - Analytics Meta Pixel - Start.
   *
   * Grants consent, turns automatic configuration off before the first init
   * and counts the current page. The pixel follows later route changes.
   *
   * @returns {Lib_AnalyticsMetaPixel_Runner_Start_Returns}
   *
   * @since 0.65.0
   */
  public start(): Lib_AnalyticsMetaPixel_Runner_Start_Returns {
    if (this.#running === true) {
      return undefined;
    }

    this.#running = true;
    callTracker(this.#browser, 'fbq', [
      'consent',
      'grant',
    ]);

    if (this.#initialized === false) {
      this.#initialized = true;
      callTracker(this.#browser, 'fbq', [
        'set',
        'autoConfig',
        false,
        this.#id,
      ]);
      callTracker(this.#browser, 'fbq', [
        'init',
        this.#id,
      ]);
    }

    callTracker(this.#browser, 'fbq', [
      'track',
      'PageView',
    ]);

    return undefined;
  }

  /**
   * Lib - Analytics Meta Pixel - Stop.
   *
   * Revokes consent, which stops the pixel from sending, and expires the
   * `_fbp` and `_fbc` cookies.
   *
   * @returns {Lib_AnalyticsMetaPixel_Runner_Stop_Returns}
   *
   * @since 0.65.0
   */
  public stop(): Lib_AnalyticsMetaPixel_Runner_Stop_Returns {
    this.#running = false;
    callTracker(this.#browser, 'fbq', [
      'consent',
      'revoke',
    ]);
    clearTrackerCookies(this.#browser, [
      '_fbp',
      '_fbc',
    ]);

    return undefined;
  }
}
