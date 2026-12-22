import type { NovaPresetCookieGate } from '../../../../nova-config.d.ts';
import type { Shared_CookieGatePrivacyPolicyResult } from '../../shared.d.ts';

/**
 * Tests - Lib - Cookie Gate Policy - Disables Policy When Set To False.
 *
 * @since 0.66.0
 */
export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DisablesPolicyWhenSetToFalse_SiteDir = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DisablesPolicyWhenSetToFalse_Result = Shared_CookieGatePrivacyPolicyResult | undefined;

/**
 * Tests - Lib - Cookie Gate Policy - Does Not Embed A Policy When Privacy Policy Is Unset.
 *
 * @since 0.70.0
 */
export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_SiteDir = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_DefaultLocaleResult = Shared_CookieGatePrivacyPolicyResult | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_LocalizedResult = Shared_CookieGatePrivacyPolicyResult | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_HeadTag_TagName = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_HeadTag_Attributes = Record<string, string | boolean>;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_HeadTag_InnerHTML = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_HeadTag = {
  tagName: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_HeadTag_TagName;
  attributes?: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_HeadTag_Attributes;
  innerHTML?: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_HeadTag_InnerHTML;
};

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_Plugin_GetPathsToWatch = () => string[];

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_Plugin_InjectHtmlTags = () => {
  headTags: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_HeadTag[];
};

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_Plugin = {
  getPathsToWatch: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_Plugin_GetPathsToWatch;
  injectHtmlTags: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_Plugin_InjectHtmlTags;
};

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_HeadTags = Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_HeadTag[];

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_WatchedPaths = string[];

/**
 * Tests - Lib - Cookie Gate Policy - Extracts Date From Body And Falls Back To Default Locale.
 *
 * @since 0.66.0
 */
export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromBodyAndFallsBackToDefaultLocale_SiteDir = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromBodyAndFallsBackToDefaultLocale_LocalizedResult = Shared_CookieGatePrivacyPolicyResult | undefined;

/**
 * Tests - Lib - Cookie Gate Policy - Extracts Date From Frontmatter Fields.
 *
 * @since 0.66.0
 */
export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromFrontmatterFields_SiteDir = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromFrontmatterFields_NestedResult = Shared_CookieGatePrivacyPolicyResult | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromFrontmatterFields_EffectiveResult = Shared_CookieGatePrivacyPolicyResult | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromFrontmatterFields_DateResult = Shared_CookieGatePrivacyPolicyResult | undefined;

/**
 * Tests - Lib - Cookie Gate Policy - Falls Back To Git Commit Date When File Has No Date.
 *
 * @since 0.66.0
 */
export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_FallsBackToGitCommitDateWhenFileHasNoDate_SiteDir = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_FallsBackToGitCommitDateWhenFileHasNoDate_Result = Shared_CookieGatePrivacyPolicyResult | undefined;

/**
 * Tests - Lib - Cookie Gate Policy - Injects Escaped Policy Script And Watches Resolved Files.
 *
 * @since 0.66.0
 */
export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_SiteDir = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTag_TagName = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTag_Attributes = Record<string, string | boolean>;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTag_InnerHTML = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTag = {
  tagName: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTag_TagName;
  attributes?: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTag_Attributes;
  innerHTML?: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTag_InnerHTML;
};

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_Plugin_GetPathsToWatch = () => string[];

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_Plugin_InjectHtmlTags = () => {
  headTags: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTag[];
};

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_Plugin = {
  getPathsToWatch: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_Plugin_GetPathsToWatch;
  injectHtmlTags: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_Plugin_InjectHtmlTags;
};

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTags = Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTag[];

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_PolicyTag = Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTag | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_BannerTag = Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTag | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_WatchedPaths = string[];

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_ParsedPayload = Record<string, unknown>;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_DisabledTags = Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTag[];

/**
 * Tests - Lib - Cookie Gate Policy - Omits Last Updated When No Date Is Found And Injects Policy.
 *
 * @since 0.66.0
 */
export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_SiteDir = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_UnsetResult = Shared_CookieGatePrivacyPolicyResult | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_ExplicitResult = Shared_CookieGatePrivacyPolicyResult | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_HeadTag_TagName = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_HeadTag_Attributes = Record<string, string | boolean>;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_HeadTag_InnerHTML = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_HeadTag = {
  tagName: Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_HeadTag_TagName;
  attributes?: Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_HeadTag_Attributes;
  innerHTML?: Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_HeadTag_InnerHTML;
};

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_HeadTags = Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_HeadTag[];

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_PolicyTag = Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_HeadTag | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_BannerTag = Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_HeadTag | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_ParsedPayload = Record<string, unknown>;

/**
 * Tests - Lib - Cookie Gate Policy - Rejects Path Traversal And Symlink Escape.
 *
 * @since 0.66.0
 */
export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_RejectsPathTraversalAndSymlinkEscape_SiteDir = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_RejectsPathTraversalAndSymlinkEscape_OutsideDir = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_RejectsPathTraversalAndSymlinkEscape_OutsideFile = string;

/**
 * Tests - Lib - Cookie Gate Policy - Resolves Explicit Object And Title Priority.
 *
 * @since 0.66.0
 */
export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesExplicitObjectAndTitlePriority_SiteDir = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesExplicitObjectAndTitlePriority_HeadingTitleResult = Shared_CookieGatePrivacyPolicyResult | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesExplicitObjectAndTitlePriority_FrontmatterTitleResult = Shared_CookieGatePrivacyPolicyResult | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesExplicitObjectAndTitlePriority_ExplicitTitleResult = Shared_CookieGatePrivacyPolicyResult | undefined;

/**
 * Tests - Lib - Cookie Gate Policy - Resolves Localized Docs And Pages Files.
 *
 * @since 0.66.0
 */
export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesLocalizedDocsAndPagesFiles_SiteDir = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesLocalizedDocsAndPagesFiles_PagesResult = Shared_CookieGatePrivacyPolicyResult | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesLocalizedDocsAndPagesFiles_DocsResult = Shared_CookieGatePrivacyPolicyResult | undefined;

/**
 * Tests - Lib - Cookie Gate Policy - Strips Byte Order Mark Frontmatter And Module Statements Outside Fences.
 *
 * @since 0.66.0
 */
export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_StripsByteOrderMarkFrontmatterAndModuleStatementsOutsideFences_SiteDir = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_StripsByteOrderMarkFrontmatterAndModuleStatementsOutsideFences_Result = Shared_CookieGatePrivacyPolicyResult | undefined;

/**
 * Tests - Lib - Cookie Gate Policy - Validates Privacy Policy Option Variants.
 *
 * @since 0.66.0
 */
export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_Endpoint = string;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidFalse_CookieGate = NovaPresetCookieGate | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidFalse = {
  cookieGate?: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidFalse_CookieGate;
};

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidString_CookieGate = NovaPresetCookieGate | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidString = {
  cookieGate?: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidString_CookieGate;
};

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidObject_CookieGate = NovaPresetCookieGate | undefined;

export type Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidObject = {
  cookieGate?: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidObject_CookieGate;
};
