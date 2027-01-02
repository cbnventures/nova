import { deepStrictEqual, strictEqual } from 'node:assert/strict';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  describe, expect, it, vi,
} from 'vitest';

import theme, { getSwizzleConfig, validateOptions } from '../index.js';
import { prepareSelfHostedFonts } from '../lib/self-hosted-fonts.js';

import type {
  Tests_Index_ThemePlugin_ConfiguresPostCSSWebpackAndTranslations_DefaultMessages,
  Tests_Index_ThemePlugin_ConfiguresPostCSSWebpackAndTranslations_SiteDir,
  Tests_Index_ThemePlugin_DownloadsTheConfiguredFontsWhenContentLoads_AddRoute,
  Tests_Index_ThemePlugin_DownloadsTheConfiguredFontsWhenContentLoads_SiteDir,
  Tests_Index_ThemePlugin_ExposesThemePathsClientModulesAndSwizzleConfig_SiteDir,
  Tests_Index_ThemePlugin_ExposesThemePathsClientModulesAndSwizzleConfig_WithoutProgressBarModules,
  Tests_Index_ThemePlugin_ExposesThemePathsClientModulesAndSwizzleConfig_WithProgressBarModules,
  Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_AddRoute,
  Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_AddRouteDisabled,
  Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_CapturedGlobalData,
  Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_DisabledGlobalData,
  Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_DisabledOutputDirectory,
  Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_OutDir,
  Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_SetGlobalData,
  Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_SiteDir,
  Tests_Index_ThemePlugin_InjectsColorModeAndAnnouncementBarScriptsWithoutGoogleFontsTags_HtmlTags,
  Tests_Index_ThemePlugin_InjectsColorModeAndAnnouncementBarScriptsWithoutGoogleFontsTags_PreBodyText,
  Tests_Index_ThemePlugin_InjectsColorModeAndAnnouncementBarScriptsWithoutGoogleFontsTags_SiteDir,
  Tests_Index_ThemePlugin_SkipsInjectingAnnouncementBarScriptWhenIsCloseableIsFalse_HtmlTags,
  Tests_Index_ThemePlugin_SkipsInjectingAnnouncementBarScriptWhenIsCloseableIsFalse_PreBodyText,
  Tests_Index_ThemePlugin_SkipsInjectingAnnouncementBarScriptWhenIsCloseableIsFalse_SiteDir,
} from '../types/tests/index.test.d.ts';

// Font downloads and font webpack rules are covered by the self-hosted fonts tests, so the plugin tests never reach the network.
vi.mock('../lib/self-hosted-fonts.js', () => {
  return {
    buildSelfHostedFontRule: vi.fn(),
    excludeSelfHostedFontsFromInlining: vi.fn(),
    prepareSelfHostedFonts: vi.fn(),
  };
});

/**
 * Tests - Theme Plugin.
 *
 * @since 0.63.0
 */
describe('theme plugin', () => {
  it('exposes theme paths, client modules, and swizzle config', () => {
    const siteDir: Tests_Index_ThemePlugin_ExposesThemePathsClientModulesAndSwizzleConfig_SiteDir = mkdtempSync(join(tmpdir(), 'nova-theme-plugin-'));

    try {
      strictEqual(theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '-test',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          progressBar: {},
        },
        validate: vi.fn(),
      })).getThemePath().endsWith('/theme'), true);

      strictEqual(theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '-test',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          progressBar: {},
        },
        validate: vi.fn(),
      })).getTypeScriptThemePath().endsWith('/theme'), true);

      strictEqual(theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '-test',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          progressBar: {},
        },
        validate: vi.fn(),
      })).getPathsToWatch().length, 2);

      const withProgressBarModules: Tests_Index_ThemePlugin_ExposesThemePathsClientModulesAndSwizzleConfig_WithProgressBarModules = theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '-test',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          progressBar: {},
        },
        validate: vi.fn(),
      })).getClientModules();

      strictEqual(withProgressBarModules.some((modulePath) => modulePath.endsWith('nova-progress-bar.js')), true);
      strictEqual(withProgressBarModules.some((modulePath) => modulePath.endsWith('.docusaurus/docusaurus-theme-nova/nova-fonts.css')), true);

      const withoutProgressBarModules: Tests_Index_ThemePlugin_ExposesThemePathsClientModulesAndSwizzleConfig_WithoutProgressBarModules = theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '-test',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          progressBar: false,
        },
        validate: vi.fn(),
      })).getClientModules();

      strictEqual(withoutProgressBarModules.some((modulePath) => modulePath.endsWith('nova-progress-bar.js')), false);
      deepStrictEqual(getSwizzleConfig()['components']['Footer'], {
        actions: {
          eject: 'safe',
          wrap: 'safe',
        },
      });
      deepStrictEqual(getSwizzleConfig()['components']['DocItem/Content'], {
        actions: {
          eject: 'unsafe',
          wrap: 'safe',
        },
      });
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('injects color mode and announcement bar scripts without Google Fonts tags', () => {
    const siteDir: Tests_Index_ThemePlugin_InjectsColorModeAndAnnouncementBarScriptsWithoutGoogleFontsTags_SiteDir = mkdtempSync(join(tmpdir(), 'nova-theme-tags-'));

    try {
      const htmlTags: Tests_Index_ThemePlugin_InjectsColorModeAndAnnouncementBarScriptsWithoutGoogleFontsTags_HtmlTags = theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '-ns',
          type: 'sessionStorage',
        },
        siteConfig: {
          themeConfig: {
            colorMode: {
              defaultMode: 'dark',
              disableSwitch: true,
            },
            announcementBar: {
              content: 'Maintenance notice',
            },
          },
        },
      }, validateOptions({
        options: { preset: 'foundry' },
        validate: vi.fn(),
      })).injectHtmlTags();

      const preBodyText: Tests_Index_ThemePlugin_InjectsColorModeAndAnnouncementBarScriptsWithoutGoogleFontsTags_PreBodyText = htmlTags['preBodyTags'].map((tag) => tag['innerHTML'] ?? '').join('\n');

      strictEqual(JSON.stringify(htmlTags['headTags']).includes('fonts.googleapis.com'), false);
      strictEqual(JSON.stringify(htmlTags['headTags']).includes('fonts.gstatic.com'), false);

      strictEqual(preBodyText.includes('docusaurus.announcement.dismiss-ns'), true);
      strictEqual(preBodyText.includes('getQueryStringTheme'), false);
      strictEqual(preBodyText.includes('\'dark\''), true);
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('skips injecting announcement bar script when isCloseable is false', () => {
    const siteDir: Tests_Index_ThemePlugin_SkipsInjectingAnnouncementBarScriptWhenIsCloseableIsFalse_SiteDir = mkdtempSync(join(tmpdir(), 'nova-theme-tags-non-closeable-'));

    try {
      const htmlTags: Tests_Index_ThemePlugin_SkipsInjectingAnnouncementBarScriptWhenIsCloseableIsFalse_HtmlTags = theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '-ns',
          type: 'sessionStorage',
        },
        siteConfig: {
          themeConfig: {
            announcementBar: {
              id: 'fixed-notice',
              content: 'Maintenance notice',
              isCloseable: false,
            },
          },
        },
      }, validateOptions({
        options: { preset: 'foundry' },
        validate: vi.fn(),
      })).injectHtmlTags();

      const preBodyText: Tests_Index_ThemePlugin_SkipsInjectingAnnouncementBarScriptWhenIsCloseableIsFalse_PreBodyText = htmlTags['preBodyTags'].map((tag) => tag['innerHTML'] ?? '').join('\n');

      strictEqual(preBodyText.includes('docusaurus.announcement.dismiss'), false);
      strictEqual(preBodyText.includes('data-announcement-bar-initially-dismissed'), false);
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('configures PostCSS, Webpack, and translations', async () => {
    const siteDir: Tests_Index_ThemePlugin_ConfiguresPostCSSWebpackAndTranslations_SiteDir = mkdtempSync(join(tmpdir(), 'nova-theme-build-'));

    try {
      strictEqual(theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '',
          type: 'localStorage',
        },
        siteConfig: {
          themeConfig: {
            navbar: {
              title: 'Nova Docs',
            },
          },
        },
      }, validateOptions({
        options: { preset: 'foundry' },
        validate: vi.fn(),
      })).configurePostCss({ plugins: [] })['plugins'].length, 1);

      strictEqual(theme({
        siteDir,
        i18n: {
          currentLocale: 'ar',
          localeConfigs: { ar: { direction: 'rtl' } },
        },
        siteStorage: {
          namespace: '',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: { preset: 'foundry' },
        validate: vi.fn(),
      })).configurePostCss({ plugins: [] })['plugins'].length, 2);

      strictEqual(theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: { preset: 'foundry' },
        validate: vi.fn(),
      })).configureWebpack({ mode: 'production' })['cache'], false);

      expect(theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '',
          type: 'localStorage',
        },
        siteConfig: {
          themeConfig: {
            navbar: {
              items: [{
                label: 'Guides',
                to: '/guides',
              }],
            },
          },
        },
      }, validateOptions({
        options: { preset: 'foundry' },
        validate: vi.fn(),
      })).getTranslationFiles()).toMatchObject([{
        path: 'navbar',
        content: { 'item.label.Guides': { message: 'Guides' } },
      }]);

      expect(theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: { preset: 'foundry' },
        validate: vi.fn(),
      })).translateThemeConfig({
        themeConfig: {
          navbar: {
            items: [{
              label: 'Guides',
              to: '/guides',
            }],
          },
        },
        translationFiles: [{
          path: 'navbar',
          content: { 'item.label.Guides': { message: 'Guides pratiques' } },
        }],
      })).toMatchObject({
        navbar: {
          items: [{
            label: 'Guides pratiques',
            to: '/guides',
          }],
        },
      });

      const defaultMessages: Tests_Index_ThemePlugin_ConfiguresPostCSSWebpackAndTranslations_DefaultMessages = await theme({
        siteDir,
        i18n: {
          currentLocale: 'fr',
          localeConfigs: { fr: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: { preset: 'foundry' },
        validate: vi.fn(),
      })).getDefaultCodeTranslationMessages();

      expect(defaultMessages).toMatchObject({
        'theme.AnnouncementBar.closeButtonAriaLabel': 'Fermer l\'annonce',
        'theme.footer.cookiePreferences': 'Vos choix de confidentialité',
      });
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('downloads the configured fonts when content loads', async () => {
    const siteDir: Tests_Index_ThemePlugin_DownloadsTheConfiguredFontsWhenContentLoads_SiteDir = mkdtempSync(join(tmpdir(), 'nova-theme-fonts-'));

    try {
      const addRoute: Tests_Index_ThemePlugin_DownloadsTheConfiguredFontsWhenContentLoads_AddRoute = vi.fn();

      vi.mocked(prepareSelfHostedFonts).mockClear();

      await theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          overrides: {
            fonts: {
              display: 'Space Grotesk',
            },
          },
        },
        validate: vi.fn(),
      })).contentLoaded({
        actions: { addRoute },
      });

      deepStrictEqual(vi.mocked(prepareSelfHostedFonts).mock.calls, [[{
        fonts: {
          display: 'Space Grotesk',
          body: 'Inter',
          code: 'Fira Code',
        },
        fontsDirectory: join(siteDir, '.docusaurus', 'docusaurus-theme-nova', 'fonts'),
        stylesheetPath: join(siteDir, '.docusaurus', 'docusaurus-theme-nova', 'nova-fonts.css'),
      }]]);
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('handles search lifecycle and aggregates global data', async () => {
    const siteDir: Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_SiteDir = mkdtempSync(join(tmpdir(), 'nova-theme-lifecycle-'));
    const outDir: Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_OutDir = join(siteDir, 'build');

    try {
      mkdirSync(outDir, { recursive: true });
      writeFileSync(join(outDir, 'index.html'), '<html><head><title>Home</title></head><body><main><h1>Home</h1><p>Welcome</p></main></body></html>', 'utf-8');

      const addRoute: Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_AddRoute = vi.fn();

      await theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          search: {
            searchResultLimits: 12,
          },
        },
        validate: vi.fn(),
      })).contentLoaded({
        actions: { addRoute },
      });

      strictEqual(vi.mocked(addRoute).mock.calls.length, 1);
      deepStrictEqual(vi.mocked(addRoute).mock.calls, [[{
        path: '/search',
        component: '@theme/SearchPage',
        exact: true,
      }]]);

      await theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          search: {
            searchResultLimits: 12,
          },
        },
        validate: vi.fn(),
      })).postBuild({
        outDir,
        routesPaths: ['/'],
        siteConfig: { baseUrl: '/' },
      });

      strictEqual(existsSync(join(outDir, 'search-manifest.json')), true);

      let capturedGlobalData: Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_CapturedGlobalData = {};
      const setGlobalData: Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_SetGlobalData = vi.fn((data) => {
        capturedGlobalData = data;

        return;
      });

      await theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          search: {
            searchResultLimits: 12,
          },
          cookieGate: {
            endpoint: 'https://consent.example.org',
            bannerId: 'docs',
          },
          defaultLocaleOnlyPaths: ['/privacy'],
        },
        validate: vi.fn(),
      })).allContentLoaded({
        allContent: {
          'docusaurus-plugin-content-docs': {
            default: {
              loadedVersions: [
                {
                  docs: [
                    {
                      permalink: '/docs/intro',
                      description: 'Intro guide',
                    },
                    {
                      permalink: '/docs/empty',
                      description: '',
                    },
                  ],
                },
                {},
              ],
            },
          },
          'docusaurus-plugin-content-blog': {
            default: {
              blogPosts: [
                {
                  metadata: {
                    title: 'First Post',
                    permalink: '/blog/first',
                    description: 'First summary',
                    date: '2026-01-01',
                    authors: [
                      {
                        key: 'alice',
                        name: 'Alice',
                        imageURL: '/img/alice.png',
                        page: { permalink: '/blog/authors/alice' },
                      },
                      {
                        key: 'alice',
                        name: 'Alice Duplicate',
                      },
                      {
                        key: 'bob',
                        name: 'Bob',
                        imageURL: '/img/bob.png',
                      },
                      {
                        name: 'No Key',
                      },
                    ],
                  },
                },
                {
                  metadata: {
                    title: 'First Post Duplicate',
                    permalink: '/blog/first',
                    description: 'Duplicate summary',
                    date: '2026-01-01',
                  },
                },
                {},
              ],
            },
          },
        },
        actions: { setGlobalData },
      });

      deepStrictEqual(capturedGlobalData['docDescriptions'], { '/docs/intro': 'Intro guide' });
      deepStrictEqual(capturedGlobalData['blogPosts'], [{
        title: 'First Post',
        description: 'First summary',
        permalink: '/blog/first',
        date: '2026-01-01',
      }]);
      deepStrictEqual(capturedGlobalData['blogAuthors'], [
        {
          imageURL: '/img/alice.png',
          key: 'alice',
          name: 'Alice',
          permalink: '/blog/authors/alice',
        },
        {
          imageURL: '/img/bob.png',
          key: 'bob',
          name: 'Bob',
          permalink: undefined,
        },
      ]);
      deepStrictEqual(capturedGlobalData['search'], {
        searchResultLimits: 12,
        fuzzyMatchingDistance: 1,
        searchBarShortcutKeymap: 'mod+k',
        highlightSearchTermsOnTargetPage: true,
      });
      strictEqual(capturedGlobalData['cookieGateEnabled'], true);
      deepStrictEqual(capturedGlobalData['defaultLocaleOnlyPaths'], ['/privacy']);

      const addRouteDisabled: Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_AddRouteDisabled = vi.fn();

      await theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          search: false,
        },
        validate: vi.fn(),
      })).contentLoaded({
        actions: { addRoute: addRouteDisabled },
      });

      strictEqual(vi.mocked(addRouteDisabled).mock.calls.length, 0);

      const disabledOutputDirectory: Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_DisabledOutputDirectory = join(siteDir, 'build-without-search');

      mkdirSync(disabledOutputDirectory);
      copyFileSync(join(outDir, 'index.html'), join(disabledOutputDirectory, 'index.html'));

      await theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          search: false,
        },
        validate: vi.fn(),
      })).postBuild({
        outDir: disabledOutputDirectory,
        routesPaths: ['/'],
        siteConfig: { baseUrl: '/' },
      });

      strictEqual(existsSync(join(disabledOutputDirectory, 'search-manifest.json')), false);

      let disabledGlobalData: Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_DisabledGlobalData = {};

      await theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: '',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          search: false,
        },
        validate: vi.fn(),
      })).allContentLoaded({
        allContent: {},
        actions: {
          setGlobalData: vi.fn((data) => {
            disabledGlobalData = data;

            return;
          }),
        },
      });

      strictEqual(disabledGlobalData['search'], undefined);
      strictEqual(disabledGlobalData['cookieGateEnabled'], false);
      deepStrictEqual(disabledGlobalData['defaultLocaleOnlyPaths'], []);
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  return;
});
