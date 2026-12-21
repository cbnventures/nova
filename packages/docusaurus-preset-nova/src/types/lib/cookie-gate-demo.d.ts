import type { NovaPresetCookieGateDemoDesign, NovaPresetCookieGateDemoPosition } from '../../../nova-config.d.ts';

/**
 * Lib - Cookie Gate Demo.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_CookieGateDemoCopyText = string;

export type Lib_CookieGateDemo_CookieGateDemoCopy = {
  policyVersion: Lib_CookieGateDemo_CookieGateDemoCopyText;
  policyTitle: Lib_CookieGateDemo_CookieGateDemoCopyText;
  policyBody: Lib_CookieGateDemo_CookieGateDemoCopyText;
  noticePrefix: Lib_CookieGateDemo_CookieGateDemoCopyText;
  noticeLink: Lib_CookieGateDemo_CookieGateDemoCopyText;
  noticeSuffix: Lib_CookieGateDemo_CookieGateDemoCopyText;
  notice: Lib_CookieGateDemo_CookieGateDemoCopyText;
  docsUrl: Lib_CookieGateDemo_CookieGateDemoCopyText;
};

export type Lib_CookieGateDemo_Browser = Window;

export type Lib_CookieGateDemo_EntityName = string;

export type Lib_CookieGateDemo_Design = NovaPresetCookieGateDemoDesign;

export type Lib_CookieGateDemo_Position = NovaPresetCookieGateDemoPosition;

export type Lib_CookieGateDemo_Choices = Record<string, boolean>;

export type Lib_CookieGateDemo_Decided = boolean;

export type Lib_CookieGateDemo_Dismissed = boolean;

export type Lib_CookieGateDemo_PreferencesOpen = boolean;

export type Lib_CookieGateDemo_PolicyModalOpen = boolean;

export type Lib_CookieGateDemo_Ready = boolean;

export type Lib_CookieGateDemo_Host = HTMLElement | null;

export type Lib_CookieGateDemo_Shadow = ShadowRoot | null;

export type Lib_CookieGateDemo_Wrap = HTMLElement | null;

export type Lib_CookieGateDemo_WrapBaseClass = string;

export type Lib_CookieGateDemo_PolicyDialog = HTMLDialogElement | null;

export type Lib_CookieGateDemo_PreferencesButton = HTMLElement | null;

export type Lib_CookieGateDemo_EscapeHandler = ((event: KeyboardEvent) => void) | null;

/**
 * Lib - Cookie Gate Demo - All Choices.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_AllChoices_Value = boolean;

export type Lib_CookieGateDemo_Runner_AllChoices_Returns = Record<string, boolean>;

/**
 * Lib - Cookie Gate Demo - Apply Theme.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_ApplyTheme_Returns = undefined;

export type Lib_CookieGateDemo_Runner_ApplyTheme_Resolved = 'light' | 'dark';

export type Lib_CookieGateDemo_Runner_ApplyTheme_WrapPrefix = string;

/**
 * Lib - Cookie Gate Demo - Close Policy.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_ClosePolicy_Backdrop = HTMLDialogElement;

export type Lib_CookieGateDemo_Runner_ClosePolicy_Returns = undefined;

/**
 * Lib - Cookie Gate Demo - Constructor.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_Constructor_Browser = Window;

export type Lib_CookieGateDemo_Runner_Constructor_OptionsEntityName = string | undefined;

export type Lib_CookieGateDemo_Runner_Constructor_OptionsDesign = NovaPresetCookieGateDemoDesign | undefined;

export type Lib_CookieGateDemo_Runner_Constructor_OptionsPosition = NovaPresetCookieGateDemoPosition | undefined;

export type Lib_CookieGateDemo_Runner_Constructor_Options = {
  entityName?: Lib_CookieGateDemo_Runner_Constructor_OptionsEntityName;
  design?: Lib_CookieGateDemo_Runner_Constructor_OptionsDesign;
  position?: Lib_CookieGateDemo_Runner_Constructor_OptionsPosition;
};

/**
 * Lib - Cookie Gate Demo - Dismiss.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_Dismiss_Returns = undefined;

/**
 * Lib - Cookie Gate Demo - Element.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_Element_TagName = string;

export type Lib_CookieGateDemo_Runner_Element_Attributes = Record<string, string>;

export type Lib_CookieGateDemo_Runner_Element_Text = string;

export type Lib_CookieGateDemo_Runner_Element_Returns = HTMLElement & HTMLInputElement & HTMLDialogElement & HTMLButtonElement;

export type Lib_CookieGateDemo_Runner_Element_Element = HTMLElement & HTMLInputElement & HTMLDialogElement & HTMLButtonElement;

/**
 * Lib - Cookie Gate Demo - Gpc.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_Gpc_Returns = boolean;

/**
 * Lib - Cookie Gate Demo - Has Consent.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_HasConsent_Key = string;

export type Lib_CookieGateDemo_Runner_HasConsent_Returns = boolean;

/**
 * Lib - Cookie Gate Demo - Init.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_Init_Returns = undefined;

/**
 * Lib - Cookie Gate Demo - Mount.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_Mount_Returns = undefined;

/**
 * Lib - Cookie Gate Demo - Mount - DOM Content Loaded.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_Mount_DOMContentLoaded_Returns = undefined;

/**
 * Lib - Cookie Gate Demo - Open Policy.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_OpenPolicy_Returns = undefined;

export type Lib_CookieGateDemo_Runner_OpenPolicy_Shadow = ShadowRoot;

export type Lib_CookieGateDemo_Runner_OpenPolicy_Backdrop = HTMLDialogElement;

export type Lib_CookieGateDemo_Runner_OpenPolicy_Modal = HTMLElement;

export type Lib_CookieGateDemo_Runner_OpenPolicy_Header = HTMLElement;

export type Lib_CookieGateDemo_Runner_OpenPolicy_Body = HTMLElement;

export type Lib_CookieGateDemo_Runner_OpenPolicy_CloseButton = HTMLButtonElement;

/**
 * Lib - Cookie Gate Demo - Open Policy - Cancel.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_OpenPolicy_Cancel_Returns = undefined;

/**
 * Lib - Cookie Gate Demo - Open Policy - Click.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_OpenPolicy_Click_Returns = undefined;

/**
 * Lib - Cookie Gate Demo - Open Preferences.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_OpenPreferences_Returns = undefined;

/**
 * Lib - Cookie Gate Demo - Post.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_Post_Method = 'default' | 'accept-all' | 'reject-all' | 'custom';

export type Lib_CookieGateDemo_Runner_Post_Choices = Record<string, boolean>;

export type Lib_CookieGateDemo_Runner_Post_Hide = boolean;

export type Lib_CookieGateDemo_Runner_Post_Returns = undefined;

/**
 * Lib - Cookie Gate Demo - Render.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_Render_Returns = undefined;

export type Lib_CookieGateDemo_Runner_Render_Shadow = ShadowRoot;

export type Lib_CookieGateDemo_Runner_Render_Theme = 'light' | 'dark';

export type Lib_CookieGateDemo_Runner_Render_Wrap = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_Card = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_MainRow = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_CopyColumn = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_Header = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_Title = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_DescriptionPrefix = string;

export type Lib_CookieGateDemo_Runner_Render_Description = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_Meta = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_Notice = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_NoticeLink = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_Links = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_PolicyButton = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_DismissButton = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_Actions = HTMLElement;

export type Lib_CookieGateDemo_Runner_Render_ExpandedState = 'true' | 'false';

export type Lib_CookieGateDemo_Runner_Render_RejectButton = HTMLButtonElement;

export type Lib_CookieGateDemo_Runner_Render_AcceptButton = HTMLButtonElement;

export type Lib_CookieGateDemo_Runner_Render_PreferencesButton = HTMLButtonElement;

/**
 * Lib - Cookie Gate Demo - Render - Click.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_Render_Click_Returns = undefined;

/**
 * Lib - Cookie Gate Demo - Render Preferences.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_RenderPreferences_Card = HTMLElement;

export type Lib_CookieGateDemo_Runner_RenderPreferences_Returns = undefined;

export type Lib_CookieGateDemo_Runner_RenderPreferences_Preferences = HTMLElement;

export type Lib_CookieGateDemo_Runner_RenderPreferences_Toggles = Record<string, HTMLInputElement>;

export type Lib_CookieGateDemo_Runner_RenderPreferences_Disabled = boolean;

export type Lib_CookieGateDemo_Runner_RenderPreferences_RowClass = string;

export type Lib_CookieGateDemo_Runner_RenderPreferences_Row = HTMLElement;

export type Lib_CookieGateDemo_Runner_RenderPreferences_Info = HTMLElement;

export type Lib_CookieGateDemo_Runner_RenderPreferences_Label = HTMLElement;

export type Lib_CookieGateDemo_Runner_RenderPreferences_Description = HTMLElement;

export type Lib_CookieGateDemo_Runner_RenderPreferences_Input = HTMLInputElement;

export type Lib_CookieGateDemo_Runner_RenderPreferences_SaveButton = HTMLButtonElement;

/**
 * Lib - Cookie Gate Demo - Render Preferences - Change.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_RenderPreferences_Change_Returns = undefined;

/**
 * Lib - Cookie Gate Demo - Render Preferences - Click.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_RenderPreferences_Click_Choices = Record<string, boolean>;

/**
 * Lib - Cookie Gate Demo - Resolve Theme.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_ResolveTheme_Returns = 'light' | 'dark';

export type Lib_CookieGateDemo_Runner_ResolveTheme_Root = HTMLElement;

export type Lib_CookieGateDemo_Runner_ResolveTheme_DataTheme = string;

export type Lib_CookieGateDemo_Runner_ResolveTheme_ColorMode = string;

export type Lib_CookieGateDemo_Runner_ResolveTheme_ClassAttribute = string;

/**
 * Lib - Cookie Gate Demo - Shadow.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_Shadow_Returns = ShadowRoot;

export type Lib_CookieGateDemo_Runner_Shadow_Host = HTMLElement;

/**
 * Lib - Cookie Gate Demo - Watch Theme.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_WatchTheme_Returns = undefined;

export type Lib_CookieGateDemo_Runner_WatchTheme_ObserverConstructor = typeof MutationObserver | undefined;

export type Lib_CookieGateDemo_Runner_WatchTheme_Observer = MutationObserver;

export type Lib_CookieGateDemo_Runner_WatchTheme_Query = MediaQueryList;

/**
 * Lib - Cookie Gate Demo - Watch Theme - Change.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemo_Runner_WatchTheme_Change_Returns = undefined;
