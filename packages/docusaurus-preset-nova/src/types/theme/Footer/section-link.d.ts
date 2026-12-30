/**
 * Theme - Footer - Section Link - Footer Section Link.
 *
 * @since 0.71.0
 */
export type Theme_Footer_SectionLink_FooterSectionLink_Props_Href = string;

export type Theme_Footer_SectionLink_FooterSectionLink_Props_Label = string;

export type Theme_Footer_SectionLink_FooterSectionLink_Props = {
  href: Theme_Footer_SectionLink_FooterSectionLink_Props_Href;
  label: Theme_Footer_SectionLink_FooterSectionLink_Props_Label;
};

export type Theme_Footer_SectionLink_FooterSectionLink_Returns = React.JSX.Element;

export type Theme_Footer_SectionLink_FooterSectionLink_Href = string;

export type Theme_Footer_SectionLink_FooterSectionLink_Label = string;

export type Theme_Footer_SectionLink_FooterSectionLink_SiteContext_SiteConfig_TrailingSlash = unknown;

export type Theme_Footer_SectionLink_FooterSectionLink_SiteContext_SiteConfig = {
  trailingSlash?: Theme_Footer_SectionLink_FooterSectionLink_SiteContext_SiteConfig_TrailingSlash;
  [key: string]: unknown;
} | undefined;

export type Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n_CurrentLocale = unknown;

export type Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n_DefaultLocale = unknown;

export type Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n_LocaleConfig_BaseUrl = unknown;

export type Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n_LocaleConfig = {
  baseUrl?: Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n_LocaleConfig_BaseUrl;
  [key: string]: unknown;
};

export type Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n_LocaleConfigs = Record<string, Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n_LocaleConfig> | undefined;

export type Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n = {
  currentLocale?: Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n_CurrentLocale;
  defaultLocale?: Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n_DefaultLocale;
  localeConfigs?: Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n_LocaleConfigs;
  [key: string]: unknown;
} | undefined;

export type Theme_Footer_SectionLink_FooterSectionLink_SiteContext = {
  siteConfig?: Theme_Footer_SectionLink_FooterSectionLink_SiteContext_SiteConfig;
  i18n?: Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n;
  [key: string]: unknown;
};

export type Theme_Footer_SectionLink_FooterSectionLink_GlobalData = Record<string, unknown>;

export type Theme_Footer_SectionLink_FooterSectionLink_DefaultLocaleOnlyPaths = string[];

export type Theme_Footer_SectionLink_FooterSectionLink_I18nConfig = Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n;

export type Theme_Footer_SectionLink_FooterSectionLink_SiteConfig = Theme_Footer_SectionLink_FooterSectionLink_SiteContext_SiteConfig;

export type Theme_Footer_SectionLink_FooterSectionLink_CurrentLocale = string;

export type Theme_Footer_SectionLink_FooterSectionLink_DefaultLocale = string;

export type Theme_Footer_SectionLink_FooterSectionLink_LocaleConfigs = Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n_LocaleConfigs;

export type Theme_Footer_SectionLink_FooterSectionLink_DefaultLocaleConfig = Theme_Footer_SectionLink_FooterSectionLink_SiteContext_I18n_LocaleConfig | undefined;

export type Theme_Footer_SectionLink_FooterSectionLink_DefaultLocaleBaseUrl = string;

export type Theme_Footer_SectionLink_FooterSectionLink_TrailingSlash = boolean | undefined;

export type Theme_Footer_SectionLink_FooterSectionLink_ResolvedLink_To = string;

export type Theme_Footer_SectionLink_FooterSectionLink_ResolvedLink_IsRewritten = boolean;

export type Theme_Footer_SectionLink_FooterSectionLink_ResolvedLink = {
  to: Theme_Footer_SectionLink_FooterSectionLink_ResolvedLink_To;
  isRewritten: Theme_Footer_SectionLink_FooterSectionLink_ResolvedLink_IsRewritten;
};
