import { deepStrictEqual, strictEqual } from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { describe, it, vi } from 'vitest';

import {
  canWatchCookieGateConsent,
  hasCookieGateConsent,
  watchCookieGateConsent,
} from '../../lib/cookie-gate.js';

import type {
  Tests_Lib_CookieGateConsent_CookieGateConsent_KeepsEveryCookieGateLookupInTheAdapter_RuntimeSource,
  Tests_Lib_CookieGateConsent_CookieGateConsent_ReadsConsentOnlyThroughTheCookieGateAPI_Browser,
  Tests_Lib_CookieGateConsent_CookieGateConsent_ReadsConsentOnlyThroughTheCookieGateAPI_OnConsent,
  Tests_Lib_CookieGateConsent_CookieGateConsent_ReadsConsentOnlyThroughTheCookieGateAPI_Start,
} from '../../types/tests/lib/cookie-gate-consent.test.d.ts';

/**
 * Tests - Lib - Cookie Gate Consent - Cookie Gate Consent.
 *
 * @since 0.65.0
 */
describe('cookie gate consent', () => {
  it('keeps every CookieGate lookup in the adapter', () => {
    const runtimeSource: Tests_Lib_CookieGateConsent_CookieGateConsent_KeepsEveryCookieGateLookupInTheAdapter_RuntimeSource = readFileSync(new URL('../../lib/analytics-consent.ts', import.meta.url), 'utf-8');

    // The analytics runtime asks the adapter instead of reading window.CookieGate itself.
    strictEqual(runtimeSource.includes('\'CookieGate\''), false);

    return;
  });

  it('reads consent only through the CookieGate API', () => {
    const start: Tests_Lib_CookieGateConsent_CookieGateConsent_ReadsConsentOnlyThroughTheCookieGateAPI_Start = vi.fn();
    const onConsent: Tests_Lib_CookieGateConsent_CookieGateConsent_ReadsConsentOnlyThroughTheCookieGateAPI_OnConsent = vi.fn();
    const browser: Tests_Lib_CookieGateConsent_CookieGateConsent_ReadsConsentOnlyThroughTheCookieGateAPI_Browser = Object({
      CookieGate: {
        onConsent,
        hasConsent: vi.fn((tag) => tag === 'google_analytics'),
      },
    });

    // Without CookieGate, nothing can be watched or counts as granted.
    strictEqual(canWatchCookieGateConsent(Object({})), false);
    strictEqual(watchCookieGateConsent(Object({}), 'google_analytics', start), false);
    strictEqual(hasCookieGateConsent(Object({}), 'google_analytics'), false);
    strictEqual(canWatchCookieGateConsent(Object({ CookieGate: { onConsent: true } })), false);
    strictEqual(hasCookieGateConsent(Object({ CookieGate: { onConsent } }), 'google_analytics'), false);

    strictEqual(canWatchCookieGateConsent(browser), true);
    strictEqual(watchCookieGateConsent(browser, 'google_analytics', start), true);
    deepStrictEqual(onConsent.mock.calls, [[
      'google_analytics',
      start,
    ]]);
    strictEqual(hasCookieGateConsent(browser, 'google_analytics'), true);
    strictEqual(hasCookieGateConsent(browser, 'microsoft_clarity'), false);

    return;
  });

  return;
});
