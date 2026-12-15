import { Runner as LibAnalyticsClarity } from './analytics-clarity.js';
import { Runner as LibAnalyticsGoogleAnalytics } from './analytics-google-analytics.js';
import { Runner as LibAnalyticsMetaPixel } from './analytics-meta-pixel.js';
import {
  canWatchCookieGateConsent,
  hasCookieGateConsent,
  watchCookieGateConsent,
} from './cookie-gate.js';

import type {
  Lib_AnalyticsConsent_Browser,
  Lib_AnalyticsConsent_Connected,
  Lib_AnalyticsConsent_Entries,
  Lib_AnalyticsConsent_Runner_Connect_Returns,
  Lib_AnalyticsConsent_Runner_Constructor_Browser,
  Lib_AnalyticsConsent_Runner_Constructor_Options,
  Lib_AnalyticsConsent_Runner_CreateTracker_Returns,
  Lib_AnalyticsConsent_Runner_CreateTracker_Tracker,
  Lib_AnalyticsConsent_Runner_Granted_Returns,
  Lib_AnalyticsConsent_Runner_Granted_Tag,
  Lib_AnalyticsConsent_Runner_Mount_Returns,
  Lib_AnalyticsConsent_Runner_Start_Entry,
  Lib_AnalyticsConsent_Runner_Start_Generation,
  Lib_AnalyticsConsent_Runner_Start_Returns,
  Lib_AnalyticsConsent_Runner_Stop_Entry,
  Lib_AnalyticsConsent_Runner_Stop_Returns,
  Lib_AnalyticsConsent_Settled,
} from '../types/lib/analytics-consent.d.ts';

/**
 * Lib - Analytics Consent.
 *
 * Starts each configured tracker only while the visitor's CookieGate choice
 * grants its tag, through the banner's `onConsent` start and cleanup API.
 *
 * @since 0.65.0
 */
export class Runner {
  /**
   * Lib - Analytics Consent - Browser.
   *
   * Window that holds the CookieGate API and receives tracker scripts. Tests
   * pass a fake window.
   *
   * @private
   *
   * @since 0.65.0
   */
  readonly #browser: Lib_AnalyticsConsent_Browser;

  /**
   * Lib - Analytics Consent - Entries.
   *
   * One entry per configured tracker with its tag key, its adapter and the
   * state of the current grant.
   *
   * @private
   *
   * @since 0.65.0
   */
  readonly #entries: Lib_AnalyticsConsent_Entries;

  /**
   * Lib - Analytics Consent - Connected.
   *
   * Whether the start handlers are registered, so they are registered only
   * once.
   *
   * @private
   *
   * @since 0.65.0
   */
  #connected: Lib_AnalyticsConsent_Connected = false;

  /**
   * Lib - Analytics Consent - Settled.
   *
   * Whether the page finished loading without CookieGate. From then on every
   * tracker stays off.
   *
   * @private
   *
   * @since 0.65.0
   */
  #settled: Lib_AnalyticsConsent_Settled = false;

  /**
   * Lib - Analytics Consent - Constructor.
   *
   * Creates one adapter per configured tracker. Nothing loads until CookieGate
   * grants a tag.
   *
   * @param {Lib_AnalyticsConsent_Runner_Constructor_Browser} browser - Browser.
   * @param {Lib_AnalyticsConsent_Runner_Constructor_Options} options - Options.
   *
   * @since 0.65.0
   */
  public constructor(browser: Lib_AnalyticsConsent_Runner_Constructor_Browser, options: Lib_AnalyticsConsent_Runner_Constructor_Options) {
    this.#browser = browser;
    this.#entries = options['trackers'].map((tracker) => ({
      tag: tracker['tag'],
      tracker: this.createTracker(tracker),
      active: false,
      generation: 0,
    }));

    return;
  }

  /**
   * Lib - Analytics Consent - Mount.
   *
   * Connects to CookieGate now, or once the deferred banner script has run.
   * If it never runs, for example because it failed to load, trackers stay off.
   *
   * @returns {Lib_AnalyticsConsent_Runner_Mount_Returns}
   *
   * @since 0.65.0
   */
  public mount(): Lib_AnalyticsConsent_Runner_Mount_Returns {
    if (this.connect() === true) {
      return undefined;
    }

    if (this.#browser['document']['readyState'] === 'complete') {
      this.#settled = true;

      return undefined;
    }

    this.#browser['document'].addEventListener('DOMContentLoaded', () => {
      this.connect();

      return undefined;
    });

    this.#browser.addEventListener('load', () => {
      this.connect();
      this.#settled = true;

      return undefined;
    });

    return undefined;
  }

  /**
   * Lib - Analytics Consent - Create Tracker.
   *
   * Picks the adapter for a configured tracker, so every third-party call
   * stays inside one project-owned module per tracker.
   *
   * @param {Lib_AnalyticsConsent_Runner_CreateTracker_Tracker} tracker - Tracker.
   *
   * @private
   *
   * @returns {Lib_AnalyticsConsent_Runner_CreateTracker_Returns}
   *
   * @since 0.65.0
   */
  private createTracker(tracker: Lib_AnalyticsConsent_Runner_CreateTracker_Tracker): Lib_AnalyticsConsent_Runner_CreateTracker_Returns {
    if (tracker['kind'] === 'googleAnalytics') {
      return new LibAnalyticsGoogleAnalytics(this.#browser, tracker['id']);
    }

    if (tracker['kind'] === 'metaPixel') {
      return new LibAnalyticsMetaPixel(this.#browser, tracker['id']);
    }

    return new LibAnalyticsClarity(this.#browser, tracker['id']);
  }

  /**
   * Lib - Analytics Consent - Connect.
   *
   * Registers one start handler per tracker tag with CookieGate, once. Without
   * `onConsent`, every tracker stays off.
   *
   * @private
   *
   * @returns {Lib_AnalyticsConsent_Runner_Connect_Returns}
   *
   * @since 0.65.0
   */
  private connect(): Lib_AnalyticsConsent_Runner_Connect_Returns {
    if (this.#connected === true || this.#settled === true) {
      return this.#connected;
    }

    if (canWatchCookieGateConsent(this.#browser) === false) {
      return false;
    }

    this.#connected = true;

    for (const entry of this.#entries) {
      watchCookieGateConsent(this.#browser, entry['tag'], () => this.start(entry));
    }

    return true;
  }

  /**
   * Lib - Analytics Consent - Granted.
   *
   * Asks CookieGate whether a tag is effectively granted on the current page.
   * Without the API, nothing counts as granted.
   *
   * @param {Lib_AnalyticsConsent_Runner_Granted_Tag} tag - Tag.
   *
   * @private
   *
   * @returns {Lib_AnalyticsConsent_Runner_Granted_Returns}
   *
   * @since 0.65.0
   */
  private granted(tag: Lib_AnalyticsConsent_Runner_Granted_Tag): Lib_AnalyticsConsent_Runner_Granted_Returns {
    return this.#connected === true && hasCookieGateConsent(this.#browser, tag);
  }

  /**
   * Lib - Analytics Consent - Start.
   *
   * Loads the tracker, then starts it only if the same grant is still active
   * once the script arrives. Returns the cleanup CookieGate runs on withdrawal.
   *
   * @param {Lib_AnalyticsConsent_Runner_Start_Entry} entry - Entry.
   *
   * @private
   *
   * @returns {Lib_AnalyticsConsent_Runner_Start_Returns}
   *
   * @since 0.65.0
   */
  private start(entry: Lib_AnalyticsConsent_Runner_Start_Entry): Lib_AnalyticsConsent_Runner_Start_Returns {
    if (entry['active'] === false) {
      Reflect.set(entry, 'active', true);
      Reflect.set(entry, 'generation', entry['generation'] + 1);

      const generation: Lib_AnalyticsConsent_Runner_Start_Generation = entry['generation'];

      entry['tracker'].load().then((loaded) => {
        if (
          loaded === true
          && entry['active'] === true
          && entry['generation'] === generation
          && this.granted(entry['tag']) === true
        ) {
          entry['tracker'].start();
        }

        return undefined;
      }).catch(() => undefined);
    }

    return () => {
      this.stop(entry);

      return undefined;
    };
  }

  /**
   * Lib - Analytics Consent - Stop.
   *
   * Cancels any pending start and stops the tracker. A stop without an active
   * grant does nothing.
   *
   * @param {Lib_AnalyticsConsent_Runner_Stop_Entry} entry - Entry.
   *
   * @private
   *
   * @returns {Lib_AnalyticsConsent_Runner_Stop_Returns}
   *
   * @since 0.65.0
   */
  private stop(entry: Lib_AnalyticsConsent_Runner_Stop_Entry): Lib_AnalyticsConsent_Runner_Stop_Returns {
    if (entry['active'] === false) {
      return undefined;
    }

    Reflect.set(entry, 'active', false);
    Reflect.set(entry, 'generation', entry['generation'] + 1);

    entry['tracker'].stop();

    return undefined;
  }
}
