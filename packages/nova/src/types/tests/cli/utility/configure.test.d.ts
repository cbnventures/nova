import type { Choice, PromptObject } from 'prompts';

import type { vi } from 'vitest';

import type {
  Cli_Utility_Configure_Runner_CheckPath_CurrentDirectory,
  Cli_Utility_Configure_Runner_CheckPath_Returns,
  Cli_Utility_Configure_Runner_FindPlainSampleLeftovers_Config,
  Cli_Utility_Configure_Runner_FindPlainSampleLeftovers_Returns,
  Cli_Utility_Configure_Runner_PromptAgents_Config,
  Cli_Utility_Configure_Runner_PromptAgents_Returns,
  Cli_Utility_Configure_Runner_PromptAttributeFiles_Config,
  Cli_Utility_Configure_Runner_PromptAttributeFiles_Returns,
  Cli_Utility_Configure_Runner_PromptDockerHub_Config,
  Cli_Utility_Configure_Runner_PromptDockerHub_Returns,
  Cli_Utility_Configure_Runner_PromptEmails_Config,
  Cli_Utility_Configure_Runner_PromptEmails_Returns,
  Cli_Utility_Configure_Runner_PromptEntities_Config,
  Cli_Utility_Configure_Runner_PromptEntities_Returns,
  Cli_Utility_Configure_Runner_PromptEnvironment_Config,
  Cli_Utility_Configure_Runner_PromptEnvironment_Returns,
  Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Config,
  Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Mutate,
  Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Returns,
  Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Existing,
  Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_IsWorkspace,
  Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Returns,
  Cli_Utility_Configure_Runner_PromptFlow_Config,
  Cli_Utility_Configure_Runner_PromptFlow_Returns,
  Cli_Utility_Configure_Runner_PromptGithub_Config,
  Cli_Utility_Configure_Runner_PromptGithub_Returns,
  Cli_Utility_Configure_Runner_PromptGithubActions_Config,
  Cli_Utility_Configure_Runner_PromptGithubActions_Returns,
  Cli_Utility_Configure_Runner_PromptGithubLabels_Config,
  Cli_Utility_Configure_Runner_PromptGithubLabels_Returns,
  Cli_Utility_Configure_Runner_PromptGithubPolicies_Config,
  Cli_Utility_Configure_Runner_PromptGithubPolicies_Returns,
  Cli_Utility_Configure_Runner_PromptGithubRulesets_Config,
  Cli_Utility_Configure_Runner_PromptGithubRulesets_Returns,
  Cli_Utility_Configure_Runner_PromptGithubSecurity_Config,
  Cli_Utility_Configure_Runner_PromptGithubSecurity_Returns,
  Cli_Utility_Configure_Runner_PromptGitignore_Config,
  Cli_Utility_Configure_Runner_PromptGitignore_Returns,
  Cli_Utility_Configure_Runner_PromptGitignore_TargetPath,
  Cli_Utility_Configure_Runner_PromptIgnoreFiles_Config,
  Cli_Utility_Configure_Runner_PromptIgnoreFiles_Returns,
  Cli_Utility_Configure_Runner_PromptProject_Config,
  Cli_Utility_Configure_Runner_PromptProject_Returns,
  Cli_Utility_Configure_Runner_PromptReadMe_Config,
  Cli_Utility_Configure_Runner_PromptReadMe_Returns,
  Cli_Utility_Configure_Runner_PromptRecipes_Config,
  Cli_Utility_Configure_Runner_PromptRecipes_Returns,
  Cli_Utility_Configure_Runner_PromptSettings_Config,
  Cli_Utility_Configure_Runner_PromptSettings_Returns,
  Cli_Utility_Configure_Runner_PromptUrls_Config,
  Cli_Utility_Configure_Runner_PromptUrls_Returns,
  Cli_Utility_Configure_Runner_PromptWorkflows_Config,
  Cli_Utility_Configure_Runner_PromptWorkflows_Returns,
  Cli_Utility_Configure_Runner_PromptWorkflowsForm_Returns,
  Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options,
  Cli_Utility_Configure_Runner_PromptWorkspacesForm_Returns,
  Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply,
  Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply_PackageJsonRecipes,
  Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply_Workspace,
  Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsBack,
  Cli_Utility_Configure_Runner_ReadLocalFilledKeys_Config,
  Cli_Utility_Configure_Runner_ReadLocalFilledKeys_Returns,
} from '../../../cli/utility/configure.d.ts';
import type {
  Shared_BlueprintConfig_Workflows,
  Shared_BlueprintConfigWorkflow,
  Shared_NovaConfig,
  Shared_NovaConfig_Github,
  Shared_NovaConfig_Recipes,
  Shared_NovaConfig_Recipes_PackageJsonWorkspace,
  Shared_NovaConfig_Settings,
  Shared_NovaConfig_Workspaces,
  Shared_NovaConfigEnvironmentProject,
  Shared_NovaConfigEnvironmentValue,
  Shared_NovaConfigEnvironmentWorkspace,
} from '../../../shared.d.ts';
import type { Toolkit_Logger_Runner_Customize_Returns } from '../../../toolkit/logger.d.ts';

/**
 * Tests - CLI - Utility - Configure - Config Field Coverage.
 *
 * Converts the complete config contract into a required editor map. Arrays use
 * "$item", while string-keyed records use "$entry" as the representative
 * value shape. Adding a config field therefore breaks the test type-check until
 * the field is assigned to its configure editor.
 *
 * @since 0.32.0
 */
export type Tests_Cli_Utility_Configure_ConfigFieldCoverage_UnionToIntersection<Value> = (
  Value extends unknown ? (input: Value) => void : never
) extends ((input: infer Intersection) => void) ? Intersection : never;

export type Tests_Cli_Utility_Configure_ConfigFieldCoverage_Object<Value> = Extract<NonNullable<Value>, object>;

export type Tests_Cli_Utility_Configure_ConfigFieldCoverage_Intersection<Value> = Tests_Cli_Utility_Configure_ConfigFieldCoverage_UnionToIntersection<Tests_Cli_Utility_Configure_ConfigFieldCoverage_Object<Value>>;

export type Tests_Cli_Utility_Configure_ConfigFieldCoverage_Value<Value, Key extends PropertyKey> = Key extends keyof Tests_Cli_Utility_Configure_ConfigFieldCoverage_Intersection<Value> ? Tests_Cli_Utility_Configure_ConfigFieldCoverage_Intersection<Value>[Key] : never;

export type Tests_Cli_Utility_Configure_ConfigFieldCoverage_Editor =
  'promptAgents'
  | 'promptArtifacts'
  | 'promptAttributeFiles'
  | 'promptDockerHub'
  | 'promptEmails'
  | 'promptEntities'
  | 'promptEnvironment'
  | 'promptEnvironmentProject'
  | 'promptEnvironmentValueForm'
  | 'promptEnvironmentWorkflow'
  | 'promptEnvironmentWorkspace'
  | 'promptGithub'
  | 'promptGithubActions'
  | 'promptGithubLabels'
  | 'promptGithubPolicies'
  | 'promptGithubRulesets'
  | 'promptGithubSecurity'
  | 'promptGitignore'
  | 'promptIgnoreFileBundles'
  | 'promptMiscellaneousRecipes'
  | 'promptProject'
  | 'promptReadMe'
  | 'promptRecipeEntries'
  | 'promptSettings'
  | 'promptUrls'
  | 'promptWorkflowsForm'
  | 'promptWorkspacesForm';

export type Tests_Cli_Utility_Configure_BuildConfigFieldCoverage<Value> = [NonNullable<Value>] extends [readonly (infer Item)[]]
  ? {
      $item: Tests_Cli_Utility_Configure_BuildConfigFieldCoverage<Item>;
    }
  : [Tests_Cli_Utility_Configure_ConfigFieldCoverage_Object<Value>] extends [never]
      ? Tests_Cli_Utility_Configure_ConfigFieldCoverage_Editor
      : {
          [Key in keyof Required<Tests_Cli_Utility_Configure_ConfigFieldCoverage_Intersection<Value>>]: Tests_Cli_Utility_Configure_BuildConfigFieldCoverage<Tests_Cli_Utility_Configure_ConfigFieldCoverage_Value<Value, Key>>;
        };

export type Tests_Cli_Utility_Configure_ConfigFieldCoverage = Tests_Cli_Utility_Configure_BuildConfigFieldCoverage<Shared_NovaConfig>;

/**
 * Tests - CLI - Utility - Configure - Is Artifact Record Input.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsArtifactRecordInput_AcceptsBlankInputAndArtifactsWithBuildCommandsAndProjectRelativeSources_Result = (true | string)[];

export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsArtifactRecordInput_ExplainsWhichPartOfAnArtifactIsWrong_Result = (true | string)[];

/**
 * Tests - CLI - Utility - Configure - Is Boolean Record Input.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsBooleanRecordInput_AcceptsBlankInputAndObjectsOfTrueOrFalseValues_Result = (true | string)[];

export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsBooleanRecordInput_RejectsOtherShapesAndBrokenJson_Result = (true | string)[];

/**
 * Tests - CLI - Utility - Configure - Is Environment Prefix Input.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsEnvironmentPrefixInput_AcceptsValidShapes_Results = (true | string)[];

export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsEnvironmentPrefixInput_RejectsInvalidShapes_Results = (true | string)[];

/**
 * Tests - CLI - Utility - Configure - Is Ignore File Path Input.
 *
 * @since 0.34.0
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsIgnoreFilePathInput_AcceptsRootDockerAndNestedGitOrAssetPaths_Results = (true | string)[];

export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsIgnoreFilePathInput_RejectsAWorkspaceLocalDockerignore_Result = true | string;

/**
 * Tests - CLI - Utility - Configure - Is Non Empty Literal Input - Returns The Error Message For An Empty String.
 *
 * @since 0.18.0
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsNonEmptyLiteralInput_ReturnsTheErrorMessageForAnEmptyString_Result = true | string;

/**
 * Tests - CLI - Utility - Configure - Is Non Empty Literal Input - Returns The Error Message For Non String Input.
 *
 * @since 0.18.0
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsNonEmptyLiteralInput_ReturnsTheErrorMessageForNonStringInput_Result = true | string;

/**
 * Tests - CLI - Utility - Configure - Is Non Empty Literal Input - Returns The Error Message For Whitespace Only Input.
 *
 * @since 0.18.0
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsNonEmptyLiteralInput_ReturnsTheErrorMessageForWhitespaceOnlyInput_Result = true | string;

/**
 * Tests - CLI - Utility - Configure - Is Non Empty Literal Input - Returns True For A Non Empty String.
 *
 * @since 0.18.0
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsNonEmptyLiteralInput_ReturnsTrueForANonEmptyString_Result = true | string;

/**
 * Tests - CLI - Utility - Configure - Is Optional Nonnegative Integer Input.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsOptionalNonnegativeIntegerInput_AcceptsBlankInputAndWholeNumbersFromZeroUp_Result = (true | string)[];

export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsOptionalNonnegativeIntegerInput_RejectsNegativesFractionsAndText_Result = (true | string)[];

/**
 * Tests - CLI - Utility - Configure - Is Optional Workflow Timeout Input - Accepts Blank Input And Whole Numbers From 1 Through 360.
 *
 * @since 0.33.0
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsOptionalWorkflowTimeoutInput_AcceptsBlankInputAndWholeNumbersFrom1Through360_Result = (true | string)[];

/**
 * Tests - CLI - Utility - Configure - Is Optional Workflow Timeout Input - Rejects Values Outside The Supported GitHub Range.
 *
 * @since 0.33.0
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsOptionalWorkflowTimeoutInput_RejectsValuesOutsideTheSupportedGitHubRange_Result = (true | string)[];

/**
 * Tests - CLI - Utility - Configure - Is Positive Integer Record Input.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsPositiveIntegerRecordInput_AcceptsBlankInputAndScriptLimitsAboveZero_Result = (true | string)[];

export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsPositiveIntegerRecordInput_RejectsEmptyScriptNamesAndLimitsThatAreNotWholeNumbersAboveZero_Result = (true | string)[];

/**
 * Tests - CLI - Utility - Configure - Is Read Me Profile Input.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsReadMeProfileInput_AcceptsBlankInputAndAValidProfileObject_Result = (true | string)[];

export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsReadMeProfileInput_RejectsAnythingThatIsNotAValidProfileObject_Result = (true | string)[];

/**
 * Tests - CLI - Utility - Configure - Is String Array Input.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsStringArrayInput_AcceptsBlankInputAndArraysOfStrings_Result = (true | string)[];

export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsStringArrayInput_RejectsOtherShapesAndBrokenJson_Result = (true | string)[];

/**
 * Tests - CLI - Utility - Configure - Is String Record Input.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsStringRecordInput_AcceptsBlankInputAndObjectsOfStringValues_Result = (true | string)[];

export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsStringRecordInput_RejectsOtherShapesAndBrokenJson_Result = (true | string)[];

export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsWorkflowStepTimeoutInput_AcceptsSupportedKindsAndTimeouts_Result = (true | string)[];

export type Tests_Cli_Utility_Configure_CliUtilityConfigureIsWorkflowStepTimeoutInput_RejectsUnknownKindsAndInvalidTimeouts_Result = (true | string)[];

/**
 * Tests - CLI - Utility - Configure - Run.
 *
 * @since 0.14.0
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureRun_OriginalCwd = string;

export type Tests_Cli_Utility_Configure_CliUtilityConfigureRun_TemporaryDirectory = string;

export type Tests_Cli_Utility_Configure_CliUtilityConfigureRun_TemporaryPrefix = string;

export type Tests_Cli_Utility_Configure_CliUtilityConfigureRun_SandboxRoot = string;

/**
 * Tests - CLI - Utility - Configure - Run - Sets Exit Code When Not At Project Root.
 *
 * @since 0.14.0
 */
export type Tests_Cli_Utility_Configure_CliUtilityConfigureRun_SetsExitCodeWhenNotAtProjectRoot_ProjectDirectory = string;

/**
 * Tests - CLI - Utility - Configure - Find Plain Sample Leftovers - Flags A Plain Env Sample Only While Profiles Are Enabled.
 *
 * @since 0.42.0
 */
export type Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_SandboxRoot = string;

export type Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_SiteDirectory = string;

export type Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_WorkerDirectory = string;

export type Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_ProfilesConfig = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_PlainConfig = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_CwdSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_FindPlainSampleLeftovers = (config: Cli_Utility_Configure_Runner_FindPlainSampleLeftovers_Config) => Cli_Utility_Configure_Runner_FindPlainSampleLeftovers_Returns;

export type Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_ProfilesLeftovers = string[];

export type Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_PlainLeftovers = string[];

/**
 * Tests - CLI - Utility - Configure - Prompt Agents - Presents All Supported AI Tool Choices And Saves Selection In Canonical Order.
 *
 * @since 0.67.0
 */
export type Tests_Cli_Utility_Configure_PromptAgents_PresentsAllSupportedAiToolChoicesAndSavesSelectionInCanonicalOrder_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptAgents_PresentsAllSupportedAiToolChoicesAndSavesSelectionInCanonicalOrder_PromptAgents = (config: Cli_Utility_Configure_Runner_PromptAgents_Config) => Cli_Utility_Configure_Runner_PromptAgents_Returns;

export type Tests_Cli_Utility_Configure_PromptAgents_PresentsAllSupportedAiToolChoicesAndSavesSelectionInCanonicalOrder_Result = Awaited<Cli_Utility_Configure_Runner_PromptAgents_Returns>;

export type Tests_Cli_Utility_Configure_PromptAgents_PresentsAllSupportedAiToolChoicesAndSavesSelectionInCanonicalOrder_LastCall = unknown[] | undefined;

export type Tests_Cli_Utility_Configure_PromptAgents_PresentsAllSupportedAiToolChoicesAndSavesSelectionInCanonicalOrder_PromptCall_Choices = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptAgents_PresentsAllSupportedAiToolChoicesAndSavesSelectionInCanonicalOrder_PromptCall = {
  choices: Tests_Cli_Utility_Configure_PromptAgents_PresentsAllSupportedAiToolChoicesAndSavesSelectionInCanonicalOrder_PromptCall_Choices;
};

export type Tests_Cli_Utility_Configure_PromptAgents_PresentsAllSupportedAiToolChoicesAndSavesSelectionInCanonicalOrder_Choices = Record<string, unknown>[];

/**
 * Tests - CLI - Utility - Configure - Prompt Agents - Removes The Optional Field When No Tools Are Selected.
 *
 * @since 0.32.0
 */
export type Tests_Cli_Utility_Configure_PromptAgents_RemovesTheOptionalFieldWhenNoToolsAreSelected_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptAgents_RemovesTheOptionalFieldWhenNoToolsAreSelected_PromptAgents = (config: Cli_Utility_Configure_Runner_PromptAgents_Config) => Cli_Utility_Configure_Runner_PromptAgents_Returns;

export type Tests_Cli_Utility_Configure_PromptAgents_RemovesTheOptionalFieldWhenNoToolsAreSelected_Result = Awaited<Cli_Utility_Configure_Runner_PromptAgents_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Attribute Files - Adds An Entry And Refuses A Conflicting Pattern.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_PromptAttributeFiles = (config: Cli_Utility_Configure_Runner_PromptAttributeFiles_Config) => Cli_Utility_Configure_Runner_PromptAttributeFiles_Returns;

export type Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_Result = Awaited<Cli_Utility_Configure_Runner_PromptAttributeFiles_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Docker Hub - Cancels The Section When More Than Three Categories Are Chosen.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptDockerHub_CancelsTheSectionWhenMoreThanThreeCategoriesAreChosen_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptDockerHub_CancelsTheSectionWhenMoreThanThreeCategoriesAreChosen_PromptDockerHub = (config: Cli_Utility_Configure_Runner_PromptDockerHub_Config) => Cli_Utility_Configure_Runner_PromptDockerHub_Returns;

export type Tests_Cli_Utility_Configure_PromptDockerHub_CancelsTheSectionWhenMoreThanThreeCategoriesAreChosen_Result = Awaited<Cli_Utility_Configure_Runner_PromptDockerHub_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Docker Hub - Cancels The Section When The Docker Hub Categories Cannot Be Loaded.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptDockerHub_CancelsTheSectionWhenTheDockerHubCategoriesCannotBeLoaded_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptDockerHub_CancelsTheSectionWhenTheDockerHubCategoriesCannotBeLoaded_PromptDockerHub = (config: Cli_Utility_Configure_Runner_PromptDockerHub_Config) => Cli_Utility_Configure_Runner_PromptDockerHub_Returns;

export type Tests_Cli_Utility_Configure_PromptDockerHub_CancelsTheSectionWhenTheDockerHubCategoriesCannotBeLoaded_Result = Awaited<Cli_Utility_Configure_Runner_PromptDockerHub_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Docker Hub - Configures Repository Settings And Recipes.
 *
 * @since 0.40.0
 */
export type Tests_Cli_Utility_Configure_PromptDockerHub_ConfiguresRepositorySettingsAndRecipes_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptDockerHub_ConfiguresRepositorySettingsAndRecipes_PromptDockerHub = (config: Cli_Utility_Configure_Runner_PromptDockerHub_Config) => Cli_Utility_Configure_Runner_PromptDockerHub_Returns;

export type Tests_Cli_Utility_Configure_PromptDockerHub_ConfiguresRepositorySettingsAndRecipes_Result = Awaited<Cli_Utility_Configure_Runner_PromptDockerHub_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Docker Hub - Leaves The Settings Untouched When The Tag Rules Or Recipe Step Is Cancelled.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptDockerHub_LeavesTheSettingsUntouchedWhenTheTagRulesOrRecipeStepIsCancelled_PromptDockerHub = (config: Cli_Utility_Configure_Runner_PromptDockerHub_Config) => Cli_Utility_Configure_Runner_PromptDockerHub_Returns;

export type Tests_Cli_Utility_Configure_PromptDockerHub_LeavesTheSettingsUntouchedWhenTheTagRulesOrRecipeStepIsCancelled_Basics = Record<string, unknown>;

export type Tests_Cli_Utility_Configure_PromptDockerHub_LeavesTheSettingsUntouchedWhenTheTagRulesOrRecipeStepIsCancelled_RulesCancelledConfig = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptDockerHub_LeavesTheSettingsUntouchedWhenTheTagRulesOrRecipeStepIsCancelled_RecipesCancelledConfig = Shared_NovaConfig;

/**
 * Tests - CLI - Utility - Configure - Prompt Docker Hub - Requires Plain Lowercase Names For The Namespace And Repository.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptDockerHub_RequiresPlainLowercaseNamesForTheNamespaceAndRepository_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptDockerHub_RequiresPlainLowercaseNamesForTheNamespaceAndRepository_PromptDockerHub = (config: Cli_Utility_Configure_Runner_PromptDockerHub_Config) => Cli_Utility_Configure_Runner_PromptDockerHub_Returns;

export type Tests_Cli_Utility_Configure_PromptDockerHub_RequiresPlainLowercaseNamesForTheNamespaceAndRepository_ValidateNamespace = (value: unknown) => unknown | Promise<unknown>;

/**
 * Tests - CLI - Utility - Configure - Prompt Docker Hub - Starts From The Saved Settings And Leaves Skipped Fields Out.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptDockerHub_StartsFromTheSavedSettingsAndLeavesSkippedFieldsOut_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptDockerHub_StartsFromTheSavedSettingsAndLeavesSkippedFieldsOut_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptDockerHub_StartsFromTheSavedSettingsAndLeavesSkippedFieldsOut_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptDockerHub_StartsFromTheSavedSettingsAndLeavesSkippedFieldsOut_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptDockerHub_StartsFromTheSavedSettingsAndLeavesSkippedFieldsOut_PromptDockerHub = (config: Cli_Utility_Configure_Runner_PromptDockerHub_Config) => Cli_Utility_Configure_Runner_PromptDockerHub_Returns;

export type Tests_Cli_Utility_Configure_PromptDockerHub_StartsFromTheSavedSettingsAndLeavesSkippedFieldsOut_Result = Awaited<Cli_Utility_Configure_Runner_PromptDockerHub_Returns>;

export type Tests_Cli_Utility_Configure_PromptDockerHub_StartsFromTheSavedSettingsAndLeavesSkippedFieldsOut_Initials = Record<string, PromptObject['initial']>;

export type Tests_Cli_Utility_Configure_PromptDockerHub_StartsFromTheSavedSettingsAndLeavesSkippedFieldsOut_CategoryChoices = Choice[];

/**
 * Tests - CLI - Utility - Configure - Prompt Email References - Rejects An Address That Is Not An Email.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptEmailReferences_RejectsAnAddressThatIsNotAnEmail_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptEmailReferences_RejectsAnAddressThatIsNotAnEmail_PromptEmails = (config: Cli_Utility_Configure_Runner_PromptEmails_Config) => Cli_Utility_Configure_Runner_PromptEmails_Returns;

export type Tests_Cli_Utility_Configure_PromptEmailReferences_RejectsAnAddressThatIsNotAnEmail_Result = Awaited<Cli_Utility_Configure_Runner_PromptEmails_Returns>;

export type Tests_Cli_Utility_Configure_PromptEmailReferences_RejectsAnAddressThatIsNotAnEmail_Validate = (value: unknown) => unknown | Promise<unknown>;

/**
 * Tests - CLI - Utility - Configure - Prompt Email References - Removes The Emails Section When The Email Is Cleared.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptEmailReferences_RemovesTheEmailsSectionWhenTheEmailIsCleared_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptEmailReferences_RemovesTheEmailsSectionWhenTheEmailIsCleared_PromptEmails = (config: Cli_Utility_Configure_Runner_PromptEmails_Config) => Cli_Utility_Configure_Runner_PromptEmails_Returns;

/**
 * Tests - CLI - Utility - Configure - Prompt Email References - Saves A Trimmed Issue Tracker Email.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptEmailReferences_SavesATrimmedIssueTrackerEmail_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptEmailReferences_SavesATrimmedIssueTrackerEmail_PromptEmails = (config: Cli_Utility_Configure_Runner_PromptEmails_Config) => Cli_Utility_Configure_Runner_PromptEmails_Returns;

export type Tests_Cli_Utility_Configure_PromptEmailReferences_SavesATrimmedIssueTrackerEmail_Result = Awaited<Cli_Utility_Configure_Runner_PromptEmails_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Entities - Adds Edits And Removes Entities Through The Menu.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptEntities_AddsEditsAndRemovesEntitiesThroughTheMenu_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptEntities_AddsEditsAndRemovesEntitiesThroughTheMenu_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptEntities_AddsEditsAndRemovesEntitiesThroughTheMenu_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptEntities_AddsEditsAndRemovesEntitiesThroughTheMenu_PromptEntities = (config: Cli_Utility_Configure_Runner_PromptEntities_Config) => Cli_Utility_Configure_Runner_PromptEntities_Returns;

export type Tests_Cli_Utility_Configure_PromptEntities_AddsEditsAndRemovesEntitiesThroughTheMenu_Result = Awaited<Cli_Utility_Configure_Runner_PromptEntities_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Entities - Does Not Create An Entity When Every Field Is Left Blank.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptEntities_DoesNotCreateAnEntityWhenEveryFieldIsLeftBlank_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptEntities_DoesNotCreateAnEntityWhenEveryFieldIsLeftBlank_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptEntities_DoesNotCreateAnEntityWhenEveryFieldIsLeftBlank_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptEntities_DoesNotCreateAnEntityWhenEveryFieldIsLeftBlank_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptEntities_DoesNotCreateAnEntityWhenEveryFieldIsLeftBlank_PromptEntities = (config: Cli_Utility_Configure_Runner_PromptEntities_Config) => Cli_Utility_Configure_Runner_PromptEntities_Returns;

export type Tests_Cli_Utility_Configure_PromptEntities_DoesNotCreateAnEntityWhenEveryFieldIsLeftBlank_Validators = Map<string, Tests_Cli_Utility_Configure_PromptEntities_DoesNotCreateAnEntityWhenEveryFieldIsLeftBlank_Validate>;

export type Tests_Cli_Utility_Configure_PromptEntities_DoesNotCreateAnEntityWhenEveryFieldIsLeftBlank_Validate = (value: unknown) => unknown | Promise<unknown>;

/**
 * Tests - CLI - Utility - Configure - Prompt Entities - Labels Unnamed Entities And Keeps Them When The Removal Is Not Confirmed.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptEntities_LabelsUnnamedEntitiesAndKeepsThemWhenTheRemovalIsNotConfirmed_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptEntities_LabelsUnnamedEntitiesAndKeepsThemWhenTheRemovalIsNotConfirmed_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptEntities_LabelsUnnamedEntitiesAndKeepsThemWhenTheRemovalIsNotConfirmed_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptEntities_LabelsUnnamedEntitiesAndKeepsThemWhenTheRemovalIsNotConfirmed_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptEntities_LabelsUnnamedEntitiesAndKeepsThemWhenTheRemovalIsNotConfirmed_PromptEntities = (config: Cli_Utility_Configure_Runner_PromptEntities_Config) => Cli_Utility_Configure_Runner_PromptEntities_Returns;

export type Tests_Cli_Utility_Configure_PromptEntities_LabelsUnnamedEntitiesAndKeepsThemWhenTheRemovalIsNotConfirmed_Result = Awaited<Cli_Utility_Configure_Runner_PromptEntities_Returns>;

export type Tests_Cli_Utility_Configure_PromptEntities_LabelsUnnamedEntitiesAndKeepsThemWhenTheRemovalIsNotConfirmed_MenuChoices = Choice[];

export type Tests_Cli_Utility_Configure_PromptEntities_LabelsUnnamedEntitiesAndKeepsThemWhenTheRemovalIsNotConfirmed_Messages = PromptObject['message'][];

/**
 * Tests - CLI - Utility - Configure - Prompt Environment Section - Adds A Global Secret Value.
 *
 * @since 0.21.0
 */
export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_PromptEnvironment = (config: Cli_Utility_Configure_Runner_PromptEnvironment_Config) => Cli_Utility_Configure_Runner_PromptEnvironment_Returns;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_GlobalVariables = Shared_NovaConfigEnvironmentValue[] | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Environment Section - Offers The Repo Root Workspace And Adds Its Namespace.
 *
 * @since 0.22.0
 */
export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_Question = PromptObject;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_PromptEnvironment = (config: Cli_Utility_Configure_Runner_PromptEnvironment_Config) => Cli_Utility_Configure_Runner_PromptEnvironment_Returns;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_RootQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_RootBlock = Shared_NovaConfigEnvironmentWorkspace | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Environment Section - Preselects The Build And Runtime Choice When Editing A List Value.
 *
 * @since 0.41.0
 */
export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_Question = PromptObject;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_PromptEnvironmentValueForm = (existing: Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Existing, isWorkspace: Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_IsWorkspace) => Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Returns;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_Result = Awaited<Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Returns>;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_ReachQuestion = PromptObject | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Environment Section - Prompts Before Removing A Value.
 *
 * @since 0.21.0
 */
export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_Question = PromptObject;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_PromptEnvironment = (config: Cli_Utility_Configure_Runner_PromptEnvironment_Config) => Cli_Utility_Configure_Runner_PromptEnvironment_Returns;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_RemoveQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_GlobalBlock = Shared_NovaConfigEnvironmentProject | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Environment Section - Rejects Adding A Value When The Namespace Has No Prefix.
 *
 * @since 0.22.0
 */
export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_CustomizedLoggerMock_Debug = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_CustomizedLoggerMock_Dev = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_CustomizedLoggerMock_Info = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_CustomizedLoggerMock_Warn = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_CustomizedLoggerMock_Error = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_CustomizedLoggerMock = {
  debug: Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_CustomizedLoggerMock_Debug;
  dev: Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_CustomizedLoggerMock_Dev;
  info: Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_CustomizedLoggerMock_Info;
  warn: Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_CustomizedLoggerMock_Warn;
  error: Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_CustomizedLoggerMock_Error;
};

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_LoggerCustomizeSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_LoggerCustomizeReturn = Toolkit_Logger_Runner_Customize_Returns;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_PromptEnvironment = (config: Cli_Utility_Configure_Runner_PromptEnvironment_Config) => Cli_Utility_Configure_Runner_PromptEnvironment_Returns;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_ErrorCalls = unknown[][];

/**
 * Tests - CLI - Utility - Configure - Prompt Environment Section - Saves An Explicit Empty Sample Value.
 *
 * @since 0.53.0
 */
export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesAnExplicitEmptySampleValue_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesAnExplicitEmptySampleValue_CapturedQuestions = unknown[];

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesAnExplicitEmptySampleValue_PromptEnvironmentValueForm = (existing: Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Existing, isWorkspace: Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_IsWorkspace) => Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Returns;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesAnExplicitEmptySampleValue_Result = Awaited<Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Environment Section - Saves Sample Only Values For A Workspace Secret.
 *
 * @since 0.53.0
 */
export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesSampleOnlyValuesForAWorkspaceSecret_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesSampleOnlyValuesForAWorkspaceSecret_PromptEnvironmentValueForm = (existing: Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Existing, isWorkspace: Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_IsWorkspace) => Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Returns;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesSampleOnlyValuesForAWorkspaceSecret_Result = Awaited<Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Environment Section - Saves The Build And Runtime Choice As A Reach List.
 *
 * @since 0.41.0
 */
export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_Question = PromptObject;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_PromptEnvironmentValueForm = (existing: Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Existing, isWorkspace: Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_IsWorkspace) => Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Returns;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_Result = Awaited<Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Returns>;

export type Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_ReachQuestion = PromptObject | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Flow - Exposes Every Top Level Config Category.
 *
 * @since 0.32.0
 */
export type Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Question = PromptObject;

export type Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Next = Record<string, unknown>;

export type Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_PromptFlow = (config: Cli_Utility_Configure_Runner_PromptFlow_Config) => Cli_Utility_Configure_Runner_PromptFlow_Returns;

export type Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Result = Awaited<Cli_Utility_Configure_Runner_PromptFlow_Returns>;

export type Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_CategoryQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_ConfiguredChoices = PromptObject['choices'];

export type Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_CategoryChoices = unknown[];

export type Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Values = unknown[];

/**
 * Tests - CLI - Utility - Configure - Prompt GitHub - Edits Every Basic GitHub Field Without Dropping Focused Sections.
 *
 * @since 0.32.0
 */
export type Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_PromptGithub = (config: Cli_Utility_Configure_Runner_PromptGithub_Config) => Cli_Utility_Configure_Runner_PromptGithub_Returns;

export type Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Result = Awaited<Cli_Utility_Configure_Runner_PromptGithub_Returns>;

export type Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Github = Shared_NovaConfig_Github | undefined;

export type Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Recipes = Shared_NovaConfig_Recipes | undefined;

export type Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_GithubRecipes = Shared_NovaConfig_Recipes['github'];

/**
 * Tests - CLI - Utility - Configure - Prompt GitHub Actions - Edits Every Actions Field.
 *
 * @since 0.32.0
 */
export type Tests_Cli_Utility_Configure_PromptGitHubActions_EditsEveryActionsField_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptGitHubActions_EditsEveryActionsField_PromptGithubActions = (config: Cli_Utility_Configure_Runner_PromptGithubActions_Config) => Cli_Utility_Configure_Runner_PromptGithubActions_Returns;

export type Tests_Cli_Utility_Configure_PromptGitHubActions_EditsEveryActionsField_Result = Awaited<Cli_Utility_Configure_Runner_PromptGithubActions_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt GitHub Labels - Adds Edits Moves And Removes Labels From An Empty List.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptGitHubLabels_AddsEditsMovesAndRemovesLabelsFromAnEmptyList_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_AddsEditsMovesAndRemovesLabelsFromAnEmptyList_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_AddsEditsMovesAndRemovesLabelsFromAnEmptyList_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_AddsEditsMovesAndRemovesLabelsFromAnEmptyList_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_AddsEditsMovesAndRemovesLabelsFromAnEmptyList_PromptGithubLabels = (config: Cli_Utility_Configure_Runner_PromptGithubLabels_Config) => Cli_Utility_Configure_Runner_PromptGithubLabels_Returns;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_AddsEditsMovesAndRemovesLabelsFromAnEmptyList_Result = Awaited<Cli_Utility_Configure_Runner_PromptGithubLabels_Returns>;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_AddsEditsMovesAndRemovesLabelsFromAnEmptyList_SecondMenuChoices = Choice[];

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_AddsEditsMovesAndRemovesLabelsFromAnEmptyList_Messages = PromptObject['message'][];

/**
 * Tests - CLI - Utility - Configure - Prompt GitHub Labels - Checks The Label Name Color And Description Before Saving.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ChecksTheLabelNameColorAndDescriptionBeforeSaving_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ChecksTheLabelNameColorAndDescriptionBeforeSaving_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ChecksTheLabelNameColorAndDescriptionBeforeSaving_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ChecksTheLabelNameColorAndDescriptionBeforeSaving_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ChecksTheLabelNameColorAndDescriptionBeforeSaving_PromptGithubLabels = (config: Cli_Utility_Configure_Runner_PromptGithubLabels_Config) => Cli_Utility_Configure_Runner_PromptGithubLabels_Returns;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ChecksTheLabelNameColorAndDescriptionBeforeSaving_NameQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ChecksTheLabelNameColorAndDescriptionBeforeSaving_ColorQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ChecksTheLabelNameColorAndDescriptionBeforeSaving_DescriptionQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ChecksTheLabelNameColorAndDescriptionBeforeSaving_ValidateName = (value: unknown) => unknown | Promise<unknown>;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ChecksTheLabelNameColorAndDescriptionBeforeSaving_ValidateColor = (value: unknown) => unknown | Promise<unknown>;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ChecksTheLabelNameColorAndDescriptionBeforeSaving_ValidateDescription = (value: unknown) => unknown | Promise<unknown>;

/**
 * Tests - CLI - Utility - Configure - Prompt GitHub Labels - Reorders Labels.
 *
 * @since 0.32.0
 */
export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_PromptGithubLabels = (config: Cli_Utility_Configure_Runner_PromptGithubLabels_Config) => Cli_Utility_Configure_Runner_PromptGithubLabels_Returns;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Result = Awaited<Cli_Utility_Configure_Runner_PromptGithubLabels_Returns>;

export type Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Github = Shared_NovaConfig_Github | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt GitHub Repository Contracts - Edits Every Policy Ruleset And Security Field.
 *
 * @since 0.32.0
 */
export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PromptGithubPolicies = (config: Cli_Utility_Configure_Runner_PromptGithubPolicies_Config) => Cli_Utility_Configure_Runner_PromptGithubPolicies_Returns;

export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PromptGithubRulesets = (config: Cli_Utility_Configure_Runner_PromptGithubRulesets_Config) => Cli_Utility_Configure_Runner_PromptGithubRulesets_Returns;

export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PromptGithubSecurity = (config: Cli_Utility_Configure_Runner_PromptGithubSecurity_Config) => Cli_Utility_Configure_Runner_PromptGithubSecurity_Returns;

export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PoliciesResult = Awaited<Cli_Utility_Configure_Runner_PromptGithubPolicies_Returns>;

export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_RulesetsResult = Awaited<Cli_Utility_Configure_Runner_PromptGithubRulesets_Returns>;

export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_SecurityResult = Awaited<Cli_Utility_Configure_Runner_PromptGithubSecurity_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt GitHub Repository Contracts - Preserves And Unsets Explicit Empty Required Status Checks.
 *
 * @since 0.33.0
 */
export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_PromptGithubRulesets = (config: Cli_Utility_Configure_Runner_PromptGithubRulesets_Config) => Cli_Utility_Configure_Runner_PromptGithubRulesets_Returns;

export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_Result = Awaited<Cli_Utility_Configure_Runner_PromptGithubRulesets_Returns>;

export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_PromptCall = readonly [PromptObject | PromptObject[], ...unknown[]] | undefined;

export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_Questions = PromptObject | PromptObject[] | undefined;

export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_ModeQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_UnsetConfig = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_UnsetResult = Awaited<Cli_Utility_Configure_Runner_PromptGithubRulesets_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Gitignore Patterns - Adds Edits And Removes Patterns While Skipping Blank Or Cancelled Answers.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptGitignorePatterns_AddsEditsAndRemovesPatternsWhileSkippingBlankOrCancelledAnswers_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptGitignorePatterns_AddsEditsAndRemovesPatternsWhileSkippingBlankOrCancelledAnswers_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptGitignorePatterns_AddsEditsAndRemovesPatternsWhileSkippingBlankOrCancelledAnswers_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptGitignorePatterns_AddsEditsAndRemovesPatternsWhileSkippingBlankOrCancelledAnswers_PromptGitignore = (config: Cli_Utility_Configure_Runner_PromptGitignore_Config, targetPath: Cli_Utility_Configure_Runner_PromptGitignore_TargetPath) => Cli_Utility_Configure_Runner_PromptGitignore_Returns;

export type Tests_Cli_Utility_Configure_PromptGitignorePatterns_AddsEditsAndRemovesPatternsWhileSkippingBlankOrCancelledAnswers_Result = Awaited<Cli_Utility_Configure_Runner_PromptGitignore_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Gitignore Patterns - Starts A New Nested Ignore File With No Patterns And Saves It When The Menu Is Closed.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptGitignorePatterns_StartsANewNestedIgnoreFileWithNoPatternsAndSavesItWhenTheMenuIsClosed_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptGitignorePatterns_StartsANewNestedIgnoreFileWithNoPatternsAndSavesItWhenTheMenuIsClosed_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptGitignorePatterns_StartsANewNestedIgnoreFileWithNoPatternsAndSavesItWhenTheMenuIsClosed_PromptGitignore = (config: Cli_Utility_Configure_Runner_PromptGitignore_Config, targetPath: Cli_Utility_Configure_Runner_PromptGitignore_TargetPath) => Cli_Utility_Configure_Runner_PromptGitignore_Returns;

export type Tests_Cli_Utility_Configure_PromptGitignorePatterns_StartsANewNestedIgnoreFileWithNoPatternsAndSavesItWhenTheMenuIsClosed_Saved = NonNullable<Shared_NovaConfig['ignoreFiles']>[string] | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Ignore Files - Adds Bundles And Patterns For A Physical Ignore File.
 *
 * @since 0.32.0
 */
export type Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_PromptIgnoreFiles = (config: Cli_Utility_Configure_Runner_PromptIgnoreFiles_Config) => Cli_Utility_Configure_Runner_PromptIgnoreFiles_Returns;

export type Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_Result = Awaited<Cli_Utility_Configure_Runner_PromptIgnoreFiles_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Project - Accepts Only Whole Starting Years From 1970 On.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptProject_AcceptsOnlyWholeStartingYearsFrom1970On_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptProject_AcceptsOnlyWholeStartingYearsFrom1970On_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptProject_AcceptsOnlyWholeStartingYearsFrom1970On_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptProject_AcceptsOnlyWholeStartingYearsFrom1970On_PromptProject = (config: Cli_Utility_Configure_Runner_PromptProject_Config) => Cli_Utility_Configure_Runner_PromptProject_Returns;

export type Tests_Cli_Utility_Configure_PromptProject_AcceptsOnlyWholeStartingYearsFrom1970On_YearQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptProject_AcceptsOnlyWholeStartingYearsFrom1970On_Validate = (value: unknown) => unknown | Promise<unknown>;

/**
 * Tests - CLI - Utility - Configure - Prompt Project - Adds The New Slug In Front Of Workspace Names When A Slug Is Set For The First Time.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptProject_AddsTheNewSlugInFrontOfWorkspaceNamesWhenASlugIsSetForTheFirstTime_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptProject_AddsTheNewSlugInFrontOfWorkspaceNamesWhenASlugIsSetForTheFirstTime_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptProject_AddsTheNewSlugInFrontOfWorkspaceNamesWhenASlugIsSetForTheFirstTime_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptProject_AddsTheNewSlugInFrontOfWorkspaceNamesWhenASlugIsSetForTheFirstTime_PromptProject = (config: Cli_Utility_Configure_Runner_PromptProject_Config) => Cli_Utility_Configure_Runner_PromptProject_Returns;

/**
 * Tests - CLI - Utility - Configure - Prompt Project - Enforces The Docker Hub Short Description Limit.
 *
 * @since 0.40.0
 */
export type Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_PromptProject = (config: Cli_Utility_Configure_Runner_PromptProject_Config) => Cli_Utility_Configure_Runner_PromptProject_Returns;

export type Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_Result = Awaited<Cli_Utility_Configure_Runner_PromptProject_Returns>;

export type Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_ShortQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_Validate = (value: unknown) => unknown | Promise<unknown>;

export type Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_ValidationResult = unknown;

/**
 * Tests - CLI - Utility - Configure - Prompt Project - Enforces The Topic Rules On Keywords.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_PromptProject = (config: Cli_Utility_Configure_Runner_PromptProject_Config) => Cli_Utility_Configure_Runner_PromptProject_Returns;

export type Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_KeywordsQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_Validate = (value: unknown) => unknown | Promise<unknown>;

/**
 * Tests - CLI - Utility - Configure - Prompt Project - Goes Back Without Saving Anything When A Step Is Cancelled.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptProject_GoesBackWithoutSavingAnythingWhenAStepIsCancelled_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptProject_GoesBackWithoutSavingAnythingWhenAStepIsCancelled_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptProject_GoesBackWithoutSavingAnythingWhenAStepIsCancelled_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptProject_GoesBackWithoutSavingAnythingWhenAStepIsCancelled_PromptProject = (config: Cli_Utility_Configure_Runner_PromptProject_Config) => Cli_Utility_Configure_Runner_PromptProject_Returns;

export type Tests_Cli_Utility_Configure_PromptProject_GoesBackWithoutSavingAnythingWhenAStepIsCancelled_Result = Awaited<Cli_Utility_Configure_Runner_PromptProject_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Project - Removes Project Fields The User Clears And Drops The Slug Prefix From Workspaces.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptProject_RemovesProjectFieldsTheUserClearsAndDropsTheSlugPrefixFromWorkspaces_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptProject_RemovesProjectFieldsTheUserClearsAndDropsTheSlugPrefixFromWorkspaces_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptProject_RemovesProjectFieldsTheUserClearsAndDropsTheSlugPrefixFromWorkspaces_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptProject_RemovesProjectFieldsTheUserClearsAndDropsTheSlugPrefixFromWorkspaces_PromptProject = (config: Cli_Utility_Configure_Runner_PromptProject_Config) => Cli_Utility_Configure_Runner_PromptProject_Returns;

export type Tests_Cli_Utility_Configure_PromptProject_RemovesProjectFieldsTheUserClearsAndDropsTheSlugPrefixFromWorkspaces_Result = Awaited<Cli_Utility_Configure_Runner_PromptProject_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Project - Saves Every Project Field And Renames Slug Based Workspaces When The Slug Changes.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptProject_SavesEveryProjectFieldAndRenamesSlugBasedWorkspacesWhenTheSlugChanges_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptProject_SavesEveryProjectFieldAndRenamesSlugBasedWorkspacesWhenTheSlugChanges_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptProject_SavesEveryProjectFieldAndRenamesSlugBasedWorkspacesWhenTheSlugChanges_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptProject_SavesEveryProjectFieldAndRenamesSlugBasedWorkspacesWhenTheSlugChanges_PromptProject = (config: Cli_Utility_Configure_Runner_PromptProject_Config) => Cli_Utility_Configure_Runner_PromptProject_Returns;

export type Tests_Cli_Utility_Configure_PromptProject_SavesEveryProjectFieldAndRenamesSlugBasedWorkspacesWhenTheSlugChanges_Result = Awaited<Cli_Utility_Configure_Runner_PromptProject_Returns>;

export type Tests_Cli_Utility_Configure_PromptProject_SavesEveryProjectFieldAndRenamesSlugBasedWorkspacesWhenTheSlugChanges_Workspaces = Shared_NovaConfig_Workspaces | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Readme - Keeps Explicitly Chosen Badges And Saves A Profile Readme.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptReadme_KeepsExplicitlyChosenBadgesAndSavesAProfileReadme_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptReadme_KeepsExplicitlyChosenBadgesAndSavesAProfileReadme_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptReadme_KeepsExplicitlyChosenBadgesAndSavesAProfileReadme_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptReadme_KeepsExplicitlyChosenBadgesAndSavesAProfileReadme_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptReadme_KeepsExplicitlyChosenBadgesAndSavesAProfileReadme_PromptReadMe = (config: Cli_Utility_Configure_Runner_PromptReadMe_Config) => Cli_Utility_Configure_Runner_PromptReadMe_Returns;

export type Tests_Cli_Utility_Configure_PromptReadme_KeepsExplicitlyChosenBadgesAndSavesAProfileReadme_BadgeChoices = Choice[];

export type Tests_Cli_Utility_Configure_PromptReadme_KeepsExplicitlyChosenBadgesAndSavesAProfileReadme_Preselected = Choice['value'][];

/**
 * Tests - CLI - Utility - Configure - Prompt Readme - Leaves The Readme Untouched When Any Step Is Cancelled.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptReadme_LeavesTheReadmeUntouchedWhenAnyStepIsCancelled_PromptReadMe = (config: Cli_Utility_Configure_Runner_PromptReadMe_Config) => Cli_Utility_Configure_Runner_PromptReadMe_Returns;

export type Tests_Cli_Utility_Configure_PromptReadme_LeavesTheReadmeUntouchedWhenAnyStepIsCancelled_CancelPoints = Record<string, unknown>[][];

export type Tests_Cli_Utility_Configure_PromptReadme_LeavesTheReadmeUntouchedWhenAnyStepIsCancelled_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptReadme_LeavesTheReadmeUntouchedWhenAnyStepIsCancelled_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptReadme_LeavesTheReadmeUntouchedWhenAnyStepIsCancelled_Next = Record<string, unknown> | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Readme - Saves An Empty Profile When The Profile Json Is Left Blank.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptReadme_SavesAnEmptyProfileWhenTheProfileJsonIsLeftBlank_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptReadme_SavesAnEmptyProfileWhenTheProfileJsonIsLeftBlank_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptReadme_SavesAnEmptyProfileWhenTheProfileJsonIsLeftBlank_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptReadme_SavesAnEmptyProfileWhenTheProfileJsonIsLeftBlank_PromptReadMe = (config: Cli_Utility_Configure_Runner_PromptReadMe_Config) => Cli_Utility_Configure_Runner_PromptReadMe_Returns;

/**
 * Tests - CLI - Utility - Configure - Prompt Readme - Suggests Badges From The Project And Saves The Chosen Project Readme.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptReadme_SuggestsBadgesFromTheProjectAndSavesTheChosenProjectReadme_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptReadme_SuggestsBadgesFromTheProjectAndSavesTheChosenProjectReadme_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptReadme_SuggestsBadgesFromTheProjectAndSavesTheChosenProjectReadme_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptReadme_SuggestsBadgesFromTheProjectAndSavesTheChosenProjectReadme_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptReadme_SuggestsBadgesFromTheProjectAndSavesTheChosenProjectReadme_PromptReadMe = (config: Cli_Utility_Configure_Runner_PromptReadMe_Config) => Cli_Utility_Configure_Runner_PromptReadMe_Returns;

export type Tests_Cli_Utility_Configure_PromptReadme_SuggestsBadgesFromTheProjectAndSavesTheChosenProjectReadme_Result = Awaited<Cli_Utility_Configure_Runner_PromptReadMe_Returns>;

export type Tests_Cli_Utility_Configure_PromptReadme_SuggestsBadgesFromTheProjectAndSavesTheChosenProjectReadme_BadgeChoices = Choice[];

export type Tests_Cli_Utility_Configure_PromptReadme_SuggestsBadgesFromTheProjectAndSavesTheChosenProjectReadme_Preselected = Choice['value'][];

/**
 * Tests - CLI - Utility - Configure - Prompt Recipes - Edits Closed Operating System Cleanup Settings.
 *
 * @since 0.32.0
 */
export type Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_PromptRecipes = (config: Cli_Utility_Configure_Runner_PromptRecipes_Config) => Cli_Utility_Configure_Runner_PromptRecipes_Returns;

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Result = Awaited<Cli_Utility_Configure_Runner_PromptRecipes_Returns>;

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Recipes = Shared_NovaConfig_Recipes | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Recipes - Edits Nova Config Recipe Toggles.
 *
 * @since 0.33.0
 */
export type Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_PromptRecipes = (config: Cli_Utility_Configure_Runner_PromptRecipes_Config) => Cli_Utility_Configure_Runner_PromptRecipes_Returns;

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Result = Awaited<Cli_Utility_Configure_Runner_PromptRecipes_Returns>;

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Recipes = Shared_NovaConfig_Recipes | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Recipes - Edits Recipe Settings Without Dropping Other Categories.
 *
 * @since 0.32.0
 */
export type Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_PromptRecipes = (config: Cli_Utility_Configure_Runner_PromptRecipes_Config) => Cli_Utility_Configure_Runner_PromptRecipes_Returns;

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Result = Awaited<Cli_Utility_Configure_Runner_PromptRecipes_Returns>;

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Recipes = Shared_NovaConfig_Recipes | undefined;

export type Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_GithubRecipes = Shared_NovaConfig_Recipes['github'];

/**
 * Tests - CLI - Utility - Configure - Prompts.
 *
 * @since 0.14.0
 */
export type Tests_Cli_Utility_Configure_Prompts_MockModule_Default = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Utility_Configure_Prompts_MockModule = Readonly<{
  default: Tests_Cli_Utility_Configure_Prompts_MockModule_Default;
}>;

/**
 * Tests - CLI - Utility - Configure - Prompt Settings - Locks Version Strategy From Workspace History.
 *
 * @since 0.26.0
 */
export type Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_SandboxRoot = string;

export type Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_WorkspaceDirectory = string;

export type Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_ChangelogPath = string;

export type Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_ChangelogContent = string;

export type Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_CwdSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_PromptSettings = (config: Cli_Utility_Configure_Runner_PromptSettings_Config) => Cli_Utility_Configure_Runner_PromptSettings_Returns;

export type Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_Result = Awaited<Cli_Utility_Configure_Runner_PromptSettings_Returns>;

export type Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_SandboxRoot = string;

export type Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_CwdSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_PromptSettings = (config: Cli_Utility_Configure_Runner_PromptSettings_Config) => Cli_Utility_Configure_Runner_PromptSettings_Returns;

export type Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_StoredResult = Awaited<Cli_Utility_Configure_Runner_PromptSettings_Returns>;

export type Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_StoredSettings = Shared_NovaConfig_Settings | undefined;

export type Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_ClearedResult = Awaited<Cli_Utility_Configure_Runner_PromptSettings_Returns>;

export type Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_ClearedSettings = Shared_NovaConfig_Settings | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt URL References - Accepts Only Web Addresses Plus Git Addresses For The Repository.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptUrlReferences_AcceptsOnlyWebAddressesPlusGitAddressesForTheRepository_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptUrlReferences_AcceptsOnlyWebAddressesPlusGitAddressesForTheRepository_PromptUrls = (config: Cli_Utility_Configure_Runner_PromptUrls_Config) => Cli_Utility_Configure_Runner_PromptUrls_Returns;

export type Tests_Cli_Utility_Configure_PromptUrlReferences_AcceptsOnlyWebAddressesPlusGitAddressesForTheRepository_Validators = Map<string, Tests_Cli_Utility_Configure_PromptUrlReferences_AcceptsOnlyWebAddressesPlusGitAddressesForTheRepository_Validate>;

export type Tests_Cli_Utility_Configure_PromptUrlReferences_AcceptsOnlyWebAddressesPlusGitAddressesForTheRepository_Validate = (value: unknown) => unknown | Promise<unknown>;

export type Tests_Cli_Utility_Configure_PromptUrlReferences_AcceptsOnlyWebAddressesPlusGitAddressesForTheRepository_FundQuestion = PromptObject | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt URL References - Leaves The Urls Untouched When The User Cancels.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptUrlReferences_LeavesTheUrlsUntouchedWhenTheUserCancels_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptUrlReferences_LeavesTheUrlsUntouchedWhenTheUserCancels_PromptUrls = (config: Cli_Utility_Configure_Runner_PromptUrls_Config) => Cli_Utility_Configure_Runner_PromptUrls_Returns;

export type Tests_Cli_Utility_Configure_PromptUrlReferences_LeavesTheUrlsUntouchedWhenTheUserCancels_Result = Awaited<Cli_Utility_Configure_Runner_PromptUrls_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt URL References - Removes The Urls Section When Every Url Is Cleared.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptUrlReferences_RemovesTheUrlsSectionWhenEveryUrlIsCleared_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptUrlReferences_RemovesTheUrlsSectionWhenEveryUrlIsCleared_PromptUrls = (config: Cli_Utility_Configure_Runner_PromptUrls_Config) => Cli_Utility_Configure_Runner_PromptUrls_Returns;

/**
 * Tests - CLI - Utility - Configure - Prompt URL References - Saves Every Url The User Enters In Its Normalized Form.
 *
 * @since 0.56.1
 */
export type Tests_Cli_Utility_Configure_PromptUrlReferences_SavesEveryUrlTheUserEntersInItsNormalizedForm_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptUrlReferences_SavesEveryUrlTheUserEntersInItsNormalizedForm_PromptUrls = (config: Cli_Utility_Configure_Runner_PromptUrls_Config) => Cli_Utility_Configure_Runner_PromptUrls_Returns;

export type Tests_Cli_Utility_Configure_PromptUrlReferences_SavesEveryUrlTheUserEntersInItsNormalizedForm_Result = Awaited<Cli_Utility_Configure_Runner_PromptUrls_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Workflows - Cancels When The Runner List Cannot Be Read.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Utility_Configure_PromptWorkflows_CancelsWhenTheRunnerListCannotBeRead_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptWorkflows_CancelsWhenTheRunnerListCannotBeRead_PromptWorkflowsForm = (workflow: Shared_BlueprintConfigWorkflow | undefined, mode: 'create' | 'update', workflows: Shared_BlueprintConfigWorkflow[], config: Shared_NovaConfig) => Cli_Utility_Configure_Runner_PromptWorkflowsForm_Returns;

export type Tests_Cli_Utility_Configure_PromptWorkflows_CancelsWhenTheRunnerListCannotBeRead_Result = Awaited<Cli_Utility_Configure_Runner_PromptWorkflowsForm_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Workflows - Does Not Offer Container Targets When Another Workflow Owns The Image.
 *
 * @since 0.34.0
 */
export type Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Response = Record<string, unknown>;

export type Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Responses = Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Response[];

export type Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_QuestionList = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Next = Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Response | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_ContainerWorkflow = Shared_BlueprintConfigWorkflow;

export type Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Workflow = Shared_BlueprintConfigWorkflow;

export type Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_PromptWorkflowsForm = (workflow: Shared_BlueprintConfigWorkflow | undefined, mode: 'create' | 'update', workflows: Shared_BlueprintConfigWorkflow[], config: Shared_NovaConfig) => Cli_Utility_Configure_Runner_PromptWorkflowsForm_Returns;

export type Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Result = Awaited<Cli_Utility_Configure_Runner_PromptWorkflowsForm_Returns>;

export type Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_TargetTypeQuestion = PromptObject | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Workflows - Keeps Container Identity Target Local While Pages Stay Additive.
 *
 * @since 0.26.0
 */
export type Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Response = Record<string, unknown>;

export type Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Responses = Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Response[];

export type Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_QuestionList = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Next = Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Response | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Workflow = Shared_BlueprintConfigWorkflow;

export type Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_PromptWorkflowsForm = (workflow: Shared_BlueprintConfigWorkflow | undefined, mode: 'create' | 'update', workflows: Shared_BlueprintConfigWorkflow[], config: Shared_NovaConfig) => Cli_Utility_Configure_Runner_PromptWorkflowsForm_Returns;

export type Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Result = Awaited<Cli_Utility_Configure_Runner_PromptWorkflowsForm_Returns>;

export type Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_RunsOnQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_TargetWorkingDirQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_TargetTypeQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_ScopesQuestion = PromptObject | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Workflows - PfSense.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Response = Record<string, unknown>;

export type Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Responses = Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Response[];

export type Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_QuestionList = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Next = Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Response | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Workflow = Shared_BlueprintConfigWorkflow;

export type Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_PromptWorkflowsForm = (workflow: Shared_BlueprintConfigWorkflow | undefined, mode: 'create' | 'update', workflows: Shared_BlueprintConfigWorkflow[], config: Shared_NovaConfig) => Cli_Utility_Configure_Runner_PromptWorkflowsForm_Returns;

export type Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Result = Awaited<Cli_Utility_Configure_Runner_PromptWorkflowsForm_Returns>;

export type Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_SecretQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_TargetTypeQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_TargetWorkingDirQuestion = PromptObject | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Workflows - Preserves Workflow Run Trigger Objects When Syncing Existing Workflows.
 *
 * @since 0.26.0
 */
export type Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Config_Workflows = Shared_BlueprintConfig_Workflows;

export type Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Config = {
  workflows?: Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Config_Workflows;
};

export type Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_PromptWorkflows = (config: Cli_Utility_Configure_Runner_PromptWorkflows_Config) => Cli_Utility_Configure_Runner_PromptWorkflows_Returns;

export type Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Result = Awaited<Cli_Utility_Configure_Runner_PromptWorkflows_Returns>;

/**
 * Tests - CLI - Utility - Configure - Prompt Workspaces Form - Builds The Workspace From Role, Policy, Name, And Recipe Selection.
 *
 * @since 0.22.0
 */
export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_PromptWorkspacesForm = (options: Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options) => Cli_Utility_Configure_Runner_PromptWorkspacesForm_Returns;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_FormResult = Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply | Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsBack;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_Workspace = Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply_Workspace | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_PackageJsonRecipes = Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply_PackageJsonRecipes | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Workspaces Form - Offers And Preserves Display Name For An Enabled Sync Identity Workspace.
 *
 * @since 0.22.0
 */
export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_Question = PromptObject;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_ExistingPackageJsonRecipes = Shared_NovaConfig_Recipes_PackageJsonWorkspace;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_PromptWorkspacesForm = (options: Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options) => Cli_Utility_Configure_Runner_PromptWorkspacesForm_Returns;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_FormResult = Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply | Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsBack;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_PackageJsonRecipes = Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply_PackageJsonRecipes | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_IdentityQuestion = PromptObject | undefined;

/**
 * Tests - CLI - Utility - Configure - Prompt Workspaces Form - Validates And Stores The Pfsense Comment Override.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Responses = Record<string, unknown>[];

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_CapturedQuestions = PromptObject[];

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Question = PromptObject;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Next = Record<string, unknown> | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_PromptWorkspacesForm = (options: Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options) => Cli_Utility_Configure_Runner_PromptWorkspacesForm_Returns;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_FormResult = Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply | Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsBack;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Workspace = Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply_Workspace | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_CommentQuestion = PromptObject | undefined;

export type Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Validate = (value: unknown) => true | string;

/**
 * Tests - CLI - Utility - Configure - Read Local Filled Keys - Returns Only Genuinely Filled Keys.
 *
 * @since 0.21.0
 */
export type Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_SandboxRoot = string;

export type Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_AppDirectory = string;

export type Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_EnvContents = string;

export type Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_CwdSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_ReadLocalFilledKeys = (config: Cli_Utility_Configure_Runner_ReadLocalFilledKeys_Config) => Cli_Utility_Configure_Runner_ReadLocalFilledKeys_Returns;

export type Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_Filled = {
  [key: string]: string[];
};

/**
 * Tests - CLI - Utility - Configure - Reconcile Stub Notice - Lists The Created Placeholder Stubs And Tells The User To Set Real Values.
 *
 * @since 0.21.0
 */
export type Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_ReadSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_ApplySpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_CustomizedLoggerMock_Debug = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_CustomizedLoggerMock_Dev = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_CustomizedLoggerMock_Info = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_CustomizedLoggerMock_Warn = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_CustomizedLoggerMock_Error = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_CustomizedLoggerMock = {
  debug: Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_CustomizedLoggerMock_Debug;
  dev: Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_CustomizedLoggerMock_Dev;
  info: Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_CustomizedLoggerMock_Info;
  warn: Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_CustomizedLoggerMock_Warn;
  error: Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_CustomizedLoggerMock_Error;
};

export type Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_LoggerCustomizeSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_LoggerCustomizeReturn = Toolkit_Logger_Runner_Customize_Returns;

export type Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_PromptEnvironmentReconcile = (config: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Config, mutate: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Mutate) => Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Returns;

export type Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_WarnCalls = unknown[][];

/**
 * Tests - CLI - Utility - Configure - Standalone Environment Status - Runs The Status Computation Without Entering The Interactive Flow.
 *
 * @since 0.21.0
 */
export type Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_Config = Shared_NovaConfig;

export type Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_Runner = unknown;

export type Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_CheckPathTarget_CheckPath = (currentDirectory: Cli_Utility_Configure_Runner_CheckPath_CurrentDirectory) => Cli_Utility_Configure_Runner_CheckPath_Returns;

export type Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_CheckPathTarget = {
  checkPath: Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_CheckPathTarget_CheckPath;
};

export type Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_CheckPathSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_LoadSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_SaveSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_ReadSpy = ReturnType<typeof vi['spyOn']>;
