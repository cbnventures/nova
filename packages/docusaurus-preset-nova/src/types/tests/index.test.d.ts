import type { Index_Runner_Default_Returns_InjectHtmlTags } from '../index.d.ts';

/**
 * Tests - Index - Theme Plugin - Configures PostCSS Webpack And Translations.
 *
 * @since 0.63.0
 */
export type Tests_Index_ThemePlugin_ConfiguresPostCSSWebpackAndTranslations_SiteDir = string;

export type Tests_Index_ThemePlugin_ConfiguresPostCSSWebpackAndTranslations_DefaultMessages = Record<string, string>;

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
 * Tests - Index - Theme Plugin - Injects Fonts Color Mode And Announcement Bar Scripts.
 *
 * @since 0.63.0
 */
export type Tests_Index_ThemePlugin_InjectsFontsColorModeAndAnnouncementBarScripts_SiteDir = string;

export type Tests_Index_ThemePlugin_InjectsFontsColorModeAndAnnouncementBarScripts_HtmlTags = ReturnType<Index_Runner_Default_Returns_InjectHtmlTags>;

export type Tests_Index_ThemePlugin_InjectsFontsColorModeAndAnnouncementBarScripts_PreBodyText = string;
