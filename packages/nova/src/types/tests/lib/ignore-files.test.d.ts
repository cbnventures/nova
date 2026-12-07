import type { SpawnSyncReturns } from 'node:child_process';

import type { vi } from 'vitest';

/**
 * Tests - Lib - Ignore Files - Ignore Files - Accepts Safe Physical Ignore File Paths.
 *
 * @since 0.32.0
 */
export type Tests_Lib_IgnoreFiles_IgnoreFiles_AcceptsSafePhysicalIgnoreFilePaths_GitignoreResult = boolean;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_AcceptsSafePhysicalIgnoreFilePaths_DockerignoreResult = boolean;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_AcceptsSafePhysicalIgnoreFilePaths_AssetsignoreResult = boolean;

/**
 * Tests - Lib - Ignore Files - Ignore Files - Combines Bundles With Project Patterns.
 *
 * @since 0.32.0
 */
export type Tests_Lib_IgnoreFiles_IgnoreFiles_CombinesBundlesWithProjectPatterns_GitignoreContent = string;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_CombinesBundlesWithProjectPatterns_DockerignoreContent = string;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_CombinesBundlesWithProjectPatterns_AssetsignoreContent = string;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_CombinesBundlesWithProjectPatterns_ProjectMarkerCount = number;

/**
 * Tests - Lib - Ignore Files - Ignore Files - Drops Duplicate Project Patterns And Warns About Them.
 *
 * @since 0.59.0
 */
export type Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_WarnSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_Content = string;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_Lines = string[];

export type Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_MarkerIndex = number;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_WarnCount = number;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_WarnMessage = string;

/**
 * Tests - Lib - Ignore Files - Ignore Files - Keeps A Repeated Pattern That Follows A Negation.
 *
 * @since 0.59.0
 */
export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_WarnSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_Content = string;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_WarnCount = number;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_Lines = string[];

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_RepositoryDirectory = string;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_GitEnvironment = NodeJS.ProcessEnv;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_InitResult = SpawnSyncReturns<string>;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_CheckResult = SpawnSyncReturns<string>;

/**
 * Tests - Lib - Ignore Files - Ignore Files - Keeps A Repeat Only When An Opposite Line Sits Between.
 *
 * @since 0.59.0
 */
export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatOnlyWhenAnOppositeLineSitsBetween_LastOppositeCounts = Map<string, number>;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatOnlyWhenAnOppositeLineSitsBetween_KindCounts = number[];

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatOnlyWhenAnOppositeLineSitsBetween_Results = boolean[];

/**
 * Tests - Lib - Ignore Files - Ignore Files - Keeps Scaffold Assetsignore Aligned With Renderer.
 *
 * @since 0.32.0
 */
export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsScaffoldAssetsignoreAlignedWithRenderer_StaticPath = string;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsScaffoldAssetsignoreAlignedWithRenderer_StaticContent = string;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsScaffoldAssetsignoreAlignedWithRenderer_RenderedContent = string;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsScaffoldAssetsignoreAlignedWithRenderer_ExpectedContent = string;

/**
 * Tests - Lib - Ignore Files - Ignore Files - Keeps The Gitignore AI Agent Section Aligned With The Shared Agent List.
 *
 * @since 0.56.0
 */
export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsTheGitignoreAIAgentSectionAlignedWithTheSharedAgentList_TemplatePath = string;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsTheGitignoreAIAgentSectionAlignedWithTheSharedAgentList_TemplateLines = string[];

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsTheGitignoreAIAgentSectionAlignedWithTheSharedAgentList_HeaderIndex = number;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsTheGitignoreAIAgentSectionAlignedWithTheSharedAgentList_SectionLines = string[];

/**
 * Tests - Lib - Ignore Files - Ignore Files - Rejects A Bundle That Does Not Belong To The Target File.
 *
 * @since 0.32.0
 */
export type Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsABundleThatDoesNotBelongToTheTargetFile_DidReject = boolean;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsABundleThatDoesNotBelongToTheTargetFile_RenderError = unknown;

/**
 * Tests - Lib - Ignore Files - Ignore Files - Rejects Unsafe Or Unsupported Paths.
 *
 * @since 0.32.0
 */
export type Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_AbsoluteResult = boolean;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_NestedDockerignoreResult = boolean;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_TraversalResult = boolean;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_UnsupportedResult = boolean;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_WindowsResult = boolean;

/**
 * Tests - Lib - Ignore Files - Ignore Files - Returns File Specific Bundle Names.
 *
 * @since 0.32.0
 */
export type Tests_Lib_IgnoreFiles_IgnoreFiles_ReturnsFileSpecificBundleNames_GitignoreBundles = string[];

export type Tests_Lib_IgnoreFiles_IgnoreFiles_ReturnsFileSpecificBundleNames_DockerignoreBundles = string[];

export type Tests_Lib_IgnoreFiles_IgnoreFiles_ReturnsFileSpecificBundleNames_AssetsignoreBundles = string[];

/**
 * Tests - Lib - Ignore Files - Ignore Files - Writes Patterns Verbatim And Drops Trailing Space Repeats.
 *
 * @since 0.59.0
 */
export type Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_WarnSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_Content = string;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_Lines = string[];

export type Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_MarkerIndex = number;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_WarnCount = number;

export type Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_WarnMessage = string;
