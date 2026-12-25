import type { NovaPresetCookieGateServerPrivacyPolicy, NovaPresetOptions } from '@cbnventures/docusaurus-preset-nova/types/config';

/**
 * Tests - Site Config - Site Config.
 *
 * @since 0.0.0
 */
export type Tests_SiteConfig_SiteConfig_CookieGate_Presets = unknown[];

export type Tests_SiteConfig_SiteConfig_CookieGate_PresetEntry = unknown;

export type Tests_SiteConfig_SiteConfig_CookieGate_PresetOptions = NovaPresetOptions | undefined;

export type Tests_SiteConfig_SiteConfig_CookieGate_CookieGate = NovaPresetOptions['cookieGate'];

export type Tests_SiteConfig_SiteConfig_CookieGate_PrivacyPolicy = NovaPresetCookieGateServerPrivacyPolicy | undefined;

export type Tests_SiteConfig_SiteConfig_CookieGate_PrivacyPolicyPath = string;

export type Tests_SiteConfig_SiteConfig_CookieGate_PrivacyPolicyContent = string;

export type Tests_SiteConfig_SiteConfig_CookieGate_SiteDir = string;

export type Tests_SiteConfig_SiteConfig_CookieGate_TempPolicyPath = string;

export type Tests_SiteConfig_SiteConfig_CookieGate_TempPolicyDir = string;

export type Tests_SiteConfig_SiteConfig_CookieGate_HeadTag_TagName = string;

export type Tests_SiteConfig_SiteConfig_CookieGate_HeadTag_Attributes = Record<string, string | boolean>;

export type Tests_SiteConfig_SiteConfig_CookieGate_HeadTag_InnerHTML = string;

export type Tests_SiteConfig_SiteConfig_CookieGate_HeadTag = {
  tagName: Tests_SiteConfig_SiteConfig_CookieGate_HeadTag_TagName;
  attributes?: Tests_SiteConfig_SiteConfig_CookieGate_HeadTag_Attributes;
  innerHTML?: Tests_SiteConfig_SiteConfig_CookieGate_HeadTag_InnerHTML;
};

export type Tests_SiteConfig_SiteConfig_CookieGate_Plugin_InjectHtmlTags = () => {
  headTags: Tests_SiteConfig_SiteConfig_CookieGate_HeadTag[];
};

export type Tests_SiteConfig_SiteConfig_CookieGate_Plugin = {
  injectHtmlTags: Tests_SiteConfig_SiteConfig_CookieGate_Plugin_InjectHtmlTags;
};

export type Tests_SiteConfig_SiteConfig_CookieGate_HeadTags = Tests_SiteConfig_SiteConfig_CookieGate_HeadTag[];

export type Tests_SiteConfig_SiteConfig_CookieGate_PolicyTag = Tests_SiteConfig_SiteConfig_CookieGate_HeadTag | undefined;

export type Tests_SiteConfig_SiteConfig_CookieGate_ParsedPayload = Record<string, unknown>;

export type Tests_SiteConfig_SiteConfig_CookieGate_LastUpdated = unknown;

export type Tests_SiteConfig_SiteConfig_CookieGate_ParsedLastUpdated = Date;

export type Tests_SiteConfig_SiteConfig_CookieGate_ExpectedEffectiveDate = string;

export type Tests_SiteConfig_SiteConfig_CookieGate_Markdown = unknown;
