import { fail, strictEqual } from 'node:assert/strict';

import { describe, it, vi } from 'vitest';

import { openCookiePreferences } from '../../lib/cookie-gate.js';

/**
 * Tests - Lib - Cookie Gate - Open Cookie Preferences.
 *
 * @since 0.63.0
 */
describe('openCookiePreferences', () => {
  it('refuses to open without a confirmed ready state', () => {
    try {
      vi.stubGlobal('window', { CookieGate: { openPreferences: vi.fn() } });

      strictEqual(openCookiePreferences(), false);

      for (const status of [
        'pending',
        'error',
      ]) {
        vi.stubGlobal('window', {
          CookieGate: {
            getState: vi.fn(() => ({ status })),
            openPreferences: vi.fn(),
          },
        });

        strictEqual(openCookiePreferences(), false);
      }
    } finally {
      vi.unstubAllGlobals();
    }

    return;
  });

  it('handles a missing or broken banner and retries against the live API', () => {
    try {
      strictEqual(openCookiePreferences(), false);

      vi.stubGlobal('window', {});

      strictEqual(openCookiePreferences(), false);

      vi.stubGlobal('window', {
        CookieGate: {
          getState: vi.fn(() => ({ status: 'ready' })),
          openPreferences: true,
        },
      });

      strictEqual(openCookiePreferences(), false);

      vi.stubGlobal('window', {
        CookieGate: {
          getState: vi.fn(() => ({ status: 'ready' })),
          openPreferences: vi.fn().mockImplementationOnce(() => fail('Banner unavailable')),
        },
      });

      strictEqual(openCookiePreferences(), false);
      strictEqual(openCookiePreferences(), true);
    } finally {
      vi.unstubAllGlobals();
    }

    return;
  });

  return;
});
