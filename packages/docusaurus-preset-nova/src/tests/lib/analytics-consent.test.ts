import { deepStrictEqual, strictEqual } from 'node:assert/strict';

import { describe, it } from 'vitest';

import { Runner as LibAnalyticsConsent } from '../../lib/analytics-consent.js';

import type {
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_FollowsCookieGateGrantsThatAreOnBeforeAnyClickWithNoRegionOrPrivacySignalChecksOfItsOwn_Browser,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_FollowsCookieGateGrantsThatAreOnBeforeAnyClickWithNoRegionOrPrivacySignalChecksOfItsOwn_Gate,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_HandlesRepeatedStartsOnce_Browser,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_HandlesRepeatedStartsOnce_Gate,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_KeepsEveryTrackerOffUntilCookieGateGrantsItsTag_Browser,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_KeepsEveryTrackerOffUntilCookieGateGrantsItsTag_Gate,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_LeavesRouteChangesToGoogleAnalyticsEnhancedMeasurementLikeThePlainPath_Browser,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_LeavesRouteChangesToGoogleAnalyticsEnhancedMeasurementLikeThePlainPath_Gate,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_LeavesRouteChangesToGoogleAnalyticsEnhancedMeasurementLikeThePlainPath_Runner,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_NeverStartsATrackerThatWasWithdrawnWhileItsScriptLoaded_Browser,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_NeverStartsATrackerThatWasWithdrawnWhileItsScriptLoaded_Gate,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_StartsStopsAndRestartsGoogleAnalyticsWithItsTag_Browser,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_StartsStopsAndRestartsGoogleAnalyticsWithItsTag_Gate,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_StartsStopsAndRestartsMetaPixelWithItsTag_Browser,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_StartsStopsAndRestartsMetaPixelWithItsTag_Gate,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_StartsStopsAndRestartsMicrosoftClarityWithItsTag_Browser,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_StartsStopsAndRestartsMicrosoftClarityWithItsTag_Gate,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_StaysOffWhenATrackerScriptFailsToLoad_Browser,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_StaysOffWhenATrackerScriptFailsToLoad_Gate,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_WaitsForTheDeferredBannerScriptAndStaysOffWhenItNeverLoads_Gate,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_WaitsForTheDeferredBannerScriptAndStaysOffWhenItNeverLoads_Late,
  Tests_Lib_AnalyticsConsent_AnalyticsConsent_WaitsForTheDeferredBannerScriptAndStaysOffWhenItNeverLoads_Missing,
  Tests_Lib_AnalyticsConsent_AsWindow_Browser,
  Tests_Lib_AnalyticsConsent_AsWindow_Returns,
  Tests_Lib_AnalyticsConsent_Calls_Browser,
  Tests_Lib_AnalyticsConsent_Calls_Name,
  Tests_Lib_AnalyticsConsent_Calls_Returns,
  Tests_Lib_AnalyticsConsent_CreateBrowser_AppendChild_Recorder,
  Tests_Lib_AnalyticsConsent_CreateBrowser_AppendChild_Recorder_Call,
  Tests_Lib_AnalyticsConsent_CreateBrowser_Browser,
  Tests_Lib_AnalyticsConsent_CreateBrowser_Gate,
  Tests_Lib_AnalyticsConsent_CreateBrowser_Returns,
  Tests_Lib_AnalyticsConsent_CreateGate_Notify_Cleanup,
  Tests_Lib_AnalyticsConsent_CreateGate_Returns,
  Tests_Lib_AnalyticsConsent_Finish_Browser,
  Tests_Lib_AnalyticsConsent_Finish_Returns,
  Tests_Lib_AnalyticsConsent_Finish_Script,
  Tests_Lib_AnalyticsConsent_Finish_Source,
  Tests_Lib_AnalyticsConsent_Finish_Type,
  Tests_Lib_AnalyticsConsent_Flush_Returns,
  Tests_Lib_AnalyticsConsent_Mount_Browser,
  Tests_Lib_AnalyticsConsent_Mount_Returns,
  Tests_Lib_AnalyticsConsent_Mount_Runner,
  Tests_Lib_AnalyticsConsent_Sources_Browser,
  Tests_Lib_AnalyticsConsent_Sources_Returns,
} from '../../types/tests/lib/analytics-consent.test.d.ts';

/**
 * Tests - Lib - Analytics Consent - Create Gate.
 *
 * Fake CookieGate runtime that follows the real `onConsent` contract: start
 * runs on an effective grant, its cleanup runs when the grant ends.
 *
 * @returns {Tests_Lib_AnalyticsConsent_CreateGate_Returns}
 *
 * @since 0.65.0
 */
function createGate(): Tests_Lib_AnalyticsConsent_CreateGate_Returns {
  return {
    granted: {},
    listeners: [],
    onConsent(tag, start) {
      this['listeners'].push({
        tag,
        start,
        active: false,
        stop: undefined,
      });

      this.notify();

      return;
    },
    hasConsent(tag) {
      return this['granted'][tag] === true;
    },
    notify() {
      for (const entry of this['listeners']) {
        if (this.hasConsent(entry['tag']) === true) {
          if (entry['active'] === false) {
            Reflect.set(entry, 'active', true);
            Reflect.set(entry, 'stop', entry.start());
          }
        } else if (entry['stop'] !== undefined) {
          const cleanup: Tests_Lib_AnalyticsConsent_CreateGate_Notify_Cleanup = entry['stop'];

          Reflect.set(entry, 'stop', undefined);
          Reflect.set(entry, 'active', false);

          cleanup();
        }
      }

      return;
    },
    set(tag, value) {
      Reflect.set(this['granted'], tag, value);

      this.notify();

      return;
    },
  };
}

/**
 * Tests - Lib - Analytics Consent - Create Browser.
 *
 * Fake window that records appended scripts, cookie writes and tracker calls.
 * Appending an inline bootstrap defines the stub it would define in a browser.
 *
 * @param {Tests_Lib_AnalyticsConsent_CreateBrowser_Gate} gate - Gate.
 *
 * @returns {Tests_Lib_AnalyticsConsent_CreateBrowser_Returns}
 *
 * @since 0.65.0
 */
function createBrowser(gate: Tests_Lib_AnalyticsConsent_CreateBrowser_Gate): Tests_Lib_AnalyticsConsent_CreateBrowser_Returns {
  const browser: Tests_Lib_AnalyticsConsent_CreateBrowser_Browser = {
    CookieGate: gate,
    calls: [],
    scripts: [],
    timers: [],
    windowListeners: [],
    documentListeners: [],
    location: {
      hostname: 'docs.example.org',
      href: 'https://docs.example.org/docs/intro',
    },
    document: {
      readyState: 'complete',
      title: 'Intro',
      cookieWrites: [],
      set cookie(value) {
        this['cookieWrites'].push(value);

        return;
      },
      get cookie() {
        return '';
      },
      createElement(tagName) {
        return {
          tagName,
          src: '',
          async: false,
          text: '',
          listeners: [],
          addEventListener(type, listener) {
            this['listeners'].push({
              type,
              listener,
            });

            return;
          },
        };
      },
      head: {
        appendChild(script) {
          browser['scripts'].push(script);

          if (script['src'] === '') {
            for (const name of [
              'gtag',
              'fbq',
              'clarity',
            ]) {
              if (script['text'].includes(name) === true && Reflect.get(browser, name) === undefined) {
                const recorder: Tests_Lib_AnalyticsConsent_CreateBrowser_AppendChild_Recorder = (first, second, third, fourth) => {
                  const call: Tests_Lib_AnalyticsConsent_CreateBrowser_AppendChild_Recorder_Call = [
                    name,
                    first,
                    second,
                    third,
                    fourth,
                  ];

                  // Trackers are called with one to four arguments. Drop the unused ones.
                  while (call.length > 1 && call.at(-1) === undefined) {
                    call.pop();
                  }

                  browser['calls'].push(call);

                  return;
                };

                Reflect.set(browser, name, recorder);
              }
            }
          }

          return script;
        },
      },
      addEventListener(type, listener) {
        browser['documentListeners'].push({
          type,
          listener,
        });

        return;
      },
    },
    addEventListener(type, listener) {
      browser['windowListeners'].push({
        type,
        listener,
      });

      return;
    },
    setTimeout(callback) {
      browser['timers'].push(callback);

      return 0;
    },
  };

  // Like a real document, the fake points back to its window.
  Reflect.set(browser['document'], 'defaultView', browser);

  return browser;
}

/**
 * Tests - Lib - Analytics Consent - As Window.
 *
 * Hands the fake to the runtime, which only reads the members the fake has.
 *
 * @param {Tests_Lib_AnalyticsConsent_AsWindow_Browser} browser - Browser.
 *
 * @returns {Tests_Lib_AnalyticsConsent_AsWindow_Returns}
 *
 * @since 0.65.0
 */
function asWindow(browser: Tests_Lib_AnalyticsConsent_AsWindow_Browser): Tests_Lib_AnalyticsConsent_AsWindow_Returns {
  return Object(browser);
}

/**
 * Tests - Lib - Analytics Consent - Mount.
 *
 * Mounts the runtime with all three trackers and their default tag keys.
 *
 * @param {Tests_Lib_AnalyticsConsent_Mount_Browser} browser - Browser.
 *
 * @returns {Tests_Lib_AnalyticsConsent_Mount_Returns}
 *
 * @since 0.65.0
 */
function mount(browser: Tests_Lib_AnalyticsConsent_Mount_Browser): Tests_Lib_AnalyticsConsent_Mount_Returns {
  const runner: Tests_Lib_AnalyticsConsent_Mount_Runner = new LibAnalyticsConsent(asWindow(browser), {
    trackers: [
      {
        kind: 'googleAnalytics',
        id: 'G-TEST',
        tag: 'google_analytics',
      },
      {
        kind: 'metaPixel',
        id: '123',
        tag: 'meta_pixel',
      },
      {
        kind: 'clarity',
        id: 'proj/alpha',
        tag: 'microsoft_clarity',
      },
    ],
  });

  runner.mount();

  return runner;
}

/**
 * Tests - Lib - Analytics Consent - Sources.
 *
 * Lists the `src` of every external script the runtime appended.
 *
 * @param {Tests_Lib_AnalyticsConsent_Sources_Browser} browser - Browser.
 *
 * @returns {Tests_Lib_AnalyticsConsent_Sources_Returns}
 *
 * @since 0.65.0
 */
function sources(browser: Tests_Lib_AnalyticsConsent_Sources_Browser): Tests_Lib_AnalyticsConsent_Sources_Returns {
  return browser['scripts'].filter((script) => script['src'] !== '').map((script) => script['src']);
}

/**
 * Tests - Lib - Analytics Consent - Calls.
 *
 * Lists the recorded calls to one tracker function, without its name.
 *
 * @param {Tests_Lib_AnalyticsConsent_Calls_Browser} browser - Browser.
 * @param {Tests_Lib_AnalyticsConsent_Calls_Name}    name    - Name.
 *
 * @returns {Tests_Lib_AnalyticsConsent_Calls_Returns}
 *
 * @since 0.65.0
 */
function calls(browser: Tests_Lib_AnalyticsConsent_Calls_Browser, name: Tests_Lib_AnalyticsConsent_Calls_Name): Tests_Lib_AnalyticsConsent_Calls_Returns {
  return browser['calls'].filter((call) => call[0] === name).map((call) => JSON.stringify(call.slice(1)));
}

/**
 * Tests - Lib - Analytics Consent - Flush.
 *
 * Lets pending promise callbacks run.
 *
 * @returns {Tests_Lib_AnalyticsConsent_Flush_Returns}
 *
 * @since 0.65.0
 */
async function flush(): Tests_Lib_AnalyticsConsent_Flush_Returns {
  await new Promise((resolve) => {
    setTimeout(resolve, 0);

    return;
  });

  return;
}

/**
 * Tests - Lib - Analytics Consent - Finish.
 *
 * Fires the `load` or `error` event of the external script whose `src`
 * contains the given text.
 *
 * @param {Tests_Lib_AnalyticsConsent_Finish_Browser} browser - Browser.
 * @param {Tests_Lib_AnalyticsConsent_Finish_Source}  source  - Source.
 * @param {Tests_Lib_AnalyticsConsent_Finish_Type}    type    - Type.
 *
 * @returns {Tests_Lib_AnalyticsConsent_Finish_Returns}
 *
 * @since 0.65.0
 */
async function finish(browser: Tests_Lib_AnalyticsConsent_Finish_Browser, source: Tests_Lib_AnalyticsConsent_Finish_Source, type: Tests_Lib_AnalyticsConsent_Finish_Type): Tests_Lib_AnalyticsConsent_Finish_Returns {
  const script: Tests_Lib_AnalyticsConsent_Finish_Script = browser['scripts'].find((entry) => entry['src'].includes(source));

  if (script === undefined) {
    throw new Error(`No script loads ${source}.`);
  }

  for (const entry of script['listeners']) {
    if (entry['type'] === type) {
      entry.listener();
    }
  }

  await flush();

  return;
}

/**
 * Tests - Lib - Analytics Consent - Analytics Consent.
 *
 * @since 0.65.0
 */
describe('analytics consent', () => {
  it('keeps every tracker off until CookieGate grants its tag', () => {
    const gate: Tests_Lib_AnalyticsConsent_AnalyticsConsent_KeepsEveryTrackerOffUntilCookieGateGrantsItsTag_Gate = createGate();
    const browser: Tests_Lib_AnalyticsConsent_AnalyticsConsent_KeepsEveryTrackerOffUntilCookieGateGrantsItsTag_Browser = createBrowser(gate);

    mount(browser);

    deepStrictEqual(gate['listeners'].map((entry) => entry['tag']), [
      'google_analytics',
      'meta_pixel',
      'microsoft_clarity',
    ]);
    strictEqual(browser['scripts'].length, 0);
    strictEqual(browser['calls'].length, 0);
    strictEqual(browser['document']['cookieWrites'].length, 0);

    // A rejection never starts anything either.
    gate.set('google_analytics', false);

    strictEqual(browser['scripts'].length, 0);

    return;
  });

  it('waits for the deferred banner script and stays off when it never loads', () => {
    const gate: Tests_Lib_AnalyticsConsent_AnalyticsConsent_WaitsForTheDeferredBannerScriptAndStaysOffWhenItNeverLoads_Gate = createGate();
    const late: Tests_Lib_AnalyticsConsent_AnalyticsConsent_WaitsForTheDeferredBannerScriptAndStaysOffWhenItNeverLoads_Late = createBrowser(gate);
    const missing: Tests_Lib_AnalyticsConsent_AnalyticsConsent_WaitsForTheDeferredBannerScriptAndStaysOffWhenItNeverLoads_Missing = createBrowser(gate);

    Reflect.deleteProperty(late, 'CookieGate');

    Reflect.set(late['document'], 'readyState', 'loading');

    Reflect.deleteProperty(missing, 'CookieGate');

    Reflect.set(missing['document'], 'readyState', 'loading');

    mount(late);
    mount(missing);

    strictEqual(gate['listeners'].length, 0);

    // Deferred scripts run before DOMContentLoaded.
    Reflect.set(late, 'CookieGate', gate);

    for (const entry of late['documentListeners']) {
      entry.listener();
    }

    strictEqual(gate['listeners'].length, 3);

    for (const entry of [
      ...missing['documentListeners'],
      ...missing['windowListeners'],
    ]) {
      entry.listener();
    }

    // A banner script that failed to load leaves every tracker off for good.
    Reflect.set(missing, 'CookieGate', gate);

    for (const entry of missing['windowListeners']) {
      entry.listener();
    }

    strictEqual(gate['listeners'].length, 3);
    strictEqual(missing['scripts'].length, 0);

    return;
  });

  it('starts, stops and restarts Google Analytics with its tag', async () => {
    const gate: Tests_Lib_AnalyticsConsent_AnalyticsConsent_StartsStopsAndRestartsGoogleAnalyticsWithItsTag_Gate = createGate();
    const browser: Tests_Lib_AnalyticsConsent_AnalyticsConsent_StartsStopsAndRestartsGoogleAnalyticsWithItsTag_Browser = createBrowser(gate);

    mount(browser);

    gate.set('google_analytics', true);

    deepStrictEqual(sources(browser), ['https://www.googletagmanager.com/gtag/js?id=G-TEST']);
    strictEqual(browser['scripts'].filter((script) => script['src'] !== '').every((script) => script['async'] === true), true);
    deepStrictEqual(calls(browser, 'gtag'), []);

    await finish(browser, 'googletagmanager', 'load');

    deepStrictEqual(calls(browser, 'gtag').map((call) => JSON.parse(call)[0]), [
      'consent',
      'js',
      'config',
    ]);
    strictEqual(calls(browser, 'gtag')[0], JSON.stringify([
      'consent',
      'default',
      {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'granted',
      },
    ]));
    strictEqual(calls(browser, 'gtag')[2], JSON.stringify([
      'config',
      'G-TEST',
    ]));
    strictEqual(Reflect.get(browser, 'ga-disable-G-TEST'), false);

    gate.set('google_analytics', false);

    strictEqual(Reflect.get(browser, 'ga-disable-G-TEST'), true);
    strictEqual(calls(browser, 'gtag').at(-1), JSON.stringify([
      'consent',
      'update',
      { analytics_storage: 'denied' },
    ]));

    for (const cookie of [
      '_ga=; Max-Age=0; path=/',
      '_ga=; Max-Age=0; path=/; domain=.docs.example.org',
      '_ga=; Max-Age=0; path=/; domain=.example.org',
      '_ga_TEST=; Max-Age=0; path=/; domain=.example.org',
    ]) {
      strictEqual(browser['document']['cookieWrites'].includes(cookie), true, cookie);
    }

    strictEqual(browser['document']['cookieWrites'].some((cookie) => cookie.endsWith('domain=.org')), false);

    gate.set('google_analytics', true);

    await flush();

    deepStrictEqual(sources(browser), ['https://www.googletagmanager.com/gtag/js?id=G-TEST']);
    strictEqual(Reflect.get(browser, 'ga-disable-G-TEST'), false);
    deepStrictEqual(calls(browser, 'gtag').slice(-2), [
      JSON.stringify([
        'consent',
        'update',
        { analytics_storage: 'granted' },
      ]),
      JSON.stringify([
        'event',
        'page_view',
      ]),
    ]);
    strictEqual(calls(browser, 'gtag').filter((call) => call.startsWith('["config"')).length, 1);

    return;
  });

  it('starts, stops and restarts Meta Pixel with its tag', async () => {
    const gate: Tests_Lib_AnalyticsConsent_AnalyticsConsent_StartsStopsAndRestartsMetaPixelWithItsTag_Gate = createGate();
    const browser: Tests_Lib_AnalyticsConsent_AnalyticsConsent_StartsStopsAndRestartsMetaPixelWithItsTag_Browser = createBrowser(gate);

    mount(browser);

    gate.set('meta_pixel', true);

    deepStrictEqual(sources(browser), ['https://connect.facebook.net/en_US/fbevents.js']);
    deepStrictEqual(calls(browser, 'fbq'), []);

    await finish(browser, 'fbevents', 'load');

    deepStrictEqual(calls(browser, 'fbq'), [
      JSON.stringify([
        'consent',
        'grant',
      ]),
      JSON.stringify([
        'set',
        'autoConfig',
        false,
        '123',
      ]),
      JSON.stringify([
        'init',
        '123',
      ]),
      JSON.stringify([
        'track',
        'PageView',
      ]),
    ]);

    gate.set('meta_pixel', false);

    strictEqual(calls(browser, 'fbq').at(-1), JSON.stringify([
      'consent',
      'revoke',
    ]));
    strictEqual(browser['document']['cookieWrites'].includes('_fbp=; Max-Age=0; path=/; domain=.example.org'), true);
    strictEqual(browser['document']['cookieWrites'].includes('_fbc=; Max-Age=0; path=/'), true);

    gate.set('meta_pixel', true);

    await flush();

    deepStrictEqual(calls(browser, 'fbq').slice(-2), [
      JSON.stringify([
        'consent',
        'grant',
      ]),
      JSON.stringify([
        'track',
        'PageView',
      ]),
    ]);
    strictEqual(calls(browser, 'fbq').filter((call) => call.startsWith('["init"')).length, 1);
    strictEqual(sources(browser).length, 1);

    return;
  });

  it('starts, stops and restarts Microsoft Clarity with its tag', async () => {
    const gate: Tests_Lib_AnalyticsConsent_AnalyticsConsent_StartsStopsAndRestartsMicrosoftClarityWithItsTag_Gate = createGate();
    const browser: Tests_Lib_AnalyticsConsent_AnalyticsConsent_StartsStopsAndRestartsMicrosoftClarityWithItsTag_Browser = createBrowser(gate);

    mount(browser);

    gate.set('microsoft_clarity', true);

    deepStrictEqual(sources(browser), ['https://www.clarity.ms/tag/proj%2Falpha']);
    deepStrictEqual(calls(browser, 'clarity'), []);

    await finish(browser, 'clarity.ms', 'load');

    deepStrictEqual(calls(browser, 'clarity'), [JSON.stringify(['consent'])]);

    gate.set('microsoft_clarity', false);

    strictEqual(calls(browser, 'clarity').at(-1), JSON.stringify([
      'consent',
      false,
    ]));
    strictEqual(browser['document']['cookieWrites'].includes('_clck=; Max-Age=0; path=/; domain=.example.org'), true);
    strictEqual(browser['document']['cookieWrites'].includes('_clsk=; Max-Age=0; path=/'), true);

    gate.set('microsoft_clarity', true);

    await flush();

    strictEqual(calls(browser, 'clarity').at(-1), JSON.stringify(['consent']));
    strictEqual(sources(browser).length, 1);

    return;
  });

  it('never starts a tracker that was withdrawn while its script loaded', async () => {
    const gate: Tests_Lib_AnalyticsConsent_AnalyticsConsent_NeverStartsATrackerThatWasWithdrawnWhileItsScriptLoaded_Gate = createGate();
    const browser: Tests_Lib_AnalyticsConsent_AnalyticsConsent_NeverStartsATrackerThatWasWithdrawnWhileItsScriptLoaded_Browser = createBrowser(gate);

    mount(browser);

    gate.set('google_analytics', true);
    gate.set('meta_pixel', true);
    gate.set('microsoft_clarity', true);
    gate.set('google_analytics', false);
    gate.set('meta_pixel', false);
    gate.set('microsoft_clarity', false);

    await finish(browser, 'googletagmanager', 'load');
    await finish(browser, 'fbevents', 'load');
    await finish(browser, 'clarity.ms', 'load');

    strictEqual(calls(browser, 'gtag').some((call) => call.startsWith('["config"')), false);
    strictEqual(Reflect.get(browser, 'ga-disable-G-TEST'), true);
    strictEqual(calls(browser, 'fbq').some((call) => call.startsWith('["init"')), false);
    strictEqual(calls(browser, 'fbq').at(-1), JSON.stringify([
      'consent',
      'revoke',
    ]));
    deepStrictEqual(calls(browser, 'clarity'), [JSON.stringify([
      'consent',
      false,
    ])]);

    // A grant that returns during the load starts the tracker once.
    gate.set('google_analytics', true);
    gate.set('google_analytics', false);
    gate.set('google_analytics', true);

    await flush();

    strictEqual(calls(browser, 'gtag').filter((call) => call.startsWith('["config"')).length, 1);
    strictEqual(sources(browser).length, 3);

    return;
  });

  it('stays off when a tracker script fails to load', async () => {
    const gate: Tests_Lib_AnalyticsConsent_AnalyticsConsent_StaysOffWhenATrackerScriptFailsToLoad_Gate = createGate();
    const browser: Tests_Lib_AnalyticsConsent_AnalyticsConsent_StaysOffWhenATrackerScriptFailsToLoad_Browser = createBrowser(gate);

    mount(browser);

    gate.set('google_analytics', true);

    await finish(browser, 'googletagmanager', 'error');

    deepStrictEqual(calls(browser, 'gtag'), []);

    return;
  });

  it('handles repeated starts once', async () => {
    const gate: Tests_Lib_AnalyticsConsent_AnalyticsConsent_HandlesRepeatedStartsOnce_Gate = createGate();
    const browser: Tests_Lib_AnalyticsConsent_AnalyticsConsent_HandlesRepeatedStartsOnce_Browser = createBrowser(gate);

    mount(browser);

    gate.set('google_analytics', true);

    for (const entry of gate['listeners'].slice(0, 1)) {
      entry.start();

      entry.start();
    }

    await finish(browser, 'googletagmanager', 'load');

    strictEqual(sources(browser).length, 1);
    strictEqual(calls(browser, 'gtag').filter((call) => call.startsWith('["config"')).length, 1);

    return;
  });

  it('follows CookieGate grants that are on before any click, with no region or privacy signal checks of its own', async () => {
    const gate: Tests_Lib_AnalyticsConsent_AnalyticsConsent_FollowsCookieGateGrantsThatAreOnBeforeAnyClickWithNoRegionOrPrivacySignalChecksOfItsOwn_Gate = createGate();
    const browser: Tests_Lib_AnalyticsConsent_AnalyticsConsent_FollowsCookieGateGrantsThatAreOnBeforeAnyClickWithNoRegionOrPrivacySignalChecksOfItsOwn_Browser = createBrowser(gate);

    // CookieGate already reports every tag as allowed, like an opt-out banner on a fresh visit. The browser also sends GPC, which only CookieGate may act on.
    Reflect.set(browser, 'navigator', {
      globalPrivacyControl: true,
      language: 'de-DE',
    });

    for (const tag of [
      'google_analytics',
      'meta_pixel',
      'microsoft_clarity',
    ]) {
      Reflect.set(gate['granted'], tag, true);
    }

    mount(browser);

    deepStrictEqual(sources(browser), [
      'https://www.googletagmanager.com/gtag/js?id=G-TEST',
      'https://connect.facebook.net/en_US/fbevents.js',
      'https://www.clarity.ms/tag/proj%2Falpha',
    ]);

    await finish(browser, 'googletagmanager', 'load');
    await finish(browser, 'fbevents', 'load');
    await finish(browser, 'clarity', 'load');

    strictEqual(calls(browser, 'gtag').some((call) => call.startsWith('["config"')), true);
    strictEqual(calls(browser, 'fbq').includes(JSON.stringify([
      'consent',
      'grant',
    ])), true);
    strictEqual(calls(browser, 'clarity').includes(JSON.stringify(['consent'])), true);

    // When CookieGate ends the grant, every tracker stops through its cleanup.
    for (const tag of [
      'google_analytics',
      'meta_pixel',
      'microsoft_clarity',
    ]) {
      gate.set(tag, false);
    }

    strictEqual(Reflect.get(browser, 'ga-disable-G-TEST'), true);
    strictEqual(calls(browser, 'fbq').at(-1), JSON.stringify([
      'consent',
      'revoke',
    ]));
    strictEqual(calls(browser, 'clarity').at(-1), JSON.stringify([
      'consent',
      false,
    ]));

    return;
  });

  it('leaves route changes to Google Analytics enhanced measurement like the plain path', async () => {
    const gate: Tests_Lib_AnalyticsConsent_AnalyticsConsent_LeavesRouteChangesToGoogleAnalyticsEnhancedMeasurementLikeThePlainPath_Gate = createGate();
    const browser: Tests_Lib_AnalyticsConsent_AnalyticsConsent_LeavesRouteChangesToGoogleAnalyticsEnhancedMeasurementLikeThePlainPath_Browser = createBrowser(gate);
    const runner: Tests_Lib_AnalyticsConsent_AnalyticsConsent_LeavesRouteChangesToGoogleAnalyticsEnhancedMeasurementLikeThePlainPath_Runner = mount(browser);

    gate.set('google_analytics', true);

    await finish(browser, 'googletagmanager', 'load');

    // The config call counts the first page; later pages come from GA4's history events, so nothing here sends a second page_view.
    strictEqual(Reflect.has(runner, 'routeDidUpdate'), false);
    strictEqual(calls(browser, 'gtag').some((call) => call.startsWith('["event","page_view"')), false);
    strictEqual(calls(browser, 'gtag').filter((call) => call.startsWith('["config"')).length, 1);
    strictEqual(browser['timers'].length, 0);

    return;
  });

  return;
});
