import type {
  Shared_CookieGateDemoFakeApi,
  Shared_CookieGateDemoFakeBrowser,
  Shared_CookieGateDemoFakeNode,
} from '../../shared.d.ts';

/**
 * Tests - Lib - Cookie Gate Demo - Action.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_Action_Browser = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_Action_Name = string;

export type Tests_Lib_CookieGateDemo_Action_Returns = Shared_CookieGateDemoFakeNode;

/**
 * Tests - Lib - Cookie Gate Demo - API.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_Api_Browser = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_Api_Returns = Shared_CookieGateDemoFakeApi;

/**
 * Tests - Lib - Cookie Gate Demo - As Window.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_AsWindow_Browser = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_AsWindow_Returns = Window;

/**
 * Tests - Lib - Cookie Gate Demo - Collect.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_Collect_Node = Shared_CookieGateDemoFakeNode;

export type Tests_Lib_CookieGateDemo_Collect_Attribute = string;

export type Tests_Lib_CookieGateDemo_Collect_Returns = string[];

export type Tests_Lib_CookieGateDemo_Collect_Values = Set<string>;

export type Tests_Lib_CookieGateDemo_Collect_Visit = (current: Shared_CookieGateDemoFakeNode) => void;

/**
 * Tests - Lib - Cookie Gate Demo - Collect - Visit.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_Collect_Visit_Returns = undefined;

/**
 * Tests - Lib - Cookie Gate Demo - Cookie Gate Demo - Dismisses The Centered Demo Banner On Backdrop Click And Escape Only When The Policy Modal Is Closed.
 *
 * @since 0.69.0
 */
export type Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_Browser = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_Root = Shared_CookieGateDemoFakeNode;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_Card = Shared_CookieGateDemoFakeNode;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_KeydownCall = unknown[] | undefined;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_Prevented = number;

/**
 * Tests - Lib - Cookie Gate Demo - Cookie Gate Demo - Follows Global Privacy Control Like A Default Banner.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CookieGateDemo_FollowsGlobalPrivacyControlLikeADefaultBanner_Browser = Shared_CookieGateDemoFakeBrowser;

/**
 * Tests - Lib - Cookie Gate Demo - Cookie Gate Demo - Follows The Page Theme Then The System Color Scheme And Updates Live.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CookieGateDemo_FollowsThePageThemeThenTheSystemColorSchemeAndUpdatesLive_Browser = Shared_CookieGateDemoFakeBrowser;

/**
 * Tests - Lib - Cookie Gate Demo - Cookie Gate Demo - Keeps Choices In Memory Only And Reopens Them Through The Footer Link.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CookieGateDemo_KeepsChoicesInMemoryOnlyAndReopensThemThroughTheFooterLink_Browser = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_KeepsChoicesInMemoryOnlyAndReopensThemThroughTheFooterLink_Toggles = Shared_CookieGateDemoFakeNode[];

export type Tests_Lib_CookieGateDemo_CookieGateDemo_KeepsChoicesInMemoryOnlyAndReopensThemThroughTheFooterLink_FirstToggle = Shared_CookieGateDemoFakeNode;

/**
 * Tests - Lib - Cookie Gate Demo - Cookie Gate Demo - Renders Every Cookie Gate Design And Position On The Banner Root.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CookieGateDemo_RendersEveryCookieGateDesignAndPositionOnTheBannerRoot_Browser = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_RendersEveryCookieGateDesignAndPositionOnTheBannerRoot_Host = Shared_CookieGateDemoFakeNode;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_RendersEveryCookieGateDesignAndPositionOnTheBannerRoot_DefaultBrowser = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_RendersEveryCookieGateDesignAndPositionOnTheBannerRoot_DefaultHost = Shared_CookieGateDemoFakeNode;

/**
 * Tests - Lib - Cookie Gate Demo - Cookie Gate Demo - Renders Only Mirrored Parts And Classes And Every Part A Default Banner Shows.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CookieGateDemo_RendersOnlyMirroredPartsAndClassesAndEveryPartADefaultBannerShows_Browser = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_RendersOnlyMirroredPartsAndClassesAndEveryPartADefaultBannerShows_Parts = string[];

export type Tests_Lib_CookieGateDemo_CookieGateDemo_RendersOnlyMirroredPartsAndClassesAndEveryPartADefaultBannerShows_Classes = string[];

/**
 * Tests - Lib - Cookie Gate Demo - Cookie Gate Demo - Renders The Default Docs Native Banner With The Mirrored Contract And A Demo Notice.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CookieGateDemo_RendersTheDefaultDocsNativeBannerWithTheMirroredContractAndADemoNotice_Browser = Shared_CookieGateDemoFakeBrowser;

/**
 * Tests - Lib - Cookie Gate Demo - Cookie Gate Demo - Sets The Design And Position On The Host On Every Render Like Cookie Gate.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CookieGateDemo_SetsTheDesignAndPositionOnTheHostOnEveryRenderLikeCookieGate_Browser = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_SetsTheDesignAndPositionOnTheHostOnEveryRenderLikeCookieGate_Host = Shared_CookieGateDemoFakeNode;

/**
 * Tests - Lib - Cookie Gate Demo - Cookie Gate Demo - Toggles Preferences Dismisses And Opens The Policy Modal With Escape And Focus Handling.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_Browser = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_Prevented = number;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_Modal = Shared_CookieGateDemoFakeNode;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_CloseButton = Shared_CookieGateDemoFakeNode;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_CancelPreventDefault = () => void;

export type Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_Cancel = {
  preventDefault: Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_CancelPreventDefault;
};

/**
 * Tests - Lib - Cookie Gate Demo - Cookie Gate Demo - Waits For The Document Before Mounting.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CookieGateDemo_WaitsForTheDocumentBeforeMounting_Browser = Shared_CookieGateDemoFakeBrowser;

/**
 * Tests - Lib - Cookie Gate Demo - Create Browser.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateBrowser_OptionsDarkScheme = boolean;

export type Tests_Lib_CookieGateDemo_CreateBrowser_OptionsDataTheme = string;

export type Tests_Lib_CookieGateDemo_CreateBrowser_OptionsGpc = boolean;

export type Tests_Lib_CookieGateDemo_CreateBrowser_Options = {
  darkScheme?: Tests_Lib_CookieGateDemo_CreateBrowser_OptionsDarkScheme;
  dataTheme?: Tests_Lib_CookieGateDemo_CreateBrowser_OptionsDataTheme;
  gpc?: Tests_Lib_CookieGateDemo_CreateBrowser_OptionsGpc;
};

export type Tests_Lib_CookieGateDemo_CreateBrowser_Returns = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_CreateBrowser_Browser = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_CreateBrowser_TextNode = Shared_CookieGateDemoFakeNode;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_TagName = string;

export type Tests_Lib_CookieGateDemo_CreateNode_Returns = Shared_CookieGateDemoFakeNode;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - Add Event Listener.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_AddEventListener_Returns = undefined;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - Append Child.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_AppendChild_Returns = Shared_CookieGateDemoFakeNode;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - Attach Shadow.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_AttachShadow_ShadowRoot = Shared_CookieGateDemoFakeNode;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - Click.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_Click_Returns = undefined;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - Close.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_Close_Returns = undefined;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - Dispatch.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_Dispatch_Returns = undefined;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - First Child.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_FirstChild_Returns = Shared_CookieGateDemoFakeNode | null;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - Focus.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_Focus_Returns = undefined;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - Get Attribute.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_GetAttribute_Returns = string | null;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - Name.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_Name_Returns = string;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - Remove Child.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_RemoveChild_Returns = Shared_CookieGateDemoFakeNode;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - Set Attribute.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_SetAttribute_Returns = undefined;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - Show Modal.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_ShowModal_Returns = undefined;

/**
 * Tests - Lib - Cookie Gate Demo - Create Node - Text Content.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_CreateNode_TextContent_Returns = string;

/**
 * Tests - Lib - Cookie Gate Demo - Find.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_Find_Node = Shared_CookieGateDemoFakeNode;

export type Tests_Lib_CookieGateDemo_Find_Predicate = (node: Shared_CookieGateDemoFakeNode) => boolean;

export type Tests_Lib_CookieGateDemo_Find_Returns = Shared_CookieGateDemoFakeNode | undefined;

export type Tests_Lib_CookieGateDemo_Find_Found = Shared_CookieGateDemoFakeNode | undefined;

/**
 * Tests - Lib - Cookie Gate Demo - Part.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_Part_Browser = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_Part_Name = string;

export type Tests_Lib_CookieGateDemo_Part_Returns = Shared_CookieGateDemoFakeNode | undefined;

/**
 * Tests - Lib - Cookie Gate Demo - Required.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_Required_Found = Shared_CookieGateDemoFakeNode | undefined;

export type Tests_Lib_CookieGateDemo_Required_Label = string;

export type Tests_Lib_CookieGateDemo_Required_Returns = Shared_CookieGateDemoFakeNode;

/**
 * Tests - Lib - Cookie Gate Demo - Shadow.
 *
 * @since 0.65.0
 */
export type Tests_Lib_CookieGateDemo_Shadow_Browser = Shared_CookieGateDemoFakeBrowser;

export type Tests_Lib_CookieGateDemo_Shadow_Returns = Shared_CookieGateDemoFakeNode;

export type Tests_Lib_CookieGateDemo_Shadow_Host = Shared_CookieGateDemoFakeNode | undefined;
