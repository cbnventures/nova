import { deepStrictEqual, ok } from 'node:assert/strict';

import { describe, it } from 'vitest';

import config from '@site/docusaurus.config.js';
import { PATTERN_ISO_DATE } from '@site/src/lib/regex.js';

import type {
  Tests_SiteConfig_SiteConfig_CookieGate_CookieGate,
  Tests_SiteConfig_SiteConfig_CookieGate_LastUpdated,
  Tests_SiteConfig_SiteConfig_CookieGate_ParsedLastUpdated,
  Tests_SiteConfig_SiteConfig_CookieGate_PresetEntry,
  Tests_SiteConfig_SiteConfig_CookieGate_PresetOptions,
  Tests_SiteConfig_SiteConfig_CookieGate_Presets,
  Tests_SiteConfig_SiteConfig_CookieGate_PrivacyPolicy,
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

    const cookieGate: Tests_SiteConfig_SiteConfig_CookieGate_CookieGate = presetOptions['cookieGate'];

    ok(cookieGate !== undefined, 'CookieGate options were not found');
    ok('privacyPolicy' in cookieGate, 'CookieGate privacy policy option was not found');

    const privacyPolicy: Tests_SiteConfig_SiteConfig_CookieGate_PrivacyPolicy = cookieGate['privacyPolicy'];

    ok(typeof privacyPolicy === 'object', 'CookieGate privacy policy options were not found');

    const lastUpdated: Tests_SiteConfig_SiteConfig_CookieGate_LastUpdated = privacyPolicy['lastUpdated'];

    // The release date changes every cycle, so only its shape and validity are checked below.
    deepStrictEqual(cookieGate, {
      endpoint: 'https://crumbs.cbnventures.io',
      bannerId: 'nova',
      privacyPolicy: {
        path: 'src/pages/website-privacy.mdx',
        title: 'Website Privacy Addendum',
        lastUpdated,
      },
    });

    ok(lastUpdated !== undefined, 'CookieGate privacy policy lastUpdated was not set');
    ok(PATTERN_ISO_DATE.test(lastUpdated) === true, `CookieGate privacy policy lastUpdated "${lastUpdated}" is not in YYYY-MM-DD format`);

    const parsedLastUpdated: Tests_SiteConfig_SiteConfig_CookieGate_ParsedLastUpdated = new Date(`${lastUpdated}T00:00:00.000Z`);

    ok(Number.isNaN(parsedLastUpdated.getTime()) === false && parsedLastUpdated.toISOString().slice(0, 10) === lastUpdated, `CookieGate privacy policy lastUpdated "${lastUpdated}" is not a real calendar date`);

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
