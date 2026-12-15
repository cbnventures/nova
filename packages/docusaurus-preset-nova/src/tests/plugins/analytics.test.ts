import { deepStrictEqual, strictEqual } from 'node:assert/strict';
import {
  mkdtempSync,
  readFileSync,
  rmSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, it } from 'vitest';

import {
  analytics,
  clarityTags,
  googleAnalyticsTags,
  metaPixelTags,
} from '../../plugins/analytics/index.js';
import preset from '../../preset.js';

import type {
  Tests_Plugins_Analytics_Analytics_AddsOnlyTheConfiguredTrackers_Sources,
  Tests_Plugins_Analytics_Analytics_AddsOnlyTheConfiguredTrackers_Tags,
  Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_Names,
  Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_WithClarity,
  Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_WithoutTrackers,
  Tests_Plugins_Analytics_Analytics_EscapesTrackerIdsInsideInlineScripts_Inline,
  Tests_Plugins_Analytics_Analytics_GatesConfiguredTrackersBehindARealCookieGateBanner_Custom,
  Tests_Plugins_Analytics_Analytics_GatesConfiguredTrackersBehindARealCookieGateBanner_Defaults,
  Tests_Plugins_Analytics_Analytics_GatesConfiguredTrackersBehindARealCookieGateBanner_Demo,
  Tests_Plugins_Analytics_Analytics_InjectsMetaPixelAndClarityTagsWhenConfigured_Sources,
  Tests_Plugins_Analytics_Analytics_InjectsMetaPixelAndClarityTagsWhenConfigured_Tags,
  Tests_Plugins_Analytics_Analytics_KeepsTheCurrentHeadTagsWithoutCookieGate_Plugin,
  Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_Directory,
  Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_Modules,
  Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_Plugin,
  Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_Source,
  Tests_Plugins_Analytics_PluginNames_Name,
  Tests_Plugins_Analytics_PluginNames_Names,
  Tests_Plugins_Analytics_PluginNames_Plugins,
  Tests_Plugins_Analytics_PluginNames_Returns,
  Tests_Plugins_Analytics_PluginOptions_Plugins,
  Tests_Plugins_Analytics_PluginOptions_Returns,
} from '../../types/tests/plugins/analytics.test.d.ts';

/**
 * Tests - Plugins - Analytics - Plugin Names.
 *
 * Returns the module path of every plugin the preset added that is the analytics plugin.
 *
 * @param {Tests_Plugins_Analytics_PluginNames_Plugins} plugins - Plugins.
 *
 * @returns {Tests_Plugins_Analytics_PluginNames_Returns}
 *
 * @since 0.51.0
 */
function pluginNames(plugins: Tests_Plugins_Analytics_PluginNames_Plugins): Tests_Plugins_Analytics_PluginNames_Returns {
  const names: Tests_Plugins_Analytics_PluginNames_Names = [];

  for (const plugin of plugins) {
    const name: Tests_Plugins_Analytics_PluginNames_Name = (typeof plugin === 'string') ? plugin : plugin[0];

    if (name.endsWith('plugins/analytics/index.js') === true) {
      names.push(name);
    }
  }

  return names;
}

/**
 * Tests - Plugins - Analytics - Plugin Options.
 *
 * Returns the options the preset passed to the analytics plugin, or undefined
 * when the preset did not add it.
 *
 * @param {Tests_Plugins_Analytics_PluginOptions_Plugins} plugins - Plugins.
 *
 * @returns {Tests_Plugins_Analytics_PluginOptions_Returns}
 *
 * @since 0.65.0
 */
function pluginOptions(plugins: Tests_Plugins_Analytics_PluginOptions_Plugins): Tests_Plugins_Analytics_PluginOptions_Returns {
  for (const plugin of plugins) {
    if (typeof plugin !== 'string' && plugin[0].endsWith('plugins/analytics/index.js') === true) {
      return plugin[1];
    }
  }

  return undefined;
}

/**
 * Tests - Plugins - Analytics - Analytics.
 *
 * @since 0.51.0
 */
describe('analytics', () => {
  it('escapes tracker ids inside inline scripts', () => {
    const inline: Tests_Plugins_Analytics_Analytics_EscapesTrackerIdsInsideInlineScripts_Inline = [
      ...googleAnalyticsTags('G-X</script><script>alert(1)</script>'),
      ...metaPixelTags('1</script><script>alert(1)</script>'),
      ...clarityTags('a</script><script>alert(1)</script>'),
    ].map((tag) => String(tag['innerHTML'] ?? '')).join('\n');

    // An id can never close the inline script early; it stays one JSON string.
    strictEqual(inline.toLowerCase().includes('</script'), false);
    strictEqual(inline.includes('gtag(\'config\', "G-X\\u003c/script>\\u003cscript>alert(1)\\u003c/script>");'), true);
    strictEqual(inline.includes('fbq(\'init\', "1\\u003c/script>\\u003cscript>alert(1)\\u003c/script>");'), true);

    return;
  });

  it('gates configured trackers behind a real CookieGate banner', () => {
    const defaults: Tests_Plugins_Analytics_Analytics_GatesConfiguredTrackersBehindARealCookieGateBanner_Defaults = pluginOptions(preset({ siteDir: '/mock' }, {
      preset: 'foundry',
      cookieGate: {
        endpoint: 'https://consent.example.org',
        bannerId: 'docs',
      },
      analytics: {
        googleAnalytics: { measurementId: 'G-TEST' },
        metaPixel: { pixelId: '123' },
        clarity: { projectId: 'test' },
      },
    })['plugins']);
    const custom: Tests_Plugins_Analytics_Analytics_GatesConfiguredTrackersBehindARealCookieGateBanner_Custom = pluginOptions(preset({ siteDir: '/mock' }, {
      preset: 'foundry',
      cookieGate: {
        endpoint: 'https://consent.example.org',
        bannerId: 'docs',
        tags: {
          googleAnalytics: 'ga4',
        },
      },
      analytics: {
        googleAnalytics: { measurementId: 'G-TEST' },
      },
    })['plugins']);
    const demo: Tests_Plugins_Analytics_Analytics_GatesConfiguredTrackersBehindARealCookieGateBanner_Demo = pluginOptions(preset({ siteDir: '/mock' }, {
      preset: 'foundry',
      cookieGate: {
        demo: true,
      },
      analytics: {
        googleAnalytics: { measurementId: 'G-TEST' },
        metaPixel: { pixelId: '123' },
        clarity: { projectId: 'test' },
      },
    })['plugins']);

    deepStrictEqual(defaults, {
      googleAnalytics: { measurementId: 'G-TEST' },
      metaPixel: { pixelId: '123' },
      clarity: { projectId: 'test' },
      cookieGateTags: {
        googleAnalytics: 'google_analytics',
        metaPixel: 'meta_pixel',
        clarity: 'microsoft_clarity',
      },
    });
    deepStrictEqual(custom, {
      googleAnalytics: { measurementId: 'G-TEST' },
      metaPixel: undefined,
      clarity: undefined,
      cookieGateTags: {
        googleAnalytics: 'ga4',
        metaPixel: 'meta_pixel',
        clarity: 'microsoft_clarity',
      },
    });

    // The demo banner never grants anything, so it never gets a tracker.
    strictEqual(demo, undefined);

    return;
  });

  it('keeps the current head tags without CookieGate', () => {
    const plugin: Tests_Plugins_Analytics_Analytics_KeepsTheCurrentHeadTagsWithoutCookieGate_Plugin = analytics({ siteDir: '/mock' }, {
      googleAnalytics: { measurementId: 'G-TEST' },
      metaPixel: { pixelId: '123' },
      clarity: { projectId: 'abc' },
    });

    deepStrictEqual(plugin.injectHtmlTags(), {
      headTags: [
        {
          tagName: 'script',
          attributes: {
            async: true,
            src: 'https://www.googletagmanager.com/gtag/js?id=G-TEST',
          },
        },
        {
          tagName: 'script',
          innerHTML: 'window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag(\'js\', new Date());gtag(\'config\', "G-TEST");',
        },
        {
          tagName: 'script',
          innerHTML: [
            '!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?',
            'n.callMethod.apply(n,arguments):n.queue.push(arguments)};',
            'if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version=\'2.0\';',
            'n.queue=[];t=b.createElement(e);t.async=!0;',
            't.src=v;s=b.getElementsByTagName(e)[0];',
            's.parentNode.insertBefore(t,s)}(window, document,\'script\',',
            '\'https://connect.facebook.net/en_US/fbevents.js\');',
            'fbq(\'init\', "123");',
            'fbq(\'track\', \'PageView\');',
          ].join(''),
        },
        {
          tagName: 'script',
          innerHTML: [
            '(function(c,l,a,r,i,t,y){',
            'c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};',
            't=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;',
            'y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);',
            '})(window, document, "clarity", "script", "abc");',
          ].join(''),
        },
      ],
    });
    strictEqual(plugin['getClientModules'], undefined);

    return;
  });

  it('ships only the consent module behind CookieGate', () => {
    const directory: Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_Directory = mkdtempSync(join(tmpdir(), 'nova-analytics-'));

    try {
      const plugin: Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_Plugin = analytics({ siteDir: directory }, {
        googleAnalytics: { measurementId: 'G-TEST' },
        metaPixel: { pixelId: '123' },
        clarity: { projectId: 'abc' },
        cookieGateTags: {
          googleAnalytics: 'google_analytics',
          metaPixel: 'meta_pixel',
          clarity: 'microsoft_clarity',
        },
      });
      const modules: Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_Modules = (plugin['getClientModules'] === undefined) ? [] : plugin.getClientModules();

      deepStrictEqual(plugin.injectHtmlTags(), { headTags: [] });
      deepStrictEqual(modules, [join(directory, '.docusaurus', 'docusaurus-preset-nova-analytics', 'nova-analytics-consent.js')]);

      const source: Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_Source = readFileSync(String(modules[0]), 'utf-8');

      strictEqual(source.includes('/lib/analytics-consent.js"'), true);
      strictEqual(source.includes('{"kind":"googleAnalytics","id":"G-TEST","tag":"google_analytics"}'), true);
      strictEqual(source.includes('{"kind":"metaPixel","id":"123","tag":"meta_pixel"}'), true);
      strictEqual(source.includes('{"kind":"clarity","id":"abc","tag":"microsoft_clarity"}'), true);

      // Like the path without CookieGate, route changes are left to Google Analytics enhanced measurement.
      strictEqual(source.includes('onRouteDidUpdate'), false);
      strictEqual(source.includes('googletagmanager'), false);
      strictEqual(source.includes('data-cookiegate-tag'), false);
    } finally {
      rmSync(directory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('adds only the configured trackers', () => {
    const tags: Tests_Plugins_Analytics_Analytics_AddsOnlyTheConfiguredTrackers_Tags = analytics({ siteDir: '/mock' }, {
      googleAnalytics: {
        measurementId: 'G-TEST',
      },
    }).injectHtmlTags();
    const sources: Tests_Plugins_Analytics_Analytics_AddsOnlyTheConfiguredTrackers_Sources = tags['headTags'].map((tag) => `${String((tag['attributes'] === undefined) ? '' : tag['attributes']['src'])}${tag['innerHTML'] ?? ''}`);

    strictEqual(sources.some((source) => source.includes('googletagmanager.com/gtag/js?id=G-TEST')), true);
    strictEqual(sources.some((source) => source.includes('fbevents.js')), false);
    strictEqual(sources.some((source) => source.includes('clarity.ms')), false);

    return;
  });

  it('injects Meta Pixel and Clarity tags when configured', () => {
    const tags: Tests_Plugins_Analytics_Analytics_InjectsMetaPixelAndClarityTagsWhenConfigured_Tags = analytics({ siteDir: '/mock' }, {
      metaPixel: {
        pixelId: '987654321',
      },
      clarity: {
        projectId: 'proj/alpha',
      },
    }).injectHtmlTags();
    const sources: Tests_Plugins_Analytics_Analytics_InjectsMetaPixelAndClarityTagsWhenConfigured_Sources = tags['headTags'].map((tag) => `${String((tag['attributes'] === undefined) ? '' : tag['attributes']['src'])}${tag['innerHTML'] ?? ''}`);

    strictEqual(sources.some((source) => source.includes('googletagmanager.com/gtag/js')), false);
    strictEqual(sources.some((source) => source.includes('fbevents.js') && source.includes('fbq(\'init\', "987654321")')), true);
    strictEqual(sources.some((source) => source.includes('clarity.ms/tag/') && source.includes('"proj%2Falpha"')), true);

    return;
  });

  it('adds the analytics plugin only when a tracker is set', () => {
    const withoutTrackers: Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_WithoutTrackers = preset({ siteDir: '/mock' }, {
      preset: 'foundry',
      analytics: {},
    });
    const withClarity: Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_WithClarity = preset({ siteDir: '/mock' }, {
      preset: 'foundry',
      analytics: {
        clarity: {
          projectId: 'abc123',
        },
      },
    });
    const names: Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_Names = [
      pluginNames(withoutTrackers['plugins']).length,
      pluginNames(withClarity['plugins']).length,
    ];

    strictEqual(names[0], 0);
    strictEqual(names[1], 1);

    // Without CookieGate the preset passes the trackers exactly as before.
    deepStrictEqual(pluginOptions(withClarity['plugins']), {
      googleAnalytics: undefined,
      metaPixel: undefined,
      clarity: { projectId: 'abc123' },
    });

    return;
  });

  return;
});
