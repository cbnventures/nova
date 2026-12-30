import { deepStrictEqual, strictEqual } from 'node:assert/strict';
import {
  mkdirSync,
  mkdtempSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, it } from 'vitest';

import preset from '../preset.js';

import type {
  Tests_Preset_Preset_AcceptsOnlyRequiredPresetOption_PluginCount,
  Tests_Preset_Preset_AcceptsOnlyRequiredPresetOption_Result,
  Tests_Preset_Preset_AcceptsOnlyRequiredPresetOption_ThemeCount,
  Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_DefaultLocaleResult,
  Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_DefaultSitemapOptions,
  Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_DefaultSitemapPlugin,
  Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_FrenchResult,
  Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_FrenchSitemapOptions,
  Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_FrenchSitemapPlugin,
  Tests_Preset_Preset_ExcludesBlogPluginWhenBlogIsFalse_PluginCount,
  Tests_Preset_Preset_ExcludesBlogPluginWhenBlogIsFalse_Result,
  Tests_Preset_Preset_ExcludesPagesPluginWhenPagesIsFalse_PluginCount,
  Tests_Preset_Preset_ExcludesPagesPluginWhenPagesIsFalse_Result,
  Tests_Preset_Preset_ExcludesSearchThemeWhenSearchIsFalse_Result,
  Tests_Preset_Preset_ExcludesSearchThemeWhenSearchIsFalse_ThemeCount,
  Tests_Preset_Preset_ExcludesSitemapPluginWhenSitemapIsFalse_PluginCount,
  Tests_Preset_Preset_ExcludesSitemapPluginWhenSitemapIsFalse_Result,
  Tests_Preset_Preset_ForwardsDefaultLocaleOnlyPathsToNovaTheme_NovaTheme,
  Tests_Preset_Preset_ForwardsDefaultLocaleOnlyPathsToNovaTheme_Result,
  Tests_Preset_Preset_ForwardsDefaultLocaleOnlyPathsToNovaTheme_ThemeOptions,
  Tests_Preset_Preset_PassesPersistentCacheToNovaThemeWhenEnabled_NovaTheme,
  Tests_Preset_Preset_PassesPersistentCacheToNovaThemeWhenEnabled_PersistentCache,
  Tests_Preset_Preset_PassesPersistentCacheToNovaThemeWhenEnabled_Result,
  Tests_Preset_Preset_PassesPersistentCacheToNovaThemeWhenEnabled_ThemeOptions,
  Tests_Preset_Preset_PassesSearchConfigToNovaThemeWhenSearchIsProvided_Result,
  Tests_Preset_Preset_PassesSearchConfigToNovaThemeWhenSearchIsProvided_ThemeCount,
  Tests_Preset_Preset_PrefersConsumerDocusaurusPluginsToKeepValidationInOneDependencyTree_DocsPlugin,
  Tests_Preset_Preset_PrefersConsumerDocusaurusPluginsToKeepValidationInOneDependencyTree_DocsPluginDirectory,
  Tests_Preset_Preset_PrefersConsumerDocusaurusPluginsToKeepValidationInOneDependencyTree_Result,
  Tests_Preset_Preset_PrefersConsumerDocusaurusPluginsToKeepValidationInOneDependencyTree_SiteDirectory,
  Tests_Preset_Preset_ReturnsDocsBlogPagesSitemapSvgrPluginsAndNovaThemeByDefault_PluginCount,
  Tests_Preset_Preset_ReturnsDocsBlogPagesSitemapSvgrPluginsAndNovaThemeByDefault_Result,
  Tests_Preset_Preset_ReturnsDocsBlogPagesSitemapSvgrPluginsAndNovaThemeByDefault_ThemeCount,
} from '../types/tests/preset.test.d.ts';

/**
 * Tests - Preset - Preset.
 *
 * @since 0.15.0
 */
describe('preset', async () => {
  it('accepts only required preset option', () => {
    const result: Tests_Preset_Preset_AcceptsOnlyRequiredPresetOption_Result = preset(
      { siteDir: '/mock' },
      { preset: 'foundry' },
    );

    const pluginCount: Tests_Preset_Preset_AcceptsOnlyRequiredPresetOption_PluginCount = result['plugins'].length;
    const themeCount: Tests_Preset_Preset_AcceptsOnlyRequiredPresetOption_ThemeCount = result['themes'].length;

    strictEqual(pluginCount, 8);
    strictEqual(themeCount, 1);

    return;
  });

  it('returns docs, blog, pages, sitemap, svgr plugins and nova theme by default', () => {
    const result: Tests_Preset_Preset_ReturnsDocsBlogPagesSitemapSvgrPluginsAndNovaThemeByDefault_Result = preset(
      { siteDir: '/mock' },
      {
        preset: 'foundry',
        overrides: undefined,
        plugins: {
          docs: undefined,
          blog: undefined,
          pages: undefined,
          sitemap: undefined,
        },
        search: undefined,
        progressBar: undefined,
      },
    );

    const pluginCount: Tests_Preset_Preset_ReturnsDocsBlogPagesSitemapSvgrPluginsAndNovaThemeByDefault_PluginCount = result['plugins'].length;
    const themeCount: Tests_Preset_Preset_ReturnsDocsBlogPagesSitemapSvgrPluginsAndNovaThemeByDefault_ThemeCount = result['themes'].length;

    // Docs, blog, pages, sitemap, svgr, mermaid-tooltip, icons, bundle-guard.
    strictEqual(pluginCount, 8);

    // Nova theme (Mermaid is now integrated natively).
    strictEqual(themeCount, 1);

    return;
  });

  it('excludes blog plugin when blog is false', () => {
    const result: Tests_Preset_Preset_ExcludesBlogPluginWhenBlogIsFalse_Result = preset(
      { siteDir: '/mock' },
      {
        preset: 'foundry',
        overrides: undefined,
        plugins: {
          docs: undefined,
          blog: false,
          pages: undefined,
          sitemap: undefined,
        },
        search: undefined,
        progressBar: undefined,
      },
    );

    const pluginCount: Tests_Preset_Preset_ExcludesBlogPluginWhenBlogIsFalse_PluginCount = result['plugins'].length;

    // Docs, pages, sitemap, svgr, mermaid-tooltip, icons, bundle-guard (no blog).
    strictEqual(pluginCount, 7);

    return;
  });

  it('excludes pages plugin when pages is false', () => {
    const result: Tests_Preset_Preset_ExcludesPagesPluginWhenPagesIsFalse_Result = preset(
      { siteDir: '/mock' },
      {
        preset: 'foundry',
        overrides: undefined,
        plugins: {
          docs: undefined,
          blog: undefined,
          pages: false,
          sitemap: undefined,
        },
        search: undefined,
        progressBar: undefined,
      },
    );

    const pluginCount: Tests_Preset_Preset_ExcludesPagesPluginWhenPagesIsFalse_PluginCount = result['plugins'].length;

    // Docs, blog, sitemap, svgr, mermaid-tooltip, icons, bundle-guard (no pages).
    strictEqual(pluginCount, 7);

    return;
  });

  it('excludes sitemap plugin when sitemap is false', () => {
    const result: Tests_Preset_Preset_ExcludesSitemapPluginWhenSitemapIsFalse_Result = preset(
      { siteDir: '/mock' },
      {
        preset: 'foundry',
        overrides: undefined,
        plugins: {
          docs: undefined,
          blog: undefined,
          pages: undefined,
          sitemap: false,
        },
        search: undefined,
        progressBar: undefined,
      },
    );

    const pluginCount: Tests_Preset_Preset_ExcludesSitemapPluginWhenSitemapIsFalse_PluginCount = result['plugins'].length;

    // Docs, blog, pages, svgr, mermaid-tooltip, icons, bundle-guard (no sitemap).
    strictEqual(pluginCount, 7);

    return;
  });

  it('passes search config to nova theme when search is provided', () => {
    const result: Tests_Preset_Preset_PassesSearchConfigToNovaThemeWhenSearchIsProvided_Result = preset(
      { siteDir: '/mock' },
      {
        preset: 'foundry',
        overrides: undefined,
        plugins: {
          docs: undefined,
          blog: undefined,
          pages: undefined,
          sitemap: undefined,
        },
        search: { hashed: true },
        progressBar: undefined,
      },
    );

    const themeCount: Tests_Preset_Preset_PassesSearchConfigToNovaThemeWhenSearchIsProvided_ThemeCount = result['themes'].length;

    // Nova theme (Mermaid is now integrated natively).
    strictEqual(themeCount, 1);

    return;
  });

  it('passes persistent cache to nova theme when enabled', () => {
    const result: Tests_Preset_Preset_PassesPersistentCacheToNovaThemeWhenEnabled_Result = preset(
      { siteDir: '/mock' },
      {
        preset: 'foundry',
        overrides: undefined,
        plugins: {
          docs: undefined,
          blog: undefined,
          pages: undefined,
          sitemap: undefined,
        },
        persistentCache: true,
        search: false,
        progressBar: undefined,
      },
    );

    const novaTheme: Tests_Preset_Preset_PassesPersistentCacheToNovaThemeWhenEnabled_NovaTheme = result['themes'][0] as Tests_Preset_Preset_PassesPersistentCacheToNovaThemeWhenEnabled_NovaTheme;
    const themeOptions: Tests_Preset_Preset_PassesPersistentCacheToNovaThemeWhenEnabled_ThemeOptions = novaTheme[1];
    const persistentCache: Tests_Preset_Preset_PassesPersistentCacheToNovaThemeWhenEnabled_PersistentCache = themeOptions['persistentCache'];

    strictEqual(persistentCache, true);

    return;
  });

  it('excludes search theme when search is false', () => {
    const result: Tests_Preset_Preset_ExcludesSearchThemeWhenSearchIsFalse_Result = preset(
      { siteDir: '/mock' },
      {
        preset: 'foundry',
        overrides: undefined,
        plugins: {
          docs: undefined,
          blog: undefined,
          pages: undefined,
          sitemap: undefined,
        },
        search: false,
        progressBar: undefined,
      },
    );

    const themeCount: Tests_Preset_Preset_ExcludesSearchThemeWhenSearchIsFalse_ThemeCount = result['themes'].length;

    // Nova theme (Mermaid is now integrated natively).
    strictEqual(themeCount, 1);

    return;
  });

  it('prefers consumer Docusaurus plugins to keep validation in one dependency tree', () => {
    const siteDirectory: Tests_Preset_Preset_PrefersConsumerDocusaurusPluginsToKeepValidationInOneDependencyTree_SiteDirectory = mkdtempSync(join(tmpdir(), 'nova-preset-consumer-'));
    const docsPluginDirectory: Tests_Preset_Preset_PrefersConsumerDocusaurusPluginsToKeepValidationInOneDependencyTree_DocsPluginDirectory = join(siteDirectory, 'node_modules', '@docusaurus', 'plugin-content-docs');

    mkdirSync(docsPluginDirectory, { recursive: true });
    writeFileSync(join(docsPluginDirectory, 'package.json'), JSON.stringify({
      name: '@docusaurus/plugin-content-docs',
      version: '0.0.0-consumer',
      main: 'index.js',
    }));
    writeFileSync(join(docsPluginDirectory, 'index.js'), 'module.exports = () => ({ name: "consumer-docs" });\n');

    try {
      const result: Tests_Preset_Preset_PrefersConsumerDocusaurusPluginsToKeepValidationInOneDependencyTree_Result = preset(
        { siteDir: siteDirectory },
        { preset: 'foundry' },
      );
      const docsPlugin: Tests_Preset_Preset_PrefersConsumerDocusaurusPluginsToKeepValidationInOneDependencyTree_DocsPlugin = result['plugins'][0] as Tests_Preset_Preset_PrefersConsumerDocusaurusPluginsToKeepValidationInOneDependencyTree_DocsPlugin;

      strictEqual(docsPlugin[0], realpathSync(join(docsPluginDirectory, 'index.js')));
    } finally {
      rmSync(siteDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('forwards defaultLocaleOnlyPaths to nova theme', () => {
    const result: Tests_Preset_Preset_ForwardsDefaultLocaleOnlyPathsToNovaTheme_Result = preset(
      { siteDir: '/mock' },
      {
        preset: 'foundry',
        defaultLocaleOnlyPaths: [
          '/privacy',
          '/terms',
        ],
      },
    );
    const novaTheme: Tests_Preset_Preset_ForwardsDefaultLocaleOnlyPathsToNovaTheme_NovaTheme = result['themes'][0] as Tests_Preset_Preset_ForwardsDefaultLocaleOnlyPathsToNovaTheme_NovaTheme;
    const themeOptions: Tests_Preset_Preset_ForwardsDefaultLocaleOnlyPathsToNovaTheme_ThemeOptions = novaTheme[1];

    deepStrictEqual(themeOptions['defaultLocaleOnlyPaths'], [
      '/privacy',
      '/terms',
    ]);

    return;
  });

  it('appends non-default-locale sitemap ignorePatterns while preserving user patterns', () => {
    const defaultLocaleResult: Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_DefaultLocaleResult = preset(
      {
        siteDir: '/mock',
        baseUrl: '/docs-site/',
        i18n: {
          defaultLocale: 'en',
          currentLocale: 'en',
          locales: [
            'en',
            'fr',
          ],
          localeConfigs: {
            en: { baseUrl: '/docs-site/' },
            fr: { baseUrl: '/docs-site/fr/' },
          },
        },
      },
      {
        preset: 'foundry',
        defaultLocaleOnlyPaths: ['/privacy'],
        plugins: {
          sitemap: {
            ignorePatterns: ['/docs-site/tags/**'],
          },
        },
      },
    );
    const defaultSitemapPlugin: Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_DefaultSitemapPlugin = defaultLocaleResult['plugins'][3] as Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_DefaultSitemapPlugin;
    const defaultSitemapOptions: Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_DefaultSitemapOptions = defaultSitemapPlugin[1];

    deepStrictEqual(defaultSitemapOptions['ignorePatterns'], ['/docs-site/tags/**']);

    const frenchResult: Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_FrenchResult = preset(
      {
        siteDir: '/mock',
        baseUrl: '/docs-site/fr/',
        i18n: {
          defaultLocale: 'en',
          currentLocale: 'fr',
          locales: [
            'en',
            'fr',
          ],
          localeConfigs: {
            en: { baseUrl: '/docs-site/' },
            fr: { baseUrl: '/docs-site/fr/' },
          },
        },
      },
      {
        preset: 'foundry',
        defaultLocaleOnlyPaths: [
          '/privacy',
          '/legal/terms/',
        ],
        plugins: {
          sitemap: {
            ignorePatterns: ['/docs-site/fr/tags/**'],
          },
        },
      },
    );
    const frenchSitemapPlugin: Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_FrenchSitemapPlugin = frenchResult['plugins'][3] as Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_FrenchSitemapPlugin;
    const frenchSitemapOptions: Tests_Preset_Preset_AppendsNonDefaultLocaleSitemapIgnorePatternsWhilePreservingUserPatterns_FrenchSitemapOptions = frenchSitemapPlugin[1];

    deepStrictEqual(frenchSitemapOptions['ignorePatterns'], [
      '/docs-site/fr/tags/**',
      '/docs-site/fr/privacy',
      '/docs-site/fr/privacy/',
      '/docs-site/fr/legal/terms',
      '/docs-site/fr/legal/terms/',
    ]);

    return;
  });

  return;
});
