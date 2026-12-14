import type { Window } from 'happy-dom';
import type { Root } from 'react-dom/client';
import type { Mock } from 'vitest';

/**
 * Tests - Theme - Footer - Cookie Preferences - Cookie Preferences - Retries Until Ready.
 *
 * @since 0.63.0
 */
export type Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Browser = Window;

export type Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Container = HTMLDivElement;

export type Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Root = Root;

export type Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_OpenPreferences = Mock;

export type Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Status = string;

export type Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Button = HTMLButtonElement | null;

/**
 * Tests - Theme - Footer - Cookie Preferences - Docusaurus Translate.
 *
 * @since 0.63.0
 */
export type Tests_Theme_Footer_CookiePreferences_DocusaurusTranslate_Translate = (descriptor: {
  message: string;
}) => string;

/**
 * Tests - Theme - Footer - Cookie Preferences - Docusaurus Use Global Data.
 *
 * @since 0.63.0
 */
export type Tests_Theme_Footer_CookiePreferences_DocusaurusUseGlobalData_UsePluginData = () => {
  cookieGateEnabled: boolean;
};
