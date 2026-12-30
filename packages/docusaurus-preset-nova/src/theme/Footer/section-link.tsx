import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';

import { resolveDefaultLocaleHref } from '../../lib/default-locale-only.js';

import type {
  Theme_Footer_SectionLink_FooterSectionLink_CurrentLocale,
  Theme_Footer_SectionLink_FooterSectionLink_DefaultLocale,
  Theme_Footer_SectionLink_FooterSectionLink_DefaultLocaleBaseUrl,
  Theme_Footer_SectionLink_FooterSectionLink_DefaultLocaleConfig,
  Theme_Footer_SectionLink_FooterSectionLink_DefaultLocaleOnlyPaths,
  Theme_Footer_SectionLink_FooterSectionLink_GlobalData,
  Theme_Footer_SectionLink_FooterSectionLink_Href,
  Theme_Footer_SectionLink_FooterSectionLink_I18nConfig,
  Theme_Footer_SectionLink_FooterSectionLink_Label,
  Theme_Footer_SectionLink_FooterSectionLink_LocaleConfigs,
  Theme_Footer_SectionLink_FooterSectionLink_Props,
  Theme_Footer_SectionLink_FooterSectionLink_ResolvedLink,
  Theme_Footer_SectionLink_FooterSectionLink_Returns,
  Theme_Footer_SectionLink_FooterSectionLink_SiteConfig,
  Theme_Footer_SectionLink_FooterSectionLink_SiteContext,
  Theme_Footer_SectionLink_FooterSectionLink_TrailingSlash,
} from '../../types/theme/Footer/section-link.d.ts';

/**
 * Theme - Footer - Section Link - Footer Section Link.
 *
 * Renders a footer section link and rewrites internal default-locale-only
 * paths on non-default locales to point directly at the default-locale route.
 *
 * @param {Theme_Footer_SectionLink_FooterSectionLink_Props} props - Props.
 *
 * @returns {Theme_Footer_SectionLink_FooterSectionLink_Returns}
 *
 * @since 0.71.0
 */
function FooterSectionLink(props: Theme_Footer_SectionLink_FooterSectionLink_Props): Theme_Footer_SectionLink_FooterSectionLink_Returns {
  const href: Theme_Footer_SectionLink_FooterSectionLink_Href = props['href'];
  const label: Theme_Footer_SectionLink_FooterSectionLink_Label = props['label'];
  const siteContext: Theme_Footer_SectionLink_FooterSectionLink_SiteContext = useDocusaurusContext() as Theme_Footer_SectionLink_FooterSectionLink_SiteContext;
  const globalData: Theme_Footer_SectionLink_FooterSectionLink_GlobalData = (usePluginData('docusaurus-theme-nova') ?? {}) as Theme_Footer_SectionLink_FooterSectionLink_GlobalData;
  const defaultLocaleOnlyPaths: Theme_Footer_SectionLink_FooterSectionLink_DefaultLocaleOnlyPaths = (Array.isArray(globalData['defaultLocaleOnlyPaths']) === true) ? globalData['defaultLocaleOnlyPaths'] as Theme_Footer_SectionLink_FooterSectionLink_DefaultLocaleOnlyPaths : [];
  const i18nConfig: Theme_Footer_SectionLink_FooterSectionLink_I18nConfig = siteContext['i18n'];
  const siteConfig: Theme_Footer_SectionLink_FooterSectionLink_SiteConfig = siteContext['siteConfig'];
  const currentLocale: Theme_Footer_SectionLink_FooterSectionLink_CurrentLocale = (i18nConfig !== undefined && typeof i18nConfig['currentLocale'] === 'string') ? i18nConfig['currentLocale'] : '';
  const defaultLocale: Theme_Footer_SectionLink_FooterSectionLink_DefaultLocale = (i18nConfig !== undefined && typeof i18nConfig['defaultLocale'] === 'string') ? i18nConfig['defaultLocale'] : currentLocale;
  const localeConfigs: Theme_Footer_SectionLink_FooterSectionLink_LocaleConfigs = (i18nConfig !== undefined) ? i18nConfig['localeConfigs'] : undefined;
  const defaultLocaleConfig: Theme_Footer_SectionLink_FooterSectionLink_DefaultLocaleConfig = (localeConfigs !== undefined) ? localeConfigs[defaultLocale] : undefined;
  const defaultLocaleBaseUrl: Theme_Footer_SectionLink_FooterSectionLink_DefaultLocaleBaseUrl = (defaultLocaleConfig !== undefined && typeof defaultLocaleConfig['baseUrl'] === 'string') ? defaultLocaleConfig['baseUrl'] : '/';
  const trailingSlash: Theme_Footer_SectionLink_FooterSectionLink_TrailingSlash = (siteConfig !== undefined && typeof siteConfig['trailingSlash'] === 'boolean') ? siteConfig['trailingSlash'] : undefined;
  const resolvedLink: Theme_Footer_SectionLink_FooterSectionLink_ResolvedLink = resolveDefaultLocaleHref({
    href,
    currentLocale,
    defaultLocale,
    defaultLocaleBaseUrl,
    trailingSlash,
    defaultLocaleOnlyPaths,
  });

  if (resolvedLink['isRewritten'] === true) {
    return (
      <Link
        to={resolvedLink['to']}
        target="_self"
        autoAddBaseUrl={false}
      >
        {label}
      </Link>
    );
  }

  return (
    <Link to={resolvedLink['to']}>
      {label}
    </Link>
  );
}

export default FooterSectionLink;
