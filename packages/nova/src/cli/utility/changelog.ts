import { promises as fs } from 'node:fs';
import {
  basename,
  extname,
  join,
  resolve,
  sep,
} from 'node:path';

import chalk from 'chalk';
import prompts from 'prompts';

import { Runner as LibCargoManifest } from '../../lib/cargo-manifest.js';
import { LIB_CONSTANTS_DOCS_BASE_URL } from '../../lib/constants.js';
import { Runner as LibDockerPackaging } from '../../lib/docker-packaging.js';
import {
  libItemChangelogAdjectives,
  libItemChangelogCategoryBumpMap,
  libItemChangelogCategoryOpeningWords,
  libItemChangelogNouns,
  libItemChangelogOrderedCategories,
  libItemChangelogValidBumps,
  libItemChangelogValidCategories,
  libItemChangelogVerbs,
  libItemSkipDirectories,
} from '../../lib/item.js';
import { Runner as LibNativeVersion } from '../../lib/native-version.js';
import { Runner as LibNovaConfig } from '../../lib/nova-config.js';
import {
  LIB_REGEX_PATTERN_CHANGELOG_CAPITAL_START,
  LIB_REGEX_PATTERN_CHANGELOG_FIRST_WORD,
  LIB_REGEX_PATTERN_CSHARP_SINCE_UNRELEASED,
  LIB_REGEX_PATTERN_DEPRECATED_UNRELEASED,
  LIB_REGEX_PATTERN_EXACT_SEMVER,
  LIB_REGEX_PATTERN_GO_SINCE_UNRELEASED,
  LIB_REGEX_PATTERN_INLINE_DEPRECATED_UNRELEASED,
  LIB_REGEX_PATTERN_INLINE_SINCE_UNRELEASED,
  LIB_REGEX_PATTERN_LEADING_NEWLINES,
  LIB_REGEX_PATTERN_PYTHON_SINCE_UNRELEASED,
  LIB_REGEX_PATTERN_RUST_SINCE_UNRELEASED,
  LIB_REGEX_PATTERN_SINCE_UNRELEASED,
  LIB_REGEX_PATTERN_SWIFT_SINCE_UNRELEASED,
} from '../../lib/regex.js';
import { Runner as LibReleaseHistory } from '../../lib/release-history.js';
import { compareSemver } from '../../lib/utility.js';
import { Runner as LibVersionContract } from '../../lib/version-contract.js';
import { Logger } from '../../toolkit/index.js';

import type {
  Cli_Utility_Changelog_Runner_CompareNotesVersions_CoreComparison,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_I,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_IdentifierCount,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_Left,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftBuildIndex,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftCore,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftIdentifier,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftIdentifiers,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftNumeric,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftPrerelease,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftPrereleaseIndex,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftWithoutBuild,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_Returns,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_Right,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_RightBuildIndex,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_RightCore,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_RightIdentifier,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_RightIdentifiers,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_RightNumeric,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_RightPrerelease,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_RightPrereleaseIndex,
  Cli_Utility_Changelog_Runner_CompareNotesVersions_RightWithoutBuild,
  Cli_Utility_Changelog_Runner_FailFold_Message,
  Cli_Utility_Changelog_Runner_FailFold_Returns,
  Cli_Utility_Changelog_Runner_FailNotes_Message,
  Cli_Utility_Changelog_Runner_FailNotes_Returns,
  Cli_Utility_Changelog_Runner_Fold_Action,
  Cli_Utility_Changelog_Runner_Fold_ActionOutput,
  Cli_Utility_Changelog_Runner_Fold_ActionOutputKey,
  Cli_Utility_Changelog_Runner_Fold_ActionOutputResult,
  Cli_Utility_Changelog_Runner_Fold_ActionOutputValue,
  Cli_Utility_Changelog_Runner_Fold_ActionVerb,
  Cli_Utility_Changelog_Runner_Fold_AfterSectionContent,
  Cli_Utility_Changelog_Runner_Fold_AndroidBuild,
  Cli_Utility_Changelog_Runner_Fold_AppleBuild,
  Cli_Utility_Changelog_Runner_Fold_BeforeSectionContent,
  Cli_Utility_Changelog_Runner_Fold_BeforeSections,
  Cli_Utility_Changelog_Runner_Fold_BuildSummary,
  Cli_Utility_Changelog_Runner_Fold_Category,
  Cli_Utility_Changelog_Runner_Fold_CategoryOutput,
  Cli_Utility_Changelog_Runner_Fold_CategoryOutputKey,
  Cli_Utility_Changelog_Runner_Fold_CategoryOutputResult,
  Cli_Utility_Changelog_Runner_Fold_CategoryOutputValue,
  Cli_Utility_Changelog_Runner_Fold_ChangelogPath,
  Cli_Utility_Changelog_Runner_Fold_Config,
  Cli_Utility_Changelog_Runner_Fold_CurrentDirectory,
  Cli_Utility_Changelog_Runner_Fold_CurrentVersion,
  Cli_Utility_Changelog_Runner_Fold_DeduplicatedMessages,
  Cli_Utility_Changelog_Runner_Fold_Diff,
  Cli_Utility_Changelog_Runner_Fold_Document,
  Cli_Utility_Changelog_Runner_Fold_DryRunLines,
  Cli_Utility_Changelog_Runner_Fold_EligibleWorkspaces,
  Cli_Utility_Changelog_Runner_Fold_EntryOutput,
  Cli_Utility_Changelog_Runner_Fold_EntryOutputKey,
  Cli_Utility_Changelog_Runner_Fold_EntryOutputResult,
  Cli_Utility_Changelog_Runner_Fold_EntryOutputValue,
  Cli_Utility_Changelog_Runner_Fold_ExistingContent,
  Cli_Utility_Changelog_Runner_Fold_FileContents,
  Cli_Utility_Changelog_Runner_Fold_FilterLockStepCandidateConfig,
  Cli_Utility_Changelog_Runner_Fold_FilterLockStepCandidateConfigName,
  Cli_Utility_Changelog_Runner_Fold_FilterWorkspaceConfig,
  Cli_Utility_Changelog_Runner_Fold_FilterWorkspaceConfigPolicy,
  Cli_Utility_Changelog_Runner_Fold_FindEligibleWorkspaceConfig,
  Cli_Utility_Changelog_Runner_Fold_FindEligibleWorkspaceConfigName,
  Cli_Utility_Changelog_Runner_Fold_FindWorkspaceConfig,
  Cli_Utility_Changelog_Runner_Fold_FindWorkspaceConfigName,
  Cli_Utility_Changelog_Runner_Fold_IsDryRun,
  Cli_Utility_Changelog_Runner_Fold_LockStepAndroidBuild,
  Cli_Utility_Changelog_Runner_Fold_LockStepAppleBuild,
  Cli_Utility_Changelog_Runner_Fold_LockStepBuildRows,
  Cli_Utility_Changelog_Runner_Fold_LockStepBuildSummaries,
  Cli_Utility_Changelog_Runner_Fold_LockStepCandidateConfig,
  Cli_Utility_Changelog_Runner_Fold_LockStepCandidateName,
  Cli_Utility_Changelog_Runner_Fold_LockStepCandidatePath,
  Cli_Utility_Changelog_Runner_Fold_LockStepCandidates,
  Cli_Utility_Changelog_Runner_Fold_LockStepChangelogContent,
  Cli_Utility_Changelog_Runner_Fold_LockStepChangelogPath,
  Cli_Utility_Changelog_Runner_Fold_LockStepCurrentVersion,
  Cli_Utility_Changelog_Runner_Fold_LockStepDocument,
  Cli_Utility_Changelog_Runner_Fold_LockStepErrorLines,
  Cli_Utility_Changelog_Runner_Fold_LockStepMismatches,
  Cli_Utility_Changelog_Runner_Fold_LockStepNativeBuild,
  Cli_Utility_Changelog_Runner_Fold_LockStepNativeBuilds,
  Cli_Utility_Changelog_Runner_Fold_LockStepNativeWorkspaces,
  Cli_Utility_Changelog_Runner_Fold_LockStepNativeWorkspaceSection,
  Cli_Utility_Changelog_Runner_Fold_LockStepPackageDirectory,
  Cli_Utility_Changelog_Runner_Fold_LockStepPackageJson,
  Cli_Utility_Changelog_Runner_Fold_LockStepPackageJsonPath,
  Cli_Utility_Changelog_Runner_Fold_LockStepPackageJsonRaw,
  Cli_Utility_Changelog_Runner_Fold_LockStepResults,
  Cli_Utility_Changelog_Runner_Fold_LockStepSection,
  Cli_Utility_Changelog_Runner_Fold_LockStepVersioning,
  Cli_Utility_Changelog_Runner_Fold_MapEligibleWorkspaceConfig,
  Cli_Utility_Changelog_Runner_Fold_MapEligibleWorkspaceConfigName,
  Cli_Utility_Changelog_Runner_Fold_MapEligibleWorkspaceConfigPolicy,
  Cli_Utility_Changelog_Runner_Fold_MapEligibleWorkspaceConfigRole,
  Cli_Utility_Changelog_Runner_Fold_MatchingIndexes,
  Cli_Utility_Changelog_Runner_Fold_MatchingSections,
  Cli_Utility_Changelog_Runner_Fold_MergeOutput,
  Cli_Utility_Changelog_Runner_Fold_MergeOutputKey,
  Cli_Utility_Changelog_Runner_Fold_MergeOutputResult,
  Cli_Utility_Changelog_Runner_Fold_MergeOutputValue,
  Cli_Utility_Changelog_Runner_Fold_Message,
  Cli_Utility_Changelog_Runner_Fold_MessageOutput,
  Cli_Utility_Changelog_Runner_Fold_MessageOutputKey,
  Cli_Utility_Changelog_Runner_Fold_MessageOutputResult,
  Cli_Utility_Changelog_Runner_Fold_MessageOutputValue,
  Cli_Utility_Changelog_Runner_Fold_Messages,
  Cli_Utility_Changelog_Runner_Fold_MessageValidation,
  Cli_Utility_Changelog_Runner_Fold_NativeBuild,
  Cli_Utility_Changelog_Runner_Fold_NativeBuilds,
  Cli_Utility_Changelog_Runner_Fold_NextContent,
  Cli_Utility_Changelog_Runner_Fold_Options,
  Cli_Utility_Changelog_Runner_Fold_PackageDirectory,
  Cli_Utility_Changelog_Runner_Fold_PackageJson,
  Cli_Utility_Changelog_Runner_Fold_PackageJsonPath,
  Cli_Utility_Changelog_Runner_Fold_PackageJsonRaw,
  Cli_Utility_Changelog_Runner_Fold_PackageOutput,
  Cli_Utility_Changelog_Runner_Fold_PackageOutputKey,
  Cli_Utility_Changelog_Runner_Fold_PackageOutputResult,
  Cli_Utility_Changelog_Runner_Fold_PackageOutputValue,
  Cli_Utility_Changelog_Runner_Fold_ParsedEntryNumber,
  Cli_Utility_Changelog_Runner_Fold_RequestedActions,
  Cli_Utility_Changelog_Runner_Fold_Returns,
  Cli_Utility_Changelog_Runner_Fold_SeenMessages,
  Cli_Utility_Changelog_Runner_Fold_SelectedIndex,
  Cli_Utility_Changelog_Runner_Fold_SelectedPackage,
  Cli_Utility_Changelog_Runner_Fold_SharedBuild,
  Cli_Utility_Changelog_Runner_Fold_SourceMessages,
  Cli_Utility_Changelog_Runner_Fold_SourceSections,
  Cli_Utility_Changelog_Runner_Fold_SourceVersions,
  Cli_Utility_Changelog_Runner_Fold_SummaryBuildLabel,
  Cli_Utility_Changelog_Runner_Fold_SummaryNativeBuild,
  Cli_Utility_Changelog_Runner_Fold_SummaryPackageName,
  Cli_Utility_Changelog_Runner_Fold_TargetMessages,
  Cli_Utility_Changelog_Runner_Fold_TargetSection,
  Cli_Utility_Changelog_Runner_Fold_TargetSections,
  Cli_Utility_Changelog_Runner_Fold_TargetVersion,
  Cli_Utility_Changelog_Runner_Fold_UncategorizedCategory,
  Cli_Utility_Changelog_Runner_Fold_UncategorizedMessages,
  Cli_Utility_Changelog_Runner_Fold_UncategorizedOutput,
  Cli_Utility_Changelog_Runner_Fold_UncategorizedOutputKey,
  Cli_Utility_Changelog_Runner_Fold_UncategorizedOutputResult,
  Cli_Utility_Changelog_Runner_Fold_UncategorizedOutputValue,
  Cli_Utility_Changelog_Runner_Fold_UncategorizedSections,
  Cli_Utility_Changelog_Runner_Fold_UniqueSourceVersions,
  Cli_Utility_Changelog_Runner_Fold_ValidCategory,
  Cli_Utility_Changelog_Runner_Fold_ValidPackageEntry,
  Cli_Utility_Changelog_Runner_Fold_ValidUncategorizedCategory,
  Cli_Utility_Changelog_Runner_Fold_VersionStrategy,
  Cli_Utility_Changelog_Runner_Fold_WorkspaceEntry,
  Cli_Utility_Changelog_Runner_Fold_WorkspacePath,
  Cli_Utility_Changelog_Runner_Fold_Workspaces,
  Cli_Utility_Changelog_Runner_Fold_WriteCurrentVersion,
  Cli_Utility_Changelog_Runner_Fold_WriteNextContent,
  Cli_Utility_Changelog_Runner_Fold_WritePackageDirectory,
  Cli_Utility_Changelog_Runner_FormatChangelogDiff_AfterContent,
  Cli_Utility_Changelog_Runner_FormatChangelogDiff_AfterLines,
  Cli_Utility_Changelog_Runner_FormatChangelogDiff_BeforeContent,
  Cli_Utility_Changelog_Runner_FormatChangelogDiff_BeforeLines,
  Cli_Utility_Changelog_Runner_FormatChangelogDiff_ChangelogPath,
  Cli_Utility_Changelog_Runner_FormatChangelogDiff_DiffLines,
  Cli_Utility_Changelog_Runner_FormatChangelogDiff_Returns,
  Cli_Utility_Changelog_Runner_FormatChangelogHeader_BuildEndIndex,
  Cli_Utility_Changelog_Runner_FormatChangelogHeader_HeaderPrefix,
  Cli_Utility_Changelog_Runner_FormatChangelogHeader_HeaderSuffix,
  Cli_Utility_Changelog_Runner_FormatChangelogHeader_NativeBuild,
  Cli_Utility_Changelog_Runner_FormatChangelogHeader_Returns,
  Cli_Utility_Changelog_Runner_FormatChangelogHeader_Section,
  Cli_Utility_Changelog_Runner_FormatChangelogHeader_SuffixAfterBuild,
  Cli_Utility_Changelog_Runner_FormatChangelogSection_CategoryOrder,
  Cli_Utility_Changelog_Runner_FormatChangelogSection_Messages,
  Cli_Utility_Changelog_Runner_FormatChangelogSection_Returns,
  Cli_Utility_Changelog_Runner_FormatChangelogSection_Section,
  Cli_Utility_Changelog_Runner_FormatChangelogSection_SectionParts,
  Cli_Utility_Changelog_Runner_FormatNotesBlock_BulletLines,
  Cli_Utility_Changelog_Runner_FormatNotesBlock_FirstBulletIndex,
  Cli_Utility_Changelog_Runner_FormatNotesBlock_Heading,
  Cli_Utility_Changelog_Runner_FormatNotesBlock_LastContentIndex,
  Cli_Utility_Changelog_Runner_FormatNotesBlock_Lines,
  Cli_Utility_Changelog_Runner_FormatNotesBlock_Returns,
  Cli_Utility_Changelog_Runner_FormatNotesSection_Blocks,
  Cli_Utility_Changelog_Runner_FormatNotesSection_BuildSeparatorIndex,
  Cli_Utility_Changelog_Runner_FormatNotesSection_BuildValue,
  Cli_Utility_Changelog_Runner_FormatNotesSection_Content,
  Cli_Utility_Changelog_Runner_FormatNotesSection_CurrentHeading,
  Cli_Utility_Changelog_Runner_FormatNotesSection_CurrentLines,
  Cli_Utility_Changelog_Runner_FormatNotesSection_EndIndex,
  Cli_Utility_Changelog_Runner_FormatNotesSection_FinalBlock,
  Cli_Utility_Changelog_Runner_FormatNotesSection_I,
  Cli_Utility_Changelog_Runner_FormatNotesSection_Lines,
  Cli_Utility_Changelog_Runner_FormatNotesSection_LineSection,
  Cli_Utility_Changelog_Runner_FormatNotesSection_MatchingIndexes,
  Cli_Utility_Changelog_Runner_FormatNotesSection_ParsedBuild,
  Cli_Utility_Changelog_Runner_FormatNotesSection_PreviousBlock,
  Cli_Utility_Changelog_Runner_FormatNotesSection_Returns,
  Cli_Utility_Changelog_Runner_FormatNotesSection_SectionLines,
  Cli_Utility_Changelog_Runner_FormatNotesSection_StartIndex,
  Cli_Utility_Changelog_Runner_FormatNotesSection_TargetBuild,
  Cli_Utility_Changelog_Runner_FormatNotesSection_TargetVersion,
  Cli_Utility_Changelog_Runner_FormatNotesSection_Version,
  Cli_Utility_Changelog_Runner_GenerateFileName_Adjective,
  Cli_Utility_Changelog_Runner_GenerateFileName_Noun,
  Cli_Utility_Changelog_Runner_GenerateFileName_Returns,
  Cli_Utility_Changelog_Runner_GenerateFileName_Verb,
  Cli_Utility_Changelog_Runner_GetNotesVersions_Content,
  Cli_Utility_Changelog_Runner_GetNotesVersions_Lines,
  Cli_Utility_Changelog_Runner_GetNotesVersions_Returns,
  Cli_Utility_Changelog_Runner_GetNotesVersions_Section,
  Cli_Utility_Changelog_Runner_GetNotesVersions_Versions,
  Cli_Utility_Changelog_Runner_Notes_ChangelogSettings,
  Cli_Utility_Changelog_Runner_Notes_ChangelogWorkspaces,
  Cli_Utility_Changelog_Runner_Notes_Config,
  Cli_Utility_Changelog_Runner_Notes_ConfigLoader,
  Cli_Utility_Changelog_Runner_Notes_CurrentDirectory,
  Cli_Utility_Changelog_Runner_Notes_ErrorMessage,
  Cli_Utility_Changelog_Runner_Notes_FilterWorkspaceTypeGuard,
  Cli_Utility_Changelog_Runner_Notes_HasConfigErrors,
  Cli_Utility_Changelog_Runner_Notes_LeftIndex,
  Cli_Utility_Changelog_Runner_Notes_Options,
  Cli_Utility_Changelog_Runner_Notes_Output,
  Cli_Utility_Changelog_Runner_Notes_OutputBlocks,
  Cli_Utility_Changelog_Runner_Notes_ReadWorkspaces,
  Cli_Utility_Changelog_Runner_Notes_Returns,
  Cli_Utility_Changelog_Runner_Notes_RightIndex,
  Cli_Utility_Changelog_Runner_Notes_Settings,
  Cli_Utility_Changelog_Runner_Notes_TargetVersion,
  Cli_Utility_Changelog_Runner_Notes_TypedLeftWorkspace,
  Cli_Utility_Changelog_Runner_Notes_TypedRightWorkspace,
  Cli_Utility_Changelog_Runner_Notes_Versions,
  Cli_Utility_Changelog_Runner_Notes_WorkspaceEntries,
  Cli_Utility_Changelog_Runner_Notes_WorkspaceName,
  Cli_Utility_Changelog_Runner_Notes_WorkspaceOrder,
  Cli_Utility_Changelog_Runner_Notes_WorkspaceOrderIndex,
  Cli_Utility_Changelog_Runner_Notes_WorkspaceOrderIndexes,
  Cli_Utility_Changelog_Runner_Notes_Workspaces,
  Cli_Utility_Changelog_Runner_Notes_WorkspaceSection,
  Cli_Utility_Changelog_Runner_ParseChangelog_Category,
  Cli_Utility_Changelog_Runner_ParseChangelog_CategoryValue,
  Cli_Utility_Changelog_Runner_ParseChangelog_Content,
  Cli_Utility_Changelog_Runner_ParseChangelog_CurrentCategory,
  Cli_Utility_Changelog_Runner_ParseChangelog_CurrentSection,
  Cli_Utility_Changelog_Runner_ParseChangelog_Lines,
  Cli_Utility_Changelog_Runner_ParseChangelog_Message,
  Cli_Utility_Changelog_Runner_ParseChangelog_Messages,
  Cli_Utility_Changelog_Runner_ParseChangelog_PackageHeading,
  Cli_Utility_Changelog_Runner_ParseChangelog_ParsedSection,
  Cli_Utility_Changelog_Runner_ParseChangelog_Returns,
  Cli_Utility_Changelog_Runner_ParseChangelog_Sections,
  Cli_Utility_Changelog_Runner_ParseChangelogHeading_BuildEndIndex,
  Cli_Utility_Changelog_Runner_ParseChangelogHeading_BuildPrefix,
  Cli_Utility_Changelog_Runner_ParseChangelogHeading_BuildValue,
  Cli_Utility_Changelog_Runner_ParseChangelogHeading_HeaderBody,
  Cli_Utility_Changelog_Runner_ParseChangelogHeading_Line,
  Cli_Utility_Changelog_Runner_ParseChangelogHeading_ParsedBuild,
  Cli_Utility_Changelog_Runner_ParseChangelogHeading_Returns,
  Cli_Utility_Changelog_Runner_ParseChangelogHeading_Section,
  Cli_Utility_Changelog_Runner_ParseChangelogHeading_Version,
  Cli_Utility_Changelog_Runner_ParseChangelogHeading_VersionSeparatorIndex,
  Cli_Utility_Changelog_Runner_ParseEntries_ChangelogDirectory,
  Cli_Utility_Changelog_Runner_ParseEntries_ColonIndex,
  Cli_Utility_Changelog_Runner_ParseEntries_Content,
  Cli_Utility_Changelog_Runner_ParseEntries_CurrentDirectory,
  Cli_Utility_Changelog_Runner_ParseEntries_EndIndex,
  Cli_Utility_Changelog_Runner_ParseEntries_Entries,
  Cli_Utility_Changelog_Runner_ParseEntries_Entry,
  Cli_Utility_Changelog_Runner_ParseEntries_EntryBump,
  Cli_Utility_Changelog_Runner_ParseEntries_EntryCategory,
  Cli_Utility_Changelog_Runner_ParseEntries_EntryFiles,
  Cli_Utility_Changelog_Runner_ParseEntries_EntryPackage,
  Cli_Utility_Changelog_Runner_ParseEntries_FilePath,
  Cli_Utility_Changelog_Runner_ParseEntries_Key,
  Cli_Utility_Changelog_Runner_ParseEntries_Line,
  Cli_Utility_Changelog_Runner_ParseEntries_Lines,
  Cli_Utility_Changelog_Runner_ParseEntries_Message,
  Cli_Utility_Changelog_Runner_ParseEntries_Returns,
  Cli_Utility_Changelog_Runner_ParseEntries_Value,
  Cli_Utility_Changelog_Runner_PromptWithCancel_Cancelled,
  Cli_Utility_Changelog_Runner_PromptWithCancel_Questions,
  Cli_Utility_Changelog_Runner_PromptWithCancel_Result,
  Cli_Utility_Changelog_Runner_PromptWithCancel_Returns,
  Cli_Utility_Changelog_Runner_ReadNotesWorkspace_ChangelogPath,
  Cli_Utility_Changelog_Runner_ReadNotesWorkspace_Content,
  Cli_Utility_Changelog_Runner_ReadNotesWorkspace_CurrentDirectory,
  Cli_Utility_Changelog_Runner_ReadNotesWorkspace_Returns,
  Cli_Utility_Changelog_Runner_ReadNotesWorkspace_WorkspaceConfig,
  Cli_Utility_Changelog_Runner_ReadNotesWorkspace_WorkspaceDirectory,
  Cli_Utility_Changelog_Runner_ReadNotesWorkspace_WorkspaceEntry,
  Cli_Utility_Changelog_Runner_ReadNotesWorkspace_WorkspacePath,
  Cli_Utility_Changelog_Runner_Record_BumpOutput,
  Cli_Utility_Changelog_Runner_Record_BumpOutputKey,
  Cli_Utility_Changelog_Runner_Record_BumpOutputResult,
  Cli_Utility_Changelog_Runner_Record_BumpOutputValue,
  Cli_Utility_Changelog_Runner_Record_CategoryOutput,
  Cli_Utility_Changelog_Runner_Record_CategoryOutputKey,
  Cli_Utility_Changelog_Runner_Record_CategoryOutputResult,
  Cli_Utility_Changelog_Runner_Record_CategoryOutputValue,
  Cli_Utility_Changelog_Runner_Record_ChangelogDirectory,
  Cli_Utility_Changelog_Runner_Record_Config,
  Cli_Utility_Changelog_Runner_Record_Content,
  Cli_Utility_Changelog_Runner_Record_CurrentDirectory,
  Cli_Utility_Changelog_Runner_Record_EligibleWorkspaces,
  Cli_Utility_Changelog_Runner_Record_FileName,
  Cli_Utility_Changelog_Runner_Record_FilePath,
  Cli_Utility_Changelog_Runner_Record_FilterWorkspaceConfig,
  Cli_Utility_Changelog_Runner_Record_FilterWorkspaceConfigPolicy,
  Cli_Utility_Changelog_Runner_Record_FindEligibleWorkspaceConfig,
  Cli_Utility_Changelog_Runner_Record_FindEligibleWorkspaceConfigName,
  Cli_Utility_Changelog_Runner_Record_IsDryRun,
  Cli_Utility_Changelog_Runner_Record_MapEligibleWorkspaceConfig,
  Cli_Utility_Changelog_Runner_Record_MapEligibleWorkspaceConfigName,
  Cli_Utility_Changelog_Runner_Record_MapEligibleWorkspaceConfigPolicy,
  Cli_Utility_Changelog_Runner_Record_MapEligibleWorkspaceConfigRole,
  Cli_Utility_Changelog_Runner_Record_MessageOutput,
  Cli_Utility_Changelog_Runner_Record_MessageOutputKey,
  Cli_Utility_Changelog_Runner_Record_MessageOutputResult,
  Cli_Utility_Changelog_Runner_Record_MessageOutputValue,
  Cli_Utility_Changelog_Runner_Record_MessageValidation,
  Cli_Utility_Changelog_Runner_Record_Options,
  Cli_Utility_Changelog_Runner_Record_PackageOutput,
  Cli_Utility_Changelog_Runner_Record_PackageOutputKey,
  Cli_Utility_Changelog_Runner_Record_PackageOutputResult,
  Cli_Utility_Changelog_Runner_Record_PackageOutputValue,
  Cli_Utility_Changelog_Runner_Record_ReadmeContent,
  Cli_Utility_Changelog_Runner_Record_ReadmePath,
  Cli_Utility_Changelog_Runner_Record_Returns,
  Cli_Utility_Changelog_Runner_Record_SelectedBump,
  Cli_Utility_Changelog_Runner_Record_SelectedCategory,
  Cli_Utility_Changelog_Runner_Record_SelectedMessage,
  Cli_Utility_Changelog_Runner_Record_SelectedPackage,
  Cli_Utility_Changelog_Runner_Record_SuggestedBump,
  Cli_Utility_Changelog_Runner_Record_ValidBump,
  Cli_Utility_Changelog_Runner_Record_ValidCategory,
  Cli_Utility_Changelog_Runner_Record_ValidMessage,
  Cli_Utility_Changelog_Runner_Record_ValidPackage,
  Cli_Utility_Changelog_Runner_Record_ValidPackageEntry,
  Cli_Utility_Changelog_Runner_Record_VersionStrategy,
  Cli_Utility_Changelog_Runner_Record_Workspaces,
  Cli_Utility_Changelog_Runner_Release_AndroidBuild,
  Cli_Utility_Changelog_Runner_Release_AppleBuild,
  Cli_Utility_Changelog_Runner_Release_ApplyNativeBuildIncrement,
  Cli_Utility_Changelog_Runner_Release_ApplyPackageJsonPath,
  Cli_Utility_Changelog_Runner_Release_ApplyReleaseEntries,
  Cli_Utility_Changelog_Runner_Release_ApplyReleaseNewVersion,
  Cli_Utility_Changelog_Runner_Release_ApplyReleasePackageDirectory,
  Cli_Utility_Changelog_Runner_Release_ApplyReleasePackageName,
  Cli_Utility_Changelog_Runner_Release_ApplyUpdatedContents,
  Cli_Utility_Changelog_Runner_Release_ApplyUpdatedPackageJson,
  Cli_Utility_Changelog_Runner_Release_BumpPriority,
  Cli_Utility_Changelog_Runner_Release_CargoPlan,
  Cli_Utility_Changelog_Runner_Release_CargoPlans,
  Cli_Utility_Changelog_Runner_Release_CategoryEntries,
  Cli_Utility_Changelog_Runner_Release_CategoryEntryMessage,
  Cli_Utility_Changelog_Runner_Release_CategoryLabel,
  Cli_Utility_Changelog_Runner_Release_CategoryOrder,
  Cli_Utility_Changelog_Runner_Release_Config,
  Cli_Utility_Changelog_Runner_Release_ConfirmedCargoPlan,
  Cli_Utility_Changelog_Runner_Release_ConfirmOutput,
  Cli_Utility_Changelog_Runner_Release_ConfirmOutputKey,
  Cli_Utility_Changelog_Runner_Release_ConfirmOutputResult,
  Cli_Utility_Changelog_Runner_Release_ConfirmOutputValue,
  Cli_Utility_Changelog_Runner_Release_CurrentDirectory,
  Cli_Utility_Changelog_Runner_Release_CurrentVersion,
  Cli_Utility_Changelog_Runner_Release_EmptyFreezableStampSucceeded,
  Cli_Utility_Changelog_Runner_Release_EmptyFreezableWorkspaceDirectory,
  Cli_Utility_Changelog_Runner_Release_EmptyFreezableWorkspacePath,
  Cli_Utility_Changelog_Runner_Release_Entries,
  Cli_Utility_Changelog_Runner_Release_Existing,
  Cli_Utility_Changelog_Runner_Release_FilterFreezableWorkspaceConfig,
  Cli_Utility_Changelog_Runner_Release_FilterFreezableWorkspacePolicy,
  Cli_Utility_Changelog_Runner_Release_FilterLockStepWorkspaceConfig,
  Cli_Utility_Changelog_Runner_Release_FilterLockStepWorkspacePolicy,
  Cli_Utility_Changelog_Runner_Release_FindWorkspaceConfig,
  Cli_Utility_Changelog_Runner_Release_FindWorkspaceConfigName,
  Cli_Utility_Changelog_Runner_Release_FreezableStampSucceeded,
  Cli_Utility_Changelog_Runner_Release_FreezableWorkspaceDirectory,
  Cli_Utility_Changelog_Runner_Release_FreezableWorkspacePath,
  Cli_Utility_Changelog_Runner_Release_FreezableWorkspaces,
  Cli_Utility_Changelog_Runner_Release_Groups,
  Cli_Utility_Changelog_Runner_Release_HasReleaseHistory,
  Cli_Utility_Changelog_Runner_Release_HighestBump,
  Cli_Utility_Changelog_Runner_Release_HighestNewVersion,
  Cli_Utility_Changelog_Runner_Release_HighestParts,
  Cli_Utility_Changelog_Runner_Release_IsDryRun,
  Cli_Utility_Changelog_Runner_Release_IsNonInteractive,
  Cli_Utility_Changelog_Runner_Release_LockStepCurrentDirectory,
  Cli_Utility_Changelog_Runner_Release_LockStepCurrentVersion,
  Cli_Utility_Changelog_Runner_Release_LockStepErrorLines,
  Cli_Utility_Changelog_Runner_Release_LockStepI,
  Cli_Utility_Changelog_Runner_Release_LockStepPackageDirectory,
  Cli_Utility_Changelog_Runner_Release_LockStepPackageJsonPath,
  Cli_Utility_Changelog_Runner_Release_LockStepPackageJsonRaw,
  Cli_Utility_Changelog_Runner_Release_LockStepPackages,
  Cli_Utility_Changelog_Runner_Release_LockStepParsedPackageJson,
  Cli_Utility_Changelog_Runner_Release_LockStepVersioning,
  Cli_Utility_Changelog_Runner_Release_LockStepVersionRows,
  Cli_Utility_Changelog_Runner_Release_LockStepVersions,
  Cli_Utility_Changelog_Runner_Release_LockStepWorkspaceConfig,
  Cli_Utility_Changelog_Runner_Release_LockStepWorkspaceName,
  Cli_Utility_Changelog_Runner_Release_LockStepWorkspacePath,
  Cli_Utility_Changelog_Runner_Release_LockStepWorkspaces,
  Cli_Utility_Changelog_Runner_Release_NativeBuild,
  Cli_Utility_Changelog_Runner_Release_NativeBuildErrorLines,
  Cli_Utility_Changelog_Runner_Release_NativeBuildIncrements,
  Cli_Utility_Changelog_Runner_Release_NativeBuildRows,
  Cli_Utility_Changelog_Runner_Release_NativeCurrentBuilds,
  Cli_Utility_Changelog_Runner_Release_NativeStartingBuilds,
  Cli_Utility_Changelog_Runner_Release_NewVersion,
  Cli_Utility_Changelog_Runner_Release_Options,
  Cli_Utility_Changelog_Runner_Release_PackageDirectory,
  Cli_Utility_Changelog_Runner_Release_PackageEntries,
  Cli_Utility_Changelog_Runner_Release_PackageJson,
  Cli_Utility_Changelog_Runner_Release_PackageJsonPath,
  Cli_Utility_Changelog_Runner_Release_PackageJsonRaw,
  Cli_Utility_Changelog_Runner_Release_PackageName,
  Cli_Utility_Changelog_Runner_Release_ParsedPackageJson,
  Cli_Utility_Changelog_Runner_Release_ReleasedNames,
  Cli_Utility_Changelog_Runner_Release_ReleasedVersions,
  Cli_Utility_Changelog_Runner_Release_ReleaseParts,
  Cli_Utility_Changelog_Runner_Release_Releases,
  Cli_Utility_Changelog_Runner_Release_Returns,
  Cli_Utility_Changelog_Runner_Release_SharedBuildIncrement,
  Cli_Utility_Changelog_Runner_Release_StampSucceeded,
  Cli_Utility_Changelog_Runner_Release_SummaryBuildSuffix,
  Cli_Utility_Changelog_Runner_Release_SummaryNativeBuildIncrement,
  Cli_Utility_Changelog_Runner_Release_SummaryNativeCurrentBuild,
  Cli_Utility_Changelog_Runner_Release_SummaryNativeNewBuild,
  Cli_Utility_Changelog_Runner_Release_SummaryReleaseCurrentVersion,
  Cli_Utility_Changelog_Runner_Release_SummaryReleaseEntries,
  Cli_Utility_Changelog_Runner_Release_SummaryReleaseHighestBump,
  Cli_Utility_Changelog_Runner_Release_SummaryReleaseNewVersion,
  Cli_Utility_Changelog_Runner_Release_SummaryReleasePackageName,
  Cli_Utility_Changelog_Runner_Release_ValidationAndroidBuild,
  Cli_Utility_Changelog_Runner_Release_ValidationAppleBuild,
  Cli_Utility_Changelog_Runner_Release_ValidationCargoPlan,
  Cli_Utility_Changelog_Runner_Release_ValidationNativeBuild,
  Cli_Utility_Changelog_Runner_Release_VersionStrategy,
  Cli_Utility_Changelog_Runner_Release_WorkspaceDirectories,
  Cli_Utility_Changelog_Runner_Release_WorkspaceEntry,
  Cli_Utility_Changelog_Runner_Release_WorkspacePath,
  Cli_Utility_Changelog_Runner_Release_Workspaces,
  Cli_Utility_Changelog_Runner_RenderChangelog_Document,
  Cli_Utility_Changelog_Runner_RenderChangelog_Parts,
  Cli_Utility_Changelog_Runner_RenderChangelog_Returns,
  Cli_Utility_Changelog_Runner_RenderChangelog_SectionContents,
  Cli_Utility_Changelog_Runner_Run_IsDryRun,
  Cli_Utility_Changelog_Runner_Run_ModeOutput,
  Cli_Utility_Changelog_Runner_Run_ModeOutputKey,
  Cli_Utility_Changelog_Runner_Run_ModeOutputResult,
  Cli_Utility_Changelog_Runner_Run_ModeOutputValue,
  Cli_Utility_Changelog_Runner_Run_Options,
  Cli_Utility_Changelog_Runner_Run_Returns,
  Cli_Utility_Changelog_Runner_Run_SelectedModeCount,
  Cli_Utility_Changelog_Runner_Run_SelectedModes,
  Cli_Utility_Changelog_Runner_StampUnreleased_CandidateBytesRead,
  Cli_Utility_Changelog_Runner_StampUnreleased_CandidateFileHandle,
  Cli_Utility_Changelog_Runner_StampUnreleased_CandidatePath,
  Cli_Utility_Changelog_Runner_StampUnreleased_CandidatePrefix,
  Cli_Utility_Changelog_Runner_StampUnreleased_CheckContent,
  Cli_Utility_Changelog_Runner_StampUnreleased_CheckError,
  Cli_Utility_Changelog_Runner_StampUnreleased_CheckErrorMessage,
  Cli_Utility_Changelog_Runner_StampUnreleased_CheckExtension,
  Cli_Utility_Changelog_Runner_StampUnreleased_CheckFp,
  Cli_Utility_Changelog_Runner_StampUnreleased_CheckLanguageSincePattern,
  Cli_Utility_Changelog_Runner_StampUnreleased_CurrentDirectory,
  Cli_Utility_Changelog_Runner_StampUnreleased_DeprecatedPattern,
  Cli_Utility_Changelog_Runner_StampUnreleased_DirectoryEntries,
  Cli_Utility_Changelog_Runner_StampUnreleased_DiscoveredExtension,
  Cli_Utility_Changelog_Runner_StampUnreleased_ExcludedNestedDirectories,
  Cli_Utility_Changelog_Runner_StampUnreleased_ExcludedRootDirectories,
  Cli_Utility_Changelog_Runner_StampUnreleased_Fp,
  Cli_Utility_Changelog_Runner_StampUnreleased_HasDeprecated,
  Cli_Utility_Changelog_Runner_StampUnreleased_HasEmbeddedRepository,
  Cli_Utility_Changelog_Runner_StampUnreleased_HasInlineDeprecated,
  Cli_Utility_Changelog_Runner_StampUnreleased_HasInlineSince,
  Cli_Utility_Changelog_Runner_StampUnreleased_HasLanguageSince,
  Cli_Utility_Changelog_Runner_StampUnreleased_HasSince,
  Cli_Utility_Changelog_Runner_StampUnreleased_InlineDeprecatedPattern,
  Cli_Utility_Changelog_Runner_StampUnreleased_InlineSincePattern,
  Cli_Utility_Changelog_Runner_StampUnreleased_IsPrerelease,
  Cli_Utility_Changelog_Runner_StampUnreleased_LanguageSincePatterns,
  Cli_Utility_Changelog_Runner_StampUnreleased_NestedWorkspaceDirectories,
  Cli_Utility_Changelog_Runner_StampUnreleased_NewVersion,
  Cli_Utility_Changelog_Runner_StampUnreleased_OriginalContent,
  Cli_Utility_Changelog_Runner_StampUnreleased_PackageDirectory,
  Cli_Utility_Changelog_Runner_StampUnreleased_PendingDirectories,
  Cli_Utility_Changelog_Runner_StampUnreleased_ReaddirError,
  Cli_Utility_Changelog_Runner_StampUnreleased_ReaddirErrorMessage,
  Cli_Utility_Changelog_Runner_StampUnreleased_Returns,
  Cli_Utility_Changelog_Runner_StampUnreleased_SincePattern,
  Cli_Utility_Changelog_Runner_StampUnreleased_SkipDirectories,
  Cli_Utility_Changelog_Runner_StampUnreleased_SourceFiles,
  Cli_Utility_Changelog_Runner_StampUnreleased_StampError,
  Cli_Utility_Changelog_Runner_StampUnreleased_StampErrorMessage,
  Cli_Utility_Changelog_Runner_StampUnreleased_StampExtension,
  Cli_Utility_Changelog_Runner_StampUnreleased_StampLanguageSincePattern,
  Cli_Utility_Changelog_Runner_StampUnreleased_StampLanguageSinceReplacePattern,
  Cli_Utility_Changelog_Runner_StampUnreleased_StillHasDeprecated,
  Cli_Utility_Changelog_Runner_StampUnreleased_StillHasInlineDeprecated,
  Cli_Utility_Changelog_Runner_StampUnreleased_StillHasInlineSince,
  Cli_Utility_Changelog_Runner_StampUnreleased_StillHasLanguageSince,
  Cli_Utility_Changelog_Runner_StampUnreleased_StillHasSince,
  Cli_Utility_Changelog_Runner_StampUnreleased_SupportedExtensions,
  Cli_Utility_Changelog_Runner_StampUnreleased_SurvivingFiles,
  Cli_Utility_Changelog_Runner_StampUnreleased_UpdatedContent,
  Cli_Utility_Changelog_Runner_StampUnreleased_WorkspaceDirectories,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_CurrentVersion,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_CurrentVersionCode,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_CurrentVersionName,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_EntryCount,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_HasVersionCode,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_HasVersionName,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_NewVersion,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_NewVersionCode,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_PackageDirectory,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_ParsedVersionCode,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_ReadFiles,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_Returns,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_ShouldWrite,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_UpdatedContent,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_VersionCodes,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_VersionFiles,
  Cli_Utility_Changelog_Runner_SyncAndroidVersion_VersionNames,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_BuildVersions,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_CurrentBuild,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_CurrentMarketingVersion,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_CurrentVersion,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_EntryCount,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_HasBuildVersion,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_HasMarketingVersion,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_MarketingVersions,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_NewBuild,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_NewVersion,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_PackageDirectory,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_ParsedBuild,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_ReadFiles,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_Returns,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_ShouldWrite,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_UpdatedContent,
  Cli_Utility_Changelog_Runner_SyncAppleVersion_VersionFiles,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_ActionVerb,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_CandidateChanged,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_CandidateParsed,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_CandidatePaths,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_CandidateRaw,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_CurrentDirectory,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_DependencyNewVersion,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_DependencyValue,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_IsDryRun,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_ReleasedVersions,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_Returns,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_SectionObject,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_Sections,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_TemplateEntries,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_TemplatesDirectory,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_WorkspaceDirectory,
  Cli_Utility_Changelog_Runner_SyncPackageReferences_Workspaces,
  Cli_Utility_Changelog_Runner_ValidateMessage_Category,
  Cli_Utility_Changelog_Runner_ValidateMessage_FirstWord,
  Cli_Utility_Changelog_Runner_ValidateMessage_FirstWordMatch,
  Cli_Utility_Changelog_Runner_ValidateMessage_MessageValue,
  Cli_Utility_Changelog_Runner_ValidateMessage_Returns,
  Cli_Utility_Changelog_Runner_ValidateVersion_CurrentVersion,
  Cli_Utility_Changelog_Runner_ValidateVersion_PackageJsonPath,
  Cli_Utility_Changelog_Runner_ValidateVersion_Returns,
  Cli_Utility_Changelog_Runner_ValidateVersion_VersionStrategy,
  Cli_Utility_Changelog_Runner_WriteChangelog_AfterHeading,
  Cli_Utility_Changelog_Runner_WriteChangelog_ByCategory,
  Cli_Utility_Changelog_Runner_WriteChangelog_CategoryOrder,
  Cli_Utility_Changelog_Runner_WriteChangelog_ChangelogPath,
  Cli_Utility_Changelog_Runner_WriteChangelog_DateString,
  Cli_Utility_Changelog_Runner_WriteChangelog_Entries,
  Cli_Utility_Changelog_Runner_WriteChangelog_Existing,
  Cli_Utility_Changelog_Runner_WriteChangelog_ExistingContent,
  Cli_Utility_Changelog_Runner_WriteChangelog_Messages,
  Cli_Utility_Changelog_Runner_WriteChangelog_NativeBuild,
  Cli_Utility_Changelog_Runner_WriteChangelog_NewContent,
  Cli_Utility_Changelog_Runner_WriteChangelog_NewSection,
  Cli_Utility_Changelog_Runner_WriteChangelog_PackageDirectory,
  Cli_Utility_Changelog_Runner_WriteChangelog_PackageHeading,
  Cli_Utility_Changelog_Runner_WriteChangelog_PackageName,
  Cli_Utility_Changelog_Runner_WriteChangelog_PrependedContent,
  Cli_Utility_Changelog_Runner_WriteChangelog_PrependedWithHeadingContent,
  Cli_Utility_Changelog_Runner_WriteChangelog_Returns,
  Cli_Utility_Changelog_Runner_WriteChangelog_SectionParts,
  Cli_Utility_Changelog_Runner_WriteChangelog_Today,
  Cli_Utility_Changelog_Runner_WriteChangelog_TrimmedAfterHeading,
  Cli_Utility_Changelog_Runner_WriteChangelog_Version,
  Cli_Utility_Changelog_Runner_WriteChangelog_VersionStrategy,
} from '../../types/cli/utility/changelog.d.ts';

/**
 * CLI - Utility - Changelog.
 *
 * Records individual change entries into .changelog/, folds corrections into
 * existing CHANGELOG.md sections, and releases entries by bumping package.json
 * versions and prepending new sections.
 *
 * @since 0.13.0
 */
export class Runner {
  /**
   * CLI - Utility - Changelog - Run.
   *
   * Entry point invoked by the CLI. Routes to record, fold, release, or notes mode based on
   * flags, falling back to an interactive prompt when no mode flag is provided.
   *
   * @param {Cli_Utility_Changelog_Runner_Run_Options} options - Options.
   *
   * @returns {Cli_Utility_Changelog_Runner_Run_Returns}
   *
   * @since 0.13.0
   */
  public static async run(options: Cli_Utility_Changelog_Runner_Run_Options): Cli_Utility_Changelog_Runner_Run_Returns {
    const isDryRun: Cli_Utility_Changelog_Runner_Run_IsDryRun = options['dryRun'] === true;

    if (isDryRun === true) {
      Logger.customize({
        name: 'Runner.run',
        purpose: 'options',
      }).warn('Dry run enabled. File changes will not be made in this session.');
    }

    const selectedModes: Cli_Utility_Changelog_Runner_Run_SelectedModes = [
      Number(options['record'] === true),
      Number(options['release'] === true),
      Number(options['fold'] === true),
      Number(options['notes'] === true),
    ];
    const selectedModeCount: Cli_Utility_Changelog_Runner_Run_SelectedModeCount = selectedModes.reduce((count, selectedMode) => count + selectedMode, 0);

    // Mutually exclusive mode check.
    if (selectedModeCount > 1) {
      Logger.customize({
        name: 'Runner.run',
        purpose: 'validate',
      }).error('Cannot use --record, --release, --fold, and --notes together.');

      process.exitCode = 1;

      return;
    }

    if (
      options['fold'] !== true
      && (
        options['add'] === true
        || options['edit'] === true
        || options['remove'] === true
        || options['entry'] !== undefined
        || options['match'] !== undefined
        || options['mergeFrom'] !== undefined
        || options['uncategorizedAs'] !== undefined
        || (
          options['version'] !== undefined
          && options['notes'] !== true
        )
        || options['buildBump'] === false
      )
    ) {
      Logger.customize({
        name: 'Runner.run',
        purpose: 'validate',
      }).error('Fold action flags require --fold.');

      process.exitCode = 1;

      return;
    }

    // Release-note output mode.
    if (options['notes'] === true) {
      await Runner.notes(options);

      return;
    }

    // Record mode (interactive or non-interactive).
    if (options['record'] === true) {
      if (
        (
          options['package'] === undefined
          || options['category'] === undefined
          || options['message'] === undefined
        )
        && (
          options['package'] !== undefined
          || options['category'] !== undefined
          || options['bump'] !== undefined
          || options['message'] !== undefined
        )
      ) {
        Logger.customize({
          name: 'Runner.run',
          purpose: 'validate',
        }).error('Non-interactive record requires at least --package, --category, and --message.');

        process.exitCode = 1;

        return;
      }

      await Runner.record(options);

      return;
    }

    // Release mode (interactive or non-interactive).
    if (options['release'] === true) {
      await Runner.release(options);

      return;
    }

    // Fold mode (interactive or non-interactive).
    if (options['fold'] === true) {
      await Runner.fold(options);

      return;
    }

    // Interactive mode.
    const modeOutput: Cli_Utility_Changelog_Runner_Run_ModeOutput = await Runner.promptWithCancel<Cli_Utility_Changelog_Runner_Run_ModeOutputKey, Cli_Utility_Changelog_Runner_Run_ModeOutputValue>({
      type: 'select',
      name: 'action',
      message: 'What would you like to do?',
      choices: [
        {
          title: 'Record a change',
          value: 'record' as const,
        },
        {
          title: 'Fold an existing changelog section',
          value: 'fold' as const,
        },
        {
          title: 'Release',
          value: 'release' as const,
        },
      ],
    });

    if (modeOutput['cancelled'] === true) {
      return;
    }

    const modeOutputResult: Cli_Utility_Changelog_Runner_Run_ModeOutputResult = modeOutput['result'];

    if (modeOutputResult.action === undefined) {
      return;
    }

    if (modeOutputResult.action === 'record') {
      await Runner.record(options);
    } else if (modeOutputResult.action === 'release') {
      await Runner.release(options);
    } else {
      await Runner.fold(options);
    }

    return;
  }

  /**
   * CLI - Utility - Changelog - Notes.
   *
   * Renders a pipe-safe GitHub release body from the selected version in every configured
   * workspace changelog. Workspaces without that version receive a "No changes." block.
   *
   * @param {Cli_Utility_Changelog_Runner_Notes_Options} options - Options.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_Notes_Returns}
   *
   * @since 0.50.0
   */
  private static async notes(options: Cli_Utility_Changelog_Runner_Notes_Options): Cli_Utility_Changelog_Runner_Notes_Returns {
    const configLoader: Cli_Utility_Changelog_Runner_Notes_ConfigLoader = new LibNovaConfig();
    const config: Cli_Utility_Changelog_Runner_Notes_Config = await configLoader.load();
    const hasConfigErrors: Cli_Utility_Changelog_Runner_Notes_HasConfigErrors = configLoader.diagnostics().some((diagnostic) => diagnostic['severity'] === 'error');

    if (hasConfigErrors === true) {
      process.exitCode = 1;

      return;
    }

    const workspaces: Cli_Utility_Changelog_Runner_Notes_Workspaces = config['workspaces'] ?? {};
    const currentDirectory: Cli_Utility_Changelog_Runner_Notes_CurrentDirectory = process.cwd();
    const workspaceEntries: Cli_Utility_Changelog_Runner_Notes_WorkspaceEntries = Object.entries(workspaces);

    try {
      const readWorkspaces: Cli_Utility_Changelog_Runner_Notes_ReadWorkspaces = await Promise.all(workspaceEntries.map(async (workspaceEntry) => Runner.readNotesWorkspace(currentDirectory, workspaceEntry)));
      const changelogWorkspaces: Cli_Utility_Changelog_Runner_Notes_ChangelogWorkspaces = readWorkspaces.filter((workspace): workspace is Cli_Utility_Changelog_Runner_Notes_FilterWorkspaceTypeGuard => workspace !== undefined);
      const settings: Cli_Utility_Changelog_Runner_Notes_Settings = config['settings'];
      const changelogSettings: Cli_Utility_Changelog_Runner_Notes_ChangelogSettings = (settings !== undefined) ? settings['changelog'] : undefined;
      const workspaceOrder: Cli_Utility_Changelog_Runner_Notes_WorkspaceOrder = (changelogSettings !== undefined && changelogSettings['workspaceOrder'] !== undefined) ? changelogSettings['workspaceOrder'] : [];
      const workspaceOrderIndexes: Cli_Utility_Changelog_Runner_Notes_WorkspaceOrderIndexes = new Map();

      for (let workspaceOrderIndex: Cli_Utility_Changelog_Runner_Notes_WorkspaceOrderIndex = 0; workspaceOrderIndex < workspaceOrder.length; workspaceOrderIndex += 1) {
        const workspaceName: Cli_Utility_Changelog_Runner_Notes_WorkspaceName = workspaceOrder[workspaceOrderIndex];

        if (workspaceName !== undefined) {
          workspaceOrderIndexes.set(workspaceName, workspaceOrderIndex);
        }
      }

      changelogWorkspaces.sort((leftWorkspace, rightWorkspace) => {
        const typedLeftWorkspace: Cli_Utility_Changelog_Runner_Notes_TypedLeftWorkspace = leftWorkspace;
        const typedRightWorkspace: Cli_Utility_Changelog_Runner_Notes_TypedRightWorkspace = rightWorkspace;
        const leftIndex: Cli_Utility_Changelog_Runner_Notes_LeftIndex = workspaceOrderIndexes.get(typedLeftWorkspace['name']);
        const rightIndex: Cli_Utility_Changelog_Runner_Notes_RightIndex = workspaceOrderIndexes.get(typedRightWorkspace['name']);

        if (leftIndex !== undefined && rightIndex !== undefined) {
          return leftIndex - rightIndex;
        }

        if (leftIndex !== undefined) {
          return -1;
        }

        if (rightIndex !== undefined) {
          return 1;
        }

        return typedLeftWorkspace['name'].localeCompare(typedRightWorkspace['name']);
      });

      let targetVersion: Cli_Utility_Changelog_Runner_Notes_TargetVersion = options['version'];

      if (targetVersion === undefined) {
        const versions: Cli_Utility_Changelog_Runner_Notes_Versions = [];

        for (const changelogWorkspace of changelogWorkspaces) {
          versions.push(...Runner.getNotesVersions(changelogWorkspace['content']));
        }

        versions.sort(Runner['compareNotesVersions']);
        targetVersion = versions.at(-1);
      }

      if (targetVersion === undefined) {
        Runner.failNotes('No released changelog versions were found.');

        return;
      }

      const outputBlocks: Cli_Utility_Changelog_Runner_Notes_OutputBlocks = [];

      for (const changelogWorkspace of changelogWorkspaces) {
        const workspaceSection: Cli_Utility_Changelog_Runner_Notes_WorkspaceSection = Runner.formatNotesSection(changelogWorkspace['content'], targetVersion);

        if (workspaceSection === undefined) {
          outputBlocks.push([
            `## ${changelogWorkspace['name']}`,
            '',
            'No changes.',
          ].join('\n'));
        } else {
          outputBlocks.push([
            `## ${changelogWorkspace['name']}`,
            '',
            workspaceSection,
          ].join('\n'));
        }
      }

      const output: Cli_Utility_Changelog_Runner_Notes_Output = (outputBlocks.length > 0) ? `${outputBlocks.join('\n\n')}\n` : '';

      if (output !== '') {
        process.stdout.write(output);
      }
    } catch (error) {
      const errorMessage: Cli_Utility_Changelog_Runner_Notes_ErrorMessage = (error instanceof Error) ? error.message : 'Unable to build release notes from workspace changelogs.';

      Runner.failNotes(errorMessage);
    }

    return;
  }

  /**
   * CLI - Utility - Changelog - Read Notes Workspace.
   *
   * Reads one configured workspace's changelog and skips only a missing changelog file.
   * Other read failures retain their path in the reported error.
   *
   * @param {Cli_Utility_Changelog_Runner_ReadNotesWorkspace_CurrentDirectory} currentDirectory - Current directory.
   * @param {Cli_Utility_Changelog_Runner_ReadNotesWorkspace_WorkspaceEntry}   workspaceEntry   - Workspace entry.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_ReadNotesWorkspace_Returns}
   *
   * @since 0.50.0
   */
  private static async readNotesWorkspace(currentDirectory: Cli_Utility_Changelog_Runner_ReadNotesWorkspace_CurrentDirectory, workspaceEntry: Cli_Utility_Changelog_Runner_ReadNotesWorkspace_WorkspaceEntry): Cli_Utility_Changelog_Runner_ReadNotesWorkspace_Returns {
    const workspacePath: Cli_Utility_Changelog_Runner_ReadNotesWorkspace_WorkspacePath = workspaceEntry[0];
    const workspaceConfig: Cli_Utility_Changelog_Runner_ReadNotesWorkspace_WorkspaceConfig = workspaceEntry[1];
    const workspaceDirectory: Cli_Utility_Changelog_Runner_ReadNotesWorkspace_WorkspaceDirectory = resolve(currentDirectory, workspacePath);
    const changelogPath: Cli_Utility_Changelog_Runner_ReadNotesWorkspace_ChangelogPath = join(workspaceDirectory, 'CHANGELOG.md');

    try {
      const content: Cli_Utility_Changelog_Runner_ReadNotesWorkspace_Content = await fs.readFile(changelogPath, 'utf-8');

      return {
        name: workspaceConfig['name'],
        content,
      };
    } catch (error) {
      if (
        typeof error === 'object'
        && error !== null
        && 'code' in error
        && error.code === 'ENOENT'
      ) {
        return undefined;
      }

      throw new Error(`Unable to read "${changelogPath}".`);
    }
  }

  /**
   * CLI - Utility - Changelog - Fold.
   *
   * Corrects one existing release section without consuming pending entries.
   * Maintainers can add, edit, remove, or merge historical release notes.
   *
   * @param {Cli_Utility_Changelog_Runner_Fold_Options} options - Options.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_Fold_Returns}
   *
   * @since 0.39.0
   */
  private static async fold(options: Cli_Utility_Changelog_Runner_Fold_Options): Cli_Utility_Changelog_Runner_Fold_Returns {
    const isDryRun: Cli_Utility_Changelog_Runner_Fold_IsDryRun = options['dryRun'] === true;

    if (options['bump'] !== undefined) {
      Runner.failFold('--bump is only valid when recording a pending changelog entry.');

      return;
    }

    const config: Cli_Utility_Changelog_Runner_Fold_Config = await new LibNovaConfig().load();
    const workspaces: Cli_Utility_Changelog_Runner_Fold_Workspaces = config['workspaces'] ?? {};
    const versionStrategy: Cli_Utility_Changelog_Runner_Fold_VersionStrategy = (config['settings'] !== undefined && config['settings']['versionStrategy'] !== undefined) ? config['settings']['versionStrategy'] : 'semver';

    try {
      await LibReleaseHistory.validateStrategy(config, process.cwd());
    } catch (error) {
      Runner.failFold((error instanceof Error) ? error.message : 'Unable to validate the configured version strategy.');

      return;
    }

    const eligibleWorkspaces: Cli_Utility_Changelog_Runner_Fold_EligibleWorkspaces = Object.entries(workspaces).filter((workspace) => {
      const filterWorkspaceConfig: Cli_Utility_Changelog_Runner_Fold_FilterWorkspaceConfig = workspace[1];
      const filterWorkspaceConfigPolicy: Cli_Utility_Changelog_Runner_Fold_FilterWorkspaceConfigPolicy = filterWorkspaceConfig['policy'];

      return filterWorkspaceConfigPolicy !== 'freezable';
    });

    if (eligibleWorkspaces.length === 0) {
      Runner.failFold('No eligible (non-freezable) workspaces found in "nova.config.json".');

      return;
    }

    let selectedPackage: Cli_Utility_Changelog_Runner_Fold_SelectedPackage = undefined;

    if (options['package'] !== undefined) {
      const validPackageEntry: Cli_Utility_Changelog_Runner_Fold_ValidPackageEntry = eligibleWorkspaces.find((eligibleWorkspace) => {
        const findEligibleWorkspaceConfig: Cli_Utility_Changelog_Runner_Fold_FindEligibleWorkspaceConfig = eligibleWorkspace[1];
        const findEligibleWorkspaceConfigName: Cli_Utility_Changelog_Runner_Fold_FindEligibleWorkspaceConfigName = findEligibleWorkspaceConfig['name'];

        return findEligibleWorkspaceConfigName === options['package'];
      });

      if (validPackageEntry === undefined) {
        Runner.failFold(`Package "${options['package']}" is not a valid non-freezable workspace.`);

        return;
      }

      selectedPackage = validPackageEntry[1]['name'];
    } else if (eligibleWorkspaces.length === 1 && eligibleWorkspaces[0] !== undefined) {
      selectedPackage = eligibleWorkspaces[0][1]['name'];

      Logger.customize({
        name: 'Runner.fold',
        purpose: 'package',
      }).info(`Auto-selected package: ${selectedPackage}`);
    } else {
      const packageOutput: Cli_Utility_Changelog_Runner_Fold_PackageOutput = await Runner.promptWithCancel<Cli_Utility_Changelog_Runner_Fold_PackageOutputKey, Cli_Utility_Changelog_Runner_Fold_PackageOutputValue>({
        type: 'select',
        name: 'package',
        message: 'Select a package.',
        choices: eligibleWorkspaces.map((eligibleWorkspace) => {
          const mapEligibleWorkspaceConfig: Cli_Utility_Changelog_Runner_Fold_MapEligibleWorkspaceConfig = eligibleWorkspace[1];
          const mapEligibleWorkspaceConfigName: Cli_Utility_Changelog_Runner_Fold_MapEligibleWorkspaceConfigName = mapEligibleWorkspaceConfig['name'];
          const mapEligibleWorkspaceConfigRole: Cli_Utility_Changelog_Runner_Fold_MapEligibleWorkspaceConfigRole = mapEligibleWorkspaceConfig['role'];
          const mapEligibleWorkspaceConfigPolicy: Cli_Utility_Changelog_Runner_Fold_MapEligibleWorkspaceConfigPolicy = mapEligibleWorkspaceConfig['policy'];

          return {
            title: mapEligibleWorkspaceConfigName,
            description: `${mapEligibleWorkspaceConfigRole} · ${mapEligibleWorkspaceConfigPolicy}`,
            value: mapEligibleWorkspaceConfigName,
          };
        }),
      });

      if (packageOutput['cancelled'] === true) {
        return;
      }

      const packageOutputResult: Cli_Utility_Changelog_Runner_Fold_PackageOutputResult = packageOutput['result'];

      if (packageOutputResult.package === undefined) {
        return;
      }

      selectedPackage = packageOutputResult.package;
    }

    const workspaceEntry: Cli_Utility_Changelog_Runner_Fold_WorkspaceEntry = Object.entries(workspaces).find((workspace) => {
      const findWorkspaceConfig: Cli_Utility_Changelog_Runner_Fold_FindWorkspaceConfig = workspace[1];
      const findWorkspaceConfigName: Cli_Utility_Changelog_Runner_Fold_FindWorkspaceConfigName = findWorkspaceConfig['name'];

      return findWorkspaceConfigName === selectedPackage;
    });

    if (workspaceEntry === undefined) {
      Runner.failFold(`Package "${selectedPackage}" was not found in "nova.config.json".`);

      return;
    }

    const workspacePath: Cli_Utility_Changelog_Runner_Fold_WorkspacePath = workspaceEntry[0];
    const currentDirectory: Cli_Utility_Changelog_Runner_Fold_CurrentDirectory = process.cwd();
    const packageDirectory: Cli_Utility_Changelog_Runner_Fold_PackageDirectory = resolve(currentDirectory, workspacePath);
    const packageJsonPath: Cli_Utility_Changelog_Runner_Fold_PackageJsonPath = join(packageDirectory, 'package.json');
    const changelogPath: Cli_Utility_Changelog_Runner_Fold_ChangelogPath = join(packageDirectory, 'CHANGELOG.md');

    let fileContents: Cli_Utility_Changelog_Runner_Fold_FileContents = undefined;

    try {
      fileContents = await Promise.all([
        fs.readFile(packageJsonPath, 'utf-8'),
        fs.readFile(changelogPath, 'utf-8'),
      ]);
    } catch (error) {
      Runner.failFold((error instanceof Error) ? error.message : `Unable to read "${packageJsonPath}" and "${changelogPath}".`);

      return;
    }

    if (fileContents === undefined) {
      return;
    }

    const packageJsonRaw: Cli_Utility_Changelog_Runner_Fold_PackageJsonRaw = fileContents[0];
    const existingContent: Cli_Utility_Changelog_Runner_Fold_ExistingContent = fileContents[1];

    let packageJson: Cli_Utility_Changelog_Runner_Fold_PackageJson = undefined;
    let document: Cli_Utility_Changelog_Runner_Fold_Document = undefined;

    try {
      packageJson = JSON.parse(packageJsonRaw);
      document = Runner.parseChangelog(existingContent);
    } catch (error) {
      Runner.failFold((error instanceof Error) ? error.message : `Unable to parse "${packageJsonPath}" or "${changelogPath}".`);

      return;
    }

    if (packageJson === undefined || document === undefined) {
      return;
    }

    const currentVersion: Cli_Utility_Changelog_Runner_Fold_CurrentVersion = (typeof packageJson['version'] === 'string') ? packageJson['version'] : undefined;

    if (currentVersion === undefined) {
      Runner.failFold(`No "version" field found in "${packageJsonPath}".`);

      return;
    }

    try {
      Runner.validateVersion(currentVersion, versionStrategy, packageJsonPath);
    } catch (error) {
      Runner.failFold((error instanceof Error) ? error.message : `Unable to validate the version in "${packageJsonPath}".`);

      return;
    }

    if (document['sections'].length === 0 || document['sections'][0] === undefined) {
      Runner.failFold(`No existing version sections were found in "${changelogPath}".`);

      return;
    }

    const targetVersion: Cli_Utility_Changelog_Runner_Fold_TargetVersion = options['version'] ?? document['sections'][0]['version'];
    const targetSections: Cli_Utility_Changelog_Runner_Fold_TargetSections = document['sections'].filter((section) => section['version'] === targetVersion);

    if (targetSections.length === 0) {
      Runner.failFold(`Version "${targetVersion}" was not found in "${changelogPath}".`);

      return;
    }

    if (targetSections.length > 1 || targetSections[0] === undefined) {
      Runner.failFold(`Version "${targetVersion}" is ambiguous because it appears more than once in "${changelogPath}".`);

      return;
    }

    const targetSection: Cli_Utility_Changelog_Runner_Fold_TargetSection = targetSections[0];
    const requestedActions: Cli_Utility_Changelog_Runner_Fold_RequestedActions = [];

    if (options['add'] === true) {
      requestedActions.push('add');
    }

    if (options['edit'] === true) {
      requestedActions.push('edit');
    }

    if (options['remove'] === true) {
      requestedActions.push('remove');
    }

    if (options['mergeFrom'] !== undefined) {
      requestedActions.push('merge');
    }

    if (requestedActions.length > 1) {
      Runner.failFold('Choose only one fold action: --add, --edit, --remove, or --merge-from.');

      return;
    }

    let action: Cli_Utility_Changelog_Runner_Fold_Action = requestedActions[0];

    if (action === undefined) {
      const actionOutput: Cli_Utility_Changelog_Runner_Fold_ActionOutput = await Runner.promptWithCancel<Cli_Utility_Changelog_Runner_Fold_ActionOutputKey, Cli_Utility_Changelog_Runner_Fold_ActionOutputValue>({
        type: 'select',
        name: 'action',
        message: `How should version ${targetVersion} change?`,
        choices: [
          {
            title: 'Add an entry',
            value: 'add' as const,
          },
          {
            title: 'Edit an entry',
            value: 'edit' as const,
          },
          {
            title: 'Remove an entry',
            value: 'remove' as const,
          },
          {
            title: 'Merge older sections',
            value: 'merge' as const,
          },
        ],
      });

      if (actionOutput['cancelled'] === true) {
        return;
      }

      const actionOutputResult: Cli_Utility_Changelog_Runner_Fold_ActionOutputResult = actionOutput['result'];

      if (actionOutputResult.action === undefined) {
        return;
      }

      action = actionOutputResult.action;
    }

    if (action !== 'merge' && options['uncategorizedAs'] !== undefined) {
      Runner.failFold('--uncategorized-as is only valid when merging changelog sections.');

      return;
    }

    let beforeSections: Cli_Utility_Changelog_Runner_Fold_BeforeSections = [targetSection];
    let beforeSectionContent: Cli_Utility_Changelog_Runner_Fold_BeforeSectionContent = '';

    if (action === 'merge') {
      if (
        options['category'] !== undefined
        || options['entry'] !== undefined
        || options['match'] !== undefined
        || options['message'] !== undefined
      ) {
        Runner.failFold('--merge-from cannot be combined with --category, --entry, --match, or --message.');

        return;
      }

      let sourceVersions: Cli_Utility_Changelog_Runner_Fold_SourceVersions = [];

      if (options['mergeFrom'] !== undefined) {
        sourceVersions = options['mergeFrom']
          .split(',')
          .map((sourceVersion) => sourceVersion.trim())
          .filter((sourceVersion) => sourceVersion !== '');
      } else {
        if (document['sections'].every((section) => section['version'] === targetVersion) === true) {
          Runner.failFold(`No other version sections are available to merge into version "${targetVersion}".`);

          return;
        }

        const mergeOutput: Cli_Utility_Changelog_Runner_Fold_MergeOutput = await Runner.promptWithCancel<Cli_Utility_Changelog_Runner_Fold_MergeOutputKey, Cli_Utility_Changelog_Runner_Fold_MergeOutputValue>({
          type: 'multiselect',
          name: 'versions',
          message: `Select versions to merge into ${targetVersion}.`,
          choices: document['sections']
            .filter((section) => section['version'] !== targetVersion)
            .map((section) => ({
              title: section['version'],
              value: section['version'],
            })),
          min: 1,
        });

        if (mergeOutput['cancelled'] === true) {
          return;
        }

        const mergeOutputResult: Cli_Utility_Changelog_Runner_Fold_MergeOutputResult = mergeOutput['result'];

        sourceVersions = mergeOutputResult.versions ?? [];
      }

      const uniqueSourceVersions: Cli_Utility_Changelog_Runner_Fold_UniqueSourceVersions = [...new Set(sourceVersions)];

      if (uniqueSourceVersions.length === 0) {
        Runner.failFold('Select at least one source version to merge.');

        return;
      }

      const sourceSections: Cli_Utility_Changelog_Runner_Fold_SourceSections = [];

      for (const sourceVersion of uniqueSourceVersions) {
        if (sourceVersion === targetVersion) {
          Runner.failFold(`Version "${sourceVersion}" cannot be merged into itself.`);

          return;
        }

        const matchingSections: Cli_Utility_Changelog_Runner_Fold_MatchingSections = document['sections'].filter((section) => section['version'] === sourceVersion);

        if (matchingSections.length === 0) {
          Runner.failFold(`Merge source version "${sourceVersion}" was not found in "${changelogPath}".`);

          return;
        }

        if (matchingSections.length > 1 || matchingSections[0] === undefined) {
          Runner.failFold(`Merge source version "${sourceVersion}" is ambiguous in "${changelogPath}".`);

          return;
        }

        sourceSections.push(matchingSections[0]);
      }

      beforeSections = document['sections'].filter((section) => section === targetSection || sourceSections.includes(section));
      beforeSectionContent = beforeSections.map((section) => Runner.formatChangelogSection(section)).join('\n\n');

      let uncategorizedCategory: Cli_Utility_Changelog_Runner_Fold_UncategorizedCategory = undefined;

      if (options['uncategorizedAs'] !== undefined) {
        const validUncategorizedCategory: Cli_Utility_Changelog_Runner_Fold_ValidUncategorizedCategory = libItemChangelogValidCategories.find((libItemChangelogValidCategory) => libItemChangelogValidCategory === options['uncategorizedAs']);

        if (validUncategorizedCategory === undefined) {
          Runner.failFold(`Uncategorized category "${options['uncategorizedAs']}" is invalid. Use: ${libItemChangelogValidCategories.join(', ')}.`);

          return;
        }

        uncategorizedCategory = validUncategorizedCategory;
      }

      const uncategorizedSections: Cli_Utility_Changelog_Runner_Fold_UncategorizedSections = beforeSections.filter((section) => section['uncategorized'].length > 0);

      if (uncategorizedSections.length > 0 && uncategorizedCategory === undefined) {
        if (options['mergeFrom'] !== undefined) {
          Runner.failFold('Selected changelog sections contain bullets outside category headings. Re-run with --uncategorized-as <updated|fixed|added|removed> to assign them before merging.');

          return;
        }

        const uncategorizedOutput: Cli_Utility_Changelog_Runner_Fold_UncategorizedOutput = await Runner.promptWithCancel<Cli_Utility_Changelog_Runner_Fold_UncategorizedOutputKey, Cli_Utility_Changelog_Runner_Fold_UncategorizedOutputValue>({
          type: 'select',
          name: 'uncategorizedAs',
          message: 'Select a category for uncategorized bullets.',
          choices: libItemChangelogOrderedCategories.map((candidateCategory) => ({
            title: candidateCategory.toUpperCase(),
            value: candidateCategory,
          })),
        });

        if (uncategorizedOutput['cancelled'] === true) {
          return;
        }

        const uncategorizedOutputResult: Cli_Utility_Changelog_Runner_Fold_UncategorizedOutputResult = uncategorizedOutput['result'];

        if (uncategorizedOutputResult.uncategorizedAs === undefined) {
          return;
        }

        uncategorizedCategory = uncategorizedOutputResult.uncategorizedAs;
      }

      if (uncategorizedCategory !== undefined) {
        for (const uncategorizedSection of uncategorizedSections) {
          const uncategorizedMessages: Cli_Utility_Changelog_Runner_Fold_UncategorizedMessages = uncategorizedSection['categories'].get(uncategorizedCategory) ?? [];

          for (const uncategorizedMessage of uncategorizedSection['uncategorized']) {
            uncategorizedMessages.push(uncategorizedMessage);
          }

          uncategorizedSection['categories'].set(uncategorizedCategory, uncategorizedMessages);

          Reflect.set(uncategorizedSection, 'uncategorized', []);
        }
      }

      for (const category of libItemChangelogOrderedCategories) {
        const targetMessages: Cli_Utility_Changelog_Runner_Fold_TargetMessages = targetSection['categories'].get(category) ?? [];
        const deduplicatedMessages: Cli_Utility_Changelog_Runner_Fold_DeduplicatedMessages = [];
        const seenMessages: Cli_Utility_Changelog_Runner_Fold_SeenMessages = new Set();

        for (const targetMessage of targetMessages) {
          if (seenMessages.has(targetMessage) === false) {
            deduplicatedMessages.push(targetMessage);

            seenMessages.add(targetMessage);
          }
        }

        for (const sourceSection of sourceSections) {
          const sourceMessages: Cli_Utility_Changelog_Runner_Fold_SourceMessages = sourceSection['categories'].get(category) ?? [];

          for (const sourceMessage of sourceMessages) {
            if (seenMessages.has(sourceMessage) === false) {
              deduplicatedMessages.push(sourceMessage);

              seenMessages.add(sourceMessage);
            }
          }
        }

        if (deduplicatedMessages.length === 0) {
          targetSection['categories'].delete(category);
        } else {
          targetSection['categories'].set(category, deduplicatedMessages);
        }
      }

      Reflect.set(document, 'sections', document['sections'].filter((section) => sourceSections.includes(section) === false));
    } else {
      if (targetSection['uncategorized'].length > 0) {
        Runner.failFold('The target section contains bullets outside category headings. Merge it with --uncategorized-as <updated|fixed|added|removed> to assign them before editing.');

        return;
      }

      if (
        (
          action === 'edit'
          || action === 'remove'
        )
        && [...targetSection['categories'].values()].every((messages) => messages.length === 0) === true
      ) {
        Runner.failFold(`Version "${targetVersion}" has no entries to ${action}.`);

        return;
      }

      if (
        action === 'add'
        && (
          options['entry'] !== undefined
          || options['match'] !== undefined
        )
      ) {
        Runner.failFold('--entry and --match are only valid with --edit or --remove.');

        return;
      }

      if (action === 'remove' && options['message'] !== undefined) {
        Runner.failFold('--message is only valid with --add or --edit.');

        return;
      }

      let category: Cli_Utility_Changelog_Runner_Fold_Category = undefined;

      if (options['category'] !== undefined) {
        const validCategory: Cli_Utility_Changelog_Runner_Fold_ValidCategory = libItemChangelogValidCategories.find((libItemChangelogValidCategory) => libItemChangelogValidCategory === options['category']);

        if (validCategory === undefined) {
          Runner.failFold(`Category "${options['category']}" is invalid. Use: ${libItemChangelogValidCategories.join(', ')}.`);

          return;
        }

        category = validCategory;
      } else {
        const categoryOutput: Cli_Utility_Changelog_Runner_Fold_CategoryOutput = await Runner.promptWithCancel<Cli_Utility_Changelog_Runner_Fold_CategoryOutputKey, Cli_Utility_Changelog_Runner_Fold_CategoryOutputValue>({
          type: 'select',
          name: 'category',
          message: 'Select a category.',
          choices: libItemChangelogOrderedCategories
            .filter((candidateCategory) => action === 'add' || (targetSection['categories'].get(candidateCategory) ?? []).length > 0)
            .map((candidateCategory) => ({
              title: candidateCategory.toUpperCase(),
              value: candidateCategory,
            })),
        });

        if (categoryOutput['cancelled'] === true) {
          return;
        }

        const categoryOutputResult: Cli_Utility_Changelog_Runner_Fold_CategoryOutputResult = categoryOutput['result'];

        if (categoryOutputResult.category === undefined) {
          return;
        }

        category = categoryOutputResult.category;
      }

      beforeSectionContent = Runner.formatChangelogSection(targetSection);

      const messages: Cli_Utility_Changelog_Runner_Fold_Messages = targetSection['categories'].get(category) ?? [];
      let selectedIndex: Cli_Utility_Changelog_Runner_Fold_SelectedIndex = undefined;

      if (action === 'edit' || action === 'remove') {
        if (messages.length === 0) {
          Runner.failFold(`Category "${category}" has no entries in version "${targetVersion}".`);

          return;
        }

        if (options['entry'] !== undefined && options['match'] !== undefined) {
          Runner.failFold('Use either --entry or --match, not both.');

          return;
        }

        if (options['entry'] !== undefined) {
          const parsedEntryNumber: Cli_Utility_Changelog_Runner_Fold_ParsedEntryNumber = Number(options['entry']);

          if (
            Number.isSafeInteger(parsedEntryNumber) === false
            || parsedEntryNumber < 1
            || parsedEntryNumber > messages.length
          ) {
            Runner.failFold(`Entry "${options['entry']}" does not exist in category "${category}" for version "${targetVersion}".`);

            return;
          }

          selectedIndex = parsedEntryNumber - 1;
        } else if (options['match'] !== undefined) {
          const matchingIndexes: Cli_Utility_Changelog_Runner_Fold_MatchingIndexes = [];

          for (let i = 0; i < messages.length; i += 1) {
            if (messages[i] === options['match']) {
              matchingIndexes.push(i);
            }
          }

          if (matchingIndexes.length === 0) {
            Runner.failFold(`No entry exactly matching "${options['match']}" was found in category "${category}" for version "${targetVersion}".`);

            return;
          }

          if (matchingIndexes.length > 1 || matchingIndexes[0] === undefined) {
            Runner.failFold(`Entry text "${options['match']}" is ambiguous in category "${category}" for version "${targetVersion}"; use --entry instead.`);

            return;
          }

          selectedIndex = matchingIndexes[0];
        } else {
          const entryOutput: Cli_Utility_Changelog_Runner_Fold_EntryOutput = await Runner.promptWithCancel<Cli_Utility_Changelog_Runner_Fold_EntryOutputKey, Cli_Utility_Changelog_Runner_Fold_EntryOutputValue>({
            type: 'select',
            name: 'entry',
            message: 'Select an entry.',
            choices: messages.map((message, index) => ({
              title: message,
              description: `Entry ${index + 1}`,
              value: index,
            })),
          });

          if (entryOutput['cancelled'] === true) {
            return;
          }

          const entryOutputResult: Cli_Utility_Changelog_Runner_Fold_EntryOutputResult = entryOutput['result'];

          if (entryOutputResult.entry === undefined) {
            return;
          }

          selectedIndex = entryOutputResult.entry;
        }
      }

      let message: Cli_Utility_Changelog_Runner_Fold_Message = undefined;

      if (action === 'add' || action === 'edit') {
        if (options['message'] !== undefined) {
          message = options['message'].trim();

          if (message === '') {
            Runner.failFold('Message cannot be empty.');

            return;
          }

          const messageValidation: Cli_Utility_Changelog_Runner_Fold_MessageValidation = Runner.validateMessage(message, category);

          if (messageValidation !== true) {
            Runner.failFold(messageValidation);

            return;
          }
        } else {
          const messageOutput: Cli_Utility_Changelog_Runner_Fold_MessageOutput = await Runner.promptWithCancel<Cli_Utility_Changelog_Runner_Fold_MessageOutputKey, Cli_Utility_Changelog_Runner_Fold_MessageOutputValue>({
            type: 'text',
            name: 'message',
            message: (action === 'add') ? 'Describe the entry.' : 'Edit the entry.',
            initial: (action === 'edit' && selectedIndex !== undefined) ? messages[selectedIndex] : undefined,
            validate: (messageValue) => Runner.validateMessage(messageValue, category),
          });

          if (messageOutput['cancelled'] === true) {
            return;
          }

          const messageOutputResult: Cli_Utility_Changelog_Runner_Fold_MessageOutputResult = messageOutput['result'];

          if (messageOutputResult.message === undefined) {
            return;
          }

          message = messageOutputResult.message.trim();
        }
      }

      if (action === 'add' && message !== undefined) {
        messages.push(message);
      } else if (
        action === 'edit'
        && message !== undefined
        && selectedIndex !== undefined
      ) {
        messages.splice(selectedIndex, 1, message);
      } else if (action === 'remove' && selectedIndex !== undefined) {
        messages.splice(selectedIndex, 1);
      }

      if (messages.length === 0) {
        targetSection['categories'].delete(category);
      } else {
        targetSection['categories'].set(category, messages);
      }
    }

    let androidBuild: Cli_Utility_Changelog_Runner_Fold_AndroidBuild = undefined;
    let appleBuild: Cli_Utility_Changelog_Runner_Fold_AppleBuild = undefined;
    let nativeBuild: Cli_Utility_Changelog_Runner_Fold_NativeBuild = undefined;
    let lockStepNativeWorkspaces: Cli_Utility_Changelog_Runner_Fold_LockStepNativeWorkspaces = [];

    if (action !== 'merge' && options['buildBump'] !== false) {
      try {
        const nativeBuilds: Cli_Utility_Changelog_Runner_Fold_NativeBuilds = await Promise.all([
          Runner.syncAndroidVersion(packageDirectory, currentVersion, currentVersion, 1, false),
          Runner.syncAppleVersion(packageDirectory, currentVersion, currentVersion, 1, false),
        ]);

        androidBuild = nativeBuilds[0];
        appleBuild = nativeBuilds[1];
      } catch (error) {
        Runner.failFold((error instanceof Error) ? error.message : 'Unable to validate native version manifests.');

        return;
      }

      if (androidBuild !== undefined && appleBuild !== undefined) {
        Runner.failFold(`Native workspace "${packageDirectory}" cannot define both Android and Apple version manifests.`);

        return;
      }

      nativeBuild = androidBuild ?? appleBuild;

      if (nativeBuild !== undefined && targetSection['version'] !== currentVersion) {
        Runner.failFold(`Native workspace "${selectedPackage}" can only bump build numbers in its current version "${currentVersion}"; target version "${targetSection['version']}" is not current. Use --no-build-bump to fold an older section.`);

        return;
      }

      if (nativeBuild !== undefined) {
        Reflect.set(targetSection, 'header', Runner.formatChangelogHeader(targetSection, nativeBuild));
        Reflect.set(targetSection, 'build', nativeBuild);
      }

      const lockStepVersioning: Cli_Utility_Changelog_Runner_Fold_LockStepVersioning = config['settings'] !== undefined && config['settings']['lockStepVersioning'] === true;

      // Lock-step versioning: every native app workspace shares one build number, so the
      // other native workspaces advance with this fold and their current headings follow.
      if (lockStepVersioning === true && nativeBuild !== undefined) {
        const sharedBuild: Cli_Utility_Changelog_Runner_Fold_SharedBuild = nativeBuild;
        const lockStepCandidates: Cli_Utility_Changelog_Runner_Fold_LockStepCandidates = eligibleWorkspaces.filter((eligibleWorkspace) => {
          const filterLockStepCandidateConfig: Cli_Utility_Changelog_Runner_Fold_FilterLockStepCandidateConfig = eligibleWorkspace[1];
          const filterLockStepCandidateConfigName: Cli_Utility_Changelog_Runner_Fold_FilterLockStepCandidateConfigName = filterLockStepCandidateConfig['name'];

          return filterLockStepCandidateConfigName !== selectedPackage;
        });

        let lockStepResults: Cli_Utility_Changelog_Runner_Fold_LockStepResults = [];

        try {
          lockStepResults = await Promise.all(lockStepCandidates.map(async (lockStepCandidate) => {
            const lockStepCandidatePath: Cli_Utility_Changelog_Runner_Fold_LockStepCandidatePath = lockStepCandidate[0];
            const lockStepCandidateConfig: Cli_Utility_Changelog_Runner_Fold_LockStepCandidateConfig = lockStepCandidate[1];
            const lockStepCandidateName: Cli_Utility_Changelog_Runner_Fold_LockStepCandidateName = lockStepCandidateConfig['name'];
            const lockStepPackageDirectory: Cli_Utility_Changelog_Runner_Fold_LockStepPackageDirectory = resolve(currentDirectory, lockStepCandidatePath);
            const lockStepPackageJsonPath: Cli_Utility_Changelog_Runner_Fold_LockStepPackageJsonPath = join(lockStepPackageDirectory, 'package.json');
            const lockStepChangelogPath: Cli_Utility_Changelog_Runner_Fold_LockStepChangelogPath = join(lockStepPackageDirectory, 'CHANGELOG.md');
            const lockStepPackageJsonRaw: Cli_Utility_Changelog_Runner_Fold_LockStepPackageJsonRaw = await fs.readFile(lockStepPackageJsonPath, 'utf-8');
            const lockStepPackageJson: Cli_Utility_Changelog_Runner_Fold_LockStepPackageJson = JSON.parse(lockStepPackageJsonRaw);
            const lockStepCurrentVersion: Cli_Utility_Changelog_Runner_Fold_LockStepCurrentVersion = (typeof lockStepPackageJson['version'] === 'string') ? lockStepPackageJson['version'] : undefined;

            if (lockStepCurrentVersion === undefined) {
              throw new Error(`No "version" field found in "${lockStepPackageJsonPath}".`);
            }

            const lockStepNativeBuilds: Cli_Utility_Changelog_Runner_Fold_LockStepNativeBuilds = await Promise.all([
              Runner.syncAndroidVersion(lockStepPackageDirectory, lockStepCurrentVersion, lockStepCurrentVersion, 1, false),
              Runner.syncAppleVersion(lockStepPackageDirectory, lockStepCurrentVersion, lockStepCurrentVersion, 1, false),
            ]);
            const lockStepAndroidBuild: Cli_Utility_Changelog_Runner_Fold_LockStepAndroidBuild = lockStepNativeBuilds[0];
            const lockStepAppleBuild: Cli_Utility_Changelog_Runner_Fold_LockStepAppleBuild = lockStepNativeBuilds[1];

            if (lockStepAndroidBuild !== undefined && lockStepAppleBuild !== undefined) {
              throw new Error(`Native workspace "${lockStepPackageDirectory}" cannot define both Android and Apple version manifests.`);
            }

            const lockStepNativeBuild: Cli_Utility_Changelog_Runner_Fold_LockStepNativeBuild = lockStepAndroidBuild ?? lockStepAppleBuild;

            if (lockStepNativeBuild === undefined) {
              return undefined;
            }

            const lockStepChangelogContent: Cli_Utility_Changelog_Runner_Fold_LockStepChangelogContent = await fs.readFile(lockStepChangelogPath, 'utf-8');
            const lockStepDocument: Cli_Utility_Changelog_Runner_Fold_LockStepDocument = Runner.parseChangelog(lockStepChangelogContent);
            const lockStepSection: Cli_Utility_Changelog_Runner_Fold_LockStepSection = lockStepDocument['sections'].find((section) => section['version'] === lockStepCurrentVersion);

            if (lockStepSection === undefined) {
              throw new Error(`Lock-step native workspace "${lockStepCandidateName}" has no "${lockStepCurrentVersion}" section in "${lockStepChangelogPath}" to receive the shared build number.`);
            }

            return {
              packageName: lockStepCandidateName,
              packageDirectory: lockStepPackageDirectory,
              currentVersion: lockStepCurrentVersion,
              changelogPath: lockStepChangelogPath,
              document: lockStepDocument,
              section: lockStepSection,
              androidBuild: lockStepAndroidBuild,
              appleBuild: lockStepAppleBuild,
              nativeBuild: lockStepNativeBuild,
            };
          }));
        } catch (error) {
          Runner.failFold((error instanceof Error) ? error.message : 'Unable to read the lock-step native workspaces.');

          return;
        }

        lockStepNativeWorkspaces = lockStepResults.filter((lockStepResult) => lockStepResult !== undefined);

        const lockStepMismatches: Cli_Utility_Changelog_Runner_Fold_LockStepMismatches = lockStepNativeWorkspaces.filter((lockStepNativeWorkspace) => lockStepNativeWorkspace['nativeBuild'] !== sharedBuild);

        if (lockStepMismatches.length > 0) {
          const lockStepBuildRows: Cli_Utility_Changelog_Runner_Fold_LockStepBuildRows = [
            `- ${selectedPackage}: build ${sharedBuild - 1}`,
            ...lockStepNativeWorkspaces.map((lockStepNativeWorkspace) => `- ${lockStepNativeWorkspace['packageName']}: build ${lockStepNativeWorkspace['nativeBuild'] - 1}`),
          ];
          const lockStepErrorLines: Cli_Utility_Changelog_Runner_Fold_LockStepErrorLines = [
            'Lock-step versioning requires every native app workspace to start at the same build number.',
            ...lockStepBuildRows,
            'Set each Android versionCode and Apple CURRENT_PROJECT_VERSION to the same build before folding again.',
          ];

          Runner.failFold(lockStepErrorLines.join('\n'));

          return;
        }

        for (const lockStepNativeWorkspace of lockStepNativeWorkspaces) {
          const lockStepNativeWorkspaceSection: Cli_Utility_Changelog_Runner_Fold_LockStepNativeWorkspaceSection = lockStepNativeWorkspace['section'];

          Reflect.set(lockStepNativeWorkspaceSection, 'header', Runner.formatChangelogHeader(lockStepNativeWorkspaceSection, sharedBuild));
          Reflect.set(lockStepNativeWorkspaceSection, 'build', sharedBuild);
        }
      }
    }

    const nextContent: Cli_Utility_Changelog_Runner_Fold_NextContent = Runner.renderChangelog(document);
    const afterSectionContent: Cli_Utility_Changelog_Runner_Fold_AfterSectionContent = Runner.formatChangelogSection(targetSection);
    const diff: Cli_Utility_Changelog_Runner_Fold_Diff = Runner.formatChangelogDiff(changelogPath, beforeSectionContent, afterSectionContent);

    let buildSummary: Cli_Utility_Changelog_Runner_Fold_BuildSummary = 'Native build: not applicable.';

    if (action === 'merge') {
      buildSummary = 'Native build: unchanged (merge operations never bump builds).';
    } else if (options['buildBump'] === false) {
      buildSummary = 'Native build: unchanged (--no-build-bump).';
    } else if (androidBuild !== undefined) {
      buildSummary = `Android versionCode: ${androidBuild - 1} -> ${androidBuild}.`;
    } else if (appleBuild !== undefined) {
      buildSummary = `Apple CURRENT_PROJECT_VERSION: ${appleBuild - 1} -> ${appleBuild}.`;
    }

    const lockStepBuildSummaries: Cli_Utility_Changelog_Runner_Fold_LockStepBuildSummaries = lockStepNativeWorkspaces.map((lockStepNativeWorkspace) => {
      const summaryPackageName: Cli_Utility_Changelog_Runner_Fold_SummaryPackageName = lockStepNativeWorkspace['packageName'];
      const summaryNativeBuild: Cli_Utility_Changelog_Runner_Fold_SummaryNativeBuild = lockStepNativeWorkspace['nativeBuild'];
      const summaryBuildLabel: Cli_Utility_Changelog_Runner_Fold_SummaryBuildLabel = (lockStepNativeWorkspace['androidBuild'] !== undefined) ? 'Android versionCode' : 'Apple CURRENT_PROJECT_VERSION';

      return `Lock-step ${summaryPackageName} ${summaryBuildLabel}: ${summaryNativeBuild - 1} -> ${summaryNativeBuild}.`;
    });

    if (isDryRun === true) {
      Logger.customize({
        name: 'Runner.fold',
        purpose: 'dryRun',
        padTop: 1,
      }).info(`Would update "${changelogPath}":`);

      const dryRunLines: Cli_Utility_Changelog_Runner_Fold_DryRunLines = [
        diff,
        buildSummary,
        ...lockStepBuildSummaries,
        '',
      ];

      process.stdout.write(dryRunLines.join('\n'));

      return;
    }

    try {
      if (androidBuild !== undefined) {
        await Runner.syncAndroidVersion(packageDirectory, currentVersion, currentVersion, 1, true);
      }

      if (appleBuild !== undefined) {
        await Runner.syncAppleVersion(packageDirectory, currentVersion, currentVersion, 1, true);
      }

      await Promise.all(lockStepNativeWorkspaces.map(async (lockStepNativeWorkspace) => {
        const writePackageDirectory: Cli_Utility_Changelog_Runner_Fold_WritePackageDirectory = lockStepNativeWorkspace['packageDirectory'];
        const writeCurrentVersion: Cli_Utility_Changelog_Runner_Fold_WriteCurrentVersion = lockStepNativeWorkspace['currentVersion'];
        const writeNextContent: Cli_Utility_Changelog_Runner_Fold_WriteNextContent = Runner.renderChangelog(lockStepNativeWorkspace['document']);

        if (lockStepNativeWorkspace['androidBuild'] !== undefined) {
          await Runner.syncAndroidVersion(writePackageDirectory, writeCurrentVersion, writeCurrentVersion, 1, true);
        }

        if (lockStepNativeWorkspace['appleBuild'] !== undefined) {
          await Runner.syncAppleVersion(writePackageDirectory, writeCurrentVersion, writeCurrentVersion, 1, true);
        }

        await fs.writeFile(lockStepNativeWorkspace['changelogPath'], writeNextContent, 'utf-8');

        return;
      }));

      await fs.writeFile(changelogPath, nextContent, 'utf-8');
    } catch (error) {
      Runner.failFold((error instanceof Error) ? error.message : `Unable to update "${changelogPath}".`);

      return;
    }

    let actionVerb: Cli_Utility_Changelog_Runner_Fold_ActionVerb = 'Folded';

    if (action === 'add') {
      actionVerb = 'Added an entry to';
    } else if (action === 'edit') {
      actionVerb = 'Edited an entry in';
    } else if (action === 'remove') {
      actionVerb = 'Removed an entry from';
    } else if (action === 'merge') {
      actionVerb = 'Merged sections into';
    }

    Logger.customize({
      name: 'Runner.fold',
      purpose: 'complete',
      padTop: 1,
    }).info(`${actionVerb} version ${targetVersion} in "${changelogPath}".`);

    return;
  }

  /**
   * CLI - Utility - Changelog - Record.
   *
   * Writes a front-matter entry file into .changelog/ with package, category, bump, and
   * message fields. Supports interactive and CLI modes.
   *
   * @param {Cli_Utility_Changelog_Runner_Record_Options} options - Options.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_Record_Returns}
   *
   * @since 0.13.0
   */
  private static async record(options: Cli_Utility_Changelog_Runner_Record_Options): Cli_Utility_Changelog_Runner_Record_Returns {
    const isDryRun: Cli_Utility_Changelog_Runner_Record_IsDryRun = options['dryRun'] === true;

    // Load "nova.config.json" for workspace list.
    const config: Cli_Utility_Changelog_Runner_Record_Config = await new LibNovaConfig().load();
    const workspaces: Cli_Utility_Changelog_Runner_Record_Workspaces = config['workspaces'] ?? {};
    const versionStrategy: Cli_Utility_Changelog_Runner_Record_VersionStrategy = (config['settings'] !== undefined && config['settings']['versionStrategy'] !== undefined) ? config['settings']['versionStrategy'] : 'semver';

    try {
      await LibReleaseHistory.validateStrategy(config, process.cwd());
    } catch (error) {
      Logger.customize({
        name: 'Runner.record',
        purpose: 'versionStrategy',
      }).error((error instanceof Error) ? error.message : 'Unable to validate the configured version strategy.');

      process.exitCode = 1;

      return;
    }

    // Filter to non-freezable workspaces.
    const eligibleWorkspaces: Cli_Utility_Changelog_Runner_Record_EligibleWorkspaces = Object.entries(workspaces).filter((workspace) => {
      const filterWorkspaceConfig: Cli_Utility_Changelog_Runner_Record_FilterWorkspaceConfig = workspace[1];
      const filterWorkspaceConfigPolicy: Cli_Utility_Changelog_Runner_Record_FilterWorkspaceConfigPolicy = filterWorkspaceConfig['policy'];

      return filterWorkspaceConfigPolicy !== 'freezable';
    });

    if (eligibleWorkspaces.length === 0) {
      Logger.customize({
        name: 'Runner.record',
        purpose: 'workspaces',
      }).error('No eligible (non-freezable) workspaces found in "nova.config.json".');

      process.exitCode = 1;

      return;
    }

    let selectedPackage: Cli_Utility_Changelog_Runner_Record_SelectedPackage = undefined;
    let selectedCategory: Cli_Utility_Changelog_Runner_Record_SelectedCategory = undefined;
    let selectedBump: Cli_Utility_Changelog_Runner_Record_SelectedBump = undefined;
    let selectedMessage: Cli_Utility_Changelog_Runner_Record_SelectedMessage = undefined;

    if (versionStrategy === 'calver' && options['bump'] !== undefined) {
      Logger.customize({
        name: 'Runner.record',
        purpose: 'validate',
      }).error('CalVer entries do not use the --bump flag.');

      process.exitCode = 1;

      return;
    }

    if (
      versionStrategy !== 'calver'
      && options['package'] !== undefined
      && options['category'] !== undefined
      && options['bump'] === undefined
      && options['message'] !== undefined
    ) {
      Logger.customize({
        name: 'Runner.record',
        purpose: 'validate',
      }).error('Non-interactive record requires --package, --category, --bump, and --message.');

      process.exitCode = 1;

      return;
    }

    // Non-interactive mode.
    if (
      options['package'] !== undefined
      && options['category'] !== undefined
      && (
        versionStrategy === 'calver'
        || options['bump'] !== undefined
      )
      && options['message'] !== undefined
    ) {
      // Validate package.
      const validPackageEntry: Cli_Utility_Changelog_Runner_Record_ValidPackageEntry = eligibleWorkspaces.find((eligibleWorkspace) => {
        const findEligibleWorkspaceConfig: Cli_Utility_Changelog_Runner_Record_FindEligibleWorkspaceConfig = eligibleWorkspace[1];
        const findEligibleWorkspaceConfigName: Cli_Utility_Changelog_Runner_Record_FindEligibleWorkspaceConfigName = findEligibleWorkspaceConfig['name'];

        return findEligibleWorkspaceConfigName === options['package'];
      });
      const validPackage: Cli_Utility_Changelog_Runner_Record_ValidPackage = (validPackageEntry !== undefined) ? validPackageEntry[1]['name'] : undefined;

      if (validPackage === undefined) {
        Logger.customize({
          name: 'Runner.record',
          purpose: 'validate',
        }).error(`Package "${options['package']}" is not a valid non-freezable workspace.`);

        process.exitCode = 1;

        return;
      }

      // Validate category.
      const validCategory: Cli_Utility_Changelog_Runner_Record_ValidCategory = libItemChangelogValidCategories.find((libItemChangelogValidCategory) => libItemChangelogValidCategory === options['category']);

      if (validCategory === undefined) {
        Logger.customize({
          name: 'Runner.record',
          purpose: 'validate',
        }).error(`Category "${options['category']}" is invalid. Use: ${libItemChangelogValidCategories.join(', ')}.`);

        process.exitCode = 1;

        return;
      }

      if (versionStrategy !== 'calver') {
        // Validate bump.
        const validBump: Cli_Utility_Changelog_Runner_Record_ValidBump = libItemChangelogValidBumps.find((libItemChangelogValidBump) => libItemChangelogValidBump === options['bump']);

        if (validBump === undefined) {
          Logger.customize({
            name: 'Runner.record',
            purpose: 'validate',
          }).error(`Bump type "${options['bump']}" is invalid. Use: ${libItemChangelogValidBumps.join(', ')}.`);

          process.exitCode = 1;

          return;
        }

        selectedBump = validBump;
      }

      // Validate message.
      const validMessage: Cli_Utility_Changelog_Runner_Record_ValidMessage = options['message'].trim();

      if (validMessage === '') {
        Logger.customize({
          name: 'Runner.record',
          purpose: 'validate',
        }).error('Message cannot be empty.');

        process.exitCode = 1;

        return;
      }

      const messageValidation: Cli_Utility_Changelog_Runner_Record_MessageValidation = Runner.validateMessage(validMessage, validCategory);

      if (messageValidation !== true) {
        Logger.customize({
          name: 'Runner.record',
          purpose: 'validate',
        }).error(messageValidation);

        process.exitCode = 1;

        return;
      }

      selectedPackage = validPackage;
      selectedCategory = validCategory;
      selectedMessage = validMessage;
    } else {
      // Select package.
      if (eligibleWorkspaces.length === 1 && eligibleWorkspaces[0] !== undefined) {
        selectedPackage = eligibleWorkspaces[0][1]['name'];

        Logger.customize({
          name: 'Runner.record',
          purpose: 'package',
        }).info(`Auto-selected package: ${selectedPackage}`);
      } else {
        const packageOutput: Cli_Utility_Changelog_Runner_Record_PackageOutput = await Runner.promptWithCancel<Cli_Utility_Changelog_Runner_Record_PackageOutputKey, Cli_Utility_Changelog_Runner_Record_PackageOutputValue>({
          type: 'select',
          name: 'package',
          message: 'Select a package.',
          choices: eligibleWorkspaces.map((eligibleWorkspace) => {
            const mapEligibleWorkspaceConfig: Cli_Utility_Changelog_Runner_Record_MapEligibleWorkspaceConfig = eligibleWorkspace[1];
            const mapEligibleWorkspaceConfigName: Cli_Utility_Changelog_Runner_Record_MapEligibleWorkspaceConfigName = mapEligibleWorkspaceConfig['name'];
            const mapEligibleWorkspaceConfigRole: Cli_Utility_Changelog_Runner_Record_MapEligibleWorkspaceConfigRole = mapEligibleWorkspaceConfig['role'];
            const mapEligibleWorkspaceConfigPolicy: Cli_Utility_Changelog_Runner_Record_MapEligibleWorkspaceConfigPolicy = mapEligibleWorkspaceConfig['policy'];

            return {
              title: mapEligibleWorkspaceConfigName,
              description: `${mapEligibleWorkspaceConfigRole} · ${mapEligibleWorkspaceConfigPolicy}`,
              value: mapEligibleWorkspaceConfigName,
            };
          }),
        });

        if (packageOutput['cancelled'] === true) {
          return;
        }

        const packageOutputResult: Cli_Utility_Changelog_Runner_Record_PackageOutputResult = packageOutput['result'];

        if (packageOutputResult.package === undefined) {
          return;
        }

        selectedPackage = packageOutputResult.package;
      }

      // Select category.
      const categoryOutput: Cli_Utility_Changelog_Runner_Record_CategoryOutput = await Runner.promptWithCancel<Cli_Utility_Changelog_Runner_Record_CategoryOutputKey, Cli_Utility_Changelog_Runner_Record_CategoryOutputValue>({
        type: 'select',
        name: 'category',
        message: 'Select a category.',
        choices: [
          {
            title: 'Updated',
            description: 'An enhancement to existing functionality.',
            value: 'updated' as const,
          },
          {
            title: 'Fixed',
            description: 'A bug fix.',
            value: 'fixed' as const,
          },
          {
            title: 'Added',
            description: 'A new feature or capability.',
            value: 'added' as const,
          },
          {
            title: 'Removed',
            description: 'A removed feature or capability.',
            value: 'removed' as const,
          },
        ],
      });

      if (categoryOutput['cancelled'] === true) {
        return;
      }

      const categoryOutputResult: Cli_Utility_Changelog_Runner_Record_CategoryOutputResult = categoryOutput['result'];

      if (categoryOutputResult.category === undefined) {
        return;
      }

      selectedCategory = categoryOutputResult.category;

      // Enter description.
      const messageOutput: Cli_Utility_Changelog_Runner_Record_MessageOutput = await Runner.promptWithCancel<Cli_Utility_Changelog_Runner_Record_MessageOutputKey, Cli_Utility_Changelog_Runner_Record_MessageOutputValue>({
        type: 'text',
        name: 'message',
        message: 'Describe the change.',
        validate: (messageValue) => Runner.validateMessage(messageValue, selectedCategory),
      });

      if (messageOutput['cancelled'] === true) {
        return;
      }

      const messageOutputResult: Cli_Utility_Changelog_Runner_Record_MessageOutputResult = messageOutput['result'];

      if (messageOutputResult.message === undefined) {
        return;
      }

      selectedMessage = messageOutputResult.message.trim();

      if (versionStrategy !== 'calver') {
        // Select bump type (auto-suggested based on category).
        const suggestedBump: Cli_Utility_Changelog_Runner_Record_SuggestedBump = libItemChangelogCategoryBumpMap[selectedCategory];

        const bumpOutput: Cli_Utility_Changelog_Runner_Record_BumpOutput = await Runner.promptWithCancel<Cli_Utility_Changelog_Runner_Record_BumpOutputKey, Cli_Utility_Changelog_Runner_Record_BumpOutputValue>({
          type: 'select',
          name: 'bump',
          message: 'Select version bump type.',
          choices: [
            {
              title: 'Major',
              description: 'Breaking change.',
              value: 'major' as const,
            },
            {
              title: 'Minor',
              description: 'New feature.',
              value: 'minor' as const,
            },
            {
              title: 'Patch',
              description: 'Bug fix.',
              value: 'patch' as const,
            },
          ],
          initial: libItemChangelogValidBumps.indexOf(suggestedBump),
        });

        if (bumpOutput['cancelled'] === true) {
          return;
        }

        const bumpOutputResult: Cli_Utility_Changelog_Runner_Record_BumpOutputResult = bumpOutput['result'];

        if (bumpOutputResult.bump === undefined) {
          return;
        }

        selectedBump = bumpOutputResult.bump;
      }
    }

    // Write entry file.
    const fileName: Cli_Utility_Changelog_Runner_Record_FileName = Runner.generateFileName();
    const currentDirectory: Cli_Utility_Changelog_Runner_Record_CurrentDirectory = process.cwd();
    const changelogDirectory: Cli_Utility_Changelog_Runner_Record_ChangelogDirectory = join(currentDirectory, '.changelog');
    const filePath: Cli_Utility_Changelog_Runner_Record_FilePath = join(changelogDirectory, `${fileName}.md`);

    let content: Cli_Utility_Changelog_Runner_Record_Content = '';

    if (versionStrategy === 'calver') {
      content = [
        '---',
        `package: "${selectedPackage}"`,
        `category: ${selectedCategory}`,
        '---',
        '',
        selectedMessage,
        '',
      ].join('\n');
    } else {
      content = [
        '---',
        `package: "${selectedPackage}"`,
        `category: ${selectedCategory}`,
        `bump: ${selectedBump}`,
        '---',
        '',
        selectedMessage,
        '',
      ].join('\n');
    }

    if (isDryRun === true) {
      Logger.customize({
        name: 'Runner.record',
        purpose: 'dryRun',
        padTop: 1,
      }).info(`Would write "${filePath}":`);

      process.stdout.write(`\n${content}`);

      return;
    }

    await fs.mkdir(changelogDirectory, { recursive: true });

    // Generate a README.md if one doesn't already exist.
    const readmePath: Cli_Utility_Changelog_Runner_Record_ReadmePath = join(changelogDirectory, 'README.md');

    try {
      await fs.access(readmePath);
    } catch {
      const readmeContent: Cli_Utility_Changelog_Runner_Record_ReadmeContent = [
        '# Changelog',
        '',
        `Welcome! This folder was automatically generated by \`nova utility changelog\`, a tool designed for managing versioning and release notes in your monorepo. To learn more about how it works, visit the [documentation](${LIB_CONSTANTS_DOCS_BASE_URL}/docs/cli/utilities/changelog).`,
        '',
      ].join('\n');

      await fs.writeFile(readmePath, readmeContent, 'utf-8');
    }

    await fs.writeFile(filePath, content, 'utf-8');

    Logger.customize({
      name: 'Runner.record',
      purpose: 'saved',
      padTop: 1,
    }).info(`Recorded change to "${filePath}".`);

    return;
  }

  /**
   * CLI - Utility - Changelog - Release.
   *
   * Parses all .changelog/ entries, computes the highest semver bump per package, updates
   * package.json, writes CHANGELOG.md, then deletes consumed entry files.
   *
   * @param {Cli_Utility_Changelog_Runner_Release_Options} options - Options.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_Release_Returns}
   *
   * @since 0.13.0
   */
  private static async release(options: Cli_Utility_Changelog_Runner_Release_Options): Cli_Utility_Changelog_Runner_Release_Returns {
    const isDryRun: Cli_Utility_Changelog_Runner_Release_IsDryRun = options['dryRun'] === true;
    const isNonInteractive: Cli_Utility_Changelog_Runner_Release_IsNonInteractive = options['release'] === true;

    // Parse all entries.
    const entries: Cli_Utility_Changelog_Runner_Release_Entries = await Runner.parseEntries();

    // Load "nova.config.json" for workspace paths.
    const config: Cli_Utility_Changelog_Runner_Release_Config = await new LibNovaConfig().load();
    const workspaces: Cli_Utility_Changelog_Runner_Release_Workspaces = config['workspaces'] ?? {};
    const workspaceDirectories: Cli_Utility_Changelog_Runner_Release_WorkspaceDirectories = Object.keys(workspaces).map((workspacePath) => resolve(process.cwd(), workspacePath));
    const versionStrategy: Cli_Utility_Changelog_Runner_Release_VersionStrategy = (config['settings'] !== undefined && config['settings']['versionStrategy'] !== undefined) ? config['settings']['versionStrategy'] : 'semver';

    try {
      await LibReleaseHistory.validateStrategy(config, process.cwd());
    } catch (error) {
      Logger.customize({
        name: 'Runner.release',
        purpose: 'versionStrategy',
      }).error((error instanceof Error) ? error.message : 'Unable to validate the configured version strategy.');

      process.exitCode = 1;

      return;
    }

    const freezableWorkspaces: Cli_Utility_Changelog_Runner_Release_FreezableWorkspaces = Object.entries(workspaces).filter((freezableWorkspace) => {
      const filterFreezableWorkspaceConfig: Cli_Utility_Changelog_Runner_Release_FilterFreezableWorkspaceConfig = freezableWorkspace[1];
      const filterFreezableWorkspacePolicy: Cli_Utility_Changelog_Runner_Release_FilterFreezableWorkspacePolicy = filterFreezableWorkspaceConfig['policy'];

      return filterFreezableWorkspacePolicy === 'freezable';
    });

    if (entries.length === 0) {
      if (isDryRun !== true) {
        for (const freezableWorkspace of freezableWorkspaces) {
          const emptyFreezableWorkspacePath: Cli_Utility_Changelog_Runner_Release_EmptyFreezableWorkspacePath = freezableWorkspace[0];
          const emptyFreezableWorkspaceDirectory: Cli_Utility_Changelog_Runner_Release_EmptyFreezableWorkspaceDirectory = resolve(process.cwd(), emptyFreezableWorkspacePath);
          const emptyFreezableStampSucceeded: Cli_Utility_Changelog_Runner_Release_EmptyFreezableStampSucceeded = await Runner.stampUnreleased(emptyFreezableWorkspaceDirectory, '0.0.0', workspaceDirectories);

          if (emptyFreezableStampSucceeded === false) {
            process.exitCode = 1;

            return;
          }
        }
      }

      Logger.customize({
        name: 'Runner.release',
        purpose: 'entries',
      }).info('No changelog entries found in ".changelog/".');

      return;
    }

    // Group by package.
    const groups: Cli_Utility_Changelog_Runner_Release_Groups = new Map();

    for (const entry of entries) {
      const existing: Cli_Utility_Changelog_Runner_Release_Existing = groups.get(entry['package']) ?? [];

      existing.push(entry);

      groups.set(entry['package'], existing);
    }

    if (versionStrategy === 'calver') {
      for (const validateEntry of entries) {
        if (validateEntry['bump'] !== undefined) {
          Logger.customize({
            name: 'Runner.release',
            purpose: 'validate',
          }).error(`CalVer entries do not use the \`bump\` field. Remove it from "${basename(validateEntry['filePath'])}".`);

          process.exitCode = 1;

          return;
        }
      }
    } else {
      for (const validateEntry of entries) {
        if (validateEntry['bump'] === undefined) {
          Logger.customize({
            name: 'Runner.release',
            purpose: 'validate',
          }).error(`Semver entries require the \`bump\` field. Add it to "${basename(validateEntry['filePath'])}".`);

          process.exitCode = 1;

          return;
        }
      }
    }

    const lockStepVersioning: Cli_Utility_Changelog_Runner_Release_LockStepVersioning = config['settings'] !== undefined && config['settings']['lockStepVersioning'] === true;
    let lockStepPackages: Cli_Utility_Changelog_Runner_Release_LockStepPackages = [];

    if (lockStepVersioning === true) {
      const lockStepWorkspaces: Cli_Utility_Changelog_Runner_Release_LockStepWorkspaces = Object.entries(workspaces).filter((lockStepWorkspace) => {
        const filterLockStepWorkspaceConfig: Cli_Utility_Changelog_Runner_Release_FilterLockStepWorkspaceConfig = lockStepWorkspace[1];
        const filterLockStepWorkspacePolicy: Cli_Utility_Changelog_Runner_Release_FilterLockStepWorkspacePolicy = filterLockStepWorkspaceConfig['policy'];

        return filterLockStepWorkspacePolicy !== 'freezable';
      });

      try {
        lockStepPackages = await Promise.all(lockStepWorkspaces.map(async (lockStepWorkspace) => {
          const lockStepWorkspacePath: Cli_Utility_Changelog_Runner_Release_LockStepWorkspacePath = lockStepWorkspace[0];
          const lockStepWorkspaceConfig: Cli_Utility_Changelog_Runner_Release_LockStepWorkspaceConfig = lockStepWorkspace[1];
          const lockStepWorkspaceName: Cli_Utility_Changelog_Runner_Release_LockStepWorkspaceName = lockStepWorkspaceConfig['name'];
          const lockStepCurrentDirectory: Cli_Utility_Changelog_Runner_Release_LockStepCurrentDirectory = process.cwd();
          const lockStepPackageDirectory: Cli_Utility_Changelog_Runner_Release_LockStepPackageDirectory = resolve(lockStepCurrentDirectory, lockStepWorkspacePath);
          const lockStepPackageJsonPath: Cli_Utility_Changelog_Runner_Release_LockStepPackageJsonPath = join(lockStepPackageDirectory, 'package.json');

          let lockStepPackageJsonRaw: Cli_Utility_Changelog_Runner_Release_LockStepPackageJsonRaw = undefined;

          try {
            lockStepPackageJsonRaw = await fs.readFile(lockStepPackageJsonPath, 'utf-8');
          } catch {
            throw new Error(`Unable to read "${lockStepPackageJsonPath}" for lock-step versioning.`);
          }

          let lockStepParsedPackageJson: Cli_Utility_Changelog_Runner_Release_LockStepParsedPackageJson = undefined;

          try {
            lockStepParsedPackageJson = JSON.parse(lockStepPackageJsonRaw);
          } catch {
            throw new Error(`Unable to parse "${lockStepPackageJsonPath}" for lock-step versioning.`);
          }

          if (lockStepParsedPackageJson === undefined) {
            throw new Error(`Unable to parse "${lockStepPackageJsonPath}" for lock-step versioning.`);
          }

          const lockStepCurrentVersion: Cli_Utility_Changelog_Runner_Release_LockStepCurrentVersion = (typeof lockStepParsedPackageJson['version'] === 'string') ? lockStepParsedPackageJson['version'] : undefined;

          if (lockStepCurrentVersion === undefined) {
            throw new Error(`No "version" field found in "${lockStepPackageJsonPath}" for lock-step versioning.`);
          }

          Runner.validateVersion(lockStepCurrentVersion, versionStrategy, lockStepPackageJsonPath);

          return {
            packageName: lockStepWorkspaceName,
            packageDirectory: lockStepPackageDirectory,
            currentVersion: lockStepCurrentVersion,
          };
        }));
      } catch (error) {
        Logger.customize({
          name: 'Runner.release',
          purpose: 'lockStepVersioning',
        }).error((error instanceof Error) ? error.message : 'Unable to validate lock-step workspace versions.');

        process.exitCode = 1;

        return;
      }

      const lockStepVersions: Cli_Utility_Changelog_Runner_Release_LockStepVersions = new Set(lockStepPackages.map((lockStepPackage) => lockStepPackage['currentVersion']));

      if (lockStepVersions.size > 1) {
        const lockStepVersionRows: Cli_Utility_Changelog_Runner_Release_LockStepVersionRows = lockStepPackages.map((lockStepPackage) => `- ${lockStepPackage['packageName']}: ${lockStepPackage['currentVersion']}`);
        const lockStepErrorLines: Cli_Utility_Changelog_Runner_Release_LockStepErrorLines = [
          'Lock-step versioning requires every non-freezable workspace to start at the same version.',
          ...lockStepVersionRows,
          'Align these versions before running the release again.',
        ];

        Logger.customize({
          name: 'Runner.release',
          purpose: 'lockStepVersioning',
        }).error(lockStepErrorLines.join('\n'));

        process.exitCode = 1;

        return;
      }
    }

    // Compute version bumps per package.
    const bumpPriority: Cli_Utility_Changelog_Runner_Release_BumpPriority = {
      major: 3,
      minor: 2,
      patch: 1,
    };
    const releases: Cli_Utility_Changelog_Runner_Release_Releases = [];

    for (const group of groups) {
      const packageName: Cli_Utility_Changelog_Runner_Release_PackageName = group[0];
      const packageEntries: Cli_Utility_Changelog_Runner_Release_PackageEntries = group[1];

      // Find workspace path.
      const workspaceEntry: Cli_Utility_Changelog_Runner_Release_WorkspaceEntry = Object.entries(workspaces).find((workspace) => {
        const findWorkspaceConfig: Cli_Utility_Changelog_Runner_Release_FindWorkspaceConfig = workspace[1];
        const findWorkspaceConfigName: Cli_Utility_Changelog_Runner_Release_FindWorkspaceConfigName = findWorkspaceConfig['name'];

        return findWorkspaceConfigName === packageName;
      });

      if (workspaceEntry === undefined) {
        Logger.customize({
          name: 'Runner.release',
          purpose: 'workspace',
        }).error(`Package "${packageName}" not found in "nova.config.json".`);

        process.exitCode = 1;

        return;
      }

      if (workspaceEntry[1]['policy'] === 'freezable') {
        Logger.customize({
          name: 'Runner.release',
          purpose: 'workspace',
        }).error(`Freezable workspace "${packageName}" cannot have changelog entries. Its source is stamped at 0.0.0 automatically.`);

        process.exitCode = 1;

        return;
      }

      const workspacePath: Cli_Utility_Changelog_Runner_Release_WorkspacePath = workspaceEntry[0];
      const currentDirectory: Cli_Utility_Changelog_Runner_Release_CurrentDirectory = process.cwd();
      const packageDirectory: Cli_Utility_Changelog_Runner_Release_PackageDirectory = resolve(currentDirectory, workspacePath);
      const packageJsonPath: Cli_Utility_Changelog_Runner_Release_PackageJsonPath = join(packageDirectory, 'package.json');

      // Read "package.json".
      let packageJsonRaw: Cli_Utility_Changelog_Runner_Release_PackageJsonRaw = undefined;

      try {
        packageJsonRaw = await fs.readFile(packageJsonPath, 'utf-8');
      } catch {
        Logger.customize({
          name: 'Runner.release',
          purpose: 'readPackageJson',
        }).error(`Unable to read "${packageJsonPath}".`);

        process.exitCode = 1;

        return;
      }

      let parsedPackageJson: Cli_Utility_Changelog_Runner_Release_ParsedPackageJson = undefined;

      try {
        parsedPackageJson = JSON.parse(packageJsonRaw);
      } catch {
        Logger.customize({
          name: 'Runner.release',
          purpose: 'parsePackageJson',
        }).error(`Unable to parse "${packageJsonPath}".`);

        process.exitCode = 1;

        return;
      }

      if (parsedPackageJson === undefined) {
        process.exitCode = 1;

        return;
      }

      const currentVersion: Cli_Utility_Changelog_Runner_Release_CurrentVersion = (typeof parsedPackageJson['version'] === 'string') ? parsedPackageJson['version'] : undefined;

      if (currentVersion === undefined) {
        Logger.customize({
          name: 'Runner.release',
          purpose: 'version',
        }).error(`No "version" field found in "${packageJsonPath}".`);

        process.exitCode = 1;

        return;
      }

      let highestBump: Cli_Utility_Changelog_Runner_Release_HighestBump = 'patch';
      let newVersion: Cli_Utility_Changelog_Runner_Release_NewVersion = currentVersion;

      Runner.validateVersion(currentVersion, versionStrategy, packageJsonPath);

      if (versionStrategy === 'semver') {
        for (const packageEntry of packageEntries) {
          if (packageEntry['bump'] !== undefined && bumpPriority[packageEntry['bump']] > bumpPriority[highestBump]) {
            highestBump = packageEntry['bump'];
          }
        }
      }

      const hasReleaseHistory: Cli_Utility_Changelog_Runner_Release_HasReleaseHistory = await LibReleaseHistory.hasHistory(packageDirectory);

      newVersion = LibVersionContract.getNextVersion(currentVersion, versionStrategy, highestBump, hasReleaseHistory);

      releases.push({
        packageName,
        packageDirectory,
        currentVersion,
        newVersion,
        highestBump,
        entries: packageEntries,
      });
    }

    // Lock-step versioning: include non-freezable packages that had no changelog entries.
    if (lockStepVersioning === true && releases.length > 0) {
      // Safe: the length > 0 guard above guarantees releases[0] is defined.
      const highestNewVersion: Cli_Utility_Changelog_Runner_Release_HighestNewVersion = releases.reduce((highest, release) => {
        const releaseParts: Cli_Utility_Changelog_Runner_Release_ReleaseParts = release['newVersion'].split('.').map(Number);
        const highestParts: Cli_Utility_Changelog_Runner_Release_HighestParts = highest.split('.').map(Number);

        for (let i: Cli_Utility_Changelog_Runner_Release_LockStepI = 0; i < 3; i += 1) {
          if ((releaseParts[i] ?? 0) > (highestParts[i] ?? 0)) {
            return release['newVersion'];
          }

          if ((releaseParts[i] ?? 0) < (highestParts[i] ?? 0)) {
            return highest;
          }
        }

        return highest;
      }, releases[0]!['newVersion']);

      // Align all releases to the highest version.
      for (const release of releases) {
        Reflect.set(release, 'newVersion', highestNewVersion);
      }

      // Add synthetic entries for non-freezable packages not already in releases.
      const releasedNames: Cli_Utility_Changelog_Runner_Release_ReleasedNames = new Set(releases.map((release) => release['packageName']));

      for (const lockStepPackage of lockStepPackages) {
        if (releasedNames.has(lockStepPackage['packageName']) === true) {
          continue;
        }

        releases.push({
          packageName: lockStepPackage['packageName'],
          packageDirectory: lockStepPackage['packageDirectory'],
          currentVersion: lockStepPackage['currentVersion'],
          newVersion: highestNewVersion,
          highestBump: 'patch',
          entries: [],
        });
      }
    }

    // Validate native manifests before confirmation or any project file changes.
    const nativeCurrentBuilds: Cli_Utility_Changelog_Runner_Release_NativeCurrentBuilds = new Map();
    const nativeBuildIncrements: Cli_Utility_Changelog_Runner_Release_NativeBuildIncrements = new Map();
    const cargoPlans: Cli_Utility_Changelog_Runner_Release_CargoPlans = new Map();

    try {
      for (const release of releases) {
        // A "Cargo.toml" file beside "package.json" follows the release version; unsafe layouts stop here.
        const validationCargoPlan: Cli_Utility_Changelog_Runner_Release_ValidationCargoPlan = await LibCargoManifest.plan(
          release['packageDirectory'],
          release['currentVersion'],
          release['newVersion'],
        );

        if (validationCargoPlan !== undefined) {
          cargoPlans.set(release['packageName'], validationCargoPlan);

          for (const staleLockEntry of validationCargoPlan['staleLockEntries']) {
            Logger.customize({
              name: 'Runner.release',
              purpose: 'cargoVersion',
            }).warn(`"${release['packageName']}" has a stale "Cargo.lock" entry "${staleLockEntry}". It moves to "${release['newVersion']}" with this release.`);
          }
        }

        const validationAndroidBuild: Cli_Utility_Changelog_Runner_Release_ValidationAndroidBuild = await Runner.syncAndroidVersion(
          release['packageDirectory'],
          release['currentVersion'],
          release['newVersion'],
          release['entries'].length,
          false,
        );

        const validationAppleBuild: Cli_Utility_Changelog_Runner_Release_ValidationAppleBuild = await Runner.syncAppleVersion(
          release['packageDirectory'],
          release['currentVersion'],
          release['newVersion'],
          release['entries'].length,
          false,
        );

        if (validationAndroidBuild !== undefined && validationAppleBuild !== undefined) {
          throw new Error(`Native workspace "${release['packageDirectory']}" cannot define both Android and Apple version manifests.`);
        }

        const validationNativeBuild: Cli_Utility_Changelog_Runner_Release_ValidationNativeBuild = validationAndroidBuild ?? validationAppleBuild;

        if (validationNativeBuild !== undefined) {
          nativeCurrentBuilds.set(release['packageName'], validationNativeBuild - release['entries'].length);

          nativeBuildIncrements.set(release['packageName'], release['entries'].length);
        }
      }
    } catch (error) {
      Logger.customize({
        name: 'Runner.release',
        purpose: 'nativeVersion',
      }).error((error instanceof Error) ? error.message : 'Unable to validate native version manifests.');

      process.exitCode = 1;

      return;
    }

    // Lock-step versioning: every native app workspace shares one build number. The
    // native workspace with the most entries drives the bump, which is at least one.
    if (lockStepVersioning === true && nativeCurrentBuilds.size > 0) {
      const nativeStartingBuilds: Cli_Utility_Changelog_Runner_Release_NativeStartingBuilds = new Set(nativeCurrentBuilds.values());

      if (nativeStartingBuilds.size > 1) {
        const nativeBuildRows: Cli_Utility_Changelog_Runner_Release_NativeBuildRows = [...nativeCurrentBuilds].map((nativeCurrentBuild) => `- ${nativeCurrentBuild[0]}: build ${nativeCurrentBuild[1]}`);
        const nativeBuildErrorLines: Cli_Utility_Changelog_Runner_Release_NativeBuildErrorLines = [
          'Lock-step versioning requires every native app workspace to start at the same build number.',
          ...nativeBuildRows,
          'Set each Android versionCode and Apple CURRENT_PROJECT_VERSION to the same build before running the release again.',
        ];

        Logger.customize({
          name: 'Runner.release',
          purpose: 'lockStepVersioning',
        }).error(nativeBuildErrorLines.join('\n'));

        process.exitCode = 1;

        return;
      }

      let sharedBuildIncrement: Cli_Utility_Changelog_Runner_Release_SharedBuildIncrement = 1;

      for (const nativeBuildIncrement of nativeBuildIncrements.values()) {
        if (nativeBuildIncrement > sharedBuildIncrement) {
          sharedBuildIncrement = nativeBuildIncrement;
        }
      }

      try {
        for (const release of releases) {
          if (nativeBuildIncrements.has(release['packageName']) === false) {
            continue;
          }

          nativeBuildIncrements.set(release['packageName'], sharedBuildIncrement);

          await Runner.syncAndroidVersion(
            release['packageDirectory'],
            release['currentVersion'],
            release['newVersion'],
            sharedBuildIncrement,
            false,
          );

          await Runner.syncAppleVersion(
            release['packageDirectory'],
            release['currentVersion'],
            release['newVersion'],
            sharedBuildIncrement,
            false,
          );
        }
      } catch (error) {
        Logger.customize({
          name: 'Runner.release',
          purpose: 'nativeVersion',
        }).error((error instanceof Error) ? error.message : 'Unable to validate native version manifests.');

        process.exitCode = 1;

        return;
      }
    }

    // Show summary.
    Logger.customize({
      name: 'Runner.release',
      purpose: 'summary',
    }).info('Release summary:');

    const categoryOrder: Cli_Utility_Changelog_Runner_Release_CategoryOrder = [
      'updated',
      'fixed',
      'added',
      'removed',
    ];

    for (const release of releases) {
      const summaryReleasePackageName: Cli_Utility_Changelog_Runner_Release_SummaryReleasePackageName = release['packageName'];
      const summaryReleaseCurrentVersion: Cli_Utility_Changelog_Runner_Release_SummaryReleaseCurrentVersion = release['currentVersion'];
      const summaryReleaseNewVersion: Cli_Utility_Changelog_Runner_Release_SummaryReleaseNewVersion = release['newVersion'];
      const summaryReleaseHighestBump: Cli_Utility_Changelog_Runner_Release_SummaryReleaseHighestBump = release['highestBump'];
      const summaryReleaseEntries: Cli_Utility_Changelog_Runner_Release_SummaryReleaseEntries = release['entries'];
      const summaryNativeCurrentBuild: Cli_Utility_Changelog_Runner_Release_SummaryNativeCurrentBuild = nativeCurrentBuilds.get(summaryReleasePackageName);
      const summaryNativeBuildIncrement: Cli_Utility_Changelog_Runner_Release_SummaryNativeBuildIncrement = nativeBuildIncrements.get(summaryReleasePackageName);

      let summaryBuildSuffix: Cli_Utility_Changelog_Runner_Release_SummaryBuildSuffix = '';

      if (
        summaryNativeCurrentBuild !== undefined
        && summaryNativeBuildIncrement !== undefined
      ) {
        const summaryNativeNewBuild: Cli_Utility_Changelog_Runner_Release_SummaryNativeNewBuild = summaryNativeCurrentBuild + summaryNativeBuildIncrement;

        summaryBuildSuffix = `, build ${summaryNativeCurrentBuild} → ${chalk.green(summaryNativeNewBuild)}`;
      }

      if (cargoPlans.has(summaryReleasePackageName) === true) {
        summaryBuildSuffix = `${summaryBuildSuffix}, Cargo.toml follows`;
      }

      if (versionStrategy === 'calver') {
        process.stdout.write(`\n  ${chalk.bold(summaryReleasePackageName)}: ${summaryReleaseCurrentVersion} → ${chalk.green(summaryReleaseNewVersion)}${summaryBuildSuffix}\n`);
      } else {
        process.stdout.write(`\n  ${chalk.bold(summaryReleasePackageName)}: ${summaryReleaseCurrentVersion} → ${chalk.green(summaryReleaseNewVersion)} (${summaryReleaseHighestBump})${summaryBuildSuffix}\n`);
      }

      if (summaryReleaseEntries.length === 0) {
        process.stdout.write(`    ${chalk.dim('No changes.')}\n`);
      } else {
        for (const category of categoryOrder) {
          const categoryEntries: Cli_Utility_Changelog_Runner_Release_CategoryEntries = summaryReleaseEntries.filter((releaseEntry) => releaseEntry['category'] === category);

          if (categoryEntries.length === 0) {
            continue;
          }

          const categoryLabel: Cli_Utility_Changelog_Runner_Release_CategoryLabel = category.toUpperCase();

          process.stdout.write(`    ${chalk.yellow(categoryLabel)}:\n`);

          for (const categoryEntry of categoryEntries) {
            const categoryEntryMessage: Cli_Utility_Changelog_Runner_Release_CategoryEntryMessage = categoryEntry['message'];

            process.stdout.write(`      - ${categoryEntryMessage}\n`);
          }
        }
      }
    }

    process.stdout.write('\n');

    // Confirm (interactive only).
    if (isNonInteractive !== true) {
      const confirmOutput: Cli_Utility_Changelog_Runner_Release_ConfirmOutput = await Runner.promptWithCancel<Cli_Utility_Changelog_Runner_Release_ConfirmOutputKey, Cli_Utility_Changelog_Runner_Release_ConfirmOutputValue>({
        type: 'confirm',
        name: 'confirm',
        message: 'Proceed with release?',
        initial: false,
      });

      if (confirmOutput['cancelled'] === true) {
        Logger.customize({
          name: 'Runner.release',
          purpose: 'cancelled',
        }).info('Release cancelled.');

        return;
      }

      const confirmOutputResult: Cli_Utility_Changelog_Runner_Release_ConfirmOutputResult = confirmOutput['result'];

      if (confirmOutputResult.confirm !== true) {
        Logger.customize({
          name: 'Runner.release',
          purpose: 'cancelled',
        }).info('Release cancelled.');

        return;
      }
    }

    // Recheck every Cargo layout after confirmation, before the first write of any kind.
    try {
      for (const release of releases) {
        const confirmedCargoPlan: Cli_Utility_Changelog_Runner_Release_ConfirmedCargoPlan = await LibCargoManifest.plan(
          release['packageDirectory'],
          release['currentVersion'],
          release['newVersion'],
        );

        if (confirmedCargoPlan !== undefined) {
          cargoPlans.set(release['packageName'], confirmedCargoPlan);
        } else {
          cargoPlans.delete(release['packageName']);
        }
      }
    } catch (error) {
      Logger.customize({
        name: 'Runner.release',
        purpose: 'cargoVersion',
      }).error((error instanceof Error) ? error.message : 'Unable to validate Cargo manifests.');

      process.exitCode = 1;

      return;
    }

    // Map each released package name to its new version for the reference sync.
    const releasedVersions: Cli_Utility_Changelog_Runner_Release_ReleasedVersions = new Map();

    for (const release of releases) {
      releasedVersions.set(release['packageName'], release['newVersion']);
    }

    // Sync exact-pinned references to co-released packages (logs the plan; writes only when not a dry run).
    await Runner.syncPackageReferences(releasedVersions, workspaces, isDryRun);

    if (isDryRun === true) {
      Logger.customize({
        name: 'Runner.release',
        purpose: 'dryRun',
      }).info('Dry run complete. No files were modified.');

      return;
    }

    // Apply changes.
    for (const release of releases) {
      const applyReleasePackageName: Cli_Utility_Changelog_Runner_Release_ApplyReleasePackageName = release['packageName'];
      const applyReleasePackageDirectory: Cli_Utility_Changelog_Runner_Release_ApplyReleasePackageDirectory = release['packageDirectory'];
      const applyReleaseNewVersion: Cli_Utility_Changelog_Runner_Release_ApplyReleaseNewVersion = release['newVersion'];
      const applyReleaseEntries: Cli_Utility_Changelog_Runner_Release_ApplyReleaseEntries = release['entries'];
      const applyNativeBuildIncrement: Cli_Utility_Changelog_Runner_Release_ApplyNativeBuildIncrement = nativeBuildIncrements.get(applyReleasePackageName) ?? applyReleaseEntries.length;
      const applyPackageJsonPath: Cli_Utility_Changelog_Runner_Release_ApplyPackageJsonPath = join(applyReleasePackageDirectory, 'package.json');

      // Read and update "package.json".
      const packageJson: Cli_Utility_Changelog_Runner_Release_PackageJson = JSON.parse(await fs.readFile(applyPackageJsonPath, 'utf-8'));

      if (
        packageJson === null
        || typeof packageJson !== 'object'
        || typeof packageJson['version'] !== 'string'
      ) {
        throw new Error(`Invalid package.json at "${applyPackageJsonPath}": missing or non-string "version" field.`);
      }

      const androidBuild: Cli_Utility_Changelog_Runner_Release_AndroidBuild = await Runner.syncAndroidVersion(
        applyReleasePackageDirectory,
        release['currentVersion'],
        applyReleaseNewVersion,
        applyNativeBuildIncrement,
        true,
      );

      const appleBuild: Cli_Utility_Changelog_Runner_Release_AppleBuild = await Runner.syncAppleVersion(
        applyReleasePackageDirectory,
        release['currentVersion'],
        applyReleaseNewVersion,
        applyNativeBuildIncrement,
        true,
      );

      if (androidBuild !== undefined && appleBuild !== undefined) {
        throw new Error(`Native workspace "${applyReleasePackageDirectory}" cannot define both Android and Apple version manifests.`);
      }

      const nativeBuild: Cli_Utility_Changelog_Runner_Release_NativeBuild = androidBuild ?? appleBuild;
      const cargoPlan: Cli_Utility_Changelog_Runner_Release_CargoPlan = cargoPlans.get(applyReleasePackageName);

      if (cargoPlan !== undefined) {
        await LibCargoManifest.apply(cargoPlan);

        Logger.customize({
          name: 'Runner.release',
          purpose: 'bumpVersion',
        }).info(`Updated "${cargoPlan['manifestPath']}" version to ${applyReleaseNewVersion}.`);
      }

      Reflect.set(packageJson, 'version', applyReleaseNewVersion);

      const applyUpdatedPackageJson: Cli_Utility_Changelog_Runner_Release_ApplyUpdatedPackageJson = JSON.stringify(packageJson, null, 2);
      const applyUpdatedContents: Cli_Utility_Changelog_Runner_Release_ApplyUpdatedContents = `${applyUpdatedPackageJson}\n`;

      await fs.writeFile(applyPackageJsonPath, applyUpdatedContents, 'utf-8');

      Logger.customize({
        name: 'Runner.release',
        purpose: 'bumpVersion',
      }).info(`Updated "${applyPackageJsonPath}" version to ${applyReleaseNewVersion}.`);

      // Write "CHANGELOG.md".
      await Runner.writeChangelog(
        applyReleasePackageDirectory,
        applyReleasePackageName,
        applyReleaseNewVersion,
        applyReleaseEntries,
        versionStrategy,
        nativeBuild,
      );

      Logger.customize({
        name: 'Runner.release',
        purpose: 'writeChangelog',
      }).info(`Updated "CHANGELOG.md" for ${applyReleasePackageName}.`);

      // Stamp @since UNRELEASED / @deprecated UNRELEASED tokens in source files.
      const stampSucceeded: Cli_Utility_Changelog_Runner_Release_StampSucceeded = await Runner.stampUnreleased(applyReleasePackageDirectory, applyReleaseNewVersion, workspaceDirectories);

      if (stampSucceeded === false) {
        process.exitCode = 1;

        return;
      }
    }

    // Freezable workspaces keep their fixed version and have no changelog, but their
    // source and repository scripts still need their UNRELEASED tags stamped.
    for (const freezableWorkspace of freezableWorkspaces) {
      const freezableWorkspacePath: Cli_Utility_Changelog_Runner_Release_FreezableWorkspacePath = freezableWorkspace[0];
      const freezableWorkspaceDirectory: Cli_Utility_Changelog_Runner_Release_FreezableWorkspaceDirectory = resolve(process.cwd(), freezableWorkspacePath);
      const freezableStampSucceeded: Cli_Utility_Changelog_Runner_Release_FreezableStampSucceeded = await Runner.stampUnreleased(freezableWorkspaceDirectory, '0.0.0', workspaceDirectories);

      if (freezableStampSucceeded === false) {
        process.exitCode = 1;

        return;
      }
    }

    // Docker-only install manifests mirror canonical package metadata. Refresh
    // them after every source manifest and exact internal pin has its final
    // release value so container builds cannot embed stale release metadata.
    await LibDockerPackaging.refreshGeneratedManifests(process.cwd());

    // Clean up consumed entry files.
    for (const entry of entries) {
      await fs.unlink(entry['filePath']);
    }

    Logger.customize({
      name: 'Runner.release',
      purpose: 'complete',
      padTop: 1,
    }).info('Release complete.');

    return;
  }

  /**
   * CLI - Utility - Changelog - Sync Package References.
   *
   * Rewrites every exact-pinned dependency on a co-released package to the new version across
   * workspace and template `package.json` files, so a release leaves no version drift behind.
   *
   * @param {Cli_Utility_Changelog_Runner_SyncPackageReferences_ReleasedVersions} releasedVersions - Released versions.
   * @param {Cli_Utility_Changelog_Runner_SyncPackageReferences_Workspaces}       workspaces       - Workspaces.
   * @param {Cli_Utility_Changelog_Runner_SyncPackageReferences_IsDryRun}         isDryRun         - Is dry run.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_SyncPackageReferences_Returns}
   *
   * @since 0.20.0
   */
  private static async syncPackageReferences(releasedVersions: Cli_Utility_Changelog_Runner_SyncPackageReferences_ReleasedVersions, workspaces: Cli_Utility_Changelog_Runner_SyncPackageReferences_Workspaces, isDryRun: Cli_Utility_Changelog_Runner_SyncPackageReferences_IsDryRun): Cli_Utility_Changelog_Runner_SyncPackageReferences_Returns {
    const currentDirectory: Cli_Utility_Changelog_Runner_SyncPackageReferences_CurrentDirectory = process.cwd();

    // Collect candidate "package.json" paths: every workspace plus its template tree.
    const candidatePaths: Cli_Utility_Changelog_Runner_SyncPackageReferences_CandidatePaths = new Set();

    for (const workspacePath of Object.keys(workspaces)) {
      const workspaceDirectory: Cli_Utility_Changelog_Runner_SyncPackageReferences_WorkspaceDirectory = resolve(currentDirectory, workspacePath);

      candidatePaths.add(join(workspaceDirectory, 'package.json'));

      const templatesDirectory: Cli_Utility_Changelog_Runner_SyncPackageReferences_TemplatesDirectory = join(workspaceDirectory, 'templates');
      let templateEntries: Cli_Utility_Changelog_Runner_SyncPackageReferences_TemplateEntries = [];

      try {
        templateEntries = await fs.readdir(templatesDirectory, {
          recursive: true,
        });
      } catch {
        templateEntries = [];
      }

      for (const templateEntry of templateEntries) {
        if (basename(templateEntry) === 'package.json') {
          candidatePaths.add(join(templatesDirectory, templateEntry));
        }
      }
    }

    const sections: Cli_Utility_Changelog_Runner_SyncPackageReferences_Sections = [
      'dependencies',
      'devDependencies',
      'peerDependencies',
    ];
    const actionVerb: Cli_Utility_Changelog_Runner_SyncPackageReferences_ActionVerb = (isDryRun === true) ? 'Would sync' : 'Synced';

    for (const candidatePath of candidatePaths) {
      let candidateRaw: Cli_Utility_Changelog_Runner_SyncPackageReferences_CandidateRaw = undefined;

      try {
        candidateRaw = await fs.readFile(candidatePath, 'utf-8');
      } catch {
        continue;
      }

      let candidateParsed: Cli_Utility_Changelog_Runner_SyncPackageReferences_CandidateParsed = undefined;

      try {
        candidateParsed = JSON.parse(candidateRaw);
      } catch {
        continue;
      }

      if (candidateParsed === undefined) {
        continue;
      }

      let candidateChanged: Cli_Utility_Changelog_Runner_SyncPackageReferences_CandidateChanged = false;

      for (const section of sections) {
        const sectionObject: Cli_Utility_Changelog_Runner_SyncPackageReferences_SectionObject = candidateParsed[section];

        if (sectionObject === null || typeof sectionObject !== 'object') {
          continue;
        }

        for (const dependencyKey of Object.keys(sectionObject)) {
          const dependencyNewVersion: Cli_Utility_Changelog_Runner_SyncPackageReferences_DependencyNewVersion = releasedVersions.get(dependencyKey);

          if (dependencyNewVersion === undefined) {
            continue;
          }

          const dependencyValue: Cli_Utility_Changelog_Runner_SyncPackageReferences_DependencyValue = Reflect.get(sectionObject, dependencyKey);

          if (
            typeof dependencyValue !== 'string'
            || LIB_REGEX_PATTERN_EXACT_SEMVER.test(dependencyValue) === false
            || dependencyValue === dependencyNewVersion
          ) {
            continue;
          }

          Logger.customize({
            name: 'Runner.syncPackageReferences',
            purpose: 'syncReferences',
          }).info(`${actionVerb} ${section}.${dependencyKey} in "${candidatePath}": ${dependencyValue} -> ${dependencyNewVersion}.`);

          if (isDryRun === false) {
            Reflect.set(sectionObject, dependencyKey, dependencyNewVersion);

            candidateChanged = true;
          }
        }
      }

      if (candidateChanged === true) {
        await fs.writeFile(candidatePath, `${JSON.stringify(candidateParsed, null, 2)}\n`, 'utf-8');
      }
    }

    return;
  }

  /**
   * CLI - Utility - Changelog - Stamp Unreleased.
   *
   * Replaces unreleased documentation sentinels throughout each workspace's
   * owned source files with the workspace's release version, then verifies that
   * every scanned source file is fully stamped.
   *
   * @param {Cli_Utility_Changelog_Runner_StampUnreleased_PackageDirectory}     packageDirectory     - Package directory.
   * @param {Cli_Utility_Changelog_Runner_StampUnreleased_NewVersion}           newVersion           - New version.
   * @param {Cli_Utility_Changelog_Runner_StampUnreleased_WorkspaceDirectories} workspaceDirectories - Workspace directories.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_StampUnreleased_Returns}
   *
   * @since 0.20.0
   */
  private static async stampUnreleased(
    packageDirectory: Cli_Utility_Changelog_Runner_StampUnreleased_PackageDirectory,
    newVersion: Cli_Utility_Changelog_Runner_StampUnreleased_NewVersion,
    workspaceDirectories: Cli_Utility_Changelog_Runner_StampUnreleased_WorkspaceDirectories,
  ): Cli_Utility_Changelog_Runner_StampUnreleased_Returns {
    const isPrerelease: Cli_Utility_Changelog_Runner_StampUnreleased_IsPrerelease = newVersion.includes('-');

    if (isPrerelease === true) {
      return true;
    }

    const sourceFiles: Cli_Utility_Changelog_Runner_StampUnreleased_SourceFiles = [];
    const supportedExtensions: Cli_Utility_Changelog_Runner_StampUnreleased_SupportedExtensions = [
      '.ts',
      '.tsx',
      '.mts',
      '.cts',
      '.js',
      '.jsx',
      '.mjs',
      '.cjs',
      '.cs',
      '.css',
      '.astro',
      '.go',
      '.inc',
      '.java',
      '.kt',
      '.kts',
      '.php',
      '.py',
      '.rs',
      '.svelte',
      '.swift',
      '.vue',
    ];
    const languageSincePatterns: Cli_Utility_Changelog_Runner_StampUnreleased_LanguageSincePatterns = {
      '.cs': LIB_REGEX_PATTERN_CSHARP_SINCE_UNRELEASED,
      '.go': LIB_REGEX_PATTERN_GO_SINCE_UNRELEASED,
      '.py': LIB_REGEX_PATTERN_PYTHON_SINCE_UNRELEASED,
      '.rs': LIB_REGEX_PATTERN_RUST_SINCE_UNRELEASED,
      '.swift': LIB_REGEX_PATTERN_SWIFT_SINCE_UNRELEASED,
    };
    const nestedWorkspaceDirectories: Cli_Utility_Changelog_Runner_StampUnreleased_NestedWorkspaceDirectories = new Set(workspaceDirectories.filter((workspaceDirectory) => {
      return workspaceDirectory !== packageDirectory && workspaceDirectory.startsWith(`${packageDirectory}${sep}`);
    }));
    const skipDirectories: Cli_Utility_Changelog_Runner_StampUnreleased_SkipDirectories = new Set(libItemSkipDirectories);
    const excludedRootDirectories: Cli_Utility_Changelog_Runner_StampUnreleased_ExcludedRootDirectories = new Set([
      '.changelog',
      '.git',
      'assets',
      'docs',
      'examples',
      'templates',
    ]);
    const excludedNestedDirectories: Cli_Utility_Changelog_Runner_StampUnreleased_ExcludedNestedDirectories = new Set([
      '__fixtures__',
      'fixtures',
    ]);

    try {
      if ((await fs.lstat(packageDirectory)).isSymbolicLink() === true) {
        Logger.customize({
          name: 'Runner.stampUnreleased',
          purpose: 'workspaceBoundary',
        }).error(`Refusing to stamp symbolic-link workspace "${packageDirectory}".`);

        return false;
      }

      const pendingDirectories: Cli_Utility_Changelog_Runner_StampUnreleased_PendingDirectories = [packageDirectory];

      while (pendingDirectories.length > 0) {
        const currentDirectory: Cli_Utility_Changelog_Runner_StampUnreleased_CurrentDirectory = pendingDirectories.pop();

        if (currentDirectory === undefined || nestedWorkspaceDirectories.has(currentDirectory) === true) {
          continue;
        }

        const directoryEntries: Cli_Utility_Changelog_Runner_StampUnreleased_DirectoryEntries = await fs.readdir(currentDirectory, { withFileTypes: true });
        const hasEmbeddedRepository: Cli_Utility_Changelog_Runner_StampUnreleased_HasEmbeddedRepository = currentDirectory !== packageDirectory && directoryEntries.some((directoryEntry) => directoryEntry.name === '.git');

        if (hasEmbeddedRepository === true) {
          continue;
        }

        for (const directoryEntry of directoryEntries) {
          if (directoryEntry.isSymbolicLink() === true) {
            continue;
          }

          const candidatePath: Cli_Utility_Changelog_Runner_StampUnreleased_CandidatePath = join(currentDirectory, directoryEntry.name);

          if (directoryEntry.isDirectory() === true) {
            if (
              nestedWorkspaceDirectories.has(candidatePath) === true
              || skipDirectories.has(directoryEntry.name) === true
              || excludedNestedDirectories.has(directoryEntry.name) === true
              || (
                currentDirectory === packageDirectory
                && excludedRootDirectories.has(directoryEntry.name) === true
              )
            ) {
              continue;
            }

            pendingDirectories.push(candidatePath);

            continue;
          }

          if (directoryEntry.isFile() === false) {
            continue;
          }

          const discoveredExtension: Cli_Utility_Changelog_Runner_StampUnreleased_DiscoveredExtension = extname(candidatePath);

          if (supportedExtensions.includes(discoveredExtension) === true) {
            sourceFiles.push(candidatePath);

            continue;
          }

          if (discoveredExtension !== '') {
            continue;
          }

          const candidateFileHandle: Cli_Utility_Changelog_Runner_StampUnreleased_CandidateFileHandle = await fs.open(candidatePath, 'r');

          try {
            const candidatePrefix: Cli_Utility_Changelog_Runner_StampUnreleased_CandidatePrefix = Buffer.alloc(2);
            const candidateBytesRead: Cli_Utility_Changelog_Runner_StampUnreleased_CandidateBytesRead = (await candidateFileHandle.read(candidatePrefix, 0, 2, 0)).bytesRead;

            if (candidateBytesRead === 2 && candidatePrefix.toString('utf-8') === '#!') {
              sourceFiles.push(candidatePath);
            }
          } finally {
            await candidateFileHandle.close();
          }
        }
      }
    } catch (error) {
      const readdirError: Cli_Utility_Changelog_Runner_StampUnreleased_ReaddirError = error;
      const readdirErrorMessage: Cli_Utility_Changelog_Runner_StampUnreleased_ReaddirErrorMessage = (readdirError instanceof Error) ? readdirError.message : String(readdirError);

      Logger.customize({
        name: 'Runner.stampUnreleased',
        purpose: 'readdir',
      }).error(`Unable to discover source files in "${packageDirectory}": ${readdirErrorMessage}`);

      return false;
    }

    const sincePattern: Cli_Utility_Changelog_Runner_StampUnreleased_SincePattern = new RegExp(LIB_REGEX_PATTERN_SINCE_UNRELEASED.source, 'g');
    const deprecatedPattern: Cli_Utility_Changelog_Runner_StampUnreleased_DeprecatedPattern = new RegExp(LIB_REGEX_PATTERN_DEPRECATED_UNRELEASED.source, 'g');
    const inlineSincePattern: Cli_Utility_Changelog_Runner_StampUnreleased_InlineSincePattern = new RegExp(LIB_REGEX_PATTERN_INLINE_SINCE_UNRELEASED.source, 'g');
    const inlineDeprecatedPattern: Cli_Utility_Changelog_Runner_StampUnreleased_InlineDeprecatedPattern = new RegExp(LIB_REGEX_PATTERN_INLINE_DEPRECATED_UNRELEASED.source, 'g');

    try {
      for (const filePath of sourceFiles) {
        const fp: Cli_Utility_Changelog_Runner_StampUnreleased_Fp = filePath;
        const originalContent: Cli_Utility_Changelog_Runner_StampUnreleased_OriginalContent = await fs.readFile(fp, 'utf-8');
        const stampExtension: Cli_Utility_Changelog_Runner_StampUnreleased_StampExtension = extname(fp);
        const stampLanguageSincePattern: Cli_Utility_Changelog_Runner_StampUnreleased_StampLanguageSincePattern = languageSincePatterns[stampExtension];

        const hasSince: Cli_Utility_Changelog_Runner_StampUnreleased_HasSince = LIB_REGEX_PATTERN_SINCE_UNRELEASED.test(originalContent);
        const hasDeprecated: Cli_Utility_Changelog_Runner_StampUnreleased_HasDeprecated = LIB_REGEX_PATTERN_DEPRECATED_UNRELEASED.test(originalContent);
        const hasInlineSince: Cli_Utility_Changelog_Runner_StampUnreleased_HasInlineSince = LIB_REGEX_PATTERN_INLINE_SINCE_UNRELEASED.test(originalContent);
        const hasInlineDeprecated: Cli_Utility_Changelog_Runner_StampUnreleased_HasInlineDeprecated = LIB_REGEX_PATTERN_INLINE_DEPRECATED_UNRELEASED.test(originalContent);
        const hasLanguageSince: Cli_Utility_Changelog_Runner_StampUnreleased_HasLanguageSince = stampLanguageSincePattern !== undefined && stampLanguageSincePattern.test(originalContent);

        if (
          hasSince === false
          && hasDeprecated === false
          && hasInlineSince === false
          && hasInlineDeprecated === false
          && hasLanguageSince === false
        ) {
          continue;
        }

        let updatedContent: Cli_Utility_Changelog_Runner_StampUnreleased_UpdatedContent = originalContent
          .replace(sincePattern, `$1@since ${newVersion}`)
          .replace(deprecatedPattern, `$1@deprecated ${newVersion}`)
          .replace(inlineSincePattern, `$1${newVersion}`)
          .replace(inlineDeprecatedPattern, `$1${newVersion}`);

        if (stampLanguageSincePattern !== undefined) {
          const stampLanguageSinceReplacePattern: Cli_Utility_Changelog_Runner_StampUnreleased_StampLanguageSinceReplacePattern = new RegExp(stampLanguageSincePattern.source, 'g');

          updatedContent = updatedContent.replace(stampLanguageSinceReplacePattern, `$1${newVersion}`);
        }

        await fs.writeFile(fp, updatedContent, 'utf-8');
      }
    } catch (error) {
      const stampError: Cli_Utility_Changelog_Runner_StampUnreleased_StampError = error;
      const stampErrorMessage: Cli_Utility_Changelog_Runner_StampUnreleased_StampErrorMessage = (stampError instanceof Error) ? stampError.message : String(stampError);

      Logger.customize({
        name: 'Runner.stampUnreleased',
        purpose: 'write',
      }).error(`Unable to stamp source files in "${packageDirectory}": ${stampErrorMessage}`);

      return false;
    }

    // Self-check: verify no recognized UNRELEASED sentinel survived stamping. Reusing
    // the syntax-specific patterns keeps the check aligned with the mutation pass while
    // preserving string literals and prose that merely mention the sentinel text.
    const survivingFiles: Cli_Utility_Changelog_Runner_StampUnreleased_SurvivingFiles = [];

    try {
      for (const filePath of sourceFiles) {
        const checkFp: Cli_Utility_Changelog_Runner_StampUnreleased_CheckFp = filePath;
        const checkContent: Cli_Utility_Changelog_Runner_StampUnreleased_CheckContent = await fs.readFile(checkFp, 'utf-8');
        const checkExtension: Cli_Utility_Changelog_Runner_StampUnreleased_CheckExtension = extname(checkFp);
        const checkLanguageSincePattern: Cli_Utility_Changelog_Runner_StampUnreleased_CheckLanguageSincePattern = languageSincePatterns[checkExtension];

        const stillHasSince: Cli_Utility_Changelog_Runner_StampUnreleased_StillHasSince = LIB_REGEX_PATTERN_SINCE_UNRELEASED.test(checkContent);
        const stillHasDeprecated: Cli_Utility_Changelog_Runner_StampUnreleased_StillHasDeprecated = LIB_REGEX_PATTERN_DEPRECATED_UNRELEASED.test(checkContent);
        const stillHasInlineSince: Cli_Utility_Changelog_Runner_StampUnreleased_StillHasInlineSince = LIB_REGEX_PATTERN_INLINE_SINCE_UNRELEASED.test(checkContent);
        const stillHasInlineDeprecated: Cli_Utility_Changelog_Runner_StampUnreleased_StillHasInlineDeprecated = LIB_REGEX_PATTERN_INLINE_DEPRECATED_UNRELEASED.test(checkContent);
        const stillHasLanguageSince: Cli_Utility_Changelog_Runner_StampUnreleased_StillHasLanguageSince = checkLanguageSincePattern !== undefined && checkLanguageSincePattern.test(checkContent);

        if (
          stillHasSince === true
          || stillHasDeprecated === true
          || stillHasInlineSince === true
          || stillHasInlineDeprecated === true
          || stillHasLanguageSince === true
        ) {
          survivingFiles.push(checkFp);
        }
      }
    } catch (error) {
      const checkError: Cli_Utility_Changelog_Runner_StampUnreleased_CheckError = error;
      const checkErrorMessage: Cli_Utility_Changelog_Runner_StampUnreleased_CheckErrorMessage = (checkError instanceof Error) ? checkError.message : String(checkError);

      Logger.customize({
        name: 'Runner.stampUnreleased',
        purpose: 'selfCheck',
      }).error(`Unable to verify stamped source files in "${packageDirectory}": ${checkErrorMessage}`);

      return false;
    }

    if (survivingFiles.length > 0) {
      Logger.customize({
        name: 'Runner.stampUnreleased',
        purpose: 'selfCheck',
      }).error(`UNRELEASED sentinel survived stamping in: ${survivingFiles.join(', ')}`);

      return false;
    }

    return true;
  }

  /**
   * CLI - Utility - Changelog - Parse Entries.
   *
   * Reads every markdown file in .changelog/ and extracts front-matter fields and body text.
   * Called by release to gather pending changes.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_ParseEntries_Returns}
   *
   * @since 0.13.0
   */
  private static async parseEntries(): Cli_Utility_Changelog_Runner_ParseEntries_Returns {
    const currentDirectory: Cli_Utility_Changelog_Runner_ParseEntries_CurrentDirectory = process.cwd();
    const changelogDirectory: Cli_Utility_Changelog_Runner_ParseEntries_ChangelogDirectory = join(currentDirectory, '.changelog');
    const entries: Cli_Utility_Changelog_Runner_ParseEntries_Entries = [];

    let entryFiles: Cli_Utility_Changelog_Runner_ParseEntries_EntryFiles = undefined;

    try {
      entryFiles = (await fs.readdir(changelogDirectory)).filter((directoryEntry) => directoryEntry.endsWith('.md'));
    } catch {
      return entries;
    }

    for (const entryFile of entryFiles) {
      const filePath: Cli_Utility_Changelog_Runner_ParseEntries_FilePath = join(changelogDirectory, entryFile);

      const content: Cli_Utility_Changelog_Runner_ParseEntries_Content = await fs.readFile(filePath, 'utf-8');

      // Parse front matter.
      const lines: Cli_Utility_Changelog_Runner_ParseEntries_Lines = content.split('\n');

      if (lines[0] !== '---') {
        continue;
      }

      let endIndex: Cli_Utility_Changelog_Runner_ParseEntries_EndIndex = -1;

      for (let i = 1; i < lines.length; i += 1) {
        if (lines[i] === '---') {
          endIndex = i;
          break;
        }
      }

      if (endIndex === -1) {
        continue;
      }

      // Parse key: value pairs.
      let entryPackage: Cli_Utility_Changelog_Runner_ParseEntries_EntryPackage = undefined;
      let entryCategory: Cli_Utility_Changelog_Runner_ParseEntries_EntryCategory = undefined;
      let entryBump: Cli_Utility_Changelog_Runner_ParseEntries_EntryBump = undefined;

      for (let i = 1; i < endIndex; i += 1) {
        const line: Cli_Utility_Changelog_Runner_ParseEntries_Line = lines[i];

        if (line === undefined) {
          continue;
        }

        const colonIndex: Cli_Utility_Changelog_Runner_ParseEntries_ColonIndex = line.indexOf(':');

        if (colonIndex === -1) {
          continue;
        }

        const key: Cli_Utility_Changelog_Runner_ParseEntries_Key = line.slice(0, colonIndex).trim();
        let value: Cli_Utility_Changelog_Runner_ParseEntries_Value = line.slice(colonIndex + 1).trim();

        // Remove surrounding quotes.
        if (
          (
            value.startsWith('"') === true
            && value.endsWith('"') === true
          )
          || (
            value.startsWith('\'') === true
            && value.endsWith('\'') === true
          )
        ) {
          value = value.slice(1, -1);
        }

        if (key === 'package') {
          entryPackage = value;
        } else if (key === 'category') {
          entryCategory = libItemChangelogValidCategories.find((libItemChangelogValidCategory) => libItemChangelogValidCategory === value);
        } else if (key === 'bump') {
          entryBump = libItemChangelogValidBumps.find((libItemChangelogValidBump) => libItemChangelogValidBump === value);
        }
      }

      // Extract message from body.
      const message: Cli_Utility_Changelog_Runner_ParseEntries_Message = lines.slice(endIndex + 1).join('\n').trim();

      if (
        entryPackage === undefined
        || entryCategory === undefined
        || message === ''
      ) {
        Logger.customize({
          name: 'Runner.parseEntries',
          purpose: 'skip',
        }).warn(`Skipping "${entryFile}": invalid or missing front matter.`);

        continue;
      }

      const entry: Cli_Utility_Changelog_Runner_ParseEntries_Entry = {
        package: entryPackage,
        category: entryCategory,
        message,
        filePath,
      };

      if (entryBump !== undefined) {
        Reflect.set(entry, 'bump', entryBump);
      }

      entries.push(entry);
    }

    return entries;
  }

  /**
   * CLI - Utility - Changelog - Sync Android Version.
   *
   * Validates native Android version fields.
   * Before project files change, versionName and versionCode must match package.json.
   * Writing then synchronizes both fields in the root application module.
   *
   * @param {Cli_Utility_Changelog_Runner_SyncAndroidVersion_PackageDirectory} packageDirectory - Package directory.
   * @param {Cli_Utility_Changelog_Runner_SyncAndroidVersion_CurrentVersion}   currentVersion   - Current version.
   * @param {Cli_Utility_Changelog_Runner_SyncAndroidVersion_NewVersion}       newVersion       - New version.
   * @param {Cli_Utility_Changelog_Runner_SyncAndroidVersion_EntryCount}       entryCount       - Entry count.
   * @param {Cli_Utility_Changelog_Runner_SyncAndroidVersion_ShouldWrite}      shouldWrite      - Should write.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_SyncAndroidVersion_Returns}
   *
   * @since 0.34.0
   */
  private static async syncAndroidVersion(packageDirectory: Cli_Utility_Changelog_Runner_SyncAndroidVersion_PackageDirectory, currentVersion: Cli_Utility_Changelog_Runner_SyncAndroidVersion_CurrentVersion, newVersion: Cli_Utility_Changelog_Runner_SyncAndroidVersion_NewVersion, entryCount: Cli_Utility_Changelog_Runner_SyncAndroidVersion_EntryCount, shouldWrite: Cli_Utility_Changelog_Runner_SyncAndroidVersion_ShouldWrite): Cli_Utility_Changelog_Runner_SyncAndroidVersion_Returns {
    const readFiles: Cli_Utility_Changelog_Runner_SyncAndroidVersion_ReadFiles = await LibNativeVersion.readAndroid(packageDirectory, 'release');
    const versionFiles: Cli_Utility_Changelog_Runner_SyncAndroidVersion_VersionFiles = [];
    const versionNames: Cli_Utility_Changelog_Runner_SyncAndroidVersion_VersionNames = new Set();
    const versionCodes: Cli_Utility_Changelog_Runner_SyncAndroidVersion_VersionCodes = new Set();

    for (const readFile of readFiles) {
      const hasVersionName: Cli_Utility_Changelog_Runner_SyncAndroidVersion_HasVersionName = readFile['versions'].length > 0;
      const hasVersionCode: Cli_Utility_Changelog_Runner_SyncAndroidVersion_HasVersionCode = readFile['builds'].length > 0;

      for (const versionNameValue of readFile['versions']) {
        versionNames.add(versionNameValue);
      }

      for (const versionCodeValue of readFile['builds']) {
        const parsedVersionCode: Cli_Utility_Changelog_Runner_SyncAndroidVersion_ParsedVersionCode = Number(versionCodeValue);

        if (
          Number.isSafeInteger(parsedVersionCode) === false
          || parsedVersionCode < 1
          || parsedVersionCode > 2_100_000_000
        ) {
          throw new Error(`Android versionCode "${versionCodeValue}" in "${readFile['path']}" must be a whole number from 1 through 2100000000.`);
        }

        versionCodes.add(parsedVersionCode);
      }

      if (hasVersionName !== hasVersionCode) {
        throw new Error(`Android version file "${readFile['path']}" must define both versionName and versionCode.`);
      }

      if (hasVersionName === true && hasVersionCode === true) {
        versionFiles.push(readFile);
      }
    }

    if (versionFiles.length === 0) {
      return undefined;
    }

    const currentVersionName: Cli_Utility_Changelog_Runner_SyncAndroidVersion_CurrentVersionName = [...versionNames][0];
    const currentVersionCode: Cli_Utility_Changelog_Runner_SyncAndroidVersion_CurrentVersionCode = [...versionCodes][0];

    if (versionNames.size !== 1 || currentVersionName !== currentVersion) {
      throw new Error(`Android versionName values in "${packageDirectory}" must all match package.json version "${currentVersion}" before release.`);
    }

    if (versionCodes.size !== 1 || currentVersionCode === undefined) {
      throw new Error(`Android versionCode values in "${packageDirectory}" must all use one valid whole number before release.`);
    }

    const newVersionCode: Cli_Utility_Changelog_Runner_SyncAndroidVersion_NewVersionCode = currentVersionCode + entryCount;

    if (Number.isSafeInteger(newVersionCode) === false || newVersionCode > 2_100_000_000) {
      throw new Error(`Android versionCode in "${packageDirectory}" cannot advance beyond 2100000000.`);
    }

    if (shouldWrite === false) {
      return newVersionCode;
    }

    for (const versionFile of versionFiles) {
      const updatedContent: Cli_Utility_Changelog_Runner_SyncAndroidVersion_UpdatedContent = LibNativeVersion.rewrite(versionFile, newVersion, newVersionCode);

      await fs.writeFile(versionFile['path'], updatedContent, 'utf-8');

      Logger.customize({
        name: 'Runner.syncAndroidVersion',
        purpose: 'version',
      }).info(`Updated Android versionName to ${newVersion} and versionCode to ${newVersionCode} in "${versionFile['path']}".`);
    }

    return newVersionCode;
  }

  /**
   * CLI - Utility - Changelog - Sync Apple Version.
   *
   * Keeps Apple app marketing and build versions aligned with each Nova release.
   * Supports Nova-owned XcodeGen definitions and checked-in top-level Xcode projects while
   * advancing the native build number once for every released entry.
   *
   * @param {Cli_Utility_Changelog_Runner_SyncAppleVersion_PackageDirectory} packageDirectory - Package directory.
   * @param {Cli_Utility_Changelog_Runner_SyncAppleVersion_CurrentVersion}   currentVersion   - Current version.
   * @param {Cli_Utility_Changelog_Runner_SyncAppleVersion_NewVersion}       newVersion       - New version.
   * @param {Cli_Utility_Changelog_Runner_SyncAppleVersion_EntryCount}       entryCount       - Entry count.
   * @param {Cli_Utility_Changelog_Runner_SyncAppleVersion_ShouldWrite}      shouldWrite      - Should write.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_SyncAppleVersion_Returns}
   *
   * @since 0.34.0
   */
  private static async syncAppleVersion(packageDirectory: Cli_Utility_Changelog_Runner_SyncAppleVersion_PackageDirectory, currentVersion: Cli_Utility_Changelog_Runner_SyncAppleVersion_CurrentVersion, newVersion: Cli_Utility_Changelog_Runner_SyncAppleVersion_NewVersion, entryCount: Cli_Utility_Changelog_Runner_SyncAppleVersion_EntryCount, shouldWrite: Cli_Utility_Changelog_Runner_SyncAppleVersion_ShouldWrite): Cli_Utility_Changelog_Runner_SyncAppleVersion_Returns {
    const readFiles: Cli_Utility_Changelog_Runner_SyncAppleVersion_ReadFiles = await LibNativeVersion.readApple(packageDirectory, 'release');
    const marketingVersions: Cli_Utility_Changelog_Runner_SyncAppleVersion_MarketingVersions = new Set();
    const buildVersions: Cli_Utility_Changelog_Runner_SyncAppleVersion_BuildVersions = new Set();
    const versionFiles: Cli_Utility_Changelog_Runner_SyncAppleVersion_VersionFiles = [];

    for (const readFile of readFiles) {
      const hasMarketingVersion: Cli_Utility_Changelog_Runner_SyncAppleVersion_HasMarketingVersion = readFile['versions'].length > 0;
      const hasBuildVersion: Cli_Utility_Changelog_Runner_SyncAppleVersion_HasBuildVersion = readFile['builds'].length > 0;

      for (const marketingValue of readFile['versions']) {
        marketingVersions.add(marketingValue);
      }

      for (const buildValue of readFile['builds']) {
        const parsedBuild: Cli_Utility_Changelog_Runner_SyncAppleVersion_ParsedBuild = Number(buildValue);

        if (Number.isSafeInteger(parsedBuild) === false) {
          throw new Error(`Apple build number "${buildValue}" in "${readFile['path']}" is not a safe integer.`);
        }

        buildVersions.add(parsedBuild);
      }

      if (hasMarketingVersion !== hasBuildVersion) {
        throw new Error(`Apple version file "${readFile['path']}" must define both MARKETING_VERSION and CURRENT_PROJECT_VERSION.`);
      }

      if (hasMarketingVersion === true && hasBuildVersion === true) {
        versionFiles.push(readFile);
      }
    }

    if (versionFiles.length === 0) {
      return undefined;
    }

    const currentMarketingVersion: Cli_Utility_Changelog_Runner_SyncAppleVersion_CurrentMarketingVersion = [...marketingVersions][0];
    const currentBuild: Cli_Utility_Changelog_Runner_SyncAppleVersion_CurrentBuild = [...buildVersions][0];

    if (marketingVersions.size !== 1 || currentMarketingVersion !== currentVersion) {
      throw new Error(`Apple marketing versions in "${packageDirectory}" must all match package.json version "${currentVersion}" before release.`);
    }

    if (buildVersions.size !== 1 || currentBuild === undefined) {
      throw new Error(`Apple build numbers in "${packageDirectory}" must all use one safe integer before release.`);
    }

    const newBuild: Cli_Utility_Changelog_Runner_SyncAppleVersion_NewBuild = currentBuild + entryCount;

    if (Number.isSafeInteger(newBuild) === false) {
      throw new Error(`Apple build number "${newBuild}" in "${packageDirectory}" is not a safe integer.`);
    }

    for (const versionFile of versionFiles) {
      if (shouldWrite === false) {
        continue;
      }

      const updatedContent: Cli_Utility_Changelog_Runner_SyncAppleVersion_UpdatedContent = LibNativeVersion.rewrite(versionFile, newVersion, newBuild);

      await fs.writeFile(versionFile['path'], updatedContent, 'utf-8');

      Logger.customize({
        name: 'Runner.syncAppleVersion',
        purpose: 'version',
      }).info(`Updated Apple marketing version to ${newVersion} and build to ${newBuild} in "${versionFile['path']}".`);
    }

    return newBuild;
  }

  /**
   * CLI - Utility - Changelog - Write Changelog.
   *
   * Builds a dated version section grouped by category order and prepends it to the existing
   * CHANGELOG.md or creates the file if it does not exist.
   *
   * @param {Cli_Utility_Changelog_Runner_WriteChangelog_PackageDirectory} packageDirectory - Package directory.
   * @param {Cli_Utility_Changelog_Runner_WriteChangelog_PackageName}      packageName      - Package name.
   * @param {Cli_Utility_Changelog_Runner_WriteChangelog_Version}          version          - Version.
   * @param {Cli_Utility_Changelog_Runner_WriteChangelog_Entries}          entries          - Entries.
   * @param {Cli_Utility_Changelog_Runner_WriteChangelog_VersionStrategy}  versionStrategy  - Version strategy.
   * @param {Cli_Utility_Changelog_Runner_WriteChangelog_NativeBuild}      nativeBuild      - Native build.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_WriteChangelog_Returns}
   *
   * @since 0.13.0
   */
  private static async writeChangelog(packageDirectory: Cli_Utility_Changelog_Runner_WriteChangelog_PackageDirectory, packageName: Cli_Utility_Changelog_Runner_WriteChangelog_PackageName, version: Cli_Utility_Changelog_Runner_WriteChangelog_Version, entries: Cli_Utility_Changelog_Runner_WriteChangelog_Entries, versionStrategy: Cli_Utility_Changelog_Runner_WriteChangelog_VersionStrategy, nativeBuild: Cli_Utility_Changelog_Runner_WriteChangelog_NativeBuild): Cli_Utility_Changelog_Runner_WriteChangelog_Returns {
    const changelogPath: Cli_Utility_Changelog_Runner_WriteChangelog_ChangelogPath = join(packageDirectory, 'CHANGELOG.md');
    const today: Cli_Utility_Changelog_Runner_WriteChangelog_Today = new Date();
    const dateString: Cli_Utility_Changelog_Runner_WriteChangelog_DateString = [
      today.getUTCFullYear(),
      (today.getUTCMonth() + 1).toString().padStart(2, '0'),
      today.getUTCDate().toString().padStart(2, '0'),
    ].join('-');

    // Group entries by category.
    const byCategory: Cli_Utility_Changelog_Runner_WriteChangelog_ByCategory = new Map();

    for (const entry of entries) {
      const existing: Cli_Utility_Changelog_Runner_WriteChangelog_Existing = byCategory.get(entry['category']) ?? [];

      existing.push(entry['message']);

      byCategory.set(entry['category'], existing);
    }

    // Build section in order: UPDATED, FIXED, ADDED, REMOVED.
    const categoryOrder: Cli_Utility_Changelog_Runner_WriteChangelog_CategoryOrder = [...libItemChangelogOrderedCategories];
    const sectionParts: Cli_Utility_Changelog_Runner_WriteChangelog_SectionParts = [];

    if (versionStrategy === 'calver' && nativeBuild === undefined) {
      sectionParts.push(`## ${version}`);
    } else if (versionStrategy === 'calver') {
      sectionParts.push(`## ${version} (${nativeBuild})`);
    } else if (nativeBuild !== undefined) {
      sectionParts.push(`## ${version} (${nativeBuild}) - ${dateString}`);
    } else {
      sectionParts.push(`## ${version} - ${dateString}`);
    }

    if (entries.length === 0) {
      sectionParts.push('');
      sectionParts.push('No changes.');
    } else {
      for (const category of categoryOrder) {
        const messages: Cli_Utility_Changelog_Runner_WriteChangelog_Messages = byCategory.get(category);

        if (messages === undefined || messages.length === 0) {
          continue;
        }

        sectionParts.push('');
        sectionParts.push(`### ${category.toUpperCase()}`);

        for (const message of messages) {
          sectionParts.push(`- ${message}`);
        }
      }
    }

    const newSection: Cli_Utility_Changelog_Runner_WriteChangelog_NewSection = sectionParts.join('\n');

    // Read existing or create new.
    let existingContent: Cli_Utility_Changelog_Runner_WriteChangelog_ExistingContent = '';

    try {
      existingContent = await fs.readFile(changelogPath, 'utf-8');
    } catch {
      /* empty */
    }

    const packageHeading: Cli_Utility_Changelog_Runner_WriteChangelog_PackageHeading = `# ${packageName}`;

    if (existingContent === '') {
      // Create new file.
      const newContent: Cli_Utility_Changelog_Runner_WriteChangelog_NewContent = [
        packageHeading,
        '',
        newSection,
        '',
      ].join('\n');

      await fs.writeFile(changelogPath, newContent, 'utf-8');
    } else if (existingContent.startsWith(packageHeading) === true) {
      // Prepend after package heading.
      const afterHeading: Cli_Utility_Changelog_Runner_WriteChangelog_AfterHeading = existingContent.slice(packageHeading.length);
      const trimmedAfterHeading: Cli_Utility_Changelog_Runner_WriteChangelog_TrimmedAfterHeading = afterHeading.replace(LIB_REGEX_PATTERN_LEADING_NEWLINES, '\n');

      const prependedContent: Cli_Utility_Changelog_Runner_WriteChangelog_PrependedContent = [
        packageHeading,
        '',
        newSection,
        trimmedAfterHeading,
      ].join('\n');

      await fs.writeFile(changelogPath, prependedContent, 'utf-8');
    } else {
      // Prepend with package heading.
      const prependedWithHeadingContent: Cli_Utility_Changelog_Runner_WriteChangelog_PrependedWithHeadingContent = [
        packageHeading,
        '',
        newSection,
        '',
        existingContent,
      ].join('\n');

      await fs.writeFile(changelogPath, prependedWithHeadingContent, 'utf-8');
    }

    return;
  }

  /**
   * CLI - Utility - Changelog - Prompt With Cancel.
   *
   * Wraps the prompts library with cancellation detection. Returns a discriminated union so
   * callers can check cancelled before using result.
   *
   * @param {Cli_Utility_Changelog_Runner_PromptWithCancel_Questions<Keys>} questions - Questions.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_PromptWithCancel_Returns<Keys, Result>}
   *
   * @since 0.13.0
   */
  private static async promptWithCancel<Keys extends string, Result>(questions: Cli_Utility_Changelog_Runner_PromptWithCancel_Questions<Keys>): Cli_Utility_Changelog_Runner_PromptWithCancel_Returns<Keys, Result> {
    let cancelled: Cli_Utility_Changelog_Runner_PromptWithCancel_Cancelled = false;

    const result: Cli_Utility_Changelog_Runner_PromptWithCancel_Result<Keys, Result> = await prompts<Keys>(questions, {
      onCancel: () => false,
    });

    if (Object.keys(result).length === 0) {
      cancelled = true;
    }

    if (cancelled === true) {
      return {
        cancelled: true,
      };
    }

    return {
      cancelled: false,
      result,
    };
  }

  /**
   * CLI - Utility - Changelog - Compare Notes Versions.
   *
   * Compares numeric SemVer or CalVer cores, then applies SemVer prerelease precedence.
   * Build metadata does not affect which released version is newest.
   *
   * @param {Cli_Utility_Changelog_Runner_CompareNotesVersions_Left}  left  - Left.
   * @param {Cli_Utility_Changelog_Runner_CompareNotesVersions_Right} right - Right.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_CompareNotesVersions_Returns}
   *
   * @since 0.50.0
   */
  private static compareNotesVersions(left: Cli_Utility_Changelog_Runner_CompareNotesVersions_Left, right: Cli_Utility_Changelog_Runner_CompareNotesVersions_Right): Cli_Utility_Changelog_Runner_CompareNotesVersions_Returns {
    const leftBuildIndex: Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftBuildIndex = left.indexOf('+');
    const rightBuildIndex: Cli_Utility_Changelog_Runner_CompareNotesVersions_RightBuildIndex = right.indexOf('+');
    const leftWithoutBuild: Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftWithoutBuild = (leftBuildIndex === -1) ? left : left.slice(0, leftBuildIndex);
    const rightWithoutBuild: Cli_Utility_Changelog_Runner_CompareNotesVersions_RightWithoutBuild = (rightBuildIndex === -1) ? right : right.slice(0, rightBuildIndex);
    const leftPrereleaseIndex: Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftPrereleaseIndex = leftWithoutBuild.indexOf('-');
    const rightPrereleaseIndex: Cli_Utility_Changelog_Runner_CompareNotesVersions_RightPrereleaseIndex = rightWithoutBuild.indexOf('-');
    const leftCore: Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftCore = (leftPrereleaseIndex === -1) ? leftWithoutBuild : leftWithoutBuild.slice(0, leftPrereleaseIndex);
    const rightCore: Cli_Utility_Changelog_Runner_CompareNotesVersions_RightCore = (rightPrereleaseIndex === -1) ? rightWithoutBuild : rightWithoutBuild.slice(0, rightPrereleaseIndex);
    const coreComparison: Cli_Utility_Changelog_Runner_CompareNotesVersions_CoreComparison = compareSemver(leftCore, rightCore);

    if (coreComparison !== 0) {
      return coreComparison;
    }

    const leftPrerelease: Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftPrerelease = (leftPrereleaseIndex === -1) ? undefined : leftWithoutBuild.slice(leftPrereleaseIndex + 1);
    const rightPrerelease: Cli_Utility_Changelog_Runner_CompareNotesVersions_RightPrerelease = (rightPrereleaseIndex === -1) ? undefined : rightWithoutBuild.slice(rightPrereleaseIndex + 1);

    if (leftPrerelease === undefined && rightPrerelease === undefined) {
      return 0;
    }

    if (leftPrerelease === undefined) {
      return 1;
    }

    if (rightPrerelease === undefined) {
      return -1;
    }

    const leftIdentifiers: Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftIdentifiers = leftPrerelease.split('.');
    const rightIdentifiers: Cli_Utility_Changelog_Runner_CompareNotesVersions_RightIdentifiers = rightPrerelease.split('.');
    const identifierCount: Cli_Utility_Changelog_Runner_CompareNotesVersions_IdentifierCount = Math.max(leftIdentifiers.length, rightIdentifiers.length);

    for (let i: Cli_Utility_Changelog_Runner_CompareNotesVersions_I = 0; i < identifierCount; i += 1) {
      const leftIdentifier: Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftIdentifier = leftIdentifiers[i];
      const rightIdentifier: Cli_Utility_Changelog_Runner_CompareNotesVersions_RightIdentifier = rightIdentifiers[i];

      if (leftIdentifier === rightIdentifier) {
        continue;
      }

      if (leftIdentifier === undefined) {
        return -1;
      }

      if (rightIdentifier === undefined) {
        return 1;
      }

      const leftNumeric: Cli_Utility_Changelog_Runner_CompareNotesVersions_LeftNumeric = [...leftIdentifier].every((character) => character >= '0' && character <= '9');
      const rightNumeric: Cli_Utility_Changelog_Runner_CompareNotesVersions_RightNumeric = [...rightIdentifier].every((character) => character >= '0' && character <= '9');

      if (leftNumeric === true && rightNumeric === true) {
        return Number(leftIdentifier) - Number(rightIdentifier);
      }

      if (leftNumeric === true) {
        return -1;
      }

      if (rightNumeric === true) {
        return 1;
      }

      return leftIdentifier.localeCompare(rightIdentifier);
    }

    return 0;
  }

  /**
   * CLI - Utility - Changelog - Fail Fold.
   *
   * Reports one fold validation error through the command's shared logger.
   * The helper also applies the non-zero exit contract used by CLI failures.
   *
   * @param {Cli_Utility_Changelog_Runner_FailFold_Message} message - Message.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_FailFold_Returns}
   *
   * @since 0.39.0
   */
  private static failFold(message: Cli_Utility_Changelog_Runner_FailFold_Message): Cli_Utility_Changelog_Runner_FailFold_Returns {
    Logger.customize({
      name: 'Runner.fold',
      purpose: 'validate',
    }).error(message);

    process.exitCode = 1;

    return;
  }

  /**
   * CLI - Utility - Changelog - Fail Notes.
   *
   * Reports one release-note error on stderr.
   * Applies the command's non-zero exit contract at the same boundary.
   *
   * @param {Cli_Utility_Changelog_Runner_FailNotes_Message} message - Message.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_FailNotes_Returns}
   *
   * @since 0.50.0
   */
  private static failNotes(message: Cli_Utility_Changelog_Runner_FailNotes_Message): Cli_Utility_Changelog_Runner_FailNotes_Returns {
    Logger.customize({
      name: 'Runner.notes',
      purpose: 'validate',
    }).error(message);

    process.exitCode = 1;

    return;
  }

  /**
   * CLI - Utility - Changelog - Format Changelog Diff.
   *
   * Renders complete before and after section blocks as an auditable diff.
   * Dry runs use this output so every resulting line remains visible.
   *
   * @param {Cli_Utility_Changelog_Runner_FormatChangelogDiff_ChangelogPath} changelogPath - Changelog path.
   * @param {Cli_Utility_Changelog_Runner_FormatChangelogDiff_BeforeContent} beforeContent - Before content.
   * @param {Cli_Utility_Changelog_Runner_FormatChangelogDiff_AfterContent}  afterContent  - After content.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_FormatChangelogDiff_Returns}
   *
   * @since 0.39.0
   */
  private static formatChangelogDiff(changelogPath: Cli_Utility_Changelog_Runner_FormatChangelogDiff_ChangelogPath, beforeContent: Cli_Utility_Changelog_Runner_FormatChangelogDiff_BeforeContent, afterContent: Cli_Utility_Changelog_Runner_FormatChangelogDiff_AfterContent): Cli_Utility_Changelog_Runner_FormatChangelogDiff_Returns {
    const beforeLines: Cli_Utility_Changelog_Runner_FormatChangelogDiff_BeforeLines = beforeContent.split('\n');
    const afterLines: Cli_Utility_Changelog_Runner_FormatChangelogDiff_AfterLines = afterContent.split('\n');
    const diffLines: Cli_Utility_Changelog_Runner_FormatChangelogDiff_DiffLines = [
      `--- ${changelogPath} (before)`,
      `+++ ${changelogPath} (after)`,
      '@@',
    ];

    for (const beforeLine of beforeLines) {
      diffLines.push(`-${beforeLine}`);
    }

    for (const afterLine of afterLines) {
      diffLines.push(`+${afterLine}`);
    }

    return diffLines.join('\n');
  }

  /**
   * CLI - Utility - Changelog - Format Changelog Header.
   *
   * Replaces or inserts a native build while preserving the target suffix.
   * SemVer dates and CalVer's intentionally absent date remain unchanged.
   *
   * @param {Cli_Utility_Changelog_Runner_FormatChangelogHeader_Section}     section     - Section.
   * @param {Cli_Utility_Changelog_Runner_FormatChangelogHeader_NativeBuild} nativeBuild - Native build.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_FormatChangelogHeader_Returns}
   *
   * @since 0.39.0
   */
  private static formatChangelogHeader(section: Cli_Utility_Changelog_Runner_FormatChangelogHeader_Section, nativeBuild: Cli_Utility_Changelog_Runner_FormatChangelogHeader_NativeBuild): Cli_Utility_Changelog_Runner_FormatChangelogHeader_Returns {
    const headerPrefix: Cli_Utility_Changelog_Runner_FormatChangelogHeader_HeaderPrefix = `## ${section['version']}`;
    const headerSuffix: Cli_Utility_Changelog_Runner_FormatChangelogHeader_HeaderSuffix = section['header'].slice(headerPrefix.length);

    if (headerSuffix.startsWith(' (') === true) {
      const buildEndIndex: Cli_Utility_Changelog_Runner_FormatChangelogHeader_BuildEndIndex = headerSuffix.indexOf(')');
      const suffixAfterBuild: Cli_Utility_Changelog_Runner_FormatChangelogHeader_SuffixAfterBuild = headerSuffix.slice(buildEndIndex + 1);

      return `${headerPrefix} (${nativeBuild})${suffixAfterBuild}`;
    }

    return `${headerPrefix} (${nativeBuild})${headerSuffix}`;
  }

  /**
   * CLI - Utility - Changelog - Format Changelog Section.
   *
   * Produces the same ordered headings, spacing, and bullets as release mode.
   * Empty sections use Nova's established "No changes." representation.
   *
   * @param {Cli_Utility_Changelog_Runner_FormatChangelogSection_Section} section - Section.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_FormatChangelogSection_Returns}
   *
   * @since 0.39.0
   */
  private static formatChangelogSection(section: Cli_Utility_Changelog_Runner_FormatChangelogSection_Section): Cli_Utility_Changelog_Runner_FormatChangelogSection_Returns {
    const sectionParts: Cli_Utility_Changelog_Runner_FormatChangelogSection_SectionParts = [section['header']];
    const categoryOrder: Cli_Utility_Changelog_Runner_FormatChangelogSection_CategoryOrder = [...libItemChangelogOrderedCategories];

    if (section['categories'].size === 0 && section['uncategorized'].length === 0) {
      sectionParts.push('');
      sectionParts.push('No changes.');

      return sectionParts.join('\n');
    }

    if (section['uncategorized'].length > 0) {
      sectionParts.push('');

      for (const uncategorizedMessage of section['uncategorized']) {
        sectionParts.push(`- ${uncategorizedMessage}`);
      }
    }

    for (const category of categoryOrder) {
      const messages: Cli_Utility_Changelog_Runner_FormatChangelogSection_Messages = section['categories'].get(category);

      if (messages === undefined || messages.length === 0) {
        continue;
      }

      sectionParts.push('');
      sectionParts.push(`### ${category.toUpperCase()}`);

      for (const message of messages) {
        sectionParts.push(`- ${message}`);
      }
    }

    return sectionParts.join('\n');
  }

  /**
   * CLI - Utility - Changelog - Format Notes Block.
   *
   * Adds the release-body spacing around one category heading while leaving every bullet and
   * continuation line unchanged. A category without a bullet does not produce a block.
   *
   * @param {Cli_Utility_Changelog_Runner_FormatNotesBlock_Heading} heading - Heading.
   * @param {Cli_Utility_Changelog_Runner_FormatNotesBlock_Lines}   lines   - Lines.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_FormatNotesBlock_Returns}
   *
   * @since 0.50.0
   */
  private static formatNotesBlock(heading: Cli_Utility_Changelog_Runner_FormatNotesBlock_Heading, lines: Cli_Utility_Changelog_Runner_FormatNotesBlock_Lines): Cli_Utility_Changelog_Runner_FormatNotesBlock_Returns {
    const firstBulletIndex: Cli_Utility_Changelog_Runner_FormatNotesBlock_FirstBulletIndex = lines.findIndex((line) => line.startsWith('- ') === true);

    if (firstBulletIndex === -1) {
      return undefined;
    }

    let lastContentIndex: Cli_Utility_Changelog_Runner_FormatNotesBlock_LastContentIndex = lines.length - 1;

    while (
      lastContentIndex >= firstBulletIndex
      && (lines[lastContentIndex] ?? '').trim() === ''
    ) {
      lastContentIndex -= 1;
    }

    const bulletLines: Cli_Utility_Changelog_Runner_FormatNotesBlock_BulletLines = lines.slice(firstBulletIndex, lastContentIndex + 1);

    return [
      heading,
      '',
      ...bulletLines,
    ].join('\n');
  }

  /**
   * CLI - Utility - Changelog - Format Notes Section.
   *
   * Finds one exact version section and renders its category blocks without reparsing bullet
   * text. Duplicate version headings use the same ambiguity failure as fold mode.
   *
   * @param {Cli_Utility_Changelog_Runner_FormatNotesSection_Content} content - Content.
   * @param {Cli_Utility_Changelog_Runner_FormatNotesSection_Version} version - Version.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_FormatNotesSection_Returns}
   *
   * @since 0.50.0
   */
  private static formatNotesSection(content: Cli_Utility_Changelog_Runner_FormatNotesSection_Content, version: Cli_Utility_Changelog_Runner_FormatNotesSection_Version): Cli_Utility_Changelog_Runner_FormatNotesSection_Returns {
    const lines: Cli_Utility_Changelog_Runner_FormatNotesSection_Lines = content.split('\n');
    let targetVersion: Cli_Utility_Changelog_Runner_FormatNotesSection_TargetVersion = (version.startsWith('v') === true) ? version.slice(1) : version;
    let targetBuild: Cli_Utility_Changelog_Runner_FormatNotesSection_TargetBuild = undefined;
    const buildSeparatorIndex: Cli_Utility_Changelog_Runner_FormatNotesSection_BuildSeparatorIndex = targetVersion.lastIndexOf('+');

    if (buildSeparatorIndex !== -1) {
      const buildValue: Cli_Utility_Changelog_Runner_FormatNotesSection_BuildValue = targetVersion.slice(buildSeparatorIndex + 1);
      const parsedBuild: Cli_Utility_Changelog_Runner_FormatNotesSection_ParsedBuild = Number(buildValue);

      if (
        buildValue !== ''
        && [...buildValue].every((character) => character >= '0' && character <= '9') === true
        && Number.isSafeInteger(parsedBuild) === true
      ) {
        targetVersion = targetVersion.slice(0, buildSeparatorIndex);
        targetBuild = parsedBuild;
      }
    }

    const matchingIndexes: Cli_Utility_Changelog_Runner_FormatNotesSection_MatchingIndexes = [];

    for (let i: Cli_Utility_Changelog_Runner_FormatNotesSection_I = 0; i < lines.length; i += 1) {
      const lineSection: Cli_Utility_Changelog_Runner_FormatNotesSection_LineSection = Runner.parseChangelogHeading(lines[i] ?? '');

      if (
        lineSection !== undefined
        && lineSection['version'] === targetVersion
        && (
          targetBuild === undefined
          || lineSection['build'] === undefined
          || lineSection['build'] === targetBuild
        )
      ) {
        matchingIndexes.push(i);
      }
    }

    if (matchingIndexes.length === 0) {
      return undefined;
    }

    if (matchingIndexes.length > 1) {
      throw new Error(`Version "${version}" is ambiguous because it appears more than once in a workspace changelog.`);
    }

    const startIndex: Cli_Utility_Changelog_Runner_FormatNotesSection_StartIndex = matchingIndexes[0] ?? 0;
    let endIndex: Cli_Utility_Changelog_Runner_FormatNotesSection_EndIndex = lines.length;

    for (let i: Cli_Utility_Changelog_Runner_FormatNotesSection_I = startIndex + 1; i < lines.length; i += 1) {
      if (Runner.parseChangelogHeading(lines[i] ?? '') !== undefined) {
        endIndex = i;

        break;
      }
    }

    const sectionLines: Cli_Utility_Changelog_Runner_FormatNotesSection_SectionLines = lines.slice(startIndex + 1, endIndex);
    const blocks: Cli_Utility_Changelog_Runner_FormatNotesSection_Blocks = [];
    let currentHeading: Cli_Utility_Changelog_Runner_FormatNotesSection_CurrentHeading = undefined;
    let currentLines: Cli_Utility_Changelog_Runner_FormatNotesSection_CurrentLines = [];

    for (const line of sectionLines) {
      if (line.startsWith('### ') === true) {
        if (currentHeading !== undefined) {
          const previousBlock: Cli_Utility_Changelog_Runner_FormatNotesSection_PreviousBlock = Runner.formatNotesBlock(currentHeading, currentLines);

          if (previousBlock !== undefined) {
            blocks.push(previousBlock);
          }
        }

        currentHeading = line;
        currentLines = [];

        continue;
      }

      if (currentHeading !== undefined) {
        currentLines.push(line);
      }
    }

    if (currentHeading !== undefined) {
      const finalBlock: Cli_Utility_Changelog_Runner_FormatNotesSection_FinalBlock = Runner.formatNotesBlock(currentHeading, currentLines);

      if (finalBlock !== undefined) {
        blocks.push(finalBlock);
      }
    }

    return (blocks.length > 0) ? blocks.join('\n\n') : undefined;
  }

  /**
   * CLI - Utility - Changelog - Get Notes Versions.
   *
   * Collects numeric release versions from one changelog.
   * The caller compares them repository-wide to select the default.
   *
   * @param {Cli_Utility_Changelog_Runner_GetNotesVersions_Content} content - Content.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_GetNotesVersions_Returns}
   *
   * @since 0.50.0
   */
  private static getNotesVersions(content: Cli_Utility_Changelog_Runner_GetNotesVersions_Content): Cli_Utility_Changelog_Runner_GetNotesVersions_Returns {
    const lines: Cli_Utility_Changelog_Runner_GetNotesVersions_Lines = content.split('\n');
    const versions: Cli_Utility_Changelog_Runner_GetNotesVersions_Versions = [];

    for (const line of lines) {
      const section: Cli_Utility_Changelog_Runner_GetNotesVersions_Section = Runner.parseChangelogHeading(line);

      if (section !== undefined && Number.isNaN(Number.parseInt(section['version'], 10)) === false) {
        versions.push(section['version']);
      }
    }

    return versions;
  }

  /**
   * CLI - Utility - Changelog - Parse Changelog.
   *
   * Reads Nova's generated package heading and ordered release sections.
   * Fold mode rejects unsupported prose instead of silently discarding it.
   *
   * @param {Cli_Utility_Changelog_Runner_ParseChangelog_Content} content - Content.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_ParseChangelog_Returns}
   *
   * @since 0.39.0
   */
  private static parseChangelog(content: Cli_Utility_Changelog_Runner_ParseChangelog_Content): Cli_Utility_Changelog_Runner_ParseChangelog_Returns {
    const lines: Cli_Utility_Changelog_Runner_ParseChangelog_Lines = content.trimEnd().split('\n');
    const packageHeading: Cli_Utility_Changelog_Runner_ParseChangelog_PackageHeading = lines[0];

    if (
      packageHeading === undefined
      || packageHeading.startsWith('# ') === false
      || packageHeading.startsWith('## ') === true
    ) {
      throw new Error('CHANGELOG.md must begin with one package heading.');
    }

    const sections: Cli_Utility_Changelog_Runner_ParseChangelog_Sections = [];
    let currentSection: Cli_Utility_Changelog_Runner_ParseChangelog_CurrentSection = undefined;
    let currentCategory: Cli_Utility_Changelog_Runner_ParseChangelog_CurrentCategory = undefined;

    for (const line of lines.slice(1)) {
      const parsedSection: Cli_Utility_Changelog_Runner_ParseChangelog_ParsedSection = Runner.parseChangelogHeading(line);

      if (parsedSection !== undefined) {
        sections.push(parsedSection);

        currentSection = parsedSection;
        currentCategory = undefined;

        continue;
      }

      if (line.startsWith('### ') === true) {
        if (currentSection === undefined) {
          throw new Error(`Category heading "${line}" appears before a version section.`);
        }

        const categoryValue: Cli_Utility_Changelog_Runner_ParseChangelog_CategoryValue = line.slice(4).toLowerCase();
        const category: Cli_Utility_Changelog_Runner_ParseChangelog_Category = libItemChangelogValidCategories.find((libItemChangelogValidCategory) => libItemChangelogValidCategory === categoryValue);

        if (category === undefined) {
          throw new Error(`Unsupported changelog category heading "${line}".`);
        }

        if (currentSection['categories'].has(category) === true) {
          throw new Error(`Category "${category}" appears more than once in version "${currentSection['version']}".`);
        }

        currentSection['categories'].set(category, []);
        currentCategory = category;

        continue;
      }

      if (line.startsWith('- ') === true) {
        if (currentSection === undefined) {
          throw new Error(`Changelog bullet "${line}" appears before a version section.`);
        }

        const message: Cli_Utility_Changelog_Runner_ParseChangelog_Message = line.slice(2);

        if (message === '') {
          throw new Error(`Version "${currentSection['version']}" contains an empty changelog bullet.`);
        }

        if (currentCategory === undefined) {
          currentSection['uncategorized'].push(message);

          continue;
        }

        const messages: Cli_Utility_Changelog_Runner_ParseChangelog_Messages = currentSection['categories'].get(currentCategory) ?? [];

        messages.push(message);

        currentSection['categories'].set(currentCategory, messages);

        continue;
      }

      if (line === '' || line === 'No changes.') {
        continue;
      }

      throw new Error(`Unsupported changelog content "${line}". Fold only edits Nova-formatted sections.`);
    }

    return {
      packageHeading,
      sections,
    };
  }

  /**
   * CLI - Utility - Changelog - Parse Changelog Heading.
   *
   * Parses the version and optional native build from one H2 release heading.
   * Fold and notes mode share this boundary so they interpret headings identically.
   *
   * @param {Cli_Utility_Changelog_Runner_ParseChangelogHeading_Line} line - Line.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_ParseChangelogHeading_Returns}
   *
   * @since 0.50.0
   */
  private static parseChangelogHeading(line: Cli_Utility_Changelog_Runner_ParseChangelogHeading_Line): Cli_Utility_Changelog_Runner_ParseChangelogHeading_Returns {
    if (line.startsWith('## ') === false) {
      return undefined;
    }

    const headerBody: Cli_Utility_Changelog_Runner_ParseChangelogHeading_HeaderBody = line.slice(3);
    const versionSeparatorIndex: Cli_Utility_Changelog_Runner_ParseChangelogHeading_VersionSeparatorIndex = headerBody.indexOf(' ');
    const version: Cli_Utility_Changelog_Runner_ParseChangelogHeading_Version = (versionSeparatorIndex === -1) ? headerBody : headerBody.slice(0, versionSeparatorIndex);

    if (version === '') {
      throw new Error(`Invalid changelog section heading "${line}".`);
    }

    const section: Cli_Utility_Changelog_Runner_ParseChangelogHeading_Section = {
      header: line,
      version,
      categories: new Map(),
      uncategorized: [],
    };
    const buildPrefix: Cli_Utility_Changelog_Runner_ParseChangelogHeading_BuildPrefix = `${version} (`;

    if (headerBody.startsWith(buildPrefix) === true) {
      const buildEndIndex: Cli_Utility_Changelog_Runner_ParseChangelogHeading_BuildEndIndex = headerBody.indexOf(')', buildPrefix.length);

      if (buildEndIndex === -1) {
        throw new Error(`Invalid native build in changelog heading "${line}".`);
      }

      const buildValue: Cli_Utility_Changelog_Runner_ParseChangelogHeading_BuildValue = headerBody.slice(buildPrefix.length, buildEndIndex);
      const parsedBuild: Cli_Utility_Changelog_Runner_ParseChangelogHeading_ParsedBuild = Number(buildValue);

      if (Number.isSafeInteger(parsedBuild) === false) {
        throw new Error(`Invalid native build "${buildValue}" in changelog heading "${line}".`);
      }

      Reflect.set(section, 'build', parsedBuild);
    }

    return section;
  }

  /**
   * CLI - Utility - Changelog - Render Changelog.
   *
   * Reassembles a package changelog from canonical formatted sections.
   * The renderer keeps one blank line between every generated block.
   *
   * @param {Cli_Utility_Changelog_Runner_RenderChangelog_Document} document - Document.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_RenderChangelog_Returns}
   *
   * @since 0.39.0
   */
  private static renderChangelog(document: Cli_Utility_Changelog_Runner_RenderChangelog_Document): Cli_Utility_Changelog_Runner_RenderChangelog_Returns {
    const sectionContents: Cli_Utility_Changelog_Runner_RenderChangelog_SectionContents = document['sections'].map((section) => Runner.formatChangelogSection(section));
    const parts: Cli_Utility_Changelog_Runner_RenderChangelog_Parts = [
      document['packageHeading'],
      '',
      sectionContents.join('\n\n'),
      '',
    ];

    return parts.join('\n');
  }

  /**
   * CLI - Utility - Changelog - Generate File Name.
   *
   * Produces a random three-word slug from the adjectives, nouns, and verbs word lists.
   * Used as the entry file name in .changelog/.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_GenerateFileName_Returns}
   *
   * @since 0.13.0
   */
  private static generateFileName(): Cli_Utility_Changelog_Runner_GenerateFileName_Returns {
    const adjective: Cli_Utility_Changelog_Runner_GenerateFileName_Adjective = libItemChangelogAdjectives[Math.floor(Math.random() * libItemChangelogAdjectives.length)];
    const noun: Cli_Utility_Changelog_Runner_GenerateFileName_Noun = libItemChangelogNouns[Math.floor(Math.random() * libItemChangelogNouns.length)];
    const verb: Cli_Utility_Changelog_Runner_GenerateFileName_Verb = libItemChangelogVerbs[Math.floor(Math.random() * libItemChangelogVerbs.length)];

    return `${adjective}-${noun}-${verb}`;
  }

  /**
   * CLI - Utility - Changelog - Validate Message.
   *
   * Rejects empty descriptions and ones that don't start with a capital letter.
   * Also rejects a first word that repeats the category, like "Update" under updated.
   * Returns true when the value is acceptable, otherwise an error string.
   *
   * @param {Cli_Utility_Changelog_Runner_ValidateMessage_MessageValue} messageValue - Message value.
   * @param {Cli_Utility_Changelog_Runner_ValidateMessage_Category}     category     - Category.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_ValidateMessage_Returns}
   *
   * @since 0.13.0
   */
  private static validateMessage(messageValue: Cli_Utility_Changelog_Runner_ValidateMessage_MessageValue, category: Cli_Utility_Changelog_Runner_ValidateMessage_Category): Cli_Utility_Changelog_Runner_ValidateMessage_Returns {
    if (typeof messageValue !== 'string' || messageValue.trim() === '') {
      return 'Enter a description.';
    }

    if (LIB_REGEX_PATTERN_CHANGELOG_CAPITAL_START.test(messageValue.trim()) === false) {
      return 'Start the entry with a capital letter.';
    }

    if (category === undefined) {
      return true;
    }

    const firstWordMatch: Cli_Utility_Changelog_Runner_ValidateMessage_FirstWordMatch = messageValue.trim().match(LIB_REGEX_PATTERN_CHANGELOG_FIRST_WORD);
    const firstWord: Cli_Utility_Changelog_Runner_ValidateMessage_FirstWord = (firstWordMatch !== null) ? (firstWordMatch[1] ?? '') : '';

    if (libItemChangelogCategoryOpeningWords[category].includes(firstWord.toLowerCase()) === true) {
      return `Entries under "${category}" can't start with "${firstWord}", because the heading already says it. Start with what changed instead.`;
    }

    return true;
  }

  /**
   * CLI - Utility - Changelog - Validate Version.
   *
   * Validates a package version against the configured strategy before Nova
   * calculates or applies a release.
   *
   * @param {Cli_Utility_Changelog_Runner_ValidateVersion_CurrentVersion}  currentVersion  - Current version.
   * @param {Cli_Utility_Changelog_Runner_ValidateVersion_VersionStrategy} versionStrategy - Version strategy.
   * @param {Cli_Utility_Changelog_Runner_ValidateVersion_PackageJsonPath} packageJsonPath - Package json path.
   *
   * @private
   *
   * @returns {Cli_Utility_Changelog_Runner_ValidateVersion_Returns}
   *
   * @since 0.26.0
   */
  private static validateVersion(currentVersion: Cli_Utility_Changelog_Runner_ValidateVersion_CurrentVersion, versionStrategy: Cli_Utility_Changelog_Runner_ValidateVersion_VersionStrategy, packageJsonPath: Cli_Utility_Changelog_Runner_ValidateVersion_PackageJsonPath): Cli_Utility_Changelog_Runner_ValidateVersion_Returns {
    LibVersionContract.validate(currentVersion, 'trackable', versionStrategy, packageJsonPath);

    return;
  }
}
