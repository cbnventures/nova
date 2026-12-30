import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { cookieGateTagDefaults } from './lib/cookie-gate.js';
import { buildDefaultLocaleOnlySitemapIgnorePatterns } from './lib/default-locale-only.js';
import { resolveModulePathForSite } from './lib/module-loader.js';
import { rehypeShiki } from './lib/rehype-shiki.js';
import { getShikiThemes } from './lib/shiki-themes.js';

import type {
  Preset_Preset_AnalyticsOptions,
  Preset_Preset_AnalyticsPlugin,
  Preset_Preset_AnalyticsPluginOptions,
  Preset_Preset_BlogPlugin,
  Preset_Preset_BlogRehypePlugins,
  Preset_Preset_BundleGuardPlugin,
  Preset_Preset_Context,
  Preset_Preset_CookieGate,
  Preset_Preset_CookieGateServer,
  Preset_Preset_CookieGateTags,
  Preset_Preset_CurrentDirectory,
  Preset_Preset_CurrentFilePath,
  Preset_Preset_CurrentLocale,
  Preset_Preset_DefaultLocale,
  Preset_Preset_DefaultLocaleOnlyPaths,
  Preset_Preset_DocsPlugin,
  Preset_Preset_DocsRehypePlugins,
  Preset_Preset_ExistingSitemapIgnorePatterns,
  Preset_Preset_GeneratedSitemapIgnorePatterns,
  Preset_Preset_I18nConfig,
  Preset_Preset_IconsPlugin,
  Preset_Preset_LocaleBaseUrl,
  Preset_Preset_LocaleConfig,
  Preset_Preset_LocaleConfigs,
  Preset_Preset_MergedBlogBeforeDefaultRehypePlugins,
  Preset_Preset_MergedBlogOptions,
  Preset_Preset_MergedDocsBeforeDefaultRehypePlugins,
  Preset_Preset_MergedDocsOptions,
  Preset_Preset_MergedPagesBeforeDefaultRehypePlugins,
  Preset_Preset_MergedPagesOptions,
  Preset_Preset_MergedSitemapIgnorePatterns,
  Preset_Preset_MergedSitemapOptions,
  Preset_Preset_MermaidTooltipPlugin,
  Preset_Preset_NovaTheme,
  Preset_Preset_Options,
  Preset_Preset_PagesPlugin,
  Preset_Preset_PagesRehypePlugins,
  Preset_Preset_PluginOptions,
  Preset_Preset_Plugins,
  Preset_Preset_RehypePlugin,
  Preset_Preset_Returns,
  Preset_Preset_ShikiThemes,
  Preset_Preset_SiteConfig,
  Preset_Preset_SitemapOptions,
  Preset_Preset_SitemapPlugin,
  Preset_Preset_SvgrPlugin,
  Preset_Preset_ThemeOptions,
  Preset_Preset_ThemePath,
  Preset_Preset_Themes,
} from './types/preset.d.ts';

/**
 * Preset - Preset.
 *
 * Docusaurus preset factory function that assembles the full plugin and
 * theme stack from a single options object, forwarding each section to its
 * corresponding Docusaurus plugin.
 *
 * @param {Preset_Preset_Context} context - Context.
 * @param {Preset_Preset_Options} options - Options.
 *
 * @returns {Preset_Preset_Returns}
 *
 * @since 0.15.0
 */
function preset(context: Preset_Preset_Context, options: Preset_Preset_Options): Preset_Preset_Returns {
  const plugins: Preset_Preset_Plugins = [];
  const themes: Preset_Preset_Themes = [];
  const pluginOptions: Preset_Preset_PluginOptions = options['plugins'] ?? {};

  // A real CookieGate banner gates the trackers by consent. The demo banner never grants consent, so it gets none.
  const cookieGate: Preset_Preset_CookieGate = options['cookieGate'];
  const cookieGateServer: Preset_Preset_CookieGateServer = (cookieGate !== undefined && 'endpoint' in cookieGate) ? cookieGate : undefined;
  const analyticsOptions: Preset_Preset_AnalyticsOptions = (cookieGate === undefined || cookieGateServer !== undefined) ? (options['analytics'] ?? {}) : {};

  // Resolve the directory of this compiled preset module so local plugin and
  // theme paths can be constructed without a runtime file-existence check that
  // fails before the `.js` build output has been emitted.
  const currentFilePath: Preset_Preset_CurrentFilePath = fileURLToPath(import.meta.url);
  const currentDirectory: Preset_Preset_CurrentDirectory = dirname(currentFilePath);

  // Resolve Shiki themes and create the rehype plugin config.
  const shikiThemes: Preset_Preset_ShikiThemes = getShikiThemes(options['preset']);
  const rehypePlugin: Preset_Preset_RehypePlugin = [
    rehypeShiki,
    shikiThemes,
  ];

  // Docs plugin (always included).
  const docsRehypePlugins: Preset_Preset_DocsRehypePlugins = (pluginOptions['docs'] ?? {})['beforeDefaultRehypePlugins'] as Preset_Preset_DocsRehypePlugins ?? [];
  const mergedDocsBeforeDefaultRehypePlugins: Preset_Preset_MergedDocsBeforeDefaultRehypePlugins = [
    rehypePlugin,
    ...docsRehypePlugins,
  ];
  const mergedDocsOptions: Preset_Preset_MergedDocsOptions = {
    ...(pluginOptions['docs'] ?? {}),
    beforeDefaultRehypePlugins: mergedDocsBeforeDefaultRehypePlugins,
  };
  const docsPlugin: Preset_Preset_DocsPlugin = [
    resolveModulePathForSite('@docusaurus/plugin-content-docs', context['siteDir']),
    mergedDocsOptions,
  ];

  plugins.push(docsPlugin);

  // Blog plugin (unless blog: false).
  if (pluginOptions['blog'] !== false) {
    const blogRehypePlugins: Preset_Preset_BlogRehypePlugins = (pluginOptions['blog'] ?? {})['beforeDefaultRehypePlugins'] as Preset_Preset_BlogRehypePlugins ?? [];
    const mergedBlogBeforeDefaultRehypePlugins: Preset_Preset_MergedBlogBeforeDefaultRehypePlugins = [
      rehypePlugin,
      ...blogRehypePlugins,
    ];
    const mergedBlogOptions: Preset_Preset_MergedBlogOptions = {
      ...(pluginOptions['blog'] ?? {}),
      beforeDefaultRehypePlugins: mergedBlogBeforeDefaultRehypePlugins,
    };
    const blogPlugin: Preset_Preset_BlogPlugin = [
      resolveModulePathForSite('@docusaurus/plugin-content-blog', context['siteDir']),
      mergedBlogOptions,
    ];

    plugins.push(blogPlugin);
  }

  // Pages plugin (unless pages: false).
  if (pluginOptions['pages'] !== false) {
    const pagesRehypePlugins: Preset_Preset_PagesRehypePlugins = (pluginOptions['pages'] ?? {})['beforeDefaultRehypePlugins'] as Preset_Preset_PagesRehypePlugins ?? [];
    const mergedPagesBeforeDefaultRehypePlugins: Preset_Preset_MergedPagesBeforeDefaultRehypePlugins = [
      rehypePlugin,
      ...pagesRehypePlugins,
    ];
    const mergedPagesOptions: Preset_Preset_MergedPagesOptions = {
      ...(pluginOptions['pages'] ?? {}),
      beforeDefaultRehypePlugins: mergedPagesBeforeDefaultRehypePlugins,
    };
    const pagesPlugin: Preset_Preset_PagesPlugin = [
      resolveModulePathForSite('@docusaurus/plugin-content-pages', context['siteDir']),
      mergedPagesOptions,
    ];

    plugins.push(pagesPlugin);
  }

  // Sitemap plugin (unless sitemap: false).
  const defaultLocaleOnlyPaths: Preset_Preset_DefaultLocaleOnlyPaths = options['defaultLocaleOnlyPaths'] ?? [];

  if (pluginOptions['sitemap'] !== false) {
    const sitemapOptions: Preset_Preset_SitemapOptions = pluginOptions['sitemap'] ?? {};
    let mergedSitemapOptions: Preset_Preset_MergedSitemapOptions = sitemapOptions;
    const i18nConfig: Preset_Preset_I18nConfig = context['i18n'] as Preset_Preset_I18nConfig;

    if (
      i18nConfig !== undefined
      && defaultLocaleOnlyPaths.length > 0
    ) {
      const currentLocale: Preset_Preset_CurrentLocale = i18nConfig['currentLocale'];
      const defaultLocale: Preset_Preset_DefaultLocale = i18nConfig['defaultLocale'];

      if (
        typeof currentLocale === 'string'
        && typeof defaultLocale === 'string'
        && currentLocale !== defaultLocale
      ) {
        const siteConfig: Preset_Preset_SiteConfig = context['siteConfig'] as Preset_Preset_SiteConfig;
        const localeConfigs: Preset_Preset_LocaleConfigs = i18nConfig['localeConfigs'];
        const localeConfig: Preset_Preset_LocaleConfig = (localeConfigs !== undefined) ? localeConfigs[currentLocale] : undefined;
        let localeBaseUrl: Preset_Preset_LocaleBaseUrl = `/${currentLocale}/`;

        if (typeof context['baseUrl'] === 'string') {
          localeBaseUrl = context['baseUrl'];
        } else if (siteConfig !== undefined && typeof siteConfig['baseUrl'] === 'string') {
          localeBaseUrl = siteConfig['baseUrl'];
        } else if (localeConfig !== undefined && typeof localeConfig['baseUrl'] === 'string') {
          localeBaseUrl = localeConfig['baseUrl'];
        }

        const existingSitemapIgnorePatterns: Preset_Preset_ExistingSitemapIgnorePatterns = (Array.isArray(sitemapOptions['ignorePatterns']) === true) ? sitemapOptions['ignorePatterns'] as Preset_Preset_ExistingSitemapIgnorePatterns : [];
        const generatedSitemapIgnorePatterns: Preset_Preset_GeneratedSitemapIgnorePatterns = buildDefaultLocaleOnlySitemapIgnorePatterns(localeBaseUrl, defaultLocaleOnlyPaths);
        const mergedSitemapIgnorePatterns: Preset_Preset_MergedSitemapIgnorePatterns = [...existingSitemapIgnorePatterns];

        for (const generatedPattern of generatedSitemapIgnorePatterns) {
          if (mergedSitemapIgnorePatterns.includes(generatedPattern) === false) {
            mergedSitemapIgnorePatterns.push(generatedPattern);
          }
        }

        mergedSitemapOptions = {
          ...sitemapOptions,
          ignorePatterns: mergedSitemapIgnorePatterns,
        };
      }
    }

    const sitemapPlugin: Preset_Preset_SitemapPlugin = [
      resolveModulePathForSite('@docusaurus/plugin-sitemap', context['siteDir']),
      mergedSitemapOptions,
    ];

    plugins.push(sitemapPlugin);
  }

  // SVGR plugin (always included).
  const svgrPlugin: Preset_Preset_SvgrPlugin = resolveModulePathForSite('@docusaurus/plugin-svgr', context['siteDir']);

  plugins.push(svgrPlugin);

  // Mermaid runtime tooltip handler (always included). Adds the small
  // client-side script that turns the `title` attribute Mermaid emits on
  // clickable nodes into the styled `div.mermaidTooltip` on hover, matching
  // the styling already provided by `theme/Mermaid/style.css`.
  const mermaidTooltipPlugin: Preset_Preset_MermaidTooltipPlugin = resolve(currentDirectory, 'plugins/mermaid-tooltip/index.js');

  plugins.push(mermaidTooltipPlugin);

  // Icon scan plugin (always included). Discovers every Iconify identifier the
  // site references and generates a client module registering only those icons,
  // so whole Iconify collections are never bundled into the browser entry.
  const iconsPlugin: Preset_Preset_IconsPlugin = [
    resolve(currentDirectory, 'plugins/icons/index.js'),
    {
      iconSafelist: options['iconSafelist'],
    },
  ];

  plugins.push(iconsPlugin);

  // Bundle size guard (always included). Fails the production build if any
  // emitted JavaScript bundle file exceeds the configured size limit, so a
  // bundle-size regression is caught before it ships.
  const bundleGuardPlugin: Preset_Preset_BundleGuardPlugin = [
    resolve(currentDirectory, 'plugins/bundle-guard/index.js'),
    {
      maxBundleFileSize: options['maxBundleFileSize'],
    },
  ];

  plugins.push(bundleGuardPlugin);

  // Direct analytics plugin (if any of Google Analytics, Meta Pixel or Clarity is provided).
  if (
    analyticsOptions['googleAnalytics'] !== undefined
    || analyticsOptions['metaPixel'] !== undefined
    || analyticsOptions['clarity'] !== undefined
  ) {
    const analyticsPluginOptions: Preset_Preset_AnalyticsPluginOptions = {
      googleAnalytics: analyticsOptions['googleAnalytics'],
      metaPixel: analyticsOptions['metaPixel'],
      clarity: analyticsOptions['clarity'],
    };

    if (cookieGateServer !== undefined) {
      const cookieGateTags: Preset_Preset_CookieGateTags = cookieGateServer['tags'] ?? {};

      Reflect.set(analyticsPluginOptions, 'cookieGateTags', {
        googleAnalytics: cookieGateTags['googleAnalytics'] ?? cookieGateTagDefaults['googleAnalytics'],
        metaPixel: cookieGateTags['metaPixel'] ?? cookieGateTagDefaults['metaPixel'],
        clarity: cookieGateTags['clarity'] ?? cookieGateTagDefaults['clarity'],
      });
    }

    const analyticsPlugin: Preset_Preset_AnalyticsPlugin = [
      resolve(currentDirectory, 'plugins/analytics/index.js'),
      analyticsPluginOptions,
    ];

    plugins.push(analyticsPlugin);
  }

  // Nova theme (always included).
  const themeOptions: Preset_Preset_ThemeOptions = {
    preset: options['preset'],
    overrides: options['overrides'],
    cookieGate: options['cookieGate'],
    persistentCache: options['persistentCache'],
    progressBar: options['progressBar'],
    search: options['search'],
    defaultLocaleOnlyPaths: options['defaultLocaleOnlyPaths'],
  };
  const themePath: Preset_Preset_ThemePath = resolve(currentDirectory, 'index.js');
  const novaTheme: Preset_Preset_NovaTheme = [
    themePath,
    themeOptions,
  ];

  themes.push(novaTheme);

  return {
    plugins,
    themes,
  };
}

export default preset;
