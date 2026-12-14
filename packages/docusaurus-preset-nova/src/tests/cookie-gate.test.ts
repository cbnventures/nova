import { deepStrictEqual, strictEqual, throws } from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, it, vi } from 'vitest';

import theme from '../index.js';
import { validateOptions } from '../options.js';
import preset from '../preset.js';

import type { NovaPresetCookieGate } from '../../nova-config.d.ts';
import type {
  Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_CookieGate,
  Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_NovaTheme,
  Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_SiteDir,
  Tests_CookieGate_CookieGate_ValidatesTheOriginAndCookieGateSlugWithoutEnablingADefault_Endpoint,
} from '../types/tests/cookie-gate.test.d.ts';

/**
 * Tests - Cookie Gate - Cookie Gate.
 *
 * @since 0.63.0
 */
describe('CookieGate', () => {
  it('forwards opt-in settings to the theme and emits one deferred banner', () => {
    const siteDir: Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cookie-gate-'));

    try {
      const cookieGate: Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_CookieGate = {
        endpoint: 'https://consent.example.org/',
        bannerId: 'docs_2-a',
      } satisfies NovaPresetCookieGate;
      const novaTheme: Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_NovaTheme = preset({ siteDir }, {
        preset: 'foundry',
        cookieGate,
      })['themes'][0];

      if (typeof novaTheme === 'string' || novaTheme === undefined) {
        throw new Error('Expected Nova theme options');
      }

      deepStrictEqual(novaTheme[1]['cookieGate'], cookieGate);
      deepStrictEqual(theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: { namespace: 'test' },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: novaTheme[1],
        validate: vi.fn(),
      })).injectHtmlTags()['headTags'].filter((tag) => tag['tagName'] === 'script'), [{
        tagName: 'script',
        attributes: {
          'src': 'https://consent.example.org/v1/banner.js',
          'data-banner-id': 'docs_2-a',
          'referrerpolicy': 'no-referrer',
          'defer': true,
        },
      }]);
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('validates the origin and CookieGate slug without enabling a default', () => {
    const endpoint: Tests_CookieGate_CookieGate_ValidatesTheOriginAndCookieGateSlugWithoutEnablingADefault_Endpoint = 'https://example.org';

    strictEqual(validateOptions({
      options: { preset: 'foundry' },
      validate: vi.fn(),
    })['cookieGate'], undefined);

    for (const cookieGate of [
      {},
      { endpoint },
      { bannerId: 'docs' },
      ...[
        'http://example.org',
        'https://example.org:99999',
        'https://%00',
        'https://user@example.org',
        'https://example.org/path',
        'https://example.org?x',
        'https://example.org#x',
      ].map((invalidOrigin) => ({
        endpoint: invalidOrigin,
        bannerId: 'docs',
      })),
      ...[
        '',
        '-docs',
        'Docs',
        'a/b',
        'a'.repeat(65),
      ].map((bannerId) => ({
        endpoint,
        bannerId,
      })),
    ]) {
      throws(() => validateOptions({
        options: {
          preset: 'foundry',
          cookieGate,
        },
        validate: vi.fn(),
      }));
    }

    return;
  });

  return;
});
