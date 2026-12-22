import { deepStrictEqual, ok } from 'node:assert/strict';

import { describe, it } from 'vitest';

import config from '@site/docusaurus.config.js';

import type {
  Tests_SiteConfig_SiteConfig_CookieGate_PresetEntry,
  Tests_SiteConfig_SiteConfig_CookieGate_PresetOptions,
  Tests_SiteConfig_SiteConfig_CookieGate_Presets,
} from '@site/src/types/tests/site-config.test.d.ts';

/**
 * Tests - Site Config - Site Config.
 *
 * @since 0.0.0
 */
describe('Site config', () => {
  it('cookieGate', () => {
    const presets: Tests_SiteConfig_SiteConfig_CookieGate_Presets = config['presets'] ?? [];
    const presetEntry: Tests_SiteConfig_SiteConfig_CookieGate_PresetEntry = presets.find((entry) => Array.isArray(entry) && entry[0] === '@cbnventures/docusaurus-preset-nova');

    ok(Array.isArray(presetEntry) === true, 'Nova Docusaurus preset entry was not found');

    const presetOptions: Tests_SiteConfig_SiteConfig_CookieGate_PresetOptions = presetEntry[1] as Tests_SiteConfig_SiteConfig_CookieGate_PresetOptions;

    ok(presetOptions !== undefined, 'Nova Docusaurus preset options were not found');

    deepStrictEqual(presetOptions['cookieGate'], {
      endpoint: 'https://crumbs.cbnventures.io',
      bannerId: 'nova',
      privacyPolicy: {
        path: 'src/pages/website-privacy.mdx',
        title: 'Website Privacy Addendum',
        lastUpdated: '2026-12-22',
      },
    });

    deepStrictEqual(presetOptions['analytics'], {
      googleAnalytics: {
        measurementId: 'G-C45E9B7D4L',
      },
      metaPixel: {
        pixelId: '1133590612756559',
      },
      clarity: {
        projectId: 'zid1vtbaef',
      },
    });

    return;
  });

  return;
});
