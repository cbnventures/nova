import type { HtmlTagObject, LoadContext, Plugin } from '@docusaurus/types';

import type { Shared_AnalyticsConsentTracker } from '../../shared.d.ts';

/**
 * Plugins - Analytics - Index - Analytics.
 *
 * @since 0.51.0
 */
export type Plugins_Analytics_Index_Analytics_ContextSiteDir = string;

export type Plugins_Analytics_Index_Analytics_Context = LoadContext | {
  siteDir: Plugins_Analytics_Index_Analytics_ContextSiteDir;
};

export type Plugins_Analytics_Index_Analytics_Options_GoogleAnalytics_Value_MeasurementId = string;

export type Plugins_Analytics_Index_Analytics_Options_GoogleAnalytics_Value = {
  measurementId: Plugins_Analytics_Index_Analytics_Options_GoogleAnalytics_Value_MeasurementId;
};

export type Plugins_Analytics_Index_Analytics_Options_GoogleAnalytics = Plugins_Analytics_Index_Analytics_Options_GoogleAnalytics_Value | undefined;

export type Plugins_Analytics_Index_Analytics_Options_MetaPixel_Value_PixelId = string;

export type Plugins_Analytics_Index_Analytics_Options_MetaPixel_Value = {
  pixelId: Plugins_Analytics_Index_Analytics_Options_MetaPixel_Value_PixelId;
};

export type Plugins_Analytics_Index_Analytics_Options_MetaPixel = Plugins_Analytics_Index_Analytics_Options_MetaPixel_Value | undefined;

export type Plugins_Analytics_Index_Analytics_Options_Clarity_Value_ProjectId = string;

export type Plugins_Analytics_Index_Analytics_Options_Clarity_Value = {
  projectId: Plugins_Analytics_Index_Analytics_Options_Clarity_Value_ProjectId;
};

export type Plugins_Analytics_Index_Analytics_Options_Clarity = Plugins_Analytics_Index_Analytics_Options_Clarity_Value | undefined;

export type Plugins_Analytics_Index_Analytics_Options_CookieGateTags_Value_Key = string;

export type Plugins_Analytics_Index_Analytics_Options_CookieGateTags_Value = {
  googleAnalytics: Plugins_Analytics_Index_Analytics_Options_CookieGateTags_Value_Key;
  metaPixel: Plugins_Analytics_Index_Analytics_Options_CookieGateTags_Value_Key;
  clarity: Plugins_Analytics_Index_Analytics_Options_CookieGateTags_Value_Key;
};

export type Plugins_Analytics_Index_Analytics_Options_CookieGateTags = Plugins_Analytics_Index_Analytics_Options_CookieGateTags_Value | undefined;

export type Plugins_Analytics_Index_Analytics_Options = {
  googleAnalytics?: Plugins_Analytics_Index_Analytics_Options_GoogleAnalytics;
  metaPixel?: Plugins_Analytics_Index_Analytics_Options_MetaPixel;
  clarity?: Plugins_Analytics_Index_Analytics_Options_Clarity;
  cookieGateTags?: Plugins_Analytics_Index_Analytics_Options_CookieGateTags;
};

export type Plugins_Analytics_Index_Analytics_ReturnsName = string;

export type Plugins_Analytics_Index_Analytics_ReturnsInjectHtmlTagsResultHeadTags = HtmlTagObject[];

export type Plugins_Analytics_Index_Analytics_ReturnsInjectHtmlTagsResult = {
  headTags: Plugins_Analytics_Index_Analytics_ReturnsInjectHtmlTagsResultHeadTags;
};

export type Plugins_Analytics_Index_Analytics_ReturnsInjectHtmlTags = () => Plugins_Analytics_Index_Analytics_ReturnsInjectHtmlTagsResult;

export type Plugins_Analytics_Index_Analytics_ReturnsGetClientModules = () => string[];

export type Plugins_Analytics_Index_Analytics_Returns = Plugin & {
  name: Plugins_Analytics_Index_Analytics_ReturnsName;
  injectHtmlTags: Plugins_Analytics_Index_Analytics_ReturnsInjectHtmlTags;
  getClientModules?: Plugins_Analytics_Index_Analytics_ReturnsGetClientModules;
};

export type Plugins_Analytics_Index_Analytics_CookieGateTags = Plugins_Analytics_Index_Analytics_Options_CookieGateTags;

export type Plugins_Analytics_Index_Analytics_Trackers = Shared_AnalyticsConsentTracker[];

export type Plugins_Analytics_Index_Analytics_SiteDirectory = string;

export type Plugins_Analytics_Index_Analytics_GeneratedDirectory = string;

export type Plugins_Analytics_Index_Analytics_GeneratedPath = string;

export type Plugins_Analytics_Index_Analytics_RuntimePath = string;

/**
 * Plugins - Analytics - Index - Analytics - Get Client Modules.
 *
 * @since 0.65.0
 */
export type Plugins_Analytics_Index_Analytics_GetClientModules_Returns = string[];

/**
 * Plugins - Analytics - Index - Analytics - Inject Html Tags.
 *
 * @since 0.51.0
 */
export type Plugins_Analytics_Index_Analytics_InjectHtmlTags_ReturnsHeadTags = HtmlTagObject[];

export type Plugins_Analytics_Index_Analytics_InjectHtmlTags_Returns = {
  headTags: Plugins_Analytics_Index_Analytics_InjectHtmlTags_ReturnsHeadTags;
};

export type Plugins_Analytics_Index_Analytics_InjectHtmlTags_HeadTags = HtmlTagObject[];

export type Plugins_Analytics_Index_Analytics_InjectHtmlTags_GoogleAnalytics_Value_MeasurementId = string;

export type Plugins_Analytics_Index_Analytics_InjectHtmlTags_GoogleAnalytics_Value = {
  measurementId: Plugins_Analytics_Index_Analytics_InjectHtmlTags_GoogleAnalytics_Value_MeasurementId;
};

export type Plugins_Analytics_Index_Analytics_InjectHtmlTags_GoogleAnalytics = Plugins_Analytics_Index_Analytics_InjectHtmlTags_GoogleAnalytics_Value | undefined;

export type Plugins_Analytics_Index_Analytics_InjectHtmlTags_MetaPixel_Value_PixelId = string;

export type Plugins_Analytics_Index_Analytics_InjectHtmlTags_MetaPixel_Value = {
  pixelId: Plugins_Analytics_Index_Analytics_InjectHtmlTags_MetaPixel_Value_PixelId;
};

export type Plugins_Analytics_Index_Analytics_InjectHtmlTags_MetaPixel = Plugins_Analytics_Index_Analytics_InjectHtmlTags_MetaPixel_Value | undefined;

export type Plugins_Analytics_Index_Analytics_InjectHtmlTags_Clarity_Value_ProjectId = string;

export type Plugins_Analytics_Index_Analytics_InjectHtmlTags_Clarity_Value = {
  projectId: Plugins_Analytics_Index_Analytics_InjectHtmlTags_Clarity_Value_ProjectId;
};

export type Plugins_Analytics_Index_Analytics_InjectHtmlTags_Clarity = Plugins_Analytics_Index_Analytics_InjectHtmlTags_Clarity_Value | undefined;

/**
 * Plugins - Analytics - Index - Clarity Tags.
 *
 * @since 0.51.0
 */
export type Plugins_Analytics_Index_ClarityTags_ProjectId = string;

export type Plugins_Analytics_Index_ClarityTags_Returns = HtmlTagObject[];

/**
 * Plugins - Analytics - Index - Google Analytics Tags.
 *
 * @since 0.51.0
 */
export type Plugins_Analytics_Index_GoogleAnalyticsTags_MeasurementId = string;

export type Plugins_Analytics_Index_GoogleAnalyticsTags_Returns = HtmlTagObject[];

/**
 * Plugins - Analytics - Index - Meta Pixel Tags.
 *
 * @since 0.51.0
 */
export type Plugins_Analytics_Index_MetaPixelTags_PixelId = string;

export type Plugins_Analytics_Index_MetaPixelTags_Returns = HtmlTagObject[];
