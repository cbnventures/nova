import type {
  Lib_RehypeShiki_RehypeShiki_Options,
  Lib_RehypeShiki_RehypeShiki_Returns,
} from './lib/rehype-shiki.d.ts';
import type {
  Options_PluginOptions_CookieGate,
  Options_PluginOptions_Preset,
  Options_PluginOptions_ProgressBar,
  Options_PluginOptions_Search,
} from './options.d.ts';

/**
 * Preset - Preset.
 *
 * @since 0.15.0
 */
export type Preset_Preset_ContextSiteDirectory = string;

export type Preset_Preset_Context = {
  siteDir: Preset_Preset_ContextSiteDirectory;
  [key: string]: unknown;
};

export type Preset_Preset_OptionsPreset = Options_PluginOptions_Preset;

export type Preset_Preset_OptionsOverrides = Record<string, unknown> | undefined;

export type Preset_Preset_OptionsPluginsDocs = Record<string, unknown> | undefined;

export type Preset_Preset_OptionsPluginsBlog = Record<string, unknown> | false | undefined;

export type Preset_Preset_OptionsPluginsPages = Record<string, unknown> | false | undefined;

export type Preset_Preset_OptionsPluginsSitemap = Record<string, unknown> | false | undefined;

export type Preset_Preset_OptionsPlugins = {
  docs?: Preset_Preset_OptionsPluginsDocs;
  blog?: Preset_Preset_OptionsPluginsBlog;
  pages?: Preset_Preset_OptionsPluginsPages;
  sitemap?: Preset_Preset_OptionsPluginsSitemap;
};

export type Preset_Preset_OptionsCookieGate = Options_PluginOptions_CookieGate;

export type Preset_Preset_OptionsAnalyticsGoogleAnalyticsMeasurementId = string;

export type Preset_Preset_OptionsAnalyticsGoogleAnalytics = {
  measurementId: Preset_Preset_OptionsAnalyticsGoogleAnalyticsMeasurementId;
} | undefined;

export type Preset_Preset_OptionsAnalyticsMetaPixelPixelId = string;

export type Preset_Preset_OptionsAnalyticsMetaPixel = {
  pixelId: Preset_Preset_OptionsAnalyticsMetaPixelPixelId;
} | undefined;

export type Preset_Preset_OptionsAnalyticsClarityProjectId = string;

export type Preset_Preset_OptionsAnalyticsClarity = {
  projectId: Preset_Preset_OptionsAnalyticsClarityProjectId;
} | undefined;

export type Preset_Preset_OptionsAnalytics = {
  googleAnalytics?: Preset_Preset_OptionsAnalyticsGoogleAnalytics;
  metaPixel?: Preset_Preset_OptionsAnalyticsMetaPixel;
  clarity?: Preset_Preset_OptionsAnalyticsClarity;
};

export type Preset_Preset_OptionsPersistentCache = boolean | undefined;

export type Preset_Preset_OptionsSearch = Record<string, unknown> | false | undefined;

export type Preset_Preset_OptionsProgressBar = Options_PluginOptions_ProgressBar | undefined;

export type Preset_Preset_OptionsIconSafelist = string[] | undefined;

export type Preset_Preset_OptionsMaxBundleFileSize = number | false | undefined;

export type Preset_Preset_OptionsDefaultLocaleOnlyPaths = string[] | undefined;

export type Preset_Preset_Options = {
  preset: Preset_Preset_OptionsPreset;
  overrides?: Preset_Preset_OptionsOverrides;
  plugins?: Preset_Preset_OptionsPlugins;
  cookieGate?: Preset_Preset_OptionsCookieGate;
  analytics?: Preset_Preset_OptionsAnalytics;
  persistentCache?: Preset_Preset_OptionsPersistentCache;
  search?: Preset_Preset_OptionsSearch;
  progressBar?: Preset_Preset_OptionsProgressBar;
  iconSafelist?: Preset_Preset_OptionsIconSafelist;
  maxBundleFileSize?: Preset_Preset_OptionsMaxBundleFileSize;
  defaultLocaleOnlyPaths?: Preset_Preset_OptionsDefaultLocaleOnlyPaths;
  [key: string]: unknown;
};

export type Preset_Preset_Plugin = [string, Record<string, unknown>] | string;

export type Preset_Preset_Theme = [string, Record<string, unknown>] | string;

export type Preset_Preset_ReturnsPlugins = Preset_Preset_Plugin[];

export type Preset_Preset_ReturnsThemes = Preset_Preset_Theme[];

export type Preset_Preset_Returns = {
  plugins: Preset_Preset_ReturnsPlugins;
  themes: Preset_Preset_ReturnsThemes;
};

export type Preset_Preset_Plugins = Preset_Preset_Plugin[];

export type Preset_Preset_Themes = Preset_Preset_Theme[];

export type Preset_Preset_PluginOptions = Preset_Preset_OptionsPlugins;

export type Preset_Preset_CookieGate = Preset_Preset_OptionsCookieGate;

export type Preset_Preset_CookieGateServerValue = Extract<Preset_Preset_OptionsCookieGate, {
  endpoint: string;
}>;

export type Preset_Preset_CookieGateServer = Preset_Preset_CookieGateServerValue | undefined;

export type Preset_Preset_AnalyticsOptions = Preset_Preset_OptionsAnalytics;

export type Preset_Preset_CurrentFilePath = string;

export type Preset_Preset_CurrentDirectory = string;

export type Preset_Preset_ShikiThemes_Light = string;

export type Preset_Preset_ShikiThemes_Dark = string;

export type Preset_Preset_ShikiThemes = {
  light: Preset_Preset_ShikiThemes_Light;
  dark: Preset_Preset_ShikiThemes_Dark;
};

export type Preset_Preset_RehypePluginFunction = (options: Lib_RehypeShiki_RehypeShiki_Options) => Lib_RehypeShiki_RehypeShiki_Returns;

export type Preset_Preset_RehypePlugin = [Preset_Preset_RehypePluginFunction, Preset_Preset_ShikiThemes];

export type Preset_Preset_DocsRehypePlugins = unknown[];

export type Preset_Preset_MergedDocsBeforeDefaultRehypePlugins = unknown[];

export type Preset_Preset_MergedDocsOptions = Record<string, unknown>;

export type Preset_Preset_DocsPlugin = Preset_Preset_Plugin;

export type Preset_Preset_BlogRehypePlugins = unknown[];

export type Preset_Preset_MergedBlogBeforeDefaultRehypePlugins = unknown[];

export type Preset_Preset_MergedBlogOptions = Record<string, unknown>;

export type Preset_Preset_BlogPlugin = Preset_Preset_Plugin;

export type Preset_Preset_PagesRehypePlugins = unknown[];

export type Preset_Preset_MergedPagesBeforeDefaultRehypePlugins = unknown[];

export type Preset_Preset_MergedPagesOptions = Record<string, unknown>;

export type Preset_Preset_PagesPlugin = Preset_Preset_Plugin;

export type Preset_Preset_DefaultLocaleOnlyPaths = string[];

export type Preset_Preset_SitemapOptions = Record<string, unknown>;

export type Preset_Preset_MergedSitemapOptions = Record<string, unknown>;

export type Preset_Preset_I18nConfig_CurrentLocale = unknown;

export type Preset_Preset_I18nConfig_DefaultLocale = unknown;

export type Preset_Preset_I18nConfig_LocaleConfig_BaseUrl = unknown;

export type Preset_Preset_I18nConfig_LocaleConfig = {
  baseUrl?: Preset_Preset_I18nConfig_LocaleConfig_BaseUrl;
  [key: string]: unknown;
};

export type Preset_Preset_I18nConfig_LocaleConfigs = Record<string, Preset_Preset_I18nConfig_LocaleConfig> | undefined;

export type Preset_Preset_I18nConfig = {
  currentLocale?: Preset_Preset_I18nConfig_CurrentLocale;
  defaultLocale?: Preset_Preset_I18nConfig_DefaultLocale;
  localeConfigs?: Preset_Preset_I18nConfig_LocaleConfigs;
  [key: string]: unknown;
} | undefined;

export type Preset_Preset_CurrentLocale = Preset_Preset_I18nConfig_CurrentLocale;

export type Preset_Preset_DefaultLocale = Preset_Preset_I18nConfig_DefaultLocale;

export type Preset_Preset_SiteConfig_BaseUrl = unknown;

export type Preset_Preset_SiteConfig = {
  baseUrl?: Preset_Preset_SiteConfig_BaseUrl;
  [key: string]: unknown;
} | undefined;

export type Preset_Preset_LocaleConfigs = Preset_Preset_I18nConfig_LocaleConfigs;

export type Preset_Preset_LocaleConfig = Preset_Preset_I18nConfig_LocaleConfig | undefined;

export type Preset_Preset_LocaleBaseUrl = string;

export type Preset_Preset_ExistingSitemapIgnorePatterns = string[];

export type Preset_Preset_GeneratedSitemapIgnorePatterns = string[];

export type Preset_Preset_MergedSitemapIgnorePatterns = string[];

export type Preset_Preset_SitemapPlugin = Preset_Preset_Plugin;

export type Preset_Preset_SvgrPlugin = Preset_Preset_Plugin;

export type Preset_Preset_MermaidTooltipPlugin = string;

export type Preset_Preset_IconsPlugin = Preset_Preset_Plugin;

export type Preset_Preset_BundleGuardPlugin = Preset_Preset_Plugin;

export type Preset_Preset_AnalyticsPluginOptions = Record<string, unknown>;

export type Preset_Preset_CookieGateTags = NonNullable<Preset_Preset_CookieGateServerValue['tags']>;

export type Preset_Preset_AnalyticsPlugin = Preset_Preset_Plugin;

export type Preset_Preset_ThemeOptionsCookieGate = Options_PluginOptions_CookieGate;

export type Preset_Preset_ThemeOptionsPreset = Options_PluginOptions_Preset;

export type Preset_Preset_ThemeOptionsOverrides = Preset_Preset_OptionsOverrides;

export type Preset_Preset_ThemeOptionsPersistentCache = Preset_Preset_OptionsPersistentCache;

export type Preset_Preset_ThemeOptionsProgressBar = Preset_Preset_OptionsProgressBar;

export type Preset_Preset_ThemeOptionsSearch = Options_PluginOptions_Search | undefined;

export type Preset_Preset_ThemeOptionsDefaultLocaleOnlyPaths = Preset_Preset_OptionsDefaultLocaleOnlyPaths;

export type Preset_Preset_ThemeOptions = {
  cookieGate?: Preset_Preset_ThemeOptionsCookieGate;
  preset: Preset_Preset_ThemeOptionsPreset;
  overrides: Preset_Preset_ThemeOptionsOverrides;
  persistentCache: Preset_Preset_ThemeOptionsPersistentCache;
  progressBar: Preset_Preset_ThemeOptionsProgressBar;
  search: Preset_Preset_ThemeOptionsSearch;
  defaultLocaleOnlyPaths?: Preset_Preset_ThemeOptionsDefaultLocaleOnlyPaths;
};

export type Preset_Preset_ThemePath = string;

export type Preset_Preset_NovaTheme = Preset_Preset_Theme;
