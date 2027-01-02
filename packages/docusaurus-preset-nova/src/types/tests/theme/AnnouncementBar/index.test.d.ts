import type { Window } from 'happy-dom';
import type { Root } from 'react-dom/client';
import type { Mock } from 'vitest';

/**
 * Tests - Theme - Announcement Bar - Index - AnnouncementBar - AlignsStorageKeyBetweenPrePaintScriptAndComponentAndHidesInitiallyDismissedBannerInCss.
 *
 * @since 0.71.2
 */
export type Tests_Theme_AnnouncementBar_Index_AnnouncementBar_AlignsStorageKeyBetweenPrePaintScriptAndComponentAndHidesInitiallyDismissedBannerInCss_ScriptOutput = string;

export type Tests_Theme_AnnouncementBar_Index_AnnouncementBar_AlignsStorageKeyBetweenPrePaintScriptAndComponentAndHidesInitiallyDismissedBannerInCss_CurrentDir = string;

export type Tests_Theme_AnnouncementBar_Index_AnnouncementBar_AlignsStorageKeyBetweenPrePaintScriptAndComponentAndHidesInitiallyDismissedBannerInCss_CssPath = string;

export type Tests_Theme_AnnouncementBar_Index_AnnouncementBar_AlignsStorageKeyBetweenPrePaintScriptAndComponentAndHidesInitiallyDismissedBannerInCss_CssContent = string;

/**
 * Tests - Theme - Announcement Bar - Index - AnnouncementBar - IgnoresStoredDismissalWhenIsCloseableIsFalse.
 *
 * @since 0.71.2
 */
export type Tests_Theme_AnnouncementBar_Index_AnnouncementBar_IgnoresStoredDismissalWhenIsCloseableIsFalse_Browser = Window;

export type Tests_Theme_AnnouncementBar_Index_AnnouncementBar_IgnoresStoredDismissalWhenIsCloseableIsFalse_Container = HTMLDivElement;

export type Tests_Theme_AnnouncementBar_Index_AnnouncementBar_IgnoresStoredDismissalWhenIsCloseableIsFalse_Root = Root;

export type Tests_Theme_AnnouncementBar_Index_AnnouncementBar_IgnoresStoredDismissalWhenIsCloseableIsFalse_StorageGet = Mock<() => string | null>;

/**
 * Tests - Theme - Announcement Bar - Index - AnnouncementBar - RendersConsistentlyOnSsrWithoutReadingStorageDuringInitialRender.
 *
 * @since 0.71.2
 */
export type Tests_Theme_AnnouncementBar_Index_AnnouncementBar_RendersConsistentlyOnSsrWithoutReadingStorageDuringInitialRender_StorageGet = Mock<() => string | null>;

export type Tests_Theme_AnnouncementBar_Index_AnnouncementBar_RendersConsistentlyOnSsrWithoutReadingStorageDuringInitialRender_Markup = string;

/**
 * Tests - Theme - Announcement Bar - Index - DocusaurusThemeCommon.
 *
 * @since 0.71.2
 */
export type Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_UseThemeConfig_Returns = Record<string, unknown>;

export type Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_UseThemeConfig = () => Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_UseThemeConfig_Returns;

export type Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot_Key = string;

export type Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot_Returns_Get = () => string | null;

export type Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot_Returns_Set = (value: string) => void;

export type Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot_Returns_Del = () => void;

export type Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot_Returns_Listen = (callback: (event: StorageEvent) => void) => () => void;

export type Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot_Returns = {
  get: Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot_Returns_Get;
  set: Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot_Returns_Set;
  del: Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot_Returns_Del;
  listen: Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot_Returns_Listen;
};

export type Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot = (key: Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot_Key) => Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot_Returns;

/**
 * Tests - Theme - Announcement Bar - Index - DocusaurusTranslate.
 *
 * @since 0.71.2
 */
export type Tests_Theme_AnnouncementBar_Index_DocusaurusTranslate_Translate_Descriptor_Id = string;

export type Tests_Theme_AnnouncementBar_Index_DocusaurusTranslate_Translate_Descriptor = {
  id: Tests_Theme_AnnouncementBar_Index_DocusaurusTranslate_Translate_Descriptor_Id;
};

export type Tests_Theme_AnnouncementBar_Index_DocusaurusTranslate_Translate_Returns = string;

export type Tests_Theme_AnnouncementBar_Index_DocusaurusTranslate_Translate = (descriptor: Tests_Theme_AnnouncementBar_Index_DocusaurusTranslate_Translate_Descriptor) => Tests_Theme_AnnouncementBar_Index_DocusaurusTranslate_Translate_Returns;

/**
 * Tests - Theme - Announcement Bar - Index - IconifyReactOffline.
 *
 * @since 0.71.2
 */
export type Tests_Theme_AnnouncementBar_Index_IconifyReactOffline_Icon = string;
