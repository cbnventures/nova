import { deepStrictEqual, ok, strictEqual } from 'node:assert/strict';
import {
  mkdir,
  mkdtemp,
  rm,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import prompts from 'prompts';
import {
  afterAll,
  afterEach,
  beforeEach,
  describe,
  it,
  vi,
} from 'vitest';

import { Runner as ApiDockerHub } from '../../../api/docker-hub.js';
import { Runner as ApiGithubRunnerImages } from '../../../api/github-runner-images.js';
import { Runner as CliUtilityConfigure } from '../../../cli/utility/configure.js';
import { libEnvGithub } from '../../../lib/env-github.js';
import { libEnvReconcile } from '../../../lib/env-reconcile.js';
import { Runner as LibNovaConfig } from '../../../lib/nova-config.js';
import * as toolkit from '../../../toolkit/index.js';

import type {
  Tests_Cli_Utility_Configure_CliUtilityConfigureIsEnvironmentPrefixInput_AcceptsValidShapes_Results,
  Tests_Cli_Utility_Configure_CliUtilityConfigureIsEnvironmentPrefixInput_RejectsInvalidShapes_Results,
  Tests_Cli_Utility_Configure_CliUtilityConfigureIsIgnoreFilePathInput_AcceptsRootDockerAndNestedGitOrAssetPaths_Results,
  Tests_Cli_Utility_Configure_CliUtilityConfigureIsIgnoreFilePathInput_RejectsAWorkspaceLocalDockerignore_Result,
  Tests_Cli_Utility_Configure_CliUtilityConfigureIsNonEmptyLiteralInput_ReturnsTheErrorMessageForAnEmptyString_Result,
  Tests_Cli_Utility_Configure_CliUtilityConfigureIsNonEmptyLiteralInput_ReturnsTheErrorMessageForNonStringInput_Result,
  Tests_Cli_Utility_Configure_CliUtilityConfigureIsNonEmptyLiteralInput_ReturnsTheErrorMessageForWhitespaceOnlyInput_Result,
  Tests_Cli_Utility_Configure_CliUtilityConfigureIsNonEmptyLiteralInput_ReturnsTrueForANonEmptyString_Result,
  Tests_Cli_Utility_Configure_CliUtilityConfigureIsOptionalWorkflowTimeoutInput_AcceptsBlankInputAndWholeNumbersFrom1Through360_Result,
  Tests_Cli_Utility_Configure_CliUtilityConfigureIsOptionalWorkflowTimeoutInput_RejectsValuesOutsideTheSupportedGitHubRange_Result,
  Tests_Cli_Utility_Configure_CliUtilityConfigureIsWorkflowStepTimeoutInput_AcceptsSupportedKindsAndTimeouts_Result,
  Tests_Cli_Utility_Configure_CliUtilityConfigureIsWorkflowStepTimeoutInput_RejectsUnknownKindsAndInvalidTimeouts_Result,
  Tests_Cli_Utility_Configure_CliUtilityConfigureRun_OriginalCwd,
  Tests_Cli_Utility_Configure_CliUtilityConfigureRun_SandboxRoot,
  Tests_Cli_Utility_Configure_CliUtilityConfigureRun_SetsExitCodeWhenNotAtProjectRoot_ProjectDirectory,
  Tests_Cli_Utility_Configure_CliUtilityConfigureRun_TemporaryDirectory,
  Tests_Cli_Utility_Configure_CliUtilityConfigureRun_TemporaryPrefix,
  Tests_Cli_Utility_Configure_ConfigFieldCoverage,
  Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_CwdSpy,
  Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_FindPlainSampleLeftovers,
  Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_PlainConfig,
  Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_PlainLeftovers,
  Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_ProfilesConfig,
  Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_ProfilesLeftovers,
  Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_SandboxRoot,
  Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_SiteDirectory,
  Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_WorkerDirectory,
  Tests_Cli_Utility_Configure_PromptAgents_RemovesTheOptionalFieldWhenNoToolsAreSelected_Config,
  Tests_Cli_Utility_Configure_PromptAgents_RemovesTheOptionalFieldWhenNoToolsAreSelected_PromptAgents,
  Tests_Cli_Utility_Configure_PromptAgents_RemovesTheOptionalFieldWhenNoToolsAreSelected_Result,
  Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_Config,
  Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_Next,
  Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_PromptAttributeFiles,
  Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_Responses,
  Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_Result,
  Tests_Cli_Utility_Configure_PromptDockerHub_ConfiguresRepositorySettingsAndRecipes_Config,
  Tests_Cli_Utility_Configure_PromptDockerHub_ConfiguresRepositorySettingsAndRecipes_PromptDockerHub,
  Tests_Cli_Utility_Configure_PromptDockerHub_ConfiguresRepositorySettingsAndRecipes_Result,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_Config,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_GlobalVariables,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_Next,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_PromptEnvironment,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_Responses,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_CapturedQuestions,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_Config,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_Next,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_PromptEnvironment,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_Question,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_Responses,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_RootBlock,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_RootQuestion,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_CapturedQuestions,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_Next,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_PromptEnvironmentValueForm,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_Question,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_ReachQuestion,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_Responses,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_Result,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_CapturedQuestions,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_Config,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_GlobalBlock,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_Next,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_PromptEnvironment,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_Question,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_RemoveQuestion,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_Responses,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_Config,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_CustomizedLoggerMock,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_ErrorCalls,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_LoggerCustomizeReturn,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_LoggerCustomizeSpy,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_Next,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_PromptEnvironment,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_Responses,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesAnExplicitEmptySampleValue_CapturedQuestions,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesAnExplicitEmptySampleValue_PromptEnvironmentValueForm,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesAnExplicitEmptySampleValue_Responses,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesAnExplicitEmptySampleValue_Result,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesSampleOnlyValuesForAWorkspaceSecret_PromptEnvironmentValueForm,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesSampleOnlyValuesForAWorkspaceSecret_Responses,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesSampleOnlyValuesForAWorkspaceSecret_Result,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_CapturedQuestions,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_Next,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_PromptEnvironmentValueForm,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_Question,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_ReachQuestion,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_Responses,
  Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_Result,
  Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_CapturedQuestions,
  Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_CategoryChoices,
  Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_CategoryQuestion,
  Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Config,
  Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_ConfiguredChoices,
  Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Next,
  Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_PromptFlow,
  Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Question,
  Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Result,
  Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Values,
  Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Config,
  Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Github,
  Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_GithubRecipes,
  Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Next,
  Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_PromptGithub,
  Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Recipes,
  Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Responses,
  Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Result,
  Tests_Cli_Utility_Configure_PromptGitHubActions_EditsEveryActionsField_Config,
  Tests_Cli_Utility_Configure_PromptGitHubActions_EditsEveryActionsField_PromptGithubActions,
  Tests_Cli_Utility_Configure_PromptGitHubActions_EditsEveryActionsField_Result,
  Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Config,
  Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Github,
  Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Next,
  Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_PromptGithubLabels,
  Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Responses,
  Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Result,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_Config,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PoliciesResult,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PromptGithubPolicies,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PromptGithubRulesets,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PromptGithubSecurity,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_RulesetsResult,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_SecurityResult,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_Config,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_ModeQuestion,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_PromptCall,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_PromptGithubRulesets,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_Questions,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_Result,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_UnsetConfig,
  Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_UnsetResult,
  Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_Config,
  Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_Next,
  Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_PromptIgnoreFiles,
  Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_Responses,
  Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_Result,
  Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_CapturedQuestions,
  Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_Config,
  Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_PromptProject,
  Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_Result,
  Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_ShortQuestion,
  Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_Validate,
  Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_ValidationResult,
  Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_CapturedQuestions,
  Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_Config,
  Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_KeywordsQuestion,
  Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_PromptProject,
  Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_Validate,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Config,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Next,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_PromptRecipes,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Recipes,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Responses,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Result,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Config,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Next,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_PromptRecipes,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Recipes,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Responses,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Result,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Config,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_GithubRecipes,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Next,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_PromptRecipes,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Recipes,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Responses,
  Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Result,
  Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_ChangelogContent,
  Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_ChangelogPath,
  Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_Config,
  Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_CwdSpy,
  Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_PromptSettings,
  Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_Result,
  Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_SandboxRoot,
  Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_WorkspaceDirectory,
  Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_ClearedResult,
  Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_ClearedSettings,
  Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_Config,
  Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_CwdSpy,
  Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_PromptSettings,
  Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_SandboxRoot,
  Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_StoredResult,
  Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_StoredSettings,
  Tests_Cli_Utility_Configure_PromptWorkflows_CancelsWhenTheRunnerListCannotBeRead_Config,
  Tests_Cli_Utility_Configure_PromptWorkflows_CancelsWhenTheRunnerListCannotBeRead_PromptWorkflowsForm,
  Tests_Cli_Utility_Configure_PromptWorkflows_CancelsWhenTheRunnerListCannotBeRead_Result,
  Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_CapturedQuestions,
  Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Config,
  Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_ContainerWorkflow,
  Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Next,
  Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_PromptWorkflowsForm,
  Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_QuestionList,
  Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Responses,
  Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Result,
  Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_TargetTypeQuestion,
  Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Workflow,
  Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_CapturedQuestions,
  Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Config,
  Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Next,
  Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_PromptWorkflowsForm,
  Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_QuestionList,
  Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Responses,
  Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Result,
  Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_RunsOnQuestion,
  Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_ScopesQuestion,
  Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_TargetTypeQuestions,
  Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_TargetWorkingDirQuestions,
  Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Workflow,
  Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_CapturedQuestions,
  Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Config,
  Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Next,
  Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_PromptWorkflowsForm,
  Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_QuestionList,
  Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Responses,
  Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Result,
  Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_SecretQuestion,
  Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_TargetTypeQuestion,
  Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_TargetWorkingDirQuestion,
  Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Workflow,
  Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Config,
  Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Next,
  Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_PromptWorkflows,
  Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Responses,
  Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Result,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_FormResult,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_Next,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_PackageJsonRecipes,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_PromptWorkspacesForm,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_Responses,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_Workspace,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_CapturedQuestions,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_ExistingPackageJsonRecipes,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_FormResult,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_IdentityQuestion,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_Next,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_PackageJsonRecipes,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_PromptWorkspacesForm,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_Question,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_Responses,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_CapturedQuestions,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_CommentQuestion,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_FormResult,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Next,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_PromptWorkspacesForm,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Question,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Responses,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Validate,
  Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Workspace,
  Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_AppDirectory,
  Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_Config,
  Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_CwdSpy,
  Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_EnvContents,
  Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_Filled,
  Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_ReadLocalFilledKeys,
  Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_SandboxRoot,
  Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_ApplySpy,
  Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_Config,
  Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_CustomizedLoggerMock,
  Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_LoggerCustomizeReturn,
  Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_LoggerCustomizeSpy,
  Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_PromptEnvironmentReconcile,
  Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_ReadSpy,
  Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_WarnCalls,
  Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_CheckPathSpy,
  Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_CheckPathTarget,
  Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_Config,
  Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_LoadSpy,
  Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_ReadSpy,
  Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_Runner,
  Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_SaveSpy,
} from '../../../types/tests/cli/utility/configure.test.d.ts';

vi.mock('prompts', () => {
  return {
    default: vi.fn(),
  };
});

/**
 * Tests - CLI - Utility - Configure - Config Field Coverage.
 *
 * Assigns every config field to the configure editor that owns it. The mapped
 * type makes additions to Shared_NovaConfig fail the test type-check until this
 * contract and the corresponding editor are updated.
 *
 * @since 0.32.0
 */
const configFieldCoverage: Tests_Cli_Utility_Configure_ConfigFieldCoverage = {
  project: {
    name: {
      slug: 'promptProject',
      title: 'promptProject',
    },
    description: {
      short: 'promptProject',
      long: 'promptProject',
    },
    keywords: { $item: 'promptProject' },
    legalName: 'promptProject',
    pronouns: 'promptProject',
    platforms: { $item: 'promptProject' },
    startingYear: 'promptProject',
    license: 'promptProject',
  },
  entities: {
    $item: {
      name: 'promptEntities',
      email: 'promptEntities',
      url: 'promptEntities',
      roles: { $item: 'promptEntities' },
    },
  },
  emails: {
    bugs: 'promptEmails',
  },
  github: {
    owner: 'promptGithub',
    repo: 'promptGithub',
    topics: { $item: 'promptGithub' },
    features: {
      issues: 'promptGithub',
      wiki: 'promptGithub',
      projects: 'promptGithub',
      discussions: 'promptGithub',
      sponsorships: 'promptGithub',
    },
    policies: {
      visibility: 'promptGithubPolicies',
      defaultBranch: 'promptGithubPolicies',
      mergeMethods: {
        merge: 'promptGithubPolicies',
        squash: 'promptGithubPolicies',
        rebase: 'promptGithubPolicies',
      },
      mergeCommit: {
        title: 'promptGithubPolicies',
        message: 'promptGithubPolicies',
      },
      squashMerge: {
        title: 'promptGithubPolicies',
        message: 'promptGithubPolicies',
      },
      autoDeleteHeadBranch: 'promptGithubPolicies',
      autoMerge: 'promptGithubPolicies',
      allowUpdateBranch: 'promptGithubPolicies',
      webCommitSignoffRequired: 'promptGithubPolicies',
    },
    security: {
      vulnerabilityAlerts: 'promptGithubSecurity',
      dependabotSecurityUpdates: 'promptGithubSecurity',
      secretScanning: 'promptGithubSecurity',
      pushProtection: 'promptGithubSecurity',
    },
    rulesets: {
      defaultBranch: {
        enforcement: 'promptGithubRulesets',
        blockDeletions: 'promptGithubRulesets',
        blockForcePushes: 'promptGithubRulesets',
        requireLinearHistory: 'promptGithubRulesets',
        requireSignedCommits: 'promptGithubRulesets',
        requirePullRequest: 'promptGithubRulesets',
        allowedMergeMethods: { $item: 'promptGithubRulesets' },
        dismissStaleReviews: 'promptGithubRulesets',
        requireCodeOwnerReview: 'promptGithubRulesets',
        requireLastPushApproval: 'promptGithubRulesets',
        requiredApprovals: 'promptGithubRulesets',
        requireConversationResolution: 'promptGithubRulesets',
        requiredStatusChecks: { $item: 'promptGithubRulesets' },
        requireBranchesToBeUpToDate: 'promptGithubRulesets',
      },
    },
    actions: {
      enabled: 'promptGithubActions',
      allowedActions: 'promptGithubActions',
      shaPinningRequired: 'promptGithubActions',
      selectedActions: {
        githubOwned: 'promptGithubActions',
        verified: 'promptGithubActions',
        patterns: { $item: 'promptGithubActions' },
      },
      defaultWorkflowPermissions: 'promptGithubActions',
      canApprovePullRequestReviews: 'promptGithubActions',
      artifactRetentionDays: 'promptGithubActions',
    },
    labels: {
      $item: {
        name: 'promptGithubLabels',
        color: 'promptGithubLabels',
        description: 'promptGithubLabels',
      },
    },
    issueTemplate: {
      bugReportFields: { $item: 'promptGithub' },
      customQuestions: {
        bug: { $item: {} },
        feature: { $item: {} },
        support: { $item: {} },
      },
    },
  },
  dockerHub: {
    namespace: 'promptDockerHub',
    repository: 'promptDockerHub',
    description: 'promptDockerHub',
    visibility: 'promptDockerHub',
    categories: { $item: 'promptDockerHub' },
    immutableTags: {
      enabled: 'promptDockerHub',
      rules: { $item: 'promptDockerHub' },
    },
  },
  workflows: {
    $item: {
      template: 'promptWorkflowsForm',
      name: 'promptWorkflowsForm',
      triggers: {
        $item: {
          name: 'promptWorkflowsForm',
          branches: { $item: 'promptWorkflowsForm' },
          paths: { $item: 'promptWorkflowsForm' },
          tags: { $item: 'promptWorkflowsForm' },
          workflows: { $item: 'promptWorkflowsForm' },
        },
      },
      runsOn: 'promptWorkflowsForm',
      timeoutMinutes: 'promptWorkflowsForm',
      buildTimeoutMinutes: 'promptWorkflowsForm',
      stepTimeoutMinutes: {
        checkout: 'promptWorkflowsForm',
        setup: 'promptWorkflowsForm',
        install: 'promptWorkflowsForm',
        build: 'promptWorkflowsForm',
        check: 'promptWorkflowsForm',
        artifact: 'promptWorkflowsForm',
        registry: 'promptWorkflowsForm',
        deploy: 'promptWorkflowsForm',
        attest: 'promptWorkflowsForm',
        summary: 'promptWorkflowsForm',
      },
      environmentSelection: {
        versionTags: {
          prerelease: 'promptWorkflowsForm',
          stable: 'promptWorkflowsForm',
        },
        manual: 'promptWorkflowsForm',
      },
      containerPlatforms: { $item: 'promptWorkflowsForm' },
      build: { $item: 'promptWorkflowsForm' },
      deploy: {
        $item: {
          to: 'promptWorkflowsForm',
          path: 'promptWorkflowsForm',
          artifact: 'promptWorkflowsForm',
          timeoutMinutes: 'promptWorkflowsForm',
          after: { $item: 'promptWorkflowsForm' },
          with: { $entry: 'promptWorkflowsForm' },
        },
      },
      with: { $entry: 'promptWorkflowsForm' },
    },
  },
  urls: {
    homepage: 'promptUrls',
    repository: 'promptUrls',
    bugs: 'promptUrls',
    license: 'promptUrls',
    logo: 'promptUrls',
    docker: 'promptUrls',
    documentation: 'promptUrls',
    npm: 'promptUrls',
    fundSources: { $item: 'promptUrls' },
    privacyPolicy: 'promptUrls',
    termsOfUse: 'promptUrls',
  },
  readme: {
    badges: { $item: 'promptReadMe' },
    profile: {
      heading: 'promptReadMe',
      introduction: { $item: 'promptReadMe' },
      badgeGroups: {
        $item: {
          title: 'promptReadMe',
          emoji: 'promptReadMe',
          badges: {
            $item: {
              label: 'promptReadMe',
              logo: 'promptReadMe',
              color: 'promptReadMe',
              link: 'promptReadMe',
            },
          },
        },
      },
      linkGroups: {
        $item: {
          title: 'promptReadMe',
          emoji: 'promptReadMe',
          columns: { $item: 'promptReadMe' },
          links: {
            $item: {
              label: 'promptReadMe',
              url: 'promptReadMe',
              description: 'promptReadMe',
            },
          },
        },
      },
      support: {
        title: 'promptReadMe',
        emoji: 'promptReadMe',
        message: { $item: 'promptReadMe' },
        badges: {
          $item: {
            label: 'promptReadMe',
            logo: 'promptReadMe',
            color: 'promptReadMe',
            link: 'promptReadMe',
          },
        },
      },
    },
  },
  workspaces: {
    $entry: {
      name: 'promptWorkspacesForm',
      role: 'promptWorkspacesForm',
      policy: 'promptWorkspacesForm',
      githubAction: {
        description: 'promptWorkspacesForm',
      },
      pfsense: {
        comment: 'promptWorkspacesForm',
      },
    },
  },
  artifacts: {
    $entry: {
      build: { $item: 'promptArtifacts' },
      sources: {
        $item: {
          from: 'promptArtifacts',
          to: 'promptArtifacts',
        },
      },
    },
  },
  ignoreFiles: {
    $entry: {
      bundles: { $item: 'promptIgnoreFileBundles' },
      patterns: { $item: 'promptGitignore' },
    },
  },
  attributeFiles: {
    $entry: {
      bundles: { $item: 'promptAttributeFiles' },
      patterns: { $item: 'promptAttributeFiles' },
    },
  },
  agents: { $item: 'promptAgents' },
  recipes: {
    'docker': {
      'sync-image': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
    },
    'docker-hub': {
      'sync-identity': {
        enabled: 'promptDockerHub',
        settings: { $entry: 'promptRecipeEntries' },
      },
      'sync-policies': {
        enabled: 'promptDockerHub',
        settings: { $entry: 'promptRecipeEntries' },
      },
    },
    'github': {
      'sync-actions': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
      'sync-features': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
      'sync-identity': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
      'sync-labels': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
      'sync-policies': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
      'sync-rulesets': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
      'sync-security': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
    },
    'github-action': {
      'sync-identity': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
    },
    'license': {
      'update-copyright': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
    },
    'miscellaneous': {
      'fix-markdown-tables': {
        enabled: 'promptMiscellaneousRecipes',
        settings: { $entry: 'promptMiscellaneousRecipes' },
      },
      'remove-operating-system-files': {
        enabled: 'promptMiscellaneousRecipes',
        settings: {
          linux: {},
          macos: {
            appleDouble: 'promptMiscellaneousRecipes',
            desktopServicesStore: 'promptMiscellaneousRecipes',
          },
          windows: {
            enhancedThumbnailDatabase: 'promptMiscellaneousRecipes',
            enhancedVistaThumbnailDatabase: 'promptMiscellaneousRecipes',
            thumbnailDatabase: 'promptMiscellaneousRecipes',
          },
        },
      },
    },
    'nova-config': {
      'normalize-order': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
    },
    'pfsense': {
      'sync-identity': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
    },
    'read-me': {
      'update-badges': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
      'update-credits': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
      'update-documentation': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
      'update-header': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
      'update-introduction': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
    },
    'tsconfig': {
      'sync-references': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
    },
    'xcodegen': {
      'exclude-agent-folders': {
        enabled: 'promptRecipeEntries',
        settings: { $entry: 'promptRecipeEntries' },
      },
    },
    'package-json': {
      $entry: {
        'cleanup': {
          enabled: 'promptRecipeEntries',
          settings: { $entry: 'promptRecipeEntries' },
        },
        'normalize-artifacts': {
          enabled: 'promptRecipeEntries',
          settings: { $entry: 'promptRecipeEntries' },
        },
        'normalize-bundler': {
          enabled: 'promptRecipeEntries',
          settings: { $entry: 'promptRecipeEntries' },
        },
        'normalize-dependencies': {
          enabled: 'promptRecipeEntries',
          settings: { $entry: 'promptRecipeEntries' },
        },
        'normalize-modules': {
          enabled: 'promptRecipeEntries',
          settings: { $entry: 'promptRecipeEntries' },
        },
        'normalize-tooling': {
          enabled: 'promptRecipeEntries',
          settings: { $entry: 'promptRecipeEntries' },
        },
        'sync-environment': {
          enabled: 'promptRecipeEntries',
          settings: { $entry: 'promptRecipeEntries' },
        },
        'sync-identity': {
          enabled: 'promptRecipeEntries',
          settings: { $entry: 'promptRecipeEntries' },
        },
        'sync-ownership': {
          enabled: 'promptRecipeEntries',
          settings: { $entry: 'promptRecipeEntries' },
        },
      },
    },
  },
  environment: {
    profiles: {
      enabled: 'promptEnvironment',
    },
    project: {
      prefix: 'promptEnvironmentProject',
      variables: {
        $item: {
          key: 'promptEnvironmentValueForm',
          reach: 'promptEnvironmentValueForm',
          secret: 'promptEnvironmentValueForm',
          defaultValue: 'promptEnvironmentValueForm',
          sampleValues: {
            development: 'promptEnvironmentValueForm',
            staging: 'promptEnvironmentValueForm',
            production: 'promptEnvironmentValueForm',
          },
        },
      },
    },
    workspaces: {
      $entry: {
        prefix: 'promptEnvironmentWorkspace',
        variables: {
          $item: {
            key: 'promptEnvironmentValueForm',
            reach: 'promptEnvironmentValueForm',
            secret: 'promptEnvironmentValueForm',
            defaultValue: 'promptEnvironmentValueForm',
            sampleValues: {
              development: 'promptEnvironmentValueForm',
              staging: 'promptEnvironmentValueForm',
              production: 'promptEnvironmentValueForm',
            },
          },
        },
      },
    },
    workflows: {
      $entry: {
        prefix: 'promptEnvironmentWorkflow',
      },
    },
  },
  settings: {
    changelog: {
      workspaceOrder: { $item: 'promptSettings' },
    },
    coverage: {
      minimum: 'promptSettings',
    },
    lockStepVersioning: 'promptSettings',
    runWorkspaces: {
      cache: {
        directory: 'promptSettings',
        enabled: 'promptSettings',
        scripts: { $item: 'promptSettings' },
      },
      concurrency: { $entry: 'promptSettings' },
      root: 'promptSettings',
    },
    versionStrategy: 'promptSettings',
  },
};

beforeEach(() => {
  vi.mocked(prompts).mockReset();

  vi.spyOn(ApiDockerHub, 'fetchCategories').mockResolvedValue([
    {
      name: 'Networking',
      slug: 'networking',
    },
    {
      name: 'Security',
      slug: 'security',
    },
  ]);

  vi.spyOn(ApiGithubRunnerImages, 'fetchRunnerImages').mockResolvedValue([
    {
      name: 'Ubuntu 24.04',
      architecture: 'x64',
      labels: [
        'ubuntu-latest',
        'ubuntu-24.04',
      ],
      status: 'available',
    },
    {
      name: 'macOS 26',
      architecture: 'x64',
      labels: ['macos-26-large'],
      status: 'available',
    },
  ]);

  return;
});

afterEach(() => {
  ApiDockerHub.resetForTesting();

  ApiGithubRunnerImages.resetForTesting();

  vi.restoreAllMocks();

  return;
});

/**
 * Tests - CLI - Utility - Configure - Run.
 *
 * @since 0.14.0
 */
describe('CliUtilityConfigure.run', async () => {
  const originalCwd: Tests_Cli_Utility_Configure_CliUtilityConfigureRun_OriginalCwd = process.cwd();
  const temporaryDirectory: Tests_Cli_Utility_Configure_CliUtilityConfigureRun_TemporaryDirectory = tmpdir();
  const temporaryPrefix: Tests_Cli_Utility_Configure_CliUtilityConfigureRun_TemporaryPrefix = join(temporaryDirectory, `nova-${'test'}-`);
  const sandboxRoot: Tests_Cli_Utility_Configure_CliUtilityConfigureRun_SandboxRoot = await mkdtemp(temporaryPrefix);

  afterAll(async () => {
    process.chdir(originalCwd);

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('sets exit code when not at project root', async () => {
    const projectDirectory: Tests_Cli_Utility_Configure_CliUtilityConfigureRun_SetsExitCodeWhenNotAtProjectRoot_ProjectDirectory = join(sandboxRoot, 'not-project-root');

    await mkdir(projectDirectory, { recursive: true });

    process.chdir(projectDirectory);

    await CliUtilityConfigure.run({});

    strictEqual(process.exitCode, 1);

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Is Environment Prefix Input.
 *
 * @since 0.39.0
 */
describe('CliUtilityConfigure.isEnvironmentPrefixInput', () => {
  it('accepts valid shapes', () => {
    const results: Tests_Cli_Utility_Configure_CliUtilityConfigureIsEnvironmentPrefixInput_AcceptsValidShapes_Results = [
      CliUtilityConfigure.isEnvironmentPrefixInput('CBN_'),
      CliUtilityConfigure.isEnvironmentPrefixInput('EMAIL2_'),
      CliUtilityConfigure.isEnvironmentPrefixInput(' ACTION_ '),
    ];

    deepStrictEqual(results, [
      true,
      true,
      true,
    ]);

    return;
  });

  it('rejects invalid shapes', () => {
    const results: Tests_Cli_Utility_Configure_CliUtilityConfigureIsEnvironmentPrefixInput_RejectsInvalidShapes_Results = [
      CliUtilityConfigure.isEnvironmentPrefixInput('WEB_EMAIL_'),
      CliUtilityConfigure.isEnvironmentPrefixInput('CBN'),
      CliUtilityConfigure.isEnvironmentPrefixInput('cbn_'),
      CliUtilityConfigure.isEnvironmentPrefixInput('1CBN_'),
      CliUtilityConfigure.isEnvironmentPrefixInput(undefined),
    ];

    deepStrictEqual(results, [
      'Use one uppercase word containing only letters or digits, starting with a letter, followed by "_" (for example, "CBN_").',
      'Use one uppercase word containing only letters or digits, starting with a letter, followed by "_" (for example, "CBN_").',
      'Use one uppercase word containing only letters or digits, starting with a letter, followed by "_" (for example, "CBN_").',
      'Use one uppercase word containing only letters or digits, starting with a letter, followed by "_" (for example, "CBN_").',
      'Use one uppercase word containing only letters or digits, starting with a letter, followed by "_" (for example, "CBN_").',
    ]);

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Is Non Empty Literal Input.
 *
 * @since 0.18.0
 */
describe('CliUtilityConfigure.isNonEmptyLiteralInput', () => {
  it('returns the error message for an empty string', () => {
    const result: Tests_Cli_Utility_Configure_CliUtilityConfigureIsNonEmptyLiteralInput_ReturnsTheErrorMessageForAnEmptyString_Result = CliUtilityConfigure.isNonEmptyLiteralInput('');

    strictEqual(result, 'This field is required.');

    return;
  });

  it('returns the error message for whitespace-only input', () => {
    const result: Tests_Cli_Utility_Configure_CliUtilityConfigureIsNonEmptyLiteralInput_ReturnsTheErrorMessageForWhitespaceOnlyInput_Result = CliUtilityConfigure.isNonEmptyLiteralInput('   ');

    strictEqual(result, 'This field is required.');

    return;
  });

  it('returns true for a non-empty string', () => {
    const result: Tests_Cli_Utility_Configure_CliUtilityConfigureIsNonEmptyLiteralInput_ReturnsTrueForANonEmptyString_Result = CliUtilityConfigure.isNonEmptyLiteralInput('./action.yml');

    strictEqual(result, true);

    return;
  });

  it('returns the error message for non-string input', () => {
    const result: Tests_Cli_Utility_Configure_CliUtilityConfigureIsNonEmptyLiteralInput_ReturnsTheErrorMessageForNonStringInput_Result = CliUtilityConfigure.isNonEmptyLiteralInput(undefined);

    strictEqual(result, 'This field is required.');

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Is Ignore File Path Input.
 *
 * @since 0.34.0
 */
describe('CliUtilityConfigure.isIgnoreFilePathInput', () => {
  it('accepts root Docker and nested Git or asset paths', () => {
    const results: Tests_Cli_Utility_Configure_CliUtilityConfigureIsIgnoreFilePathInput_AcceptsRootDockerAndNestedGitOrAssetPaths_Results = [
      CliUtilityConfigure.isIgnoreFilePathInput('./.dockerignore'),
      CliUtilityConfigure.isIgnoreFilePathInput('./apps/api/.gitignore'),
      CliUtilityConfigure.isIgnoreFilePathInput('./apps/site/public/.assetsignore'),
    ];

    deepStrictEqual(results, [
      true,
      true,
      true,
    ]);

    return;
  });

  it('rejects a workspace-local Dockerignore', () => {
    const result: Tests_Cli_Utility_Configure_CliUtilityConfigureIsIgnoreFilePathInput_RejectsAWorkspaceLocalDockerignore_Result = CliUtilityConfigure.isIgnoreFilePathInput('./apps/api/.dockerignore');

    strictEqual(result, 'Use a project-relative .gitignore or .assetsignore path, or the root path ./.dockerignore.');

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Is Optional Workflow Timeout Input.
 *
 * @since 0.33.0
 */
describe('CliUtilityConfigure.isOptionalWorkflowTimeoutInput', () => {
  it('accepts blank input and whole numbers from 1 through 360', () => {
    const result: Tests_Cli_Utility_Configure_CliUtilityConfigureIsOptionalWorkflowTimeoutInput_AcceptsBlankInputAndWholeNumbersFrom1Through360_Result = [
      CliUtilityConfigure.isOptionalWorkflowTimeoutInput(''),
      CliUtilityConfigure.isOptionalWorkflowTimeoutInput('1'),
      CliUtilityConfigure.isOptionalWorkflowTimeoutInput('360'),
    ];

    deepStrictEqual(result, [
      true,
      true,
      true,
    ]);

    return;
  });

  it('rejects values outside the supported GitHub range', () => {
    const result: Tests_Cli_Utility_Configure_CliUtilityConfigureIsOptionalWorkflowTimeoutInput_RejectsValuesOutsideTheSupportedGitHubRange_Result = [
      CliUtilityConfigure.isOptionalWorkflowTimeoutInput('0'),
      CliUtilityConfigure.isOptionalWorkflowTimeoutInput('361'),
      CliUtilityConfigure.isOptionalWorkflowTimeoutInput('1.5'),
      CliUtilityConfigure.isOptionalWorkflowTimeoutInput(undefined),
    ];

    deepStrictEqual(result, [
      'Enter a whole number from 1 through 360, or leave the field blank.',
      'Enter a whole number from 1 through 360, or leave the field blank.',
      'Enter a whole number from 1 through 360, or leave the field blank.',
      'Enter a whole number from 1 through 360, or leave the field blank.',
    ]);

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Is Workflow Step Timeout Input.
 *
 * @since 0.39.0
 */
describe('CliUtilityConfigure.isWorkflowStepTimeoutInput', () => {
  it('accepts supported kinds and timeouts', () => {
    const result: Tests_Cli_Utility_Configure_CliUtilityConfigureIsWorkflowStepTimeoutInput_AcceptsSupportedKindsAndTimeouts_Result = [
      CliUtilityConfigure.isWorkflowStepTimeoutInput(''),
      CliUtilityConfigure.isWorkflowStepTimeoutInput('{"install":10,"deploy":30}'),
      CliUtilityConfigure.isWorkflowStepTimeoutInput('{"checkout":1,"attest":360}'),
    ];

    deepStrictEqual(result, [
      true,
      true,
      true,
    ]);

    return;
  });

  it('rejects unknown kinds and invalid timeouts', () => {
    const result: Tests_Cli_Utility_Configure_CliUtilityConfigureIsWorkflowStepTimeoutInput_RejectsUnknownKindsAndInvalidTimeouts_Result = [
      CliUtilityConfigure.isWorkflowStepTimeoutInput('{"mystery":5}'),
      CliUtilityConfigure.isWorkflowStepTimeoutInput('{"install":0}'),
      CliUtilityConfigure.isWorkflowStepTimeoutInput('{"deploy":361}'),
    ];

    deepStrictEqual(result, [
      'Unknown step kind "mystery". Allowed kinds: checkout, setup, install, build, check, artifact, registry, deploy, attest, summary.',
      'Enter a whole number from 1 through 360 for "install".',
      'Enter a whole number from 1 through 360 for "deploy".',
    ]);

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt Environment Section.
 *
 * @since 0.21.0
 */
describe('prompt environment section', () => {
  it('adds a global secret value', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_Responses = [
      {
        action: {
          kind: 'scope',
          scope: 'project',
        },
      },
      { action: { kind: 'prefix' } },
      { prefix: 'ACME_' },
      { action: { kind: 'add' } },
      { key: 'MY_SECRET' },
      { secret: true },
    ];

    vi.mocked(prompts).mockImplementation(() => {
      const next: Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const config: Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_Config = {};
    const promptEnvironment: Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_PromptEnvironment = Reflect.get(CliUtilityConfigure, 'promptEnvironment') as Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_PromptEnvironment;

    await promptEnvironment(config);

    const globalVariables: Tests_Cli_Utility_Configure_PromptEnvironmentSection_AddsAGlobalSecretValue_GlobalVariables = (config['environment'] !== undefined && config['environment']['project'] !== undefined) ? config['environment']['project']['variables'] : undefined;

    deepStrictEqual(globalVariables, [{
      key: 'MY_SECRET',
      reach: 'managed',
      secret: true,
    }]);

    return;
  });

  it('prompts before removing a value', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_Responses = [
      {
        action: {
          kind: 'scope',
          scope: 'project',
        },
      },
      {
        action: {
          kind: 'remove',
          index: 0,
        },
      },
      { confirm: true },
      { dropLocal: false },
    ];
    const capturedQuestions: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_CapturedQuestions = [];

    vi.mocked(prompts).mockImplementation((questions) => {
      const question: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_Question = (Array.isArray(questions) === true) ? questions[0] as Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_Question : questions;

      capturedQuestions.push(question);

      const next: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const config: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_Config = {
      environment: {
        project: {
          prefix: 'G_',
          variables: [{
            key: 'OLD',
            reach: 'managed',
            secret: true,
          }],
        },
      },
    };
    const promptEnvironment: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_PromptEnvironment = Reflect.get(CliUtilityConfigure, 'promptEnvironment') as Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_PromptEnvironment;

    await promptEnvironment(config);

    const removeQuestion: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_RemoveQuestion = capturedQuestions.find((entry) => entry['type'] === 'confirm' && String(entry['message']).includes('Remove'));
    const globalBlock: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PromptsBeforeRemovingAValue_GlobalBlock = (config['environment'] !== undefined) ? config['environment']['project'] : undefined;

    ok(removeQuestion !== undefined, 'Expected a removal confirmation prompt before deleting the value');
    ok(globalBlock !== undefined && globalBlock['variables'] === undefined, 'Expected the removed value to be gone from the project block');

    return;
  });

  it('offers the repo root workspace and adds its namespace', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_Responses = [
      {
        action: {
          kind: 'scope',
          scope: 'workspace',
          appPath: './',
        },
      },
      { action: { kind: 'prefix' } },
      { prefix: 'ROOT_' },
    ];
    const capturedQuestions: Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_CapturedQuestions = [];

    vi.mocked(prompts).mockImplementation((questions) => {
      const question: Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_Question = (Array.isArray(questions) === true) ? questions[0] as Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_Question : questions;

      capturedQuestions.push(question);

      const next: Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const config: Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_Config = {
      workspaces: {
        './': {
          name: 'project',
          role: 'project',
          policy: 'freezable',
        },
        './packages/lib': {
          name: 'lib',
          role: 'package',
          policy: 'distributable',
        },
      },
    };
    const promptEnvironment: Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_PromptEnvironment = Reflect.get(CliUtilityConfigure, 'promptEnvironment') as Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_PromptEnvironment;

    await promptEnvironment(config);

    const rootQuestion: Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_RootQuestion = capturedQuestions.find((entry) => entry['type'] === 'select' && JSON.stringify(entry['choices']).includes('"appPath":"./"') === true);
    const rootBlock: Tests_Cli_Utility_Configure_PromptEnvironmentSection_OffersTheRepoRootWorkspaceAndAddsItsNamespace_RootBlock = (config['environment'] !== undefined && config['environment']['workspaces'] !== undefined) ? config['environment']['workspaces']['./'] : undefined;

    ok(rootQuestion !== undefined, 'Expected the environment menu to offer the repo root "./" workspace');
    ok(rootBlock !== undefined && rootBlock['prefix'] === 'ROOT_', 'Expected the repo root namespace to be saved with its prefix');

    return;
  });

  it('rejects adding a value when the namespace has no prefix', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_Responses = [
      {
        action: {
          kind: 'scope',
          scope: 'project',
        },
      },
      { action: { kind: 'add' } },
      { action: { kind: 'back' } },
    ];

    vi.mocked(prompts).mockImplementation(() => {
      const next: Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const customizedLoggerMock: Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_CustomizedLoggerMock = {
      debug: vi.fn(),
      dev: vi.fn(),
      info: vi.fn(),
      warn: vi.fn(),
      error: vi.fn(),
    };
    const loggerCustomizeSpy: Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_LoggerCustomizeSpy = vi.spyOn(toolkit['Logger'], 'customize').mockReturnValue(customizedLoggerMock as Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_LoggerCustomizeReturn);
    const config: Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_Config = {};
    const promptEnvironment: Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_PromptEnvironment = Reflect.get(CliUtilityConfigure, 'promptEnvironment') as Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_PromptEnvironment;

    await promptEnvironment(config);

    const errorCalls: Tests_Cli_Utility_Configure_PromptEnvironmentSection_RejectsAddingAValueWhenTheNamespaceHasNoPrefix_ErrorCalls = customizedLoggerMock['error']['mock']['calls'];

    loggerCustomizeSpy.mockRestore();

    ok(
      errorCalls.some((call) => typeof call[0] === 'string' && call[0].includes('prefix') === true),
      'Expected a rejection telling the user to set a prefix before adding values',
    );
    ok(config['environment'] === undefined, 'Expected no namespace to persist without a prefix');

    return;
  });

  it('saves sample-only values for a workspace secret', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesSampleOnlyValuesForAWorkspaceSecret_Responses = [
      { key: 'TURNSTILE_SECRET_KEY' },
      { reach: 'runtime' },
      { secret: true },
      { sampleValues: true },
      {
        development: 'value',
        staging: 'skip',
        production: 'skip',
      },
      { development: '1x0000000000000000000000000000000AA' },
    ];

    vi.mocked(prompts).mockImplementation(() => Promise.resolve(responses.shift() ?? {}));

    const promptEnvironmentValueForm: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesSampleOnlyValuesForAWorkspaceSecret_PromptEnvironmentValueForm = Reflect.get(CliUtilityConfigure, 'promptEnvironmentValueForm') as Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesSampleOnlyValuesForAWorkspaceSecret_PromptEnvironmentValueForm;
    const result: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesSampleOnlyValuesForAWorkspaceSecret_Result = await promptEnvironmentValueForm(undefined, true);

    deepStrictEqual(result, {
      key: 'TURNSTILE_SECRET_KEY',
      reach: 'runtime',
      secret: true,
      sampleValues: {
        development: '1x0000000000000000000000000000000AA',
      },
    });

    return;
  });

  it('saves an explicit empty sample value', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesAnExplicitEmptySampleValue_Responses = [
      { key: 'TURNSTILE_SITE_KEY' },
      { reach: 'build' },
      { secret: false },
      { defaultValue: 'site-key-default' },
      { sampleValues: true },
      {
        development: 'skip',
        staging: 'empty',
        production: 'skip',
      },
    ];
    const capturedQuestions: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesAnExplicitEmptySampleValue_CapturedQuestions = [];

    vi.mocked(prompts).mockImplementation((questions) => {
      capturedQuestions.push(questions);

      return Promise.resolve(responses.shift() ?? {});
    });

    const promptEnvironmentValueForm: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesAnExplicitEmptySampleValue_PromptEnvironmentValueForm = Reflect.get(CliUtilityConfigure, 'promptEnvironmentValueForm') as Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesAnExplicitEmptySampleValue_PromptEnvironmentValueForm;
    const result: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesAnExplicitEmptySampleValue_Result = await promptEnvironmentValueForm(undefined, true);

    deepStrictEqual(result, {
      key: 'TURNSTILE_SITE_KEY',
      reach: 'build',
      secret: false,
      defaultValue: 'site-key-default',
      sampleValues: {
        staging: '',
      },
    });
    strictEqual(capturedQuestions.length, 6, 'Expected no text prompt when no profile chose "Set a value"');

    return;
  });

  it('saves the build and runtime choice as a reach list', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_Responses = [
      { key: 'URL' },
      { reach: 'build-runtime' },
      { secret: false },
      { defaultValue: 'https://example.com' },
    ];
    const capturedQuestions: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_CapturedQuestions = [];

    vi.mocked(prompts).mockImplementation((questions) => {
      const question: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_Question = (Array.isArray(questions) === true) ? questions[0] as Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_Question : questions;

      capturedQuestions.push(question);

      const next: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const promptEnvironmentValueForm: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_PromptEnvironmentValueForm = Reflect.get(CliUtilityConfigure, 'promptEnvironmentValueForm') as Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_PromptEnvironmentValueForm;
    const result: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_Result = await promptEnvironmentValueForm(undefined, true);
    const reachQuestion: Tests_Cli_Utility_Configure_PromptEnvironmentSection_SavesTheBuildAndRuntimeChoiceAsAReachList_ReachQuestion = capturedQuestions.find((entry) => entry['name'] === 'reach');

    ok(reachQuestion !== undefined, 'Expected a reach prompt for a workspace value');
    ok(JSON.stringify(reachQuestion['choices']).includes('{"title":"build and runtime (GitHub, baked into the build and synced to the server)","value":"build-runtime"}') === true, 'Expected the reach prompt to offer the build and runtime choice');

    deepStrictEqual(result, {
      key: 'URL',
      reach: [
        'build',
        'runtime',
      ],
      secret: false,
      defaultValue: 'https://example.com',
    });

    return;
  });

  it('preselects the build and runtime choice when editing a list value', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_Responses = [
      { key: 'URL' },
      { reach: 'build-runtime' },
      { secret: true },
    ];
    const capturedQuestions: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_CapturedQuestions = [];

    vi.mocked(prompts).mockImplementation((questions) => {
      const question: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_Question = (Array.isArray(questions) === true) ? questions[0] as Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_Question : questions;

      capturedQuestions.push(question);

      const next: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const promptEnvironmentValueForm: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_PromptEnvironmentValueForm = Reflect.get(CliUtilityConfigure, 'promptEnvironmentValueForm') as Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_PromptEnvironmentValueForm;
    const result: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_Result = await promptEnvironmentValueForm({
      key: 'URL',
      reach: [
        'build',
        'runtime',
      ],
      secret: true,
    }, true);
    const reachQuestion: Tests_Cli_Utility_Configure_PromptEnvironmentSection_PreselectsTheBuildAndRuntimeChoiceWhenEditingAListValue_ReachQuestion = capturedQuestions.find((entry) => entry['name'] === 'reach');

    ok(reachQuestion !== undefined, 'Expected a reach prompt for a workspace value');
    strictEqual(reachQuestion['initial'], 4, 'Expected the build and runtime choice to be preselected');

    deepStrictEqual(result, {
      key: 'URL',
      reach: [
        'build',
        'runtime',
      ],
      secret: true,
    });

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Standalone Environment Status.
 *
 * @since 0.21.0
 */
describe('standalone environment status', () => {
  it('runs the status computation without entering the interactive flow', async () => {
    const config: Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_Config = {
      environment: {
        project: {
          prefix: 'ACME_',
          variables: [{
            key: 'TOKEN',
            reach: 'managed',
            secret: true,
          }],
        },
      },
    };
    const runner: Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_Runner = CliUtilityConfigure;
    const checkPathSpy: Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_CheckPathSpy = vi.spyOn(runner as Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_CheckPathTarget, 'checkPath').mockResolvedValue(true);
    const loadSpy: Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_LoadSpy = vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue(config);
    const saveSpy: Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_SaveSpy = vi.spyOn(LibNovaConfig.prototype, 'save').mockResolvedValue(undefined);
    const readSpy: Tests_Cli_Utility_Configure_StandaloneEnvironmentStatus_RunsTheStatusComputationWithoutEnteringTheInteractiveFlow_ReadSpy = vi.spyOn(libEnvGithub, 'read').mockResolvedValue({
      available: true,
      variables: [],
      secrets: [],
    });

    vi.mocked(prompts).mockResolvedValue({ lockStepVersioning: true });

    await CliUtilityConfigure.run({ status: true });

    ok(readSpy.mock.calls.length > 0, 'Expected the standalone status to compute the GitHub status');
    ok(vi.mocked(prompts).mock.calls.length === 0, 'Expected the read-only status to skip the interactive menu');
    ok(saveSpy.mock.calls.length === 0, 'Expected the read-only status to write nothing');

    checkPathSpy.mockRestore();

    loadSpy.mockRestore();

    saveSpy.mockRestore();

    readSpy.mockRestore();

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Reconcile Stub Notice.
 *
 * @since 0.21.0
 */
describe('reconcile stub notice', () => {
  it('lists the created placeholder stubs and tells the user to set real values', async () => {
    const config: Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_Config = {
      environment: {
        project: {
          prefix: 'ACME_',
          variables: [{
            key: 'TOKEN',
            reach: 'managed',
            secret: true,
          }],
        },
      },
    };
    const readSpy: Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_ReadSpy = vi.spyOn(libEnvGithub, 'read').mockResolvedValue({
      available: true,
      variables: [],
      secrets: [],
    });

    // Bypass the confirm-gated gh channel and hand back a created result so the assertion targets
    // the notice surfacing alone; the real plan still classifies "ACME_TOKEN" as a created stub.
    const applySpy: Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_ApplySpy = vi.spyOn(libEnvReconcile, 'apply').mockResolvedValue({
      available: true,
      done: ['ACME_TOKEN'],
      remaining: [],
    });
    const customizedLoggerMock: Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_CustomizedLoggerMock = {
      debug: vi.fn(),
      dev: vi.fn(),
      info: vi.fn(),
      warn: vi.fn(),
      error: vi.fn(),
    };
    const loggerCustomizeSpy: Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_LoggerCustomizeSpy = vi.spyOn(toolkit['Logger'], 'customize').mockReturnValue(customizedLoggerMock as Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_LoggerCustomizeReturn);
    const promptEnvironmentReconcile: Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_PromptEnvironmentReconcile = Reflect.get(CliUtilityConfigure, 'promptEnvironmentReconcile') as Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_PromptEnvironmentReconcile;

    await promptEnvironmentReconcile(config, true);

    const warnCalls: Tests_Cli_Utility_Configure_ReconcileStubNotice_ListsTheCreatedPlaceholderStubsAndTellsTheUserToSetRealValues_WarnCalls = customizedLoggerMock['warn']['mock']['calls'];

    ok(
      warnCalls.some((call) => (
        typeof call[0] === 'string'
        && call[0].includes('ACME_TOKEN') === true
        && call[0].includes('before deploying') === true
      )),
      'Expected a notice listing the created placeholder stub and instructing the user to set real values before deploying',
    );

    readSpy.mockRestore();

    applySpy.mockRestore();

    loggerCustomizeSpy.mockRestore();

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Read Local Filled Keys.
 *
 * @since 0.21.0
 */
describe('read local filled keys', () => {
  it('returns only genuinely filled keys', async () => {
    const sandboxRoot: Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_SandboxRoot = await mkdtemp(join(tmpdir(), `nova-${'test'}-`));
    const appDirectory: Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_AppDirectory = join(sandboxRoot, 'apps', 'site');

    await mkdir(appDirectory, { recursive: true });

    // A filled line is kept; empty-quoted, empty-bare, and whitespace-only are dropped. LOG_LEVEL
    // is a reserved scaffold default written empty, so it drops here too (the reserved-key exemption
    // for filled values lives downstream in libEnvStatus.localOrphans, not in this reader).
    const envContents: Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_EnvContents = [
      'API_KEY="filled-value"',
      'EMPTY_QUOTED=""',
      'EMPTY_BARE=',
      'WHITESPACE_ONLY=    ',
      'LOG_LEVEL=""',
    ].join('\n');

    await writeFile(join(appDirectory, '.env'), envContents, 'utf-8');

    const config: Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_Config = {
      environment: {
        workspaces: {
          './apps/site': {
            prefix: 'CBN_',
            variables: [],
          },
        },
      },
    };
    const cwdSpy: Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_CwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(sandboxRoot);
    const readLocalFilledKeys: Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_ReadLocalFilledKeys = Reflect.get(CliUtilityConfigure, 'readLocalFilledKeys') as Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_ReadLocalFilledKeys;
    const filled: Tests_Cli_Utility_Configure_ReadLocalFilledKeys_ReturnsOnlyGenuinelyFilledKeys_Filled = await readLocalFilledKeys(config);

    cwdSpy.mockRestore();

    deepStrictEqual(filled['./apps/site'], ['API_KEY'], 'only the filled non-reserved key is returned');

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Find Plain Sample Leftovers.
 *
 * @since 0.42.0
 */
describe('find plain sample leftovers', () => {
  it('flags a plain env sample only while profiles are enabled', async () => {
    const sandboxRoot: Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_SandboxRoot = await mkdtemp(join(tmpdir(), `nova-${'test'}-`));
    const siteDirectory: Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_SiteDirectory = join(sandboxRoot, 'apps', 'site');
    const workerDirectory: Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_WorkerDirectory = join(sandboxRoot, 'apps', 'worker');

    await mkdir(siteDirectory, { recursive: true });
    await mkdir(workerDirectory, { recursive: true });

    await writeFile(join(siteDirectory, '.env.sample'), 'SITE_KEY=""\n', 'utf-8');
    await writeFile(join(workerDirectory, '.env.development.sample'), 'WORKER_KEY=""\n', 'utf-8');

    const profilesConfig: Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_ProfilesConfig = {
      environment: {
        profiles: {
          enabled: true,
        },
        workspaces: {
          './apps/site': {
            prefix: 'SITE_',
            variables: [],
          },
          './apps/worker': {
            prefix: 'WORKER_',
            variables: [],
          },
        },
      },
    };
    const plainConfig: Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_PlainConfig = {
      environment: {
        workspaces: {
          './apps/site': {
            prefix: 'SITE_',
            variables: [],
          },
        },
      },
    };
    const cwdSpy: Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_CwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(sandboxRoot);
    const findPlainSampleLeftovers: Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_FindPlainSampleLeftovers = Reflect.get(CliUtilityConfigure, 'findPlainSampleLeftovers') as Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_FindPlainSampleLeftovers;
    const profilesLeftovers: Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_ProfilesLeftovers = await findPlainSampleLeftovers(profilesConfig);
    const plainLeftovers: Tests_Cli_Utility_Configure_FindPlainSampleLeftovers_FlagsAPlainEnvSampleOnlyWhileProfilesAreEnabled_PlainLeftovers = await findPlainSampleLeftovers(plainConfig);

    cwdSpy.mockRestore();

    deepStrictEqual(profilesLeftovers, [join('apps', 'site', '.env.sample')], 'only the app still holding a plain sample is flagged');

    deepStrictEqual(plainLeftovers, [], 'a plain sample is expected while profiles are off');

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt Flow.
 *
 * @since 0.32.0
 */
describe('prompt flow', () => {
  it('exposes every top-level config category', async () => {
    const capturedQuestions: Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_CapturedQuestions = [];

    vi.mocked(prompts).mockImplementation((questions) => {
      const question: Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Question = (Array.isArray(questions) === true) ? questions[0] as Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Question : questions;

      capturedQuestions.push(question);

      const next: Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Next = { action: 'cancel' };

      return Promise.resolve(next);
    });

    const config: Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Config = {};
    const promptFlow: Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_PromptFlow = Reflect.get(CliUtilityConfigure, 'promptFlow') as Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_PromptFlow;
    const result: Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Result = await promptFlow(config);
    const categoryQuestion: Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_CategoryQuestion = capturedQuestions[0];

    ok(categoryQuestion !== undefined);

    const configuredChoices: Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_ConfiguredChoices = categoryQuestion['choices'];
    const categoryChoices: Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_CategoryChoices = (Array.isArray(configuredChoices) === true) ? configuredChoices : [];
    const values: Tests_Cli_Utility_Configure_PromptFlow_ExposesEveryTopLevelConfigCategory_Values = categoryChoices.map((choice) => {
      if (
        typeof choice === 'object'
        && choice !== null
        && 'value' in choice
      ) {
        return choice.value;
      }

      return undefined;
    });

    strictEqual(result, 'cancel');
    deepStrictEqual(values, [
      'project',
      'entities',
      'emails',
      'github',
      'dockerHub',
      'workflows',
      'urls',
      'readme',
      'workspaces',
      'artifacts',
      'ignoreFiles',
      'attributeFiles',
      'agents',
      'recipes',
      'environment',
      'settings',
      'save',
      'cancel',
    ]);
    deepStrictEqual(Object.keys(configFieldCoverage), values.slice(0, -2));

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt Docker Hub.
 *
 * @since 0.40.0
 */
describe('prompt Docker Hub', () => {
  it('configures repository settings and recipes', async () => {
    vi.mocked(prompts)
      .mockResolvedValueOnce({
        dockerHubNamespace: 'mrjackyliang',
        dockerHubRepository: 'transmission-vpn',
        dockerHubVisibility: 'public',
        dockerHubCategories: ['networking'],
        dockerHubImmutableTags: true,
      })
      .mockResolvedValueOnce({
        dockerHubImmutableTagsRules: '["^v\\\\d+$"]',
      })
      .mockResolvedValueOnce({
        dockerHubRecipeSyncIdentity: true,
        dockerHubRecipeSyncPolicies: true,
      });

    const config: Tests_Cli_Utility_Configure_PromptDockerHub_ConfiguresRepositorySettingsAndRecipes_Config = {};
    const promptDockerHub: Tests_Cli_Utility_Configure_PromptDockerHub_ConfiguresRepositorySettingsAndRecipes_PromptDockerHub = Reflect.get(CliUtilityConfigure, 'promptDockerHub') as Tests_Cli_Utility_Configure_PromptDockerHub_ConfiguresRepositorySettingsAndRecipes_PromptDockerHub;
    const result: Tests_Cli_Utility_Configure_PromptDockerHub_ConfiguresRepositorySettingsAndRecipes_Result = await promptDockerHub(config);

    strictEqual(result, 'back');
    deepStrictEqual(config['dockerHub'], {
      namespace: 'mrjackyliang',
      repository: 'transmission-vpn',
      visibility: 'public',
      categories: ['networking'],
      immutableTags: {
        enabled: true,
        rules: ['^v\\d+$'],
      },
    });
    deepStrictEqual(config['recipes']!['docker-hub'], {
      'sync-identity': { enabled: true },
      'sync-policies': { enabled: true },
    });

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt Project.
 *
 * @since 0.40.0
 */
describe('prompt project', () => {
  it('enforces the Docker Hub short description limit', async () => {
    const capturedQuestions: Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_CapturedQuestions = [];

    vi.mocked(prompts).mockImplementation((questions) => {
      capturedQuestions.push(...((Array.isArray(questions) === true) ? questions : [questions]));

      return Promise.resolve({});
    });

    const config: Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_Config = {
      project: {
        description: { short: 'x'.repeat(87) },
      },
      dockerHub: {
        namespace: 'mrjackyliang',
        repository: 'transmission-vpn',
      },
    };
    const promptProject: Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_PromptProject = Reflect.get(CliUtilityConfigure, 'promptProject') as Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_PromptProject;
    const result: Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_Result = await promptProject(config);
    const shortQuestion: Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_ShortQuestion = capturedQuestions.find((question) => question['name'] === 'projectDescriptionShort');

    strictEqual(result, 'back');
    strictEqual(shortQuestion!['message'], 'Short description (87/100)');

    const validate: Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_Validate = shortQuestion!['validate'] as Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_Validate;
    const validationResult: Tests_Cli_Utility_Configure_PromptProject_EnforcesTheDockerHubShortDescriptionLimit_ValidationResult = await validate('x'.repeat(101));

    strictEqual(validationResult, 'The "project.description.short" field has 101 characters, but Docker Hub allows at most 100. Shorten "project.description.short", or set "dockerHub.description" to give Docker Hub its own text.');

    return;
  });

  it('enforces the topic rules on keywords', async () => {
    const capturedQuestions: Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_CapturedQuestions = [];

    vi.mocked(prompts).mockImplementation((questions) => {
      capturedQuestions.push(...((Array.isArray(questions) === true) ? questions : [questions]));

      return Promise.resolve({});
    });

    const config: Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_Config = {
      project: {
        keywords: [
          'monorepo',
          'cli',
        ],
      },
      github: {
        owner: 'example',
        repo: 'widget',
      },
      recipes: {
        github: {
          'sync-identity': {
            enabled: true,
          },
        },
      },
    };
    const promptProject: Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_PromptProject = Reflect.get(CliUtilityConfigure, 'promptProject') as Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_PromptProject;

    await promptProject(config);

    const keywordsQuestion: Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_KeywordsQuestion = capturedQuestions.find((question) => question['name'] === 'projectKeywords');

    strictEqual(keywordsQuestion!['message'], 'Keywords (comma separated, 2/20)');

    const validate: Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_Validate = keywordsQuestion!['validate'] as Tests_Cli_Utility_Configure_PromptProject_EnforcesTheTopicRulesOnKeywords_Validate;

    strictEqual(await validate('monorepo, cli-tool'), true);
    strictEqual(await validate('Mono Repo'), 'The "project.keywords" field has "Mono Repo", but GitHub topics allow only lowercase letters, numbers, and hyphens, starting with a letter or number. Change "project.keywords", or set "github.topics" to give GitHub topics their own list.');

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt GitHub.
 *
 * @since 0.32.0
 */
describe('prompt GitHub', () => {
  it('edits every basic GitHub field without dropping focused sections', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Responses = [
      { githubOwner: 'new-owner' },
      { githubRepo: 'new-repository' },
      {
        githubRecipeSyncActions: true,
        githubRecipeSyncFeatures: true,
        githubRecipeSyncIdentity: true,
        githubRecipeSyncLabels: true,
        githubRecipeSyncPolicies: true,
        githubRecipeSyncRulesets: true,
        githubRecipeSyncSecurity: true,
      },
      { githubTopics: 'nova, tooling' },
      {
        githubFeaturesIssues: true,
        githubFeaturesWiki: false,
        githubFeaturesProjects: true,
        githubFeaturesDiscussions: false,
        githubFeaturesSponsorships: true,
      },
      { githubPoliciesVisibility: 'public' },
      { githubPoliciesDefaultBranch: 'main' },
      {
        githubPoliciesMergeMethodsMerge: false,
        githubPoliciesMergeMethodsSquash: true,
        githubPoliciesMergeMethodsRebase: false,
      },
      { githubPoliciesAutoDeleteHeadBranch: true },
      {
        bugReportFields: [
          'nodejs',
          'screenshots',
        ],
      },
    ];

    vi.mocked(prompts).mockImplementation(() => {
      const next: Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const config: Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Config = {
      github: {
        owner: 'old-owner',
        repo: 'old-repository',
        topics: ['old'],
        policies: {
          defaultBranch: 'develop',
          mergeCommit: {
            title: 'pull-request-title',
          },
          autoMerge: true,
        },
        actions: {
          enabled: true,
        },
        labels: [{
          name: 'bug',
          color: 'ff0000',
        }],
        rulesets: {
          defaultBranch: {
            enforcement: 'active',
          },
        },
        security: {
          vulnerabilityAlerts: true,
        },
      },
      recipes: {
        github: {
          'sync-labels': {
            enabled: false,
            settings: {
              includeArchived: true,
            },
          },
        },
      },
    };
    const promptGithub: Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_PromptGithub = Reflect.get(CliUtilityConfigure, 'promptGithub') as Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_PromptGithub;
    const result: Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Result = await promptGithub(config);
    const github: Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Github = config['github'];
    const recipes: Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_Recipes = config['recipes'];

    strictEqual(result, 'back');
    ok(github !== undefined);
    ok(recipes !== undefined);
    const githubRecipes: Tests_Cli_Utility_Configure_PromptGitHub_EditsEveryBasicGitHubFieldWithoutDroppingFocusedSections_GithubRecipes = recipes['github'];

    ok(githubRecipes !== undefined);
    deepStrictEqual(github, {
      owner: 'new-owner',
      repo: 'new-repository',
      topics: [
        'nova',
        'tooling',
      ],
      features: {
        issues: true,
        wiki: false,
        projects: true,
        discussions: false,
        sponsorships: true,
      },
      policies: {
        visibility: 'public',
        defaultBranch: 'main',
        mergeMethods: {
          merge: false,
          squash: true,
          rebase: false,
        },
        mergeCommit: {
          title: 'pull-request-title',
        },
        autoDeleteHeadBranch: true,
        autoMerge: true,
      },
      security: {
        vulnerabilityAlerts: true,
      },
      rulesets: {
        defaultBranch: {
          enforcement: 'active',
        },
      },
      actions: {
        enabled: true,
      },
      labels: [{
        name: 'bug',
        color: 'ff0000',
      }],
      issueTemplate: {
        bugReportFields: [
          'nodejs',
          'screenshots',
        ],
      },
    });
    deepStrictEqual(githubRecipes['sync-actions'], { enabled: true });
    deepStrictEqual(githubRecipes['sync-labels'], {
      enabled: true,
      settings: {
        includeArchived: true,
      },
    });

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt Agents.
 *
 * @since 0.32.0
 */
describe('prompt agents', () => {
  it('removes the optional field when no tools are selected', async () => {
    vi.mocked(prompts).mockResolvedValue({ agents: [] });

    const config: Tests_Cli_Utility_Configure_PromptAgents_RemovesTheOptionalFieldWhenNoToolsAreSelected_Config = {
      agents: [
        'claude-code',
        'codex',
      ],
    };
    const promptAgents: Tests_Cli_Utility_Configure_PromptAgents_RemovesTheOptionalFieldWhenNoToolsAreSelected_PromptAgents = Reflect.get(CliUtilityConfigure, 'promptAgents') as Tests_Cli_Utility_Configure_PromptAgents_RemovesTheOptionalFieldWhenNoToolsAreSelected_PromptAgents;
    const result: Tests_Cli_Utility_Configure_PromptAgents_RemovesTheOptionalFieldWhenNoToolsAreSelected_Result = await promptAgents(config);

    strictEqual(result, 'back');
    strictEqual('agents' in config, false);

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt GitHub Actions.
 *
 * @since 0.32.0
 */
describe('prompt GitHub actions', () => {
  it('edits every actions field', async () => {
    vi.mocked(prompts).mockResolvedValue({
      enabled: true,
      allowedActions: 'selected',
      shaPinningRequired: true,
      selectedActionsGithubOwned: true,
      selectedActionsVerified: false,
      selectedActionsPatterns: 'example/action@*, another/action@*',
      defaultWorkflowPermissions: 'read',
      canApprovePullRequestReviews: false,
      artifactRetentionDays: '14',
    });

    const config: Tests_Cli_Utility_Configure_PromptGitHubActions_EditsEveryActionsField_Config = {
      github: {
        owner: 'example',
      },
    };
    const promptGithubActions: Tests_Cli_Utility_Configure_PromptGitHubActions_EditsEveryActionsField_PromptGithubActions = Reflect.get(CliUtilityConfigure, 'promptGithubActions') as Tests_Cli_Utility_Configure_PromptGitHubActions_EditsEveryActionsField_PromptGithubActions;
    const result: Tests_Cli_Utility_Configure_PromptGitHubActions_EditsEveryActionsField_Result = await promptGithubActions(config);

    strictEqual(result, 'back');
    deepStrictEqual(config['github'], {
      owner: 'example',
      actions: {
        enabled: true,
        allowedActions: 'selected',
        shaPinningRequired: true,
        selectedActions: {
          githubOwned: true,
          verified: false,
          patterns: [
            'example/action@*',
            'another/action@*',
          ],
        },
        defaultWorkflowPermissions: 'read',
        canApprovePullRequestReviews: false,
        artifactRetentionDays: 14,
      },
    });

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt GitHub Labels.
 *
 * @since 0.32.0
 */
describe('prompt GitHub labels', () => {
  it('reorders labels', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Responses = [
      { action: 'move-down:0' },
      { action: 'back' },
    ];

    vi.mocked(prompts).mockImplementation(() => {
      const next: Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const config: Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Config = {
      github: {
        labels: [
          {
            name: 'first',
            color: '111111',
          },
          {
            name: 'second',
            color: '222222',
          },
        ],
      },
    };
    const promptGithubLabels: Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_PromptGithubLabels = Reflect.get(CliUtilityConfigure, 'promptGithubLabels') as Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_PromptGithubLabels;
    const result: Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Result = await promptGithubLabels(config);
    const github: Tests_Cli_Utility_Configure_PromptGitHubLabels_ReordersLabels_Github = config['github'];

    strictEqual(result, 'back');
    ok(github !== undefined);
    deepStrictEqual(github['labels'], [
      {
        name: 'second',
        color: '222222',
      },
      {
        name: 'first',
        color: '111111',
      },
    ]);

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt GitHub Repository Contracts.
 *
 * @since 0.32.0
 */
describe('prompt GitHub repository contracts', () => {
  it('edits every policy, ruleset, and security field', async () => {
    vi.mocked(prompts)
      .mockResolvedValueOnce({
        visibility: 'private',
        defaultBranch: 'develop',
        merge: true,
        squash: false,
        rebase: true,
        mergeCommitTitle: 'merge-message',
        mergeCommitMessage: 'pull-request-title',
        squashMergeTitle: 'commit-or-pull-request-title',
        squashMergeMessage: 'commit-messages',
        autoDeleteHeadBranch: true,
        autoMerge: false,
        allowUpdateBranch: true,
        webCommitSignoffRequired: false,
      })
      .mockResolvedValueOnce({
        enforcement: 'active',
        blockDeletions: true,
        blockForcePushes: false,
        requireLinearHistory: true,
        requireSignedCommits: false,
        requirePullRequest: true,
        allowedMergeMethods: [
          'squash',
          'rebase',
        ],
        dismissStaleReviews: true,
        requireCodeOwnerReview: false,
        requireLastPushApproval: true,
        requiredApprovals: '2',
        requireConversationResolution: true,
        requiredStatusChecksMode: 'list',
        requireBranchesToBeUpToDate: false,
      })
      .mockResolvedValueOnce({
        requiredStatusChecks: 'check, build',
      })
      .mockResolvedValueOnce({
        vulnerabilityAlerts: true,
        dependabotSecurityUpdates: false,
        secretScanning: true,
        pushProtection: false,
      });

    const config: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_Config = {
      github: {
        owner: 'example',
      },
    };
    const promptGithubPolicies: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PromptGithubPolicies = Reflect.get(CliUtilityConfigure, 'promptGithubPolicies') as Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PromptGithubPolicies;
    const promptGithubRulesets: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PromptGithubRulesets = Reflect.get(CliUtilityConfigure, 'promptGithubRulesets') as Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PromptGithubRulesets;
    const promptGithubSecurity: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PromptGithubSecurity = Reflect.get(CliUtilityConfigure, 'promptGithubSecurity') as Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PromptGithubSecurity;
    const policiesResult: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_PoliciesResult = await promptGithubPolicies(config);
    const rulesetsResult: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_RulesetsResult = await promptGithubRulesets(config);
    const securityResult: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_EditsEveryPolicyRulesetAndSecurityField_SecurityResult = await promptGithubSecurity(config);

    strictEqual(policiesResult, 'back');
    strictEqual(rulesetsResult, 'back');
    strictEqual(securityResult, 'back');
    deepStrictEqual(config['github'], {
      owner: 'example',
      policies: {
        visibility: 'private',
        defaultBranch: 'develop',
        mergeMethods: {
          merge: true,
          squash: false,
          rebase: true,
        },
        mergeCommit: {
          title: 'merge-message',
          message: 'pull-request-title',
        },
        squashMerge: {
          title: 'commit-or-pull-request-title',
          message: 'commit-messages',
        },
        autoDeleteHeadBranch: true,
        autoMerge: false,
        allowUpdateBranch: true,
        webCommitSignoffRequired: false,
      },
      rulesets: {
        defaultBranch: {
          enforcement: 'active',
          blockDeletions: true,
          blockForcePushes: false,
          requireLinearHistory: true,
          requireSignedCommits: false,
          requirePullRequest: true,
          allowedMergeMethods: [
            'squash',
            'rebase',
          ],
          dismissStaleReviews: true,
          requireCodeOwnerReview: false,
          requireLastPushApproval: true,
          requiredApprovals: 2,
          requireConversationResolution: true,
          requiredStatusChecks: [
            'check',
            'build',
          ],
          requireBranchesToBeUpToDate: false,
        },
      },
      security: {
        vulnerabilityAlerts: true,
        dependabotSecurityUpdates: false,
        secretScanning: true,
        pushProtection: false,
      },
    });

    return;
  });

  it('preserves and unsets explicit empty required status checks', async () => {
    vi.mocked(prompts).mockResolvedValueOnce({
      requiredStatusChecksMode: 'none',
    });

    const config: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_Config = {
      github: {
        rulesets: {
          defaultBranch: {
            requiredStatusChecks: [],
          },
        },
      },
    };
    const promptGithubRulesets: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_PromptGithubRulesets = Reflect.get(CliUtilityConfigure, 'promptGithubRulesets') as Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_PromptGithubRulesets;
    const result: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_Result = await promptGithubRulesets(config);
    const promptCall: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_PromptCall = vi.mocked(prompts).mock.calls[0];
    const questions: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_Questions = (promptCall === undefined) ? undefined : promptCall[0];
    const modeQuestion: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_ModeQuestion = (Array.isArray(questions) === true) ? questions.find((question) => question['name'] === 'requiredStatusChecksMode') : undefined;

    strictEqual(result, 'back');
    ok(modeQuestion !== undefined);
    strictEqual(modeQuestion['initial'], 1);
    deepStrictEqual(config, {
      github: {
        rulesets: {
          defaultBranch: {
            requiredStatusChecks: [],
          },
        },
      },
    });

    vi.mocked(prompts).mockResolvedValueOnce({
      requiredStatusChecksMode: 'unset',
    });

    const unsetConfig: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_UnsetConfig = {
      github: {
        rulesets: {
          defaultBranch: {
            requiredStatusChecks: [],
          },
        },
      },
    };
    const unsetResult: Tests_Cli_Utility_Configure_PromptGitHubRepositoryContracts_PreservesAndUnsetsExplicitEmptyRequiredStatusChecks_UnsetResult = await promptGithubRulesets(unsetConfig);

    strictEqual(unsetResult, 'back');
    deepStrictEqual(unsetConfig, { github: {} });

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt Ignore Files.
 *
 * @since 0.32.0
 */
describe('prompt ignore files', () => {
  it('adds bundles and patterns for a physical ignore file', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_Responses = [
      { action: 'add' },
      { path: './.dockerignore' },
      { bundles: ['nova'] },
      { action: 'patterns:./.dockerignore' },
      { action: { kind: 'add' } },
      { pattern: 'tmp/' },
      { action: { kind: 'back' } },
      { action: 'back' },
    ];

    vi.mocked(prompts).mockImplementation(() => {
      const next: Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const config: Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_Config = {};
    const promptIgnoreFiles: Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_PromptIgnoreFiles = Reflect.get(CliUtilityConfigure, 'promptIgnoreFiles') as Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_PromptIgnoreFiles;
    const result: Tests_Cli_Utility_Configure_PromptIgnoreFiles_AddsBundlesAndPatternsForAPhysicalIgnoreFile_Result = await promptIgnoreFiles(config);

    strictEqual(result, 'back');
    deepStrictEqual(config['ignoreFiles'], {
      './.dockerignore': {
        bundles: ['nova'],
        patterns: ['tmp/'],
      },
    });

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt Attribute Files.
 *
 * @since 0.49.0
 */
describe('prompt attribute files', () => {
  it('adds an entry and refuses a conflicting pattern', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_Responses = [
      { action: 'add' },
      { path: './packages/docker/.gitattributes' },
      { bundles: ['docker-scripts'] },
      { patterns: 'rootfs/** binary' },
      { action: 'add' },
      { path: './packages/docker/.gitattributes' },
      { bundles: ['docker-scripts'] },
      { patterns: '*.sh text eol=lf, *.conf text eol=lf' },
      { action: 'back' },
    ];

    vi.mocked(prompts).mockImplementation(() => {
      const next: Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    vi.spyOn(process['stderr'], 'write').mockImplementation(() => true);

    const config: Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_Config = {};
    const promptAttributeFiles: Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_PromptAttributeFiles = Reflect.get(CliUtilityConfigure, 'promptAttributeFiles') as Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_PromptAttributeFiles;
    const result: Tests_Cli_Utility_Configure_PromptAttributeFiles_AddsAnEntryAndRefusesAConflictingPattern_Result = await promptAttributeFiles(config);

    vi.restoreAllMocks();

    strictEqual(result, 'back');
    deepStrictEqual(config['attributeFiles'], {
      './packages/docker/.gitattributes': {
        bundles: ['docker-scripts'],
        patterns: [
          '*.sh text eol=lf',
          '*.conf text eol=lf',
        ],
      },
    });

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt Recipes.
 *
 * @since 0.32.0
 */
describe('prompt recipes', () => {
  it('edits closed operating-system cleanup settings', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Responses = [
      { target: 'miscellaneous' },
      {
        enabledRecipes: [
          'fix-markdown-tables',
          'remove-operating-system-files',
        ],
      },
      { settingsRecipes: [] },
      { fileNames: ['appleDouble'] },
      { fileNames: ['thumbnailDatabase'] },
      { target: 'back' },
    ];

    vi.mocked(prompts).mockImplementation(() => {
      const next: Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const config: Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Config = {};
    const promptRecipes: Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_PromptRecipes = Reflect.get(CliUtilityConfigure, 'promptRecipes') as Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_PromptRecipes;
    const result: Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Result = await promptRecipes(config);
    const recipes: Tests_Cli_Utility_Configure_PromptRecipes_EditsClosedOperatingSystemCleanupSettings_Recipes = config['recipes'];

    strictEqual(result, 'back');
    ok(recipes !== undefined);
    deepStrictEqual(recipes['miscellaneous'], {
      'fix-markdown-tables': {
        enabled: true,
      },
      'remove-operating-system-files': {
        enabled: true,
        settings: {
          linux: {},
          macos: {
            appleDouble: true,
            desktopServicesStore: false,
          },
          windows: {
            enhancedThumbnailDatabase: false,
            enhancedVistaThumbnailDatabase: false,
            thumbnailDatabase: true,
          },
        },
      },
    });

    return;
  });

  it('edits Nova Config recipe toggles', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Responses = [
      { target: 'nova-config' },
      { enabledRecipes: ['normalize-order'] },
      { settingsRecipes: [] },
      { target: 'back' },
    ];

    vi.mocked(prompts).mockImplementation(() => {
      const next: Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const config: Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Config = {};
    const promptRecipes: Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_PromptRecipes = Reflect.get(CliUtilityConfigure, 'promptRecipes') as Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_PromptRecipes;
    const result: Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Result = await promptRecipes(config);
    const recipes: Tests_Cli_Utility_Configure_PromptRecipes_EditsNovaConfigRecipeToggles_Recipes = config['recipes'];

    strictEqual(result, 'back');
    ok(recipes !== undefined);
    deepStrictEqual(recipes['nova-config'], {
      'normalize-order': {
        enabled: true,
      },
    });

    return;
  });

  it('edits recipe settings without dropping other categories', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Responses = [
      { target: 'github' },
      { enabledRecipes: ['sync-labels'] },
      { settingsRecipes: ['sync-labels'] },
      { recipeSettings: '{"includeArchived":true}' },
      { target: 'back' },
    ];

    vi.mocked(prompts).mockImplementation(() => {
      const next: Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const config: Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Config = {
      recipes: {
        license: {
          'update-copyright': { enabled: true },
        },
      },
    };
    const promptRecipes: Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_PromptRecipes = Reflect.get(CliUtilityConfigure, 'promptRecipes') as Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_PromptRecipes;
    const result: Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Result = await promptRecipes(config);
    const recipes: Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_Recipes = config['recipes'];

    strictEqual(result, 'back');
    ok(recipes !== undefined);
    deepStrictEqual(recipes['license'], {
      'update-copyright': { enabled: true },
    });
    const githubRecipes: Tests_Cli_Utility_Configure_PromptRecipes_EditsRecipeSettingsWithoutDroppingOtherCategories_GithubRecipes = recipes['github'];

    ok(githubRecipes !== undefined);
    deepStrictEqual(githubRecipes['sync-labels'], {
      enabled: true,
      settings: {
        includeArchived: true,
      },
    });

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt Settings.
 *
 * @since 0.26.0
 */
describe('prompt settings', () => {
  it('locks version strategy from workspace history', async () => {
    const sandboxRoot: Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_SandboxRoot = await mkdtemp(join(tmpdir(), `nova-${'settings-history'}-`));
    const workspaceDirectory: Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_WorkspaceDirectory = join(sandboxRoot, 'apps', 'demo');

    await mkdir(workspaceDirectory, { recursive: true });

    const changelogPath: Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_ChangelogPath = join(workspaceDirectory, 'CHANGELOG.md');
    const changelogContent: Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_ChangelogContent = [
      '# Demo Changelog',
      '',
      '## 2026.8.5',
      '',
    ].join('\n');

    await writeFile(changelogPath, changelogContent, 'utf-8');

    const config: Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_Config = {
      workspaces: {
        './apps/demo': {
          name: 'app-demo',
          role: 'app',
          policy: 'trackable',
        },
      },
      settings: {
        versionStrategy: 'calver',
      },
    };
    const cwdSpy: Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_CwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(sandboxRoot);
    const promptSettings: Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_PromptSettings = Reflect.get(CliUtilityConfigure, 'promptSettings') as Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_PromptSettings;

    vi.mocked(prompts)
      .mockResolvedValueOnce({ lockStepVersioning: true })
      .mockResolvedValueOnce({ workspaceOrder: '' })
      .mockResolvedValueOnce({ concurrency: '{"build":2,"check":3}' })
      .mockResolvedValueOnce({ cacheEnabled: true })
      .mockResolvedValueOnce({ cacheDirectory: './node_modules/.cache/nova/run-workspaces' })
      .mockResolvedValueOnce({ cacheScripts: 'build, check' })
      .mockResolvedValueOnce({ rootIncluded: true })
      .mockResolvedValueOnce({ coverageMinimum: '' });

    const result: Tests_Cli_Utility_Configure_PromptSettings_LocksVersionStrategyFromWorkspaceHistory_Result = await promptSettings(config);

    cwdSpy.mockRestore();

    strictEqual(result, 'back');
    strictEqual(vi.mocked(prompts).mock.calls.length, 8);
    deepStrictEqual(config['settings'], {
      lockStepVersioning: true,
      runWorkspaces: {
        cache: {
          directory: './node_modules/.cache/nova/run-workspaces',
          enabled: true,
          scripts: [
            'build',
            'check',
          ],
        },
        concurrency: {
          build: 2,
          check: 3,
        },
      },
      versionStrategy: 'calver',
    });

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('stores and clears the coverage minimum', async () => {
    const sandboxRoot: Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_SandboxRoot = await mkdtemp(join(tmpdir(), `nova-${'settings-coverage'}-`));
    const config: Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_Config = {
      workspaces: {
        './packages/alpha': {
          name: 'alpha',
          role: 'package',
          policy: 'distributable',
        },
        './packages/zeta': {
          name: 'zeta',
          role: 'package',
          policy: 'distributable',
        },
      },
      settings: {
        versionStrategy: 'semver',
      },
    };
    const cwdSpy: Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_CwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(sandboxRoot);
    const promptSettings: Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_PromptSettings = Reflect.get(CliUtilityConfigure, 'promptSettings') as Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_PromptSettings;

    vi.mocked(prompts)
      .mockResolvedValueOnce({ versionStrategy: 'semver' })
      .mockResolvedValueOnce({ lockStepVersioning: false })
      .mockResolvedValueOnce({ workspaceOrder: 'zeta, alpha' })
      .mockResolvedValueOnce({ concurrency: '' })
      .mockResolvedValueOnce({ cacheEnabled: true })
      .mockResolvedValueOnce({ cacheDirectory: './node_modules/.cache/nova/run-workspaces' })
      .mockResolvedValueOnce({ cacheScripts: 'build, check' })
      .mockResolvedValueOnce({ rootIncluded: true })
      .mockResolvedValueOnce({ coverageMinimum: ' 85 ' });

    const storedResult: Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_StoredResult = await promptSettings(config);
    const storedSettings: Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_StoredSettings = config['settings'];

    strictEqual(storedResult, 'back');
    ok(storedSettings !== undefined);
    deepStrictEqual(storedSettings['changelog'], {
      workspaceOrder: [
        'zeta',
        'alpha',
      ],
    });
    deepStrictEqual(storedSettings['coverage'], {
      minimum: 85,
    });

    vi.mocked(prompts)
      .mockResolvedValueOnce({ versionStrategy: 'semver' })
      .mockResolvedValueOnce({ lockStepVersioning: false })
      .mockResolvedValueOnce({ workspaceOrder: '' })
      .mockResolvedValueOnce({ concurrency: '' })
      .mockResolvedValueOnce({ cacheEnabled: true })
      .mockResolvedValueOnce({ cacheDirectory: './node_modules/.cache/nova/run-workspaces' })
      .mockResolvedValueOnce({ cacheScripts: 'build, check' })
      .mockResolvedValueOnce({ rootIncluded: true })
      .mockResolvedValueOnce({ coverageMinimum: '' });

    const clearedResult: Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_ClearedResult = await promptSettings(config);
    const clearedSettings: Tests_Cli_Utility_Configure_PromptSettings_StoresAndClearsTheCoverageMinimum_ClearedSettings = config['settings'];

    cwdSpy.mockRestore();

    strictEqual(clearedResult, 'back');
    ok(clearedSettings !== undefined);
    strictEqual(clearedSettings['changelog'], undefined);
    strictEqual(clearedSettings['coverage'], undefined);

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt Workflows.
 *
 * @since 0.26.0
 */
describe('prompt workflows', () => {
  it('cancels when the runner list cannot be read', async () => {
    vi.mocked(ApiGithubRunnerImages['fetchRunnerImages']).mockResolvedValueOnce(undefined);

    const config: Tests_Cli_Utility_Configure_PromptWorkflows_CancelsWhenTheRunnerListCannotBeRead_Config = {};
    const promptWorkflowsForm: Tests_Cli_Utility_Configure_PromptWorkflows_CancelsWhenTheRunnerListCannotBeRead_PromptWorkflowsForm = Reflect.get(CliUtilityConfigure, 'promptWorkflowsForm') as Tests_Cli_Utility_Configure_PromptWorkflows_CancelsWhenTheRunnerListCannotBeRead_PromptWorkflowsForm;
    const result: Tests_Cli_Utility_Configure_PromptWorkflows_CancelsWhenTheRunnerListCannotBeRead_Result = await promptWorkflowsForm(undefined, 'create', [], config);

    deepStrictEqual(result, {
      action: 'back',
    });
    strictEqual(vi.mocked(prompts).mock.calls.length, 0);

    return;
  });

  it('keeps container identity target local while Pages stay additive', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Responses = [
      { template: 'publish' },
      { suffix: 'containers' },
      {
        runsOn: 'ubuntu-24.04',
        timeoutMinutes: '',
        buildTimeoutMinutes: '22',
        stepTimeoutMinutes: '{"build":18,"deploy":16}',
      },
      { triggers: ['release'] },
      { advancedTriggers: [] },
      { targetAction: { kind: 'add' } },
      { targetType: 'docker-hub' },
      {
        targetTimeoutMinutes: '18',
        targetSettings: '',
      },
      { targetAction: { kind: 'add' } },
      { targetType: 'ghcr' },
      {
        targetTimeoutMinutes: '',
        targetSettings: '',
      },
      { targetRequiredLiteral: 'nova' },
      { targetAction: { kind: 'add' } },
      { targetType: 'github-pages' },
      { targetWorkingDir: './apps/docs' },
      {
        targetTimeoutMinutes: '12',
        targetSettings: '',
      },
      { targetAction: { kind: 'done' } },
      { containerPlatforms: ['linux/arm64'] },
      { scopes: [] },
      { settingValue: './' },
      { settingValue: 'DOCKERHUB_TOKEN' },
      { settingValue: 'DOCKERHUB_USERNAME' },
      { reviewedSettings: '{"DOCKERHUB_TOKEN":"DOCKERHUB_TOKEN","DOCKERHUB_USERNAME":"DOCKERHUB_USERNAME"}' },
    ];
    const capturedQuestions: Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_CapturedQuestions = [];

    vi.mocked(prompts).mockImplementation((questions) => {
      const questionList: Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_QuestionList = (Array.isArray(questions) === true) ? questions : [questions];

      capturedQuestions.push(...questionList);

      const next: Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Next = responses.shift();

      if (next !== undefined && Object.keys(next).some((key) => questionList.some((question) => question['name'] === key) === false) === true) {
        throw new Error(JSON.stringify({
          names: questionList.map((question) => question['name']),
          next,
        }));
      }

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const config: Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Config = {
      workspaces: {
        './': {
          name: 'sandbox',
          role: 'package',
          policy: 'trackable',
        },
        './apps/docs': {
          name: 'sandbox-docs',
          role: 'docs',
          policy: 'trackable',
        },
        './apps/web': {
          name: 'sandbox-web',
          role: 'app',
          policy: 'trackable',
        },
      },
    };
    const workflow: Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Workflow = {
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'containers',
      triggers: ['release'],
    };
    const promptWorkflowsForm: Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_PromptWorkflowsForm = Reflect.get(CliUtilityConfigure, 'promptWorkflowsForm') as Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_PromptWorkflowsForm;
    const result: Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_Result = await promptWorkflowsForm(workflow, 'update', [workflow], config);
    const runsOnQuestion: Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_RunsOnQuestion = capturedQuestions.find((question) => question['name'] === 'runsOn');
    const targetWorkingDirQuestions: Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_TargetWorkingDirQuestions = capturedQuestions.filter((question) => question['name'] === 'targetWorkingDir');
    const targetTypeQuestions: Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_TargetTypeQuestions = capturedQuestions.filter((question) => question['name'] === 'targetType');
    const scopesQuestion: Tests_Cli_Utility_Configure_PromptWorkflows_KeepsContainerIdentityTargetLocalWhilePagesStayAdditive_ScopesQuestion = capturedQuestions.find((question) => question['name'] === 'scopes');

    deepStrictEqual(result, {
      action: 'apply',
      workflow: {
        template: 'publish',
        name: 'containers',
        triggers: ['release'],
        runsOn: 'ubuntu-24.04',
        buildTimeoutMinutes: 22,
        stepTimeoutMinutes: {
          build: 18,
          deploy: 16,
        },
        containerPlatforms: ['linux/arm64'],
        build: ['./apps/docs'],
        deploy: [
          {
            to: 'docker-hub',
            path: './',
            timeoutMinutes: 18,
          },
          {
            to: 'ghcr',
            path: './',
            with: {
              IMAGE_REPOSITORY: 'nova',
            },
          },
          {
            to: 'github-pages',
            path: './apps/docs',
            timeoutMinutes: 12,
          },
        ],
        with: {
          DOCKERHUB_TOKEN: 'DOCKERHUB_TOKEN',
          DOCKERHUB_USERNAME: 'DOCKERHUB_USERNAME',
        },
      },
    });
    strictEqual(runsOnQuestion !== undefined, true);
    deepStrictEqual(runsOnQuestion!['choices'], [
      {
        title: 'ubuntu-24.04',
        description: 'Ubuntu 24.04, x64',
        value: 'ubuntu-24.04',
      },
      {
        title: 'macos-26-large (paid)',
        description: 'macOS 26, x64',
        value: 'macos-26-large',
      },
    ]);
    strictEqual(runsOnQuestion!['initial'], 0);
    strictEqual(targetWorkingDirQuestions.length, 1);
    strictEqual(targetTypeQuestions.length, 3);
    strictEqual(JSON.stringify(targetTypeQuestions[0]!['choices']).includes('"value":"docker-hub"'), true);
    strictEqual(JSON.stringify(targetTypeQuestions[0]!['choices']).includes('"value":"ghcr"'), true);
    strictEqual(JSON.stringify(targetTypeQuestions[1]!['choices']).includes('"value":"docker-hub"'), false);
    strictEqual(JSON.stringify(targetTypeQuestions[1]!['choices']).includes('"value":"ghcr"'), true);
    strictEqual(JSON.stringify(targetTypeQuestions[2]!['choices']).includes('"value":"docker-hub"'), false);
    strictEqual(JSON.stringify(targetTypeQuestions[2]!['choices']).includes('"value":"ghcr"'), false);
    strictEqual(scopesQuestion !== undefined, true);
    strictEqual(JSON.stringify(scopesQuestion!['choices']).includes('"value":"./"'), false);

    return;
  });

  it('offers pfSense only for pfSense package workspaces', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Responses = [
      { template: 'publish' },
      { suffix: 'project' },
      {
        runsOn: 'ubuntu-24.04',
        timeoutMinutes: '',
        buildTimeoutMinutes: '',
        stepTimeoutMinutes: '',
      },
      { triggers: ['release'] },
      { advancedTriggers: [] },
      { targetAction: { kind: 'add' } },
      { targetType: 'pfsense' },
      { targetWorkingDir: './packages/firewall' },
      {
        targetTimeoutMinutes: '',
        targetSettings: '',
      },
      { targetAction: { kind: 'done' } },
      { scopes: [] },
      { settingValue: './' },
      { settingValue: 'RELEASE_SIGNING_KEY' },
      { reviewedSettings: '{"RELEASE_SIGNING_KEY":"RELEASE_SIGNING_KEY"}' },
    ];
    const capturedQuestions: Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_CapturedQuestions = [];

    vi.mocked(prompts).mockImplementation((questions) => {
      const questionList: Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_QuestionList = (Array.isArray(questions) === true) ? questions : [questions];

      capturedQuestions.push(...questionList);

      const next: Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Next = responses.shift();

      if (next !== undefined && Object.keys(next).some((key) => questionList.some((question) => question['name'] === key) === false) === true) {
        throw new Error(JSON.stringify({
          names: questionList.map((question) => question['name']),
          next,
        }));
      }

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const config: Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Config = {
      workspaces: {
        './packages/firewall': {
          name: 'pfsense-pkg-firewall',
          role: 'package',
          policy: 'distributable',
        },
        './packages/ordinary': {
          name: 'ordinary-package',
          role: 'package',
          policy: 'distributable',
        },
      },
    };
    const workflow: Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Workflow = {
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
    };
    const promptWorkflowsForm: Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_PromptWorkflowsForm = Reflect.get(CliUtilityConfigure, 'promptWorkflowsForm') as Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_PromptWorkflowsForm;
    const result: Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_Result = await promptWorkflowsForm(workflow, 'update', [workflow], config);
    const secretQuestion: Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_SecretQuestion = capturedQuestions.find((question) => typeof question['message'] === 'string' && question['message'].startsWith('Secret: RELEASE_SIGNING_KEY'));
    const targetTypeQuestion: Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_TargetTypeQuestion = capturedQuestions.find((question) => question['name'] === 'targetType');
    const targetWorkingDirQuestion: Tests_Cli_Utility_Configure_PromptWorkflows_OffersPfSenseOnlyForPfSensePackageWorkspaces_TargetWorkingDirQuestion = capturedQuestions.find((question) => question['name'] === 'targetWorkingDir');

    deepStrictEqual(result, {
      action: 'apply',
      workflow: {
        template: 'publish',
        name: 'project',
        triggers: ['release'],
        runsOn: 'ubuntu-24.04',
        build: ['./packages/firewall'],
        deploy: [{
          to: 'pfsense',
          path: './packages/firewall',
        }],
        with: {
          RELEASE_SIGNING_KEY: 'RELEASE_SIGNING_KEY',
        },
      },
    });
    strictEqual(secretQuestion !== undefined, true);
    strictEqual(secretQuestion!['initial'], 'RELEASE_SIGNING_KEY');
    strictEqual(targetTypeQuestion !== undefined, true);
    strictEqual(JSON.stringify(targetTypeQuestion!['choices']).includes('"value":"pfsense"'), true);
    strictEqual(targetWorkingDirQuestion !== undefined, true);
    strictEqual(JSON.stringify(targetWorkingDirQuestion!['choices']).includes('"value":"./packages/firewall"'), true);
    strictEqual(JSON.stringify(targetWorkingDirQuestion!['choices']).includes('"value":"./packages/ordinary"'), false);

    return;
  });

  it('does not offer container targets when another workflow owns the image', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Responses = [
      { template: 'publish' },
      { suffix: 'pages' },
      {
        runsOn: 'ubuntu-24.04',
        timeoutMinutes: '',
      },
      { triggers: ['release'] },
      { advancedTriggers: [] },
      { targetAction: { kind: 'add' } },
      { targetType: 'github-pages' },
      { targetWorkingDir: './apps/docs' },
      { targetSettings: '' },
      { targetAction: { kind: 'done' } },
      { settingValue: './' },
      { reviewedSettings: '' },
    ];
    const capturedQuestions: Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_CapturedQuestions = [];

    vi.mocked(prompts).mockImplementation((questions) => {
      const questionList: Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_QuestionList = (Array.isArray(questions) === true) ? questions : [questions];

      capturedQuestions.push(...questionList);

      const next: Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Next = responses.shift();

      if (next !== undefined && Object.keys(next).some((key) => questionList.some((question) => question['name'] === key) === false) === true) {
        throw new Error(JSON.stringify({
          names: questionList.map((question) => question['name']),
          next,
        }));
      }

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const config: Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Config = {
      workspaces: {
        './apps/docs': {
          name: 'sandbox-docs',
          role: 'docs',
          policy: 'trackable',
        },
      },
    };
    const containerWorkflow: Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_ContainerWorkflow = {
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'containers',
      triggers: ['release'],
      deploy: [{
        to: 'ghcr',
        path: './',
        with: {
          IMAGE_REPOSITORY: 'sandbox',
        },
      }],
    };
    const workflow: Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Workflow = {
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'pages',
      triggers: ['release'],
    };
    const promptWorkflowsForm: Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_PromptWorkflowsForm = Reflect.get(CliUtilityConfigure, 'promptWorkflowsForm') as Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_PromptWorkflowsForm;
    const result: Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_Result = await promptWorkflowsForm(workflow, 'update', [
      containerWorkflow,
      workflow,
    ], config);
    const targetTypeQuestion: Tests_Cli_Utility_Configure_PromptWorkflows_DoesNotOfferContainerTargetsWhenAnotherWorkflowOwnsTheImage_TargetTypeQuestion = capturedQuestions.find((question) => question['name'] === 'targetType');

    deepStrictEqual(result, {
      action: 'apply',
      workflow: {
        template: 'publish',
        name: 'pages',
        triggers: ['release'],
        runsOn: 'ubuntu-24.04',
        build: ['./apps/docs'],
        deploy: [{
          to: 'github-pages',
          path: './apps/docs',
        }],
      },
    });
    strictEqual(targetTypeQuestion !== undefined, true);
    strictEqual(JSON.stringify(targetTypeQuestion!['choices']).includes('"value":"docker-hub"'), false);
    strictEqual(JSON.stringify(targetTypeQuestion!['choices']).includes('"value":"ghcr"'), false);

    return;
  });

  it('preserves workflow-run trigger objects when syncing existing workflows', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Responses = [{
      action: { kind: 'back' },
    }];

    vi.mocked(prompts).mockImplementation(() => {
      const next: Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const config: Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Config = {
      workflows: [
        {
          template: 'publish',
          runsOn: 'ubuntu-24.04',
          name: 'core',
          triggers: ['release'],
        },
        {
          template: 'zz-custom-publish',
          runsOn: 'ubuntu-24.04',
          name: 'preset',
          triggers: [{
            name: 'workflow-run-success',
            workflows: ['publish-core'],
            branches: ['main'],
            paths: ['packages/preset/**'],
          }],
          build: ['./packages/preset'],
          deploy: [{
            to: 'custom-target',
            path: './packages/preset',
            after: ['./packages/core'],
            with: {
              channel: 'stable',
            },
          }],
          with: {
            CUSTOM_TOKEN: 'CUSTOM_TOKEN',
          },
        },
      ],
    };
    const promptWorkflows: Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_PromptWorkflows = Reflect.get(CliUtilityConfigure, 'promptWorkflows') as Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_PromptWorkflows;
    const result: Tests_Cli_Utility_Configure_PromptWorkflows_PreservesWorkflowRunTriggerObjectsWhenSyncingExistingWorkflows_Result = await promptWorkflows(config);

    strictEqual(result, 'back');
    deepStrictEqual(config['workflows'], [
      {
        template: 'publish',
        runsOn: 'ubuntu-24.04',
        name: 'core',
        triggers: ['release'],
      },
      {
        template: 'zz-custom-publish',
        runsOn: 'ubuntu-24.04',
        name: 'preset',
        triggers: [{
          name: 'workflow-run-success',
          workflows: ['publish-core'],
          branches: ['main'],
          paths: ['packages/preset/**'],
        }],
        build: ['./packages/preset'],
        deploy: [{
          to: 'custom-target',
          path: './packages/preset',
          after: ['./packages/core'],
          with: {
            channel: 'stable',
          },
        }],
        with: {
          CUSTOM_TOKEN: 'CUSTOM_TOKEN',
        },
      },
    ], 'Expected configure to keep object-form workflow-run triggers and their upstream references');

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Configure - Prompt Workspaces Form.
 *
 * @since 0.22.0
 */
describe('prompt workspaces form', () => {
  it('builds the workspace from role, policy, name, and recipe selection', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_Responses = [
      { workspaceRole: 'package' },
      { workspacePolicy: 'trackable' },
      { workspaceName: 'my-lib' },
      { workspaceRecipes: ['normalize-bundler'] },
    ];

    vi.mocked(prompts).mockImplementation(() => {
      const next: Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const promptWorkspacesForm: Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_PromptWorkspacesForm = Reflect.get(CliUtilityConfigure, 'promptWorkspacesForm') as Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_PromptWorkspacesForm;
    const formResult: Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_FormResult = await promptWorkspacesForm({
      workspacePath: './packages/my-lib',
      existingWorkspace: undefined,
      existingPackageJsonRecipes: undefined,
      projectSlug: undefined,
      config: {},
    });
    const workspace: Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_Workspace = (formResult['action'] === 'apply') ? formResult['workspace'] : undefined;
    const packageJsonRecipes: Tests_Cli_Utility_Configure_PromptWorkspacesForm_BuildsTheWorkspaceFromRolePolicyNameAndRecipeSelection_PackageJsonRecipes = (formResult['action'] === 'apply') ? formResult['packageJsonRecipes'] : undefined;

    deepStrictEqual(workspace, {
      name: 'my-lib',
      role: 'package',
      policy: 'trackable',
    }, 'Expected the role, policy, and normalized name to be captured from the prompts');

    deepStrictEqual(packageJsonRecipes, {
      'normalize-bundler': {
        enabled: true,
      },
    }, 'Expected the selected recipe to be recorded as enabled');

    return;
  });

  it('offers and preserves displayName for an enabled sync-identity workspace', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_Responses = [
      { workspaceRole: 'package' },
      { workspacePolicy: 'distributable' },
      { workspaceName: 'my-lib' },
      { workspaceRecipes: ['sync-identity'] },
      { workspaceRecipeSettings: ['displayName'] },
    ];
    const capturedQuestions: Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_CapturedQuestions = [];

    vi.mocked(prompts).mockImplementation((questions) => {
      const question: Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_Question = (Array.isArray(questions) === true) ? questions[0] as Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_Question : questions;

      capturedQuestions.push(question);

      const next: Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const existingPackageJsonRecipes: Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_ExistingPackageJsonRecipes = {
      'sync-identity': {
        enabled: true,
        settings: {
          displayName: true,
        },
      },
    };

    const promptWorkspacesForm: Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_PromptWorkspacesForm = Reflect.get(CliUtilityConfigure, 'promptWorkspacesForm') as Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_PromptWorkspacesForm;
    const formResult: Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_FormResult = await promptWorkspacesForm({
      workspacePath: './packages/my-lib',
      existingWorkspace: undefined,
      existingPackageJsonRecipes,
      projectSlug: undefined,
      config: {},
    });
    const packageJsonRecipes: Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_PackageJsonRecipes = (formResult['action'] === 'apply') ? formResult['packageJsonRecipes'] : undefined;

    const identityQuestion: Tests_Cli_Utility_Configure_PromptWorkspacesForm_OffersAndPreservesDisplayNameForAnEnabledSyncIdentityWorkspace_IdentityQuestion = capturedQuestions.find((entry) => entry['name'] === 'workspaceRecipeSettings' && JSON.stringify(entry['choices']).includes('"value":"displayName"') === true);

    ok(identityQuestion !== undefined, 'Expected the sync-identity settings prompt to offer a "displayName" choice');
    ok(JSON.stringify(identityQuestion['choices']).includes('"title":"displayName","value":"displayName","selected":true') === true, 'Expected the "displayName" choice to start pre-selected when already enabled');

    deepStrictEqual(packageJsonRecipes, {
      'sync-identity': {
        enabled: true,
        settings: {
          displayName: true,
        },
      },
    }, 'Expected the selected "displayName" setting to be recorded as enabled');

    return;
  });

  it('validates and stores the pfsense comment override', async () => {
    const responses: Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Responses = [
      { workspaceRole: 'package' },
      { workspacePolicy: 'trackable' },
      { workspaceName: 'pfsense-pkg-firewall' },
      { workspaceRecipes: [] },
      { workspacePfsenseComment: 'Block unwanted websites on pfSense networks' },
    ];
    const capturedQuestions: Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_CapturedQuestions = [];

    vi.mocked(prompts).mockImplementation((questions) => {
      const question: Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Question = (Array.isArray(questions) === true) ? questions[0] as Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Question : questions;

      capturedQuestions.push(question);

      const next: Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Next = responses.shift();

      return Promise.resolve((next !== undefined) ? next : {});
    });

    const promptWorkspacesForm: Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_PromptWorkspacesForm = Reflect.get(CliUtilityConfigure, 'promptWorkspacesForm') as Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_PromptWorkspacesForm;
    const formResult: Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_FormResult = await promptWorkspacesForm({
      workspacePath: './packages/firewall',
      existingWorkspace: undefined,
      existingPackageJsonRecipes: undefined,
      projectSlug: undefined,
      config: {
        project: {
          description: {
            short: 'x'.repeat(90),
          },
        },
        workflows: [{
          template: 'publish',
          name: 'project',
          triggers: ['release'],
          deploy: [{
            to: 'pfsense',
            path: './packages/firewall',
          }],
        }],
      },
    });
    const workspace: Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Workspace = (formResult['action'] === 'apply') ? formResult['workspace'] : undefined;
    const commentQuestion: Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_CommentQuestion = capturedQuestions.find((entry) => entry['name'] === 'workspacePfsenseComment');

    ok(commentQuestion !== undefined, 'Expected a FreeBSD port COMMENT prompt for a workspace deployed to pfSense');

    const validate: Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Validate = commentQuestion['validate'] as Tests_Cli_Utility_Configure_PromptWorkspacesForm_ValidatesAndStoresThePfsenseCommentOverride_Validate;

    strictEqual(typeof validate('x'.repeat(71)), 'string');
    strictEqual(typeof validate('Ends with a period.'), 'string');
    strictEqual(typeof validate(''), 'string');
    strictEqual(validate('Block unwanted websites'), true);
    deepStrictEqual(workspace, {
      name: 'pfsense-pkg-firewall',
      role: 'package',
      policy: 'trackable',
      pfsense: {
        comment: 'Block unwanted websites on pfSense networks',
      },
    });

    return;
  });

  return;
});
