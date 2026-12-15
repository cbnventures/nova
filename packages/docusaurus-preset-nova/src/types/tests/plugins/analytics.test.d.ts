import type { HtmlTagObject } from '@docusaurus/types';

/**
 * Tests - Plugins - Analytics - Analytics - Adds Only The Configured Trackers.
 *
 * @since 0.51.0
 */
export type Tests_Plugins_Analytics_Analytics_AddsOnlyTheConfiguredTrackers_TagsHeadTags = HtmlTagObject[];

export type Tests_Plugins_Analytics_Analytics_AddsOnlyTheConfiguredTrackers_Tags = {
  headTags: Tests_Plugins_Analytics_Analytics_AddsOnlyTheConfiguredTrackers_TagsHeadTags;
};

export type Tests_Plugins_Analytics_Analytics_AddsOnlyTheConfiguredTrackers_Sources = string[];

/**
 * Tests - Plugins - Analytics - Analytics - Adds The Analytics Plugin Only When A Tracker Is Set.
 *
 * @since 0.51.0
 */
export type Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_ResultPlugin = [string, Record<string, unknown>] | string;

export type Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_ResultPlugins = Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_ResultPlugin[];

export type Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_Result = {
  plugins: Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_ResultPlugins;
  themes: Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_ResultPlugins;
};

export type Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_WithoutTrackers = Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_Result;

export type Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_WithClarity = Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_Result;

export type Tests_Plugins_Analytics_Analytics_AddsTheAnalyticsPluginOnlyWhenATrackerIsSet_Names = number[];

/**
 * Tests - Plugins - Analytics - Analytics - Escapes Tracker Ids Inside Inline Scripts.
 *
 * @since 0.65.0
 */
export type Tests_Plugins_Analytics_Analytics_EscapesTrackerIdsInsideInlineScripts_Inline = string;

/**
 * Tests - Plugins - Analytics - Analytics - Gates Configured Trackers Behind A Real Cookie Gate Banner.
 *
 * @since 0.65.0
 */
export type Tests_Plugins_Analytics_Analytics_GatesConfiguredTrackersBehindARealCookieGateBanner_Defaults = Record<string, unknown> | undefined;

export type Tests_Plugins_Analytics_Analytics_GatesConfiguredTrackersBehindARealCookieGateBanner_Custom = Record<string, unknown> | undefined;

export type Tests_Plugins_Analytics_Analytics_GatesConfiguredTrackersBehindARealCookieGateBanner_Demo = Record<string, unknown> | undefined;

/**
 * Tests - Plugins - Analytics - Analytics - Injects Meta Pixel And Clarity Tags When Configured.
 *
 * @since 0.63.0
 */
export type Tests_Plugins_Analytics_Analytics_InjectsMetaPixelAndClarityTagsWhenConfigured_TagsHeadTags = HtmlTagObject[];

export type Tests_Plugins_Analytics_Analytics_InjectsMetaPixelAndClarityTagsWhenConfigured_Tags = {
  headTags: Tests_Plugins_Analytics_Analytics_InjectsMetaPixelAndClarityTagsWhenConfigured_TagsHeadTags;
};

export type Tests_Plugins_Analytics_Analytics_InjectsMetaPixelAndClarityTagsWhenConfigured_Sources = string[];

/**
 * Tests - Plugins - Analytics - Analytics - Keeps The Current Head Tags Without Cookie Gate.
 *
 * @since 0.65.0
 */
export type Tests_Plugins_Analytics_Analytics_KeepsTheCurrentHeadTagsWithoutCookieGate_PluginTagsHeadTags = HtmlTagObject[];

export type Tests_Plugins_Analytics_Analytics_KeepsTheCurrentHeadTagsWithoutCookieGate_PluginTags = {
  headTags: Tests_Plugins_Analytics_Analytics_KeepsTheCurrentHeadTagsWithoutCookieGate_PluginTagsHeadTags;
};

export type Tests_Plugins_Analytics_Analytics_KeepsTheCurrentHeadTagsWithoutCookieGate_PluginInjectHtmlTags = () => Tests_Plugins_Analytics_Analytics_KeepsTheCurrentHeadTagsWithoutCookieGate_PluginTags;

export type Tests_Plugins_Analytics_Analytics_KeepsTheCurrentHeadTagsWithoutCookieGate_PluginGetClientModules = (() => string[]) | undefined;

export type Tests_Plugins_Analytics_Analytics_KeepsTheCurrentHeadTagsWithoutCookieGate_Plugin = {
  injectHtmlTags: Tests_Plugins_Analytics_Analytics_KeepsTheCurrentHeadTagsWithoutCookieGate_PluginInjectHtmlTags;
  getClientModules?: Tests_Plugins_Analytics_Analytics_KeepsTheCurrentHeadTagsWithoutCookieGate_PluginGetClientModules;
};

/**
 * Tests - Plugins - Analytics - Analytics - Ships Only The Consent Module Behind Cookie Gate.
 *
 * @since 0.65.0
 */
export type Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_Directory = string;

export type Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_PluginTagsHeadTags = HtmlTagObject[];

export type Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_PluginTags = {
  headTags: Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_PluginTagsHeadTags;
};

export type Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_PluginInjectHtmlTags = () => Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_PluginTags;

export type Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_PluginGetClientModules = (() => string[]) | undefined;

export type Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_Plugin = {
  injectHtmlTags: Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_PluginInjectHtmlTags;
  getClientModules?: Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_PluginGetClientModules;
};

export type Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_Modules = string[];

export type Tests_Plugins_Analytics_Analytics_ShipsOnlyTheConsentModuleBehindCookieGate_Source = string;

/**
 * Tests - Plugins - Analytics - Plugin Names.
 *
 * @since 0.51.0
 */
export type Tests_Plugins_Analytics_PluginNames_Plugin = [string, Record<string, unknown>] | string;

export type Tests_Plugins_Analytics_PluginNames_Plugins = Tests_Plugins_Analytics_PluginNames_Plugin[];

export type Tests_Plugins_Analytics_PluginNames_Returns = string[];

export type Tests_Plugins_Analytics_PluginNames_Names = string[];

export type Tests_Plugins_Analytics_PluginNames_Name = string;

/**
 * Tests - Plugins - Analytics - Plugin Options.
 *
 * @since 0.65.0
 */
export type Tests_Plugins_Analytics_PluginOptions_Plugin = [string, Record<string, unknown>] | string;

export type Tests_Plugins_Analytics_PluginOptions_Plugins = Tests_Plugins_Analytics_PluginOptions_Plugin[];

export type Tests_Plugins_Analytics_PluginOptions_Returns = Record<string, unknown> | undefined;
