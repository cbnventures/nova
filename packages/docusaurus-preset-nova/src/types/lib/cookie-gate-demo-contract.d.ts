import type { NovaPresetCookieGateDemoDesign, NovaPresetCookieGateDemoPosition } from '../../../nova-config.d.ts';

/**
 * Lib - Cookie Gate Demo Contract.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemoContract_Parts = string[];

export type Lib_CookieGateDemoContract_Classes = string[];

export type Lib_CookieGateDemoContract_Variables = string[];

export type Lib_CookieGateDemoContract_DefaultsDesign = NovaPresetCookieGateDemoDesign;

export type Lib_CookieGateDemoContract_DefaultsPosition = NovaPresetCookieGateDemoPosition;

export type Lib_CookieGateDemoContract_DefaultsTheme = string;

export type Lib_CookieGateDemoContract_DefaultsPreset = string;

export type Lib_CookieGateDemoContract_DefaultsRejectAll = string;

export type Lib_CookieGateDemoContract_DefaultsDismissible = boolean;

export type Lib_CookieGateDemoContract_DefaultsHonorGpc = boolean;

export type Lib_CookieGateDemoContract_DefaultsShowLocation = boolean;

export type Lib_CookieGateDemoContract_Defaults = {
  design: Lib_CookieGateDemoContract_DefaultsDesign;
  position: Lib_CookieGateDemoContract_DefaultsPosition;
  theme: Lib_CookieGateDemoContract_DefaultsTheme;
  preset: Lib_CookieGateDemoContract_DefaultsPreset;
  rejectAll: Lib_CookieGateDemoContract_DefaultsRejectAll;
  dismissible: Lib_CookieGateDemoContract_DefaultsDismissible;
  honorGpc: Lib_CookieGateDemoContract_DefaultsHonorGpc;
  showLocation: Lib_CookieGateDemoContract_DefaultsShowLocation;
};

export type Lib_CookieGateDemoContract_Designs = NovaPresetCookieGateDemoDesign[];

export type Lib_CookieGateDemoContract_Positions = NovaPresetCookieGateDemoPosition[];

export type Lib_CookieGateDemoContract_HostAttributesName = string;

export type Lib_CookieGateDemoContract_HostAttributes = {
  design: Lib_CookieGateDemoContract_HostAttributesName;
  position: Lib_CookieGateDemoContract_HostAttributesName;
};

export type Lib_CookieGateDemoContract_UiLabel = string;

export type Lib_CookieGateDemoContract_Ui = {
  privacy_policy_link: Lib_CookieGateDemoContract_UiLabel;
  terms_link: Lib_CookieGateDemoContract_UiLabel;
  dismiss_label: Lib_CookieGateDemoContract_UiLabel;
  close_label: Lib_CookieGateDemoContract_UiLabel;
  location_prefix: Lib_CookieGateDemoContract_UiLabel;
  policy_version_prefix: Lib_CookieGateDemoContract_UiLabel;
  gpc_notice: Lib_CookieGateDemoContract_UiLabel;
  blocked_notice: Lib_CookieGateDemoContract_UiLabel;
  required_label: Lib_CookieGateDemoContract_UiLabel;
  last_updated_prefix: Lib_CookieGateDemoContract_UiLabel;
  privacy_modal_aria_label: Lib_CookieGateDemoContract_UiLabel;
};

export type Lib_CookieGateDemoContract_BannerCopy = string;

export type Lib_CookieGateDemoContract_Banner = {
  title: Lib_CookieGateDemoContract_BannerCopy;
  description: Lib_CookieGateDemoContract_BannerCopy;
  accept_all_label: Lib_CookieGateDemoContract_BannerCopy;
  reject_all_label: Lib_CookieGateDemoContract_BannerCopy;
  preferences_label: Lib_CookieGateDemoContract_BannerCopy;
  save_label: Lib_CookieGateDemoContract_BannerCopy;
};

export type Lib_CookieGateDemoContract_TagsEntryKey = string;

export type Lib_CookieGateDemoContract_TagsEntryLabel = string;

export type Lib_CookieGateDemoContract_TagsEntryDescription = string;

export type Lib_CookieGateDemoContract_TagsEntry = {
  key: Lib_CookieGateDemoContract_TagsEntryKey;
  label: Lib_CookieGateDemoContract_TagsEntryLabel;
  description: Lib_CookieGateDemoContract_TagsEntryDescription;
};

export type Lib_CookieGateDemoContract_Tags = Lib_CookieGateDemoContract_TagsEntry[];

export type Lib_CookieGateDemoContract_Styles = string[];
