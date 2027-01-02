import type { vi } from 'vitest';

import type { Index_Runner_Default_Returns_InjectHtmlTags } from '../index.d.ts';

/**
 * Tests - Index - LibSelfHostedFontsJs - Mock Module.
 *
 * @since 0.70.0
 */
export type Tests_Index_LibSelfHostedFontsJs_MockModule_PrepareSelfHostedFonts = ReturnType<typeof vi['fn']>;

export type Tests_Index_LibSelfHostedFontsJs_MockModule = Readonly<{
  prepareSelfHostedFonts: Tests_Index_LibSelfHostedFontsJs_MockModule_PrepareSelfHostedFonts;
}>;

/**
 * Tests - Index - Theme Plugin - Configures PostCSS Webpack And Translations.
 *
 * @since 0.63.0
 */
export type Tests_Index_ThemePlugin_ConfiguresPostCSSWebpackAndTranslations_SiteDir = string;

export type Tests_Index_ThemePlugin_ConfiguresPostCSSWebpackAndTranslations_DefaultMessages = Record<string, string>;

/**
 * Tests - Index - Theme Plugin - Downloads The Configured Fonts When Content Loads.
 *
 * @since 0.70.0
 */
export type Tests_Index_ThemePlugin_DownloadsTheConfiguredFontsWhenContentLoads_SiteDir = string;

export type Tests_Index_ThemePlugin_DownloadsTheConfiguredFontsWhenContentLoads_AddRoute = (route: Record<string, unknown>) => void;

/**
 * Tests - Index - Theme Plugin - Exposes Theme Paths Client Modules And Swizzle Config.
 *
 * @since 0.63.0
 */
export type Tests_Index_ThemePlugin_ExposesThemePathsClientModulesAndSwizzleConfig_SiteDir = string;

export type Tests_Index_ThemePlugin_ExposesThemePathsClientModulesAndSwizzleConfig_WithProgressBarModules = string[];

export type Tests_Index_ThemePlugin_ExposesThemePathsClientModulesAndSwizzleConfig_WithoutProgressBarModules = string[];

/**
 * Tests - Index - Theme Plugin - Handles Search Lifecycle And Aggregates Global Data.
 *
 * @since 0.63.0
 */
export type Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_SiteDir = string;

export type Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_OutDir = string;

export type Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_AddRoute = (route: Record<string, unknown>) => void;

export type Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_CapturedGlobalData = Record<string, unknown>;

export type Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_SetGlobalData = (data: Record<string, unknown>) => void;

export type Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_AddRouteDisabled = (route: Record<string, unknown>) => void;

export type Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_DisabledOutputDirectory = string;

export type Tests_Index_ThemePlugin_HandlesSearchLifecycleAndAggregatesGlobalData_DisabledGlobalData = Record<string, unknown>;

/**
 * Tests - Index - Theme Plugin - Injects Color Mode And Announcement Bar Scripts Without Google Fonts Tags.
 *
 * @since 0.63.0
 */
export type Tests_Index_ThemePlugin_InjectsColorModeAndAnnouncementBarScriptsWithoutGoogleFontsTags_SiteDir = string;

export type Tests_Index_ThemePlugin_InjectsColorModeAndAnnouncementBarScriptsWithoutGoogleFontsTags_HtmlTags = ReturnType<Index_Runner_Default_Returns_InjectHtmlTags>;

export type Tests_Index_ThemePlugin_InjectsColorModeAndAnnouncementBarScriptsWithoutGoogleFontsTags_PreBodyText = string;

/**
 * Tests - Index - Theme Plugin - Skips Injecting Announcement Bar Script When Is Closeable Is False.
 *
 * @since 0.71.2
 */
export type Tests_Index_ThemePlugin_SkipsInjectingAnnouncementBarScriptWhenIsCloseableIsFalse_SiteDir = string;

export type Tests_Index_ThemePlugin_SkipsInjectingAnnouncementBarScriptWhenIsCloseableIsFalse_HtmlTags = ReturnType<Index_Runner_Default_Returns_InjectHtmlTags>;

export type Tests_Index_ThemePlugin_SkipsInjectingAnnouncementBarScriptWhenIsCloseableIsFalse_PreBodyText = string;
