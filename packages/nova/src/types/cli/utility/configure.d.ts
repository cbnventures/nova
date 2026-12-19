import type { PromptObject } from 'prompts';

import type { Runner as LibNovaConfig } from '../../../lib/nova-config.js';

import type { Lib_WorkflowTemplates_Entry } from '../../lib/workflow-templates.d.ts';

import type {
  Shared_BlueprintConfig_Workflows,
  Shared_BlueprintConfigDeployTarget,
  Shared_BlueprintConfigDeployTarget_After,
  Shared_BlueprintConfigDeployTarget_With,
  Shared_BlueprintConfigTriggerObject,
  Shared_BlueprintConfigTriggerObject_Branches,
  Shared_BlueprintConfigTriggerObject_Paths,
  Shared_BlueprintConfigTriggerObject_Tags,
  Shared_BlueprintConfigTriggerObject_Workflows,
  Shared_BlueprintConfigWorkflow,
  Shared_BlueprintConfigWorkflow_Build,
  Shared_BlueprintConfigWorkflow_BuildTimeoutMinutes,
  Shared_BlueprintConfigWorkflow_ContainerPlatforms,
  Shared_BlueprintConfigWorkflow_Deploy,
  Shared_BlueprintConfigWorkflow_EnvironmentSelection,
  Shared_BlueprintConfigWorkflow_RunsOn,
  Shared_BlueprintConfigWorkflow_StepTimeoutMinutes,
  Shared_BlueprintConfigWorkflow_TimeoutMinutes,
  Shared_BlueprintConfigWorkflow_Triggers,
  Shared_BlueprintConfigWorkflow_With,
  Shared_DescriptionDestination,
  Shared_DialogAction,
  Shared_DockerHubCategories,
  Shared_DockerHubCategory_Slug,
  Shared_EntityMenuAction,
  Shared_GithubRunnerImages,
  Shared_GithubRunnerSelectableLabels,
  Shared_KeywordDestination,
  Shared_NormalizedResult,
  Shared_NormalizedResult_Sanitized,
  Shared_NovaConfig,
  Shared_NovaConfig_Artifacts,
  Shared_NovaConfig_AttributeFile,
  Shared_NovaConfig_AttributeFile_Bundles,
  Shared_NovaConfig_AttributeFile_Patterns,
  Shared_NovaConfig_AttributeFiles,
  Shared_NovaConfig_DockerHub,
  Shared_NovaConfig_Emails,
  Shared_NovaConfig_Entities,
  Shared_NovaConfig_Github,
  Shared_NovaConfig_Github_Actions,
  Shared_NovaConfig_Github_Actions_SelectedActions,
  Shared_NovaConfig_Github_Features,
  Shared_NovaConfig_Github_IssueTemplate,
  Shared_NovaConfig_Github_IssueTemplate_BugReportFields,
  Shared_NovaConfig_Github_Label,
  Shared_NovaConfig_Github_Labels,
  Shared_NovaConfig_Github_Policies,
  Shared_NovaConfig_Github_Policies_MergeCommit,
  Shared_NovaConfig_Github_Policies_MergeMethods,
  Shared_NovaConfig_Github_Policies_SquashMerge,
  Shared_NovaConfig_Github_Rulesets,
  Shared_NovaConfig_Github_Rulesets_DefaultBranch,
  Shared_NovaConfig_Github_Rulesets_DefaultBranch_AllowedMergeMethods,
  Shared_NovaConfig_Github_Security,
  Shared_NovaConfig_Github_Topics,
  Shared_NovaConfig_IgnoreFile,
  Shared_NovaConfig_IgnoreFile_Bundles,
  Shared_NovaConfig_IgnoreFiles,
  Shared_NovaConfig_Project_Description,
  Shared_NovaConfig_Project_Keywords,
  Shared_NovaConfig_Project_LegalName,
  Shared_NovaConfig_Project_License,
  Shared_NovaConfig_Project_Name,
  Shared_NovaConfig_Project_Name_Slug,
  Shared_NovaConfig_Project_Platforms,
  Shared_NovaConfig_Project_Pronouns,
  Shared_NovaConfig_Project_StartingYear,
  Shared_NovaConfig_ReadMe,
  Shared_NovaConfig_ReadMe_Badges,
  Shared_NovaConfig_ReadMe_Profile,
  Shared_NovaConfig_RecipeEntry,
  Shared_NovaConfig_RecipeEntry_Settings,
  Shared_NovaConfig_Recipes,
  Shared_NovaConfig_Recipes_DockerHub,
  Shared_NovaConfig_Recipes_Github,
  Shared_NovaConfig_Recipes_Miscellaneous,
  Shared_NovaConfig_Recipes_PackageJson,
  Shared_NovaConfig_Recipes_PackageJsonWorkspace,
  Shared_NovaConfig_Settings,
  Shared_NovaConfig_Urls,
  Shared_NovaConfig_Workspaces,
  Shared_NovaConfigAgent,
  Shared_NovaConfigCategory,
  Shared_NovaConfigDockerHubVisibility,
  Shared_NovaConfigEntity,
  Shared_NovaConfigEntity_Roles,
  Shared_NovaConfigEntityRole,
  Shared_NovaConfigEnvironment,
  Shared_NovaConfigEnvironment_Workflows,
  Shared_NovaConfigEnvironment_Workspaces,
  Shared_NovaConfigEnvironmentProfile,
  Shared_NovaConfigEnvironmentProject,
  Shared_NovaConfigEnvironmentValue,
  Shared_NovaConfigEnvironmentValue_Reach,
  Shared_NovaConfigEnvironmentValue_SampleValues,
  Shared_NovaConfigEnvironmentValueBuildRuntime_Reach,
  Shared_NovaConfigEnvironmentWorkflow,
  Shared_NovaConfigEnvironmentWorkspace,
  Shared_NovaConfigOperatingSystemFileName,
  Shared_NovaConfigOperatingSystemFilePlatform,
  Shared_NovaConfigOperatingSystemFileRecipeEntry,
  Shared_NovaConfigOperatingSystemFileSettings,
  Shared_NovaConfigProjectPlatform,
  Shared_NovaConfigSettings_Changelog,
  Shared_NovaConfigSettings_Changelog_WorkspaceOrder,
  Shared_NovaConfigSettings_Coverage,
  Shared_NovaConfigSettings_RunWorkspaces,
  Shared_NovaConfigSettings_RunWorkspacesCache,
  Shared_NovaConfigSettings_RunWorkspacesConcurrency,
  Shared_NovaConfigSettings_VersionStrategy,
  Shared_NovaConfigWorkflow_Deploy,
  Shared_NovaConfigWorkflowScope,
  Shared_NovaConfigWorkflowTarget_Needs,
  Shared_NovaConfigWorkflowTrigger,
  Shared_NovaConfigWorkspace,
  Shared_NovaConfigWorkspace_GithubAction,
  Shared_NovaConfigWorkspace_Pfsense,
  Shared_NovaConfigWorkspace_Policy,
  Shared_NovaConfigWorkspace_Role,
  Shared_NovaConfigWorkspaceRecipeName,
  Shared_NovaConfigWorkspaceRecipeSettings,
  Shared_PromptWithCancelReject,
  Shared_PromptWithCancelResolved,
  Shared_UrlProtocol,
  Shared_WorkflowTemplateTarget,
  Shared_WorkflowTemplateTarget_RequiredLiterals,
  Shared_WorkflowTemplateTargetRequiredLiteral,
  Shared_WorkflowTemplateTargets,
  Shared_WorkflowTemplateVariable,
  Shared_WorkflowTemplateVariables,
} from '../../shared.d.ts';

/**
 * CLI - Utility - Configure - Check Path.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_CheckPath_CurrentDirectory = string;

export type Cli_Utility_Configure_Runner_CheckPath_Returns = Promise<boolean>;

export type Cli_Utility_Configure_Runner_CheckPath_Locations = string[];

export type Cli_Utility_Configure_Runner_CheckPath_LessThanOneMessage = string;

export type Cli_Utility_Configure_Runner_CheckPath_GreaterThanOneMessage = string;

export type Cli_Utility_Configure_Runner_CheckPath_NotProjectRootDirectoryMessage = string;

/**
 * CLI - Utility - Configure - Find Plain Sample Leftovers.
 *
 * @since 0.42.0
 */
export type Cli_Utility_Configure_Runner_FindPlainSampleLeftovers_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_FindPlainSampleLeftovers_Returns = Promise<Cli_Utility_Configure_Runner_FindPlainSampleLeftovers_Leftovers>;

export type Cli_Utility_Configure_Runner_FindPlainSampleLeftovers_Environment = Shared_NovaConfigEnvironment;

export type Cli_Utility_Configure_Runner_FindPlainSampleLeftovers_Workspaces = Shared_NovaConfigEnvironment_Workspaces;

export type Cli_Utility_Configure_Runner_FindPlainSampleLeftovers_ProfilesEnabled = boolean;

export type Cli_Utility_Configure_Runner_FindPlainSampleLeftovers_Leftovers = string[];

export type Cli_Utility_Configure_Runner_FindPlainSampleLeftovers_SamplePath = string;

/**
 * CLI - Utility - Configure - Get Optional Boolean Initial.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_GetOptionalBooleanInitial_Value = boolean | undefined;

export type Cli_Utility_Configure_Runner_GetOptionalBooleanInitial_Returns = number;

/**
 * CLI - Utility - Configure - Import Gitignore Excludes.
 *
 * @since 0.20.0
 */
export type Cli_Utility_Configure_Runner_ImportGitignoreExcludes_Returns = Promise<string[]>;

export type Cli_Utility_Configure_Runner_ImportGitignoreExcludes_GitignorePath = string;

export type Cli_Utility_Configure_Runner_ImportGitignoreExcludes_Exists = boolean;

export type Cli_Utility_Configure_Runner_ImportGitignoreExcludes_Raw = string;

export type Cli_Utility_Configure_Runner_ImportGitignoreExcludes_Lines = string[];

export type Cli_Utility_Configure_Runner_ImportGitignoreExcludes_MarkerIndex = number;

export type Cli_Utility_Configure_Runner_ImportGitignoreExcludes_Result = string[];

export type Cli_Utility_Configure_Runner_ImportGitignoreExcludes_Trimmed = string;

/**
 * CLI - Utility - Configure - Is Artifact Record Input.
 *
 * @since 0.38.0
 */
export type Cli_Utility_Configure_Runner_IsArtifactRecordInput_Value = unknown;

export type Cli_Utility_Configure_Runner_IsArtifactRecordInput_Returns = true | string;

export type Cli_Utility_Configure_Runner_IsArtifactRecordInput_Trimmed = string;

export type Cli_Utility_Configure_Runner_IsArtifactRecordInput_Parsed = unknown;

export type Cli_Utility_Configure_Runner_IsArtifactRecordInput_ArtifactEntry = [string, unknown];

export type Cli_Utility_Configure_Runner_IsArtifactRecordInput_Name = string;

export type Cli_Utility_Configure_Runner_IsArtifactRecordInput_Artifact = unknown;

export type Cli_Utility_Configure_Runner_IsArtifactRecordInput_Build = unknown;

export type Cli_Utility_Configure_Runner_IsArtifactRecordInput_Sources = unknown;

export type Cli_Utility_Configure_Runner_IsArtifactRecordInput_Source = unknown;

/**
 * CLI - Utility - Configure - Is Attribute File Path Input.
 *
 * @since 0.49.0
 */
export type Cli_Utility_Configure_Runner_IsAttributeFilePathInput_Value = unknown;

export type Cli_Utility_Configure_Runner_IsAttributeFilePathInput_Returns = true | string;

export type Cli_Utility_Configure_Runner_IsAttributeFilePathInput_Trimmed = string;

/**
 * CLI - Utility - Configure - Is Boolean Record Input.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_IsBooleanRecordInput_Value = unknown;

export type Cli_Utility_Configure_Runner_IsBooleanRecordInput_Returns = true | string;

export type Cli_Utility_Configure_Runner_IsBooleanRecordInput_Trimmed = string;

export type Cli_Utility_Configure_Runner_IsBooleanRecordInput_Parsed = unknown;

/**
 * CLI - Utility - Configure - Is Environment Prefix Input.
 *
 * @since 0.39.0
 */
export type Cli_Utility_Configure_Runner_IsEnvironmentPrefixInput_Value = unknown;

export type Cli_Utility_Configure_Runner_IsEnvironmentPrefixInput_Returns = true | string;

export type Cli_Utility_Configure_Runner_IsEnvironmentPrefixInput_Trimmed = string;

/**
 * CLI - Utility - Configure - Is Ignore File Path Input.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_IsIgnoreFilePathInput_Value = unknown;

export type Cli_Utility_Configure_Runner_IsIgnoreFilePathInput_Returns = true | string;

export type Cli_Utility_Configure_Runner_IsIgnoreFilePathInput_Trimmed = string;

/**
 * CLI - Utility - Configure - Is Non Empty Literal Input.
 *
 * @since 0.18.0
 */
export type Cli_Utility_Configure_Runner_IsNonEmptyLiteralInput_Value = unknown;

export type Cli_Utility_Configure_Runner_IsNonEmptyLiteralInput_Returns = true | string;

/**
 * CLI - Utility - Configure - Is Optional Nonnegative Integer Input.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_IsOptionalNonnegativeIntegerInput_Value = unknown;

export type Cli_Utility_Configure_Runner_IsOptionalNonnegativeIntegerInput_Returns = true | string;

export type Cli_Utility_Configure_Runner_IsOptionalNonnegativeIntegerInput_Trimmed = string;

export type Cli_Utility_Configure_Runner_IsOptionalNonnegativeIntegerInput_Parsed = number;

/**
 * CLI - Utility - Configure - Is Optional Workflow Timeout Input.
 *
 * @since 0.33.0
 */
export type Cli_Utility_Configure_Runner_IsOptionalWorkflowTimeoutInput_Value = unknown;

export type Cli_Utility_Configure_Runner_IsOptionalWorkflowTimeoutInput_Returns = true | string;

export type Cli_Utility_Configure_Runner_IsOptionalWorkflowTimeoutInput_Trimmed = string;

export type Cli_Utility_Configure_Runner_IsOptionalWorkflowTimeoutInput_Parsed = number;

/**
 * CLI - Utility - Configure - Is Positive Integer Record Input.
 *
 * @since 0.33.0
 */
export type Cli_Utility_Configure_Runner_IsPositiveIntegerRecordInput_Value = unknown;

export type Cli_Utility_Configure_Runner_IsPositiveIntegerRecordInput_Returns = true | string;

export type Cli_Utility_Configure_Runner_IsPositiveIntegerRecordInput_Trimmed = string;

export type Cli_Utility_Configure_Runner_IsPositiveIntegerRecordInput_Parsed = unknown;

export type Cli_Utility_Configure_Runner_IsPositiveIntegerRecordInput_Entries = [string, unknown][];

export type Cli_Utility_Configure_Runner_IsPositiveIntegerRecordInput_TypedEntry = [string, unknown];

export type Cli_Utility_Configure_Runner_IsPositiveIntegerRecordInput_EntryKey = string;

export type Cli_Utility_Configure_Runner_IsPositiveIntegerRecordInput_EntryValue = unknown;

/**
 * CLI - Utility - Configure - Is Read Me Profile Input.
 *
 * @since 0.50.0
 */
export type Cli_Utility_Configure_Runner_IsReadMeProfileInput_Value = unknown;

export type Cli_Utility_Configure_Runner_IsReadMeProfileInput_Returns = true | string;

export type Cli_Utility_Configure_Runner_IsReadMeProfileInput_Trimmed = string;

export type Cli_Utility_Configure_Runner_IsReadMeProfileInput_Parsed = Shared_NovaConfig_ReadMe_Profile;

export type Cli_Utility_Configure_Runner_IsReadMeProfileInput_Parser = LibNovaConfig;

export type Cli_Utility_Configure_Runner_IsReadMeProfileInput_Diagnostics = ReturnType<LibNovaConfig['diagnostics']>;

/**
 * CLI - Utility - Configure - Is String Array Input.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_IsStringArrayInput_Value = unknown;

export type Cli_Utility_Configure_Runner_IsStringArrayInput_Returns = true | string;

export type Cli_Utility_Configure_Runner_IsStringArrayInput_Trimmed = string;

export type Cli_Utility_Configure_Runner_IsStringArrayInput_Parsed = unknown;

/**
 * CLI - Utility - Configure - Is String Record Input.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_IsStringRecordInput_Value = unknown;

export type Cli_Utility_Configure_Runner_IsStringRecordInput_Returns = true | string;

export type Cli_Utility_Configure_Runner_IsStringRecordInput_Trimmed = string;

export type Cli_Utility_Configure_Runner_IsStringRecordInput_Parsed = unknown;

/**
 * CLI - Utility - Configure - Is Workflow Step Timeout Input.
 *
 * @since 0.39.0
 */
export type Cli_Utility_Configure_Runner_IsWorkflowStepTimeoutInput_Value = unknown;

export type Cli_Utility_Configure_Runner_IsWorkflowStepTimeoutInput_Returns = true | string;

export type Cli_Utility_Configure_Runner_IsWorkflowStepTimeoutInput_Trimmed = string;

export type Cli_Utility_Configure_Runner_IsWorkflowStepTimeoutInput_Parsed = unknown;

export type Cli_Utility_Configure_Runner_IsWorkflowStepTimeoutInput_Entries = [string, unknown][];

export type Cli_Utility_Configure_Runner_IsWorkflowStepTimeoutInput_TypedEntry = [string, unknown];

export type Cli_Utility_Configure_Runner_IsWorkflowStepTimeoutInput_EntryKind = string;

export type Cli_Utility_Configure_Runner_IsWorkflowStepTimeoutInput_EntryValue = unknown;

export type Cli_Utility_Configure_Runner_IsWorkflowStepTimeoutInput_IsKnownKind = boolean;

/**
 * CLI - Utility - Configure - Normalize Email.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_NormalizeEmail_Value = unknown;

export type Cli_Utility_Configure_Runner_NormalizeEmail_Returns = Shared_NormalizedResult<string>;

export type Cli_Utility_Configure_Runner_NormalizeEmail_TrimmedValue = string;

/**
 * CLI - Utility - Configure - Normalize Project Slug.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_NormalizeProjectSlug_Value = unknown;

export type Cli_Utility_Configure_Runner_NormalizeProjectSlug_Returns = Shared_NormalizedResult<string>;

export type Cli_Utility_Configure_Runner_NormalizeProjectSlug_TrimmedValue = string;

/**
 * CLI - Utility - Configure - Normalize Text.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_NormalizeText_Value = unknown;

export type Cli_Utility_Configure_Runner_NormalizeText_MaxLength = number;

export type Cli_Utility_Configure_Runner_NormalizeText_Returns = Shared_NormalizedResult<string>;

export type Cli_Utility_Configure_Runner_NormalizeText_TrimmedValue = string;

/**
 * CLI - Utility - Configure - Normalize Text Array.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_NormalizeTextArray_Value = unknown;

export type Cli_Utility_Configure_Runner_NormalizeTextArray_MaxLengthPerItem = number;

export type Cli_Utility_Configure_Runner_NormalizeTextArray_Returns = Shared_NormalizedResult<string[]>;

export type Cli_Utility_Configure_Runner_NormalizeTextArray_TrimmedValue = string;

export type Cli_Utility_Configure_Runner_NormalizeTextArray_Items = string[];

export type Cli_Utility_Configure_Runner_NormalizeTextArray_NormalizedText = Shared_NormalizedResult<string>;

export type Cli_Utility_Configure_Runner_NormalizeTextArray_Result = true | string;

export type Cli_Utility_Configure_Runner_NormalizeTextArray_Sanitized = Shared_NormalizedResult_Sanitized<string>;

/**
 * CLI - Utility - Configure - Normalize URL.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_NormalizeUrl_Value = unknown;

export type Cli_Utility_Configure_Runner_NormalizeUrl_Protocol = Shared_UrlProtocol;

export type Cli_Utility_Configure_Runner_NormalizeUrl_Returns = Shared_NormalizedResult<string>;

export type Cli_Utility_Configure_Runner_NormalizeUrl_TrimmedValue = string;

export type Cli_Utility_Configure_Runner_NormalizeUrl_Rules_Generic_Allowed = string[];

export type Cli_Utility_Configure_Runner_NormalizeUrl_Rules_Generic_Message = string;

export type Cli_Utility_Configure_Runner_NormalizeUrl_Rules_Generic = {
  allowed: Cli_Utility_Configure_Runner_NormalizeUrl_Rules_Generic_Allowed;
  message: Cli_Utility_Configure_Runner_NormalizeUrl_Rules_Generic_Message;
};

export type Cli_Utility_Configure_Runner_NormalizeUrl_Rules = {
  generic: Cli_Utility_Configure_Runner_NormalizeUrl_Rules_Generic;
  repository: Cli_Utility_Configure_Runner_NormalizeUrl_Rules_Generic;
};

export type Cli_Utility_Configure_Runner_NormalizeUrl_Allowed = string[];

export type Cli_Utility_Configure_Runner_NormalizeUrl_ErrorMessage = string;

export type Cli_Utility_Configure_Runner_NormalizeUrl_Url = URL;

/**
 * CLI - Utility - Configure - Normalize URL Array.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_NormalizeUrlArray_Value = unknown;

export type Cli_Utility_Configure_Runner_NormalizeUrlArray_Protocol = Shared_UrlProtocol;

export type Cli_Utility_Configure_Runner_NormalizeUrlArray_Returns = Shared_NormalizedResult<string[]>;

export type Cli_Utility_Configure_Runner_NormalizeUrlArray_TrimmedValue = string;

export type Cli_Utility_Configure_Runner_NormalizeUrlArray_Items = string[];

export type Cli_Utility_Configure_Runner_NormalizeUrlArray_NormalizedUrl = Shared_NormalizedResult<string>;

export type Cli_Utility_Configure_Runner_NormalizeUrlArray_Result = true | string;

export type Cli_Utility_Configure_Runner_NormalizeUrlArray_Sanitized = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_NormalizeUrlArray_ErrorMessages_Generic = string;

export type Cli_Utility_Configure_Runner_NormalizeUrlArray_ErrorMessages_Repository = string;

export type Cli_Utility_Configure_Runner_NormalizeUrlArray_ErrorMessages = {
  generic: Cli_Utility_Configure_Runner_NormalizeUrlArray_ErrorMessages_Generic;
  repository: Cli_Utility_Configure_Runner_NormalizeUrlArray_ErrorMessages_Repository;
};

export type Cli_Utility_Configure_Runner_NormalizeUrlArray_ErrorMessage = string;

/**
 * CLI - Utility - Configure - Normalize Workspace Name.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_NormalizeWorkspaceName_Value = unknown;

export type Cli_Utility_Configure_Runner_NormalizeWorkspaceName_Role = Shared_NovaConfigWorkspace_Role;

export type Cli_Utility_Configure_Runner_NormalizeWorkspaceName_Base = string;

export type Cli_Utility_Configure_Runner_NormalizeWorkspaceName_Returns = Shared_NormalizedResult<string>;

export type Cli_Utility_Configure_Runner_NormalizeWorkspaceName_TrimmedValue = string;

export type Cli_Utility_Configure_Runner_NormalizeWorkspaceName_ExpectedPrefix = string;

export type Cli_Utility_Configure_Runner_NormalizeWorkspaceName_Descriptor = string;

/**
 * CLI - Utility - Configure - Parse Artifact Record Input.
 *
 * @since 0.38.0
 */
export type Cli_Utility_Configure_Runner_ParseArtifactRecordInput_Value = string;

export type Cli_Utility_Configure_Runner_ParseArtifactRecordInput_Returns = Shared_NovaConfig_Artifacts | undefined;

export type Cli_Utility_Configure_Runner_ParseArtifactRecordInput_Trimmed = string;

/**
 * CLI - Utility - Configure - Parse Boolean Record Input.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_ParseBooleanRecordInput_Value = string;

export type Cli_Utility_Configure_Runner_ParseBooleanRecordInput_Returns = Shared_NovaConfig_RecipeEntry_Settings;

export type Cli_Utility_Configure_Runner_ParseBooleanRecordInput_Trimmed = string;

/**
 * CLI - Utility - Configure - Parse Positive Integer Record Input.
 *
 * @since 0.33.0
 */
export type Cli_Utility_Configure_Runner_ParsePositiveIntegerRecordInput_Value = string;

export type Cli_Utility_Configure_Runner_ParsePositiveIntegerRecordInput_Returns = Shared_NovaConfigSettings_RunWorkspacesConcurrency;

export type Cli_Utility_Configure_Runner_ParsePositiveIntegerRecordInput_Trimmed = string;

/**
 * CLI - Utility - Configure - Parse Read Me Profile Input.
 *
 * @since 0.50.0
 */
export type Cli_Utility_Configure_Runner_ParseReadMeProfileInput_Value = string;

export type Cli_Utility_Configure_Runner_ParseReadMeProfileInput_Returns = Shared_NovaConfig_ReadMe_Profile;

export type Cli_Utility_Configure_Runner_ParseReadMeProfileInput_Trimmed = string;

/**
 * CLI - Utility - Configure - Parse String Array Input.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_ParseStringArrayInput_Value = string;

export type Cli_Utility_Configure_Runner_ParseStringArrayInput_Returns = string[];

export type Cli_Utility_Configure_Runner_ParseStringArrayInput_Trimmed = string;

/**
 * CLI - Utility - Configure - Parse String Record Input.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_ParseStringRecordInput_Value = string;

export type Cli_Utility_Configure_Runner_ParseStringRecordInput_Returns = Record<string, string>;

export type Cli_Utility_Configure_Runner_ParseStringRecordInput_Trimmed = string;

/**
 * CLI - Utility - Configure - Prompt Agents.
 *
 * @since 0.20.0
 */
export type Cli_Utility_Configure_Runner_PromptAgents_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptAgents_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptAgents_Existing = Shared_NovaConfigAgent[];

export type Cli_Utility_Configure_Runner_PromptAgents_AgentTitles = Record<Shared_NovaConfigAgent, string>;

export type Cli_Utility_Configure_Runner_PromptAgents_Choice_Title = string;

export type Cli_Utility_Configure_Runner_PromptAgents_Choice_Value = Shared_NovaConfigAgent;

export type Cli_Utility_Configure_Runner_PromptAgents_Choice_Selected = boolean;

export type Cli_Utility_Configure_Runner_PromptAgents_Choice = {
  title: Cli_Utility_Configure_Runner_PromptAgents_Choice_Title;
  value: Cli_Utility_Configure_Runner_PromptAgents_Choice_Value;
  selected: Cli_Utility_Configure_Runner_PromptAgents_Choice_Selected;
};

export type Cli_Utility_Configure_Runner_PromptAgents_Choices = Cli_Utility_Configure_Runner_PromptAgents_Choice[];

export type Cli_Utility_Configure_Runner_PromptAgents_AgentsOutputKey = 'agents';

export type Cli_Utility_Configure_Runner_PromptAgents_AgentsOutputResult = Shared_NovaConfigAgent[];

export type Cli_Utility_Configure_Runner_PromptAgents_AgentsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptAgents_AgentsOutputKey, Cli_Utility_Configure_Runner_PromptAgents_AgentsOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptAgents_AgentsInput = Shared_NovaConfigAgent[];

export type Cli_Utility_Configure_Runner_PromptAgents_Agents = Shared_NovaConfigAgent[];

/**
 * CLI - Utility - Configure - Prompt Artifacts.
 *
 * @since 0.38.0
 */
export type Cli_Utility_Configure_Runner_PromptArtifacts_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptArtifacts_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptArtifacts_Existing = Shared_NovaConfig_Artifacts;

export type Cli_Utility_Configure_Runner_PromptArtifacts_OutputKey = 'artifacts';

export type Cli_Utility_Configure_Runner_PromptArtifacts_OutputValue = string;

export type Cli_Utility_Configure_Runner_PromptArtifacts_Output = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptArtifacts_OutputKey, Cli_Utility_Configure_Runner_PromptArtifacts_OutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptArtifacts_OutputResult = Record<Cli_Utility_Configure_Runner_PromptArtifacts_OutputKey, Cli_Utility_Configure_Runner_PromptArtifacts_OutputValue>;

export type Cli_Utility_Configure_Runner_PromptArtifacts_Parsed = Shared_NovaConfig_Artifacts | undefined;

/**
 * CLI - Utility - Configure - Prompt Attribute Files.
 *
 * @since 0.49.0
 */
export type Cli_Utility_Configure_Runner_PromptAttributeFiles_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_AttributeFiles = Shared_NovaConfig_AttributeFiles;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_Paths = string[];

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_Choice_Title = string;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_Choice_Description = string;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_Choice_Value = string;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_Choice = {
  title: Cli_Utility_Configure_Runner_PromptAttributeFiles_Choice_Title;
  description: Cli_Utility_Configure_Runner_PromptAttributeFiles_Choice_Description;
  value: Cli_Utility_Configure_Runner_PromptAttributeFiles_Choice_Value;
};

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_Choices = Cli_Utility_Configure_Runner_PromptAttributeFiles_Choice[];

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_Entry = Shared_NovaConfig_AttributeFile | undefined;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_PatternCount = number;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_BundleSummary = string;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_MenuOutputKey = 'action';

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_MenuOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_MenuOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptAttributeFiles_MenuOutputKey, Cli_Utility_Configure_Runner_PromptAttributeFiles_MenuOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_Action = string;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_TargetPath = string;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_PathOutputKey = 'path';

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_PathOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_PathOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptAttributeFiles_PathOutputKey, Cli_Utility_Configure_Runner_PromptAttributeFiles_PathOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_SeparatorIndex = number;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_RemoveOutputKey = 'confirm';

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_RemoveOutputResult = boolean;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_RemoveOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptAttributeFiles_RemoveOutputKey, Cli_Utility_Configure_Runner_PromptAttributeFiles_RemoveOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_Existing = Shared_NovaConfig_AttributeFile | undefined;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_BundlesOutputKey = 'bundles';

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_BundlesOutputResult = Shared_NovaConfig_AttributeFile_Bundles;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_BundlesOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptAttributeFiles_BundlesOutputKey, Cli_Utility_Configure_Runner_PromptAttributeFiles_BundlesOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_PatternsOutputKey = 'patterns';

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_PatternsOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_PatternsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptAttributeFiles_PatternsOutputKey, Cli_Utility_Configure_Runner_PromptAttributeFiles_PatternsOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_Patterns = Shared_NovaConfig_AttributeFile_Patterns;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_NextEntry = Shared_NovaConfig_AttributeFile;

export type Cli_Utility_Configure_Runner_PromptAttributeFiles_Conflicts = string[];

/**
 * CLI - Utility - Configure - Prompt Docker Hub.
 *
 * @since 0.40.0
 */
export type Cli_Utility_Configure_Runner_PromptDockerHub_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptDockerHub_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptDockerHub_LiveCategories = Shared_DockerHubCategories | undefined;

export type Cli_Utility_Configure_Runner_PromptDockerHub_Existing = Shared_NovaConfig_DockerHub | undefined;

export type Cli_Utility_Configure_Runner_PromptDockerHub_ExistingRecipes = Shared_NovaConfig_Recipes_DockerHub | undefined;

export type Cli_Utility_Configure_Runner_PromptDockerHub_CategoryChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptDockerHub_CategoryChoice_Value = Shared_DockerHubCategory_Slug;

export type Cli_Utility_Configure_Runner_PromptDockerHub_CategoryChoice_Selected = boolean;

export type Cli_Utility_Configure_Runner_PromptDockerHub_CategoryChoice = {
  title: Cli_Utility_Configure_Runner_PromptDockerHub_CategoryChoice_Title;
  value: Cli_Utility_Configure_Runner_PromptDockerHub_CategoryChoice_Value;
  selected: Cli_Utility_Configure_Runner_PromptDockerHub_CategoryChoice_Selected;
};

export type Cli_Utility_Configure_Runner_PromptDockerHub_CategoryChoices = Cli_Utility_Configure_Runner_PromptDockerHub_CategoryChoice[];

export type Cli_Utility_Configure_Runner_PromptDockerHub_VisibilityOrder = Shared_NovaConfigDockerHubVisibility[];

export type Cli_Utility_Configure_Runner_PromptDockerHub_VisibilityInitial = number;

export type Cli_Utility_Configure_Runner_PromptDockerHub_ImmutableInitial = number;

export type Cli_Utility_Configure_Runner_PromptDockerHub_DockerHubComponentValue = unknown;

export type Cli_Utility_Configure_Runner_PromptDockerHub_ValidateDockerHubComponent = (dockerHubComponentValue: Cli_Utility_Configure_Runner_PromptDockerHub_DockerHubComponentValue) => Cli_Utility_Configure_Runner_PromptDockerHub_ValidateDockerHubComponent_Returns;

export type Cli_Utility_Configure_Runner_PromptDockerHub_ValidateDockerHubComponent_Returns = true | string;

export type Cli_Utility_Configure_Runner_PromptDockerHub_ValidateDockerHubComponent_Trimmed = string;

export type Cli_Utility_Configure_Runner_PromptDockerHub_DockerHubDescriptionValue = unknown;

export type Cli_Utility_Configure_Runner_PromptDockerHub_ValidateDockerHubDescription = (dockerHubDescriptionValue: Cli_Utility_Configure_Runner_PromptDockerHub_DockerHubDescriptionValue) => Cli_Utility_Configure_Runner_PromptDockerHub_ValidateDockerHubDescription_Returns;

export type Cli_Utility_Configure_Runner_PromptDockerHub_ValidateDockerHubDescription_Returns = true | string;

export type Cli_Utility_Configure_Runner_PromptDockerHub_ValidateDockerHubDescription_Trimmed = string;

export type Cli_Utility_Configure_Runner_PromptDockerHub_ValidateDockerHubDescription_Candidate = Shared_NovaConfig_DockerHub;

export type Cli_Utility_Configure_Runner_PromptDockerHub_ValidateDockerHubDescription_Destination = Shared_DescriptionDestination;

export type Cli_Utility_Configure_Runner_PromptDockerHub_ValidateDockerHubDescription_Description = string | undefined;

export type Cli_Utility_Configure_Runner_PromptDockerHub_BasicsOutputKey =
  'dockerHubNamespace'
  | 'dockerHubRepository'
  | 'dockerHubDescription'
  | 'dockerHubVisibility'
  | 'dockerHubCategories'
  | 'dockerHubImmutableTags';

export type Cli_Utility_Configure_Runner_PromptDockerHub_BasicsOutputValue = string | string[] | boolean;

export type Cli_Utility_Configure_Runner_PromptDockerHub_BasicsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptDockerHub_BasicsOutputKey, Cli_Utility_Configure_Runner_PromptDockerHub_BasicsOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptDockerHub_BasicsOutputResult = Record<Cli_Utility_Configure_Runner_PromptDockerHub_BasicsOutputKey, Cli_Utility_Configure_Runner_PromptDockerHub_BasicsOutputValue>;

export type Cli_Utility_Configure_Runner_PromptDockerHub_NamespaceInput = string;

export type Cli_Utility_Configure_Runner_PromptDockerHub_RepositoryInput = string;

export type Cli_Utility_Configure_Runner_PromptDockerHub_DescriptionInput = string;

export type Cli_Utility_Configure_Runner_PromptDockerHub_DockerHub = Shared_NovaConfig_DockerHub;

export type Cli_Utility_Configure_Runner_PromptDockerHub_VisibilityValue = Shared_NovaConfigDockerHubVisibility | 'skip';

export type Cli_Utility_Configure_Runner_PromptDockerHub_CategorySlugs = string[];

export type Cli_Utility_Configure_Runner_PromptDockerHub_ImmutableValue = boolean | 'skip';

export type Cli_Utility_Configure_Runner_PromptDockerHub_ImmutableRules = string[];

export type Cli_Utility_Configure_Runner_PromptDockerHub_RulesOutputKey = 'dockerHubImmutableTagsRules';

export type Cli_Utility_Configure_Runner_PromptDockerHub_RulesOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptDockerHub_RulesOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptDockerHub_RulesOutputKey, Cli_Utility_Configure_Runner_PromptDockerHub_RulesOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptDockerHub_RulesOutputResult = Record<Cli_Utility_Configure_Runner_PromptDockerHub_RulesOutputKey, Cli_Utility_Configure_Runner_PromptDockerHub_RulesOutputValue>;

export type Cli_Utility_Configure_Runner_PromptDockerHub_SyncIdentityInitial = boolean;

export type Cli_Utility_Configure_Runner_PromptDockerHub_SyncPoliciesInitial = boolean;

export type Cli_Utility_Configure_Runner_PromptDockerHub_RecipesOutputKey = 'dockerHubRecipeSyncIdentity' | 'dockerHubRecipeSyncPolicies';

export type Cli_Utility_Configure_Runner_PromptDockerHub_RecipesOutputValue = boolean;

export type Cli_Utility_Configure_Runner_PromptDockerHub_RecipesOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptDockerHub_RecipesOutputKey, Cli_Utility_Configure_Runner_PromptDockerHub_RecipesOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptDockerHub_RecipesOutputResult = Record<Cli_Utility_Configure_Runner_PromptDockerHub_RecipesOutputKey, Cli_Utility_Configure_Runner_PromptDockerHub_RecipesOutputValue>;

export type Cli_Utility_Configure_Runner_PromptDockerHub_DockerHubRecipesInput = Shared_NovaConfig_Recipes_DockerHub;

export type Cli_Utility_Configure_Runner_PromptDockerHub_Recipes = Shared_NovaConfig_Recipes;

/**
 * CLI - Utility - Configure - Prompt Emails.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_PromptEmails_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptEmails_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptEmails_ExistingEmails = Shared_NovaConfig_Emails | undefined;

export type Cli_Utility_Configure_Runner_PromptEmails_Emails = Partial<Shared_NovaConfig_Emails>;

export type Cli_Utility_Configure_Runner_PromptEmails_EmailsBugsValue = unknown;

export type Cli_Utility_Configure_Runner_PromptEmails_ValidateEmailsBugs = (emailsBugsValue: Cli_Utility_Configure_Runner_PromptEmails_EmailsBugsValue) => Cli_Utility_Configure_Runner_PromptEmails_ValidateEmailsBugs_Returns;

export type Cli_Utility_Configure_Runner_PromptEmails_ValidateEmailsBugs_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptEmails_QuestionsOutputKey =
  'emailsBugs';

export type Cli_Utility_Configure_Runner_PromptEmails_QuestionsOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptEmails_QuestionsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEmails_QuestionsOutputKey, Cli_Utility_Configure_Runner_PromptEmails_QuestionsOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEmails_QuestionsOutputResult = Record<Cli_Utility_Configure_Runner_PromptEmails_QuestionsOutputKey, Cli_Utility_Configure_Runner_PromptEmails_QuestionsOutputValue>;

export type Cli_Utility_Configure_Runner_PromptEmails_EmailsBugsInput = Shared_NormalizedResult_Sanitized<string>;

/**
 * CLI - Utility - Configure - Prompt Entities.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_PromptEntities_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptEntities_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptEntities_Entities = Shared_NovaConfig_Entities;

export type Cli_Utility_Configure_Runner_PromptEntities_ClonedEntity = Shared_NovaConfigEntity;

export type Cli_Utility_Configure_Runner_PromptEntities_Choice_Title = string;

export type Cli_Utility_Configure_Runner_PromptEntities_Choice_Description = string;

export type Cli_Utility_Configure_Runner_PromptEntities_Choice_Value = Shared_EntityMenuAction;

export type Cli_Utility_Configure_Runner_PromptEntities_Choice = {
  title: Cli_Utility_Configure_Runner_PromptEntities_Choice_Title;
  description: Cli_Utility_Configure_Runner_PromptEntities_Choice_Description;
  value: Cli_Utility_Configure_Runner_PromptEntities_Choice_Value;
};

export type Cli_Utility_Configure_Runner_PromptEntities_Sync = () => Cli_Utility_Configure_Runner_PromptEntities_Sync_Returns;

export type Cli_Utility_Configure_Runner_PromptEntities_NameA = string;

export type Cli_Utility_Configure_Runner_PromptEntities_NameB = string;

export type Cli_Utility_Configure_Runner_PromptEntities_Choices = Cli_Utility_Configure_Runner_PromptEntities_Choice[];

export type Cli_Utility_Configure_Runner_PromptEntities_Entity = Shared_NovaConfigEntity | undefined;

export type Cli_Utility_Configure_Runner_PromptEntities_EntityName = string;

export type Cli_Utility_Configure_Runner_PromptEntities_EntityEmail = string;

export type Cli_Utility_Configure_Runner_PromptEntities_EntityRoles = Shared_NovaConfigEntity_Roles;

export type Cli_Utility_Configure_Runner_PromptEntities_Label = string;

export type Cli_Utility_Configure_Runner_PromptEntities_DescriptionParts = string[];

export type Cli_Utility_Configure_Runner_PromptEntities_NormalizedRoles = string[];

export type Cli_Utility_Configure_Runner_PromptEntities_NormalizedRolesReduce = string[];

export type Cli_Utility_Configure_Runner_PromptEntities_JoinedRoles = string;

export type Cli_Utility_Configure_Runner_PromptEntities_Description = string;

export type Cli_Utility_Configure_Runner_PromptEntities_MenuOutputKey = 'action';

export type Cli_Utility_Configure_Runner_PromptEntities_MenuOutputResult = Shared_EntityMenuAction;

export type Cli_Utility_Configure_Runner_PromptEntities_MenuOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEntities_MenuOutputKey, Cli_Utility_Configure_Runner_PromptEntities_MenuOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEntities_MenuOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptEntities_MenuOutputKey, Cli_Utility_Configure_Runner_PromptEntities_MenuOutputResult>;

export type Cli_Utility_Configure_Runner_PromptEntities_Result = Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsApply | Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsBack;

export type Cli_Utility_Configure_Runner_PromptEntities_EntityIndex = number;

export type Cli_Utility_Configure_Runner_PromptEntities_EntityToEdit = Shared_NovaConfigEntity | undefined;

export type Cli_Utility_Configure_Runner_PromptEntities_EntityResult = Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsApply | Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsBack;

export type Cli_Utility_Configure_Runner_PromptEntities_RemoveEntityIndex = number;

export type Cli_Utility_Configure_Runner_PromptEntities_EntityToRemove = Shared_NovaConfigEntity | undefined;

export type Cli_Utility_Configure_Runner_PromptEntities_RemoveEntityName = string;

export type Cli_Utility_Configure_Runner_PromptEntities_RemoveEntityEmail = string;

export type Cli_Utility_Configure_Runner_PromptEntities_EntityLabel = string;

export type Cli_Utility_Configure_Runner_PromptEntities_ShouldRemove = boolean;

/**
 * CLI - Utility - Configure - Prompt Entities - Sync.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_PromptEntities_Sync_Returns = void;

export type Cli_Utility_Configure_Runner_PromptEntities_Sync_NormalizedEntities = Shared_NovaConfig_Entities;

export type Cli_Utility_Configure_Runner_PromptEntities_Sync_NormalizedEntity = Shared_NovaConfigEntity;

/**
 * CLI - Utility - Configure - Prompt Entities Delete Form.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_PromptEntitiesDeleteForm_Label = string;

export type Cli_Utility_Configure_Runner_PromptEntitiesDeleteForm_Returns = Promise<boolean>;

export type Cli_Utility_Configure_Runner_PromptEntitiesDeleteForm_ConfirmOutputKey = 'confirm';

export type Cli_Utility_Configure_Runner_PromptEntitiesDeleteForm_ConfirmOutputValue = boolean;

export type Cli_Utility_Configure_Runner_PromptEntitiesDeleteForm_ConfirmOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEntitiesDeleteForm_ConfirmOutputKey, Cli_Utility_Configure_Runner_PromptEntitiesDeleteForm_ConfirmOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEntitiesDeleteForm_ConfirmOutputResult = Record<Cli_Utility_Configure_Runner_PromptEntitiesDeleteForm_ConfirmOutputKey, Cli_Utility_Configure_Runner_PromptEntitiesDeleteForm_ConfirmOutputValue>;

/**
 * CLI - Utility - Configure - Prompt Entities Form.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_PromptEntitiesForm_Entity = Shared_NovaConfigEntity | undefined;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_Mode = 'create' | 'update';

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsApply_Action = 'apply';

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsApply_Entity = Shared_NovaConfigEntity;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsApply = {
  action: Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsApply_Action;
  entity: Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsApply_Entity;
};

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsBack_Action = Extract<Shared_DialogAction, 'back'>;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsBack = {
  action: Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsBack_Action;
};

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_Returns = Promise<Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsApply | Cli_Utility_Configure_Runner_PromptEntitiesForm_ReturnsBack>;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ValidRoles = Shared_NovaConfigEntityRole[];

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ExistingName = string;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ExistingEmail = string;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ExistingUrl = string;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ExistingRoles = Shared_NovaConfigEntityRole[];

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_EntityNameValue = unknown;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ValidateEntityName = (entityNameValue: Cli_Utility_Configure_Runner_PromptEntitiesForm_EntityNameValue) => Cli_Utility_Configure_Runner_PromptEntitiesForm_ValidateEntityName_Returns;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_EntityEmailValue = unknown;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ValidateEntityEmail = (entityEmailValue: Cli_Utility_Configure_Runner_PromptEntitiesForm_EntityEmailValue) => Cli_Utility_Configure_Runner_PromptEntitiesForm_ValidateEntityEmail_Returns;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_EntityUrlValue = unknown;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ValidateEntityUrl = (entityUrlValue: Cli_Utility_Configure_Runner_PromptEntitiesForm_EntityUrlValue) => Cli_Utility_Configure_Runner_PromptEntitiesForm_ValidateEntityUrl_Returns;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ValidateEntityEmail_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ValidateEntityName_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ValidateEntityUrl_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_QuestionsOutputKey = 'entityName' | 'entityEmail' | 'entityUrl' | 'entityRoles';

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_QuestionsOutputValue<Key extends Cli_Utility_Configure_Runner_PromptEntitiesForm_QuestionsOutputKey> = Key extends 'entityRoles' ? Shared_NovaConfigEntityRole[] : string;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_QuestionsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEntitiesForm_QuestionsOutputKey, Cli_Utility_Configure_Runner_PromptEntitiesForm_QuestionsOutputValue<Cli_Utility_Configure_Runner_PromptEntitiesForm_QuestionsOutputKey>> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_QuestionsOutputResult = Record<Cli_Utility_Configure_Runner_PromptEntitiesForm_QuestionsOutputKey, Cli_Utility_Configure_Runner_PromptEntitiesForm_QuestionsOutputValue<Cli_Utility_Configure_Runner_PromptEntitiesForm_QuestionsOutputKey>>;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_EntityNameInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_EntityEmailInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_EntityUrlInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_EntityRolesInput = Shared_NovaConfigEntity_Roles;

export type Cli_Utility_Configure_Runner_PromptEntitiesForm_ResolvedEntity = Shared_NovaConfigEntity;

/**
 * CLI - Utility - Configure - Prompt Environment.
 *
 * @since 0.21.0
 */
export type Cli_Utility_Configure_Runner_PromptEnvironment_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptEnvironment_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptEnvironment_Environment = Shared_NovaConfigEnvironment;

export type Cli_Utility_Configure_Runner_PromptEnvironment_ProjectScope = Shared_NovaConfigEnvironmentProject | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironment_WorkspacesGroup = Shared_NovaConfigEnvironment_Workspaces;

export type Cli_Utility_Configure_Runner_PromptEnvironment_WorkflowsGroup = Shared_NovaConfigEnvironment_Workflows;

export type Cli_Utility_Configure_Runner_PromptEnvironment_Workspaces = Shared_NovaConfig_Workspaces;

export type Cli_Utility_Configure_Runner_PromptEnvironment_Choice_Title = string;

export type Cli_Utility_Configure_Runner_PromptEnvironment_Choice_Description = string;

export type Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueScope_Kind = 'scope';

export type Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueScope_Scope = 'project' | 'workspace' | 'workflow';

export type Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueScope_AppPath = string;

export type Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueScope_WorkflowName = string;

export type Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueScope = {
  kind: Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueScope_Kind;
  scope: Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueScope_Scope;
  appPath?: Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueScope_AppPath;
  workflowName?: Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueScope_WorkflowName;
};

export type Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueStatus_Kind = 'status';

export type Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueStatus = {
  kind: Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueStatus_Kind;
};

export type Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueReconcile_Kind = 'reconcile';

export type Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueReconcile = {
  kind: Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueReconcile_Kind;
};

export type Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueProfiles_Kind = 'profiles';

export type Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueProfiles = {
  kind: Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueProfiles_Kind;
};

export type Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueBack_Kind = 'back';

export type Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueBack = {
  kind: Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueBack_Kind;
};

export type Cli_Utility_Configure_Runner_PromptEnvironment_Choice_Value =
  Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueScope
  | Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueStatus
  | Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueReconcile
  | Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueProfiles
  | Cli_Utility_Configure_Runner_PromptEnvironment_ChoiceValueBack;

export type Cli_Utility_Configure_Runner_PromptEnvironment_Choice = {
  title: Cli_Utility_Configure_Runner_PromptEnvironment_Choice_Title;
  description: Cli_Utility_Configure_Runner_PromptEnvironment_Choice_Description;
  value: Cli_Utility_Configure_Runner_PromptEnvironment_Choice_Value;
};

export type Cli_Utility_Configure_Runner_PromptEnvironment_AppPaths = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironment_CurrentProfilesEnabled = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironment_ProfilesSummary = string;

export type Cli_Utility_Configure_Runner_PromptEnvironment_Choices = Cli_Utility_Configure_Runner_PromptEnvironment_Choice[];

export type Cli_Utility_Configure_Runner_PromptEnvironment_ProjectVariables = Shared_NovaConfigEnvironmentValue[];

export type Cli_Utility_Configure_Runner_PromptEnvironment_ProjectSummary = string;

export type Cli_Utility_Configure_Runner_PromptEnvironment_AppScope = Shared_NovaConfigEnvironmentWorkspace | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironment_AppVariables = Shared_NovaConfigEnvironmentValue[];

export type Cli_Utility_Configure_Runner_PromptEnvironment_AppSummary = string;

export type Cli_Utility_Configure_Runner_PromptEnvironment_WorkflowNames = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironment_WorkflowScope = Shared_NovaConfigEnvironmentWorkflow | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironment_WorkflowSummary = string;

export type Cli_Utility_Configure_Runner_PromptEnvironment_MenuOutputKey = 'action';

export type Cli_Utility_Configure_Runner_PromptEnvironment_MenuOutputResult = Cli_Utility_Configure_Runner_PromptEnvironment_Choice_Value;

export type Cli_Utility_Configure_Runner_PromptEnvironment_MenuOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironment_MenuOutputKey, Cli_Utility_Configure_Runner_PromptEnvironment_MenuOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEnvironment_MenuOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptEnvironment_MenuOutputKey, Cli_Utility_Configure_Runner_PromptEnvironment_MenuOutputResult>;

export type Cli_Utility_Configure_Runner_PromptEnvironment_ProfilesConfirmOutputKey = 'confirm';

export type Cli_Utility_Configure_Runner_PromptEnvironment_ProfilesConfirmOutputResult = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironment_ProfilesConfirmOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironment_ProfilesConfirmOutputKey, Cli_Utility_Configure_Runner_PromptEnvironment_ProfilesConfirmOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEnvironment_NextEnvironment = Shared_NovaConfigEnvironment;

export type Cli_Utility_Configure_Runner_PromptEnvironment_WorkflowName = string;

/**
 * CLI - Utility - Configure - Prompt Environment Reconcile.
 *
 * @since 0.22.0
 */
export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Mutate = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Returns = Promise<void>;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Environment = Shared_NovaConfigEnvironment;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ManagedEntry_Name = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ManagedEntry_Secret = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ManagedEntry_Kind = 'workspace' | 'project' | 'workflow' | 'deploy-cred';

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ManagedEntry = {
  name: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ManagedEntry_Name;
  secret: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ManagedEntry_Secret;
  kind: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ManagedEntry_Kind;
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ManagedSet = Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ManagedEntry[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_PlainSampleLeftovers = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_PlainSampleNotice = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_GithubState_Available = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_GithubState_Variables = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_GithubState_Secrets = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_GithubState = {
  available: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_GithubState_Available;
  variables?: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_GithubState_Variables;
  secrets?: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_GithubState_Secrets;
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_StatusEntry_Name = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_StatusEntry_State = 'declared' | 'missing' | 'stale' | 'type-mismatch' | 'unmanaged' | 'empty-bake' | 'local-orphan' | 'optional-absent' | 'stub-unreplaced';

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_StatusEntry = {
  name: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_StatusEntry_Name;
  state: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_StatusEntry_State;
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Status = Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_StatusEntry[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_StatusLines = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_LocalEnv = {
  [key: string]: string[];
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_LocalOrphanEntries = Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_StatusEntry[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_LocalOrphanLines = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_CombinedLines = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_StatusMessage = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Plan_Create = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Plan_Delete = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Plan_Restore = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Plan = {
  create: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Plan_Create;
  delete: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Plan_Delete;
  restore: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_Plan_Restore;
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_SecretByName = Record<string, boolean>;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ApplyResult_Available = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ApplyResult_Done = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ApplyResult_Remaining = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ApplyResult = {
  available: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ApplyResult_Available;
  done: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ApplyResult_Done;
  remaining: Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ApplyResult_Remaining;
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_ResultMessage = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_CreatedStubs = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcile_StubNotice = string;

/**
 * CLI - Utility - Configure - Prompt Environment Reconcile Confirm.
 *
 * @since 0.21.0
 */
export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_PendingPlan_Create = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_PendingPlan_Delete = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_PendingPlan_Restore = string[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_PendingPlan = {
  create: Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_PendingPlan_Create;
  delete: Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_PendingPlan_Delete;
  restore: Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_PendingPlan_Restore;
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_Returns = Promise<boolean>;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_Summary = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_ConfirmOutputKey = 'confirm';

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_ConfirmOutputValue = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_ConfirmOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_ConfirmOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentReconcileConfirm_ConfirmOutputValue> | Shared_PromptWithCancelReject;

/**
 * CLI - Utility - Configure - Prompt Environment Scope.
 *
 * @since 0.21.0
 */
export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Options_Scope = 'project' | 'workspace';

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Options_AppPath = string | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Options = {
  scope: Cli_Utility_Configure_Runner_PromptEnvironmentScope_Options_Scope;
  appPath: Cli_Utility_Configure_Runner_PromptEnvironmentScope_Options_AppPath;
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_IsWorkspace = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_AppPath = string | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Environment = Shared_NovaConfigEnvironment;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ExistingWorkspaces = Shared_NovaConfigEnvironment_Workspaces;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ExistingBlock = Shared_NovaConfigEnvironmentWorkspace | Shared_NovaConfigEnvironmentProject | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Prefix = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Variables = Shared_NovaConfigEnvironmentValue[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Sync = () => Cli_Utility_Configure_Runner_PromptEnvironmentScope_Sync_Returns;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Choice_Title = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Choice_Description = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValuePrefix_Kind = 'prefix';

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValuePrefix = {
  kind: Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValuePrefix_Kind;
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueEdit_Kind = 'edit';

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueEdit_Index = number;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueEdit = {
  kind: Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueEdit_Kind;
  index: Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueEdit_Index;
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueRemove_Kind = 'remove';

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueRemove_Index = number;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueRemove = {
  kind: Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueRemove_Kind;
  index: Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueRemove_Index;
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueAdd_Kind = 'add';

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueAdd = {
  kind: Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueAdd_Kind;
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueBack_Kind = 'back';

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueBack = {
  kind: Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueBack_Kind;
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Choice_Value =
  Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValuePrefix
  | Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueEdit
  | Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueRemove
  | Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueAdd
  | Cli_Utility_Configure_Runner_PromptEnvironmentScope_ChoiceValueBack;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Choice = {
  title: Cli_Utility_Configure_Runner_PromptEnvironmentScope_Choice_Title;
  description: Cli_Utility_Configure_Runner_PromptEnvironmentScope_Choice_Description;
  value: Cli_Utility_Configure_Runner_PromptEnvironmentScope_Choice_Value;
};

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Choices = Cli_Utility_Configure_Runner_PromptEnvironmentScope_Choice[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_PrefixDisplay = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Variable = Shared_NovaConfigEnvironmentValue | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_VariableKind = 'secret' | 'variable';

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_VariableLabel = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_MenuOutputKey = 'action';

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_MenuOutputResult = Cli_Utility_Configure_Runner_PromptEnvironmentScope_Choice_Value;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_MenuOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironmentScope_MenuOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentScope_MenuOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_MenuOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptEnvironmentScope_MenuOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentScope_MenuOutputResult>;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_PrefixOutputKey = 'prefix';

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_PrefixOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_PrefixOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironmentScope_PrefixOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentScope_PrefixOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_PrefixInput = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_AddValue = Shared_NovaConfigEnvironmentValue | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_EditIndex = number;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_EditValue = Shared_NovaConfigEnvironmentValue | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_RemoveIndex = number;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_VariableToRemove = Shared_NovaConfigEnvironmentValue | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_RemoveOutputKey = 'confirm';

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_RemoveOutputValue = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_RemoveOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironmentScope_RemoveOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentScope_RemoveOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_DropLocalOutputKey = 'dropLocal';

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_DropLocalOutputValue = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_DropLocalOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironmentScope_DropLocalOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentScope_DropLocalOutputValue> | Shared_PromptWithCancelReject;

/**
 * CLI - Utility - Configure - Prompt Environment Scope - Sync.
 *
 * @since 0.21.0
 */
export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Sync_Returns = void;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Sync_HasContent = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Sync_NextEnvironment = Shared_NovaConfigEnvironment;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Sync_NextWorkspaces = Shared_NovaConfigEnvironment_Workspaces;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Sync_WorkspaceBlock = Shared_NovaConfigEnvironmentWorkspace;

export type Cli_Utility_Configure_Runner_PromptEnvironmentScope_Sync_ProjectBlock = Shared_NovaConfigEnvironmentProject;

/**
 * CLI - Utility - Configure - Prompt Environment Value Form.
 *
 * @since 0.21.0
 */
export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Existing = Shared_NovaConfigEnvironmentValue | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_IsWorkspace = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Returns = Promise<Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Value | undefined>;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_KeyOutputKey = 'key';

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_KeyOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_KeyOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_KeyOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_KeyOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Key = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Reach = Shared_NovaConfigEnvironmentValue_Reach | Shared_NovaConfigEnvironmentValueBuildRuntime_Reach;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_ReachValues = (Shared_NovaConfigEnvironmentValue_Reach | 'build-runtime')[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_ReachInitial = number;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_ExistingReachChoice = Shared_NovaConfigEnvironmentValue_Reach | 'build-runtime';

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_ExistingReachIndex = number;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_ReachOutputKey = 'reach';

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_ReachOutputValue = Shared_NovaConfigEnvironmentValue_Reach | 'build-runtime';

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_ReachOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_ReachOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_ReachOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SelectedReach = Shared_NovaConfigEnvironmentValue_Reach | 'build-runtime';

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_IsLocal = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Secret = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SecretInitial = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SecretOutputKey = 'secret';

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SecretOutputValue = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SecretOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SecretOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SecretOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_Value = Shared_NovaConfigEnvironmentValue;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_DefaultValueInitial = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_DefaultValueOutputKey = 'defaultValue';

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_DefaultValueOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_DefaultValueOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_DefaultValueOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_DefaultValueOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_DefaultValue = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_ExistingSampleValues = Shared_NovaConfigEnvironmentValue_SampleValues | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleValues = Shared_NovaConfigEnvironmentValue_SampleValues | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleValuesToggleOutputKey = 'sampleValues';

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleValuesToggleOutputValue = boolean;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleValuesToggleOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleValuesToggleOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleValuesToggleOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleChoiceQuestions = PromptObject<Shared_NovaConfigEnvironmentProfile>[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_ExistingSampleValue = string | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleFileName = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleChoiceInitial = number;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleChoicesOutputKey = Shared_NovaConfigEnvironmentProfile;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleChoicesOutputValue = 'skip' | 'value' | 'empty';

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleChoicesOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleChoicesOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleChoicesOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleChoices = Record<Shared_NovaConfigEnvironmentProfile, Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleChoicesOutputValue>;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_ValueProfiles = Shared_NovaConfigEnvironmentProfile[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleValueQuestions = PromptObject<Shared_NovaConfigEnvironmentProfile>[];

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleValueInitial = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_ValueFileName = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleValuesOutputKey = Shared_NovaConfigEnvironmentProfile;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleValuesOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleValuesOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleValuesOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_SampleValuesOutputValue> | Shared_PromptWithCancelReject | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_EnteredSampleValues = Shared_NovaConfigEnvironmentValue_SampleValues;

export type Cli_Utility_Configure_Runner_PromptEnvironmentValueForm_EnteredSampleValue = string;

/**
 * CLI - Utility - Configure - Prompt Environment Workflow.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_PromptEnvironmentWorkflow_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptEnvironmentWorkflow_WorkflowName = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentWorkflow_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptEnvironmentWorkflow_Environment = Shared_NovaConfigEnvironment;

export type Cli_Utility_Configure_Runner_PromptEnvironmentWorkflow_Workflows = Shared_NovaConfigEnvironment_Workflows;

export type Cli_Utility_Configure_Runner_PromptEnvironmentWorkflow_Existing = Shared_NovaConfigEnvironmentWorkflow | undefined;

export type Cli_Utility_Configure_Runner_PromptEnvironmentWorkflow_PrefixOutputKey = 'prefix';

export type Cli_Utility_Configure_Runner_PromptEnvironmentWorkflow_PrefixOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentWorkflow_PrefixOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptEnvironmentWorkflow_PrefixOutputKey, Cli_Utility_Configure_Runner_PromptEnvironmentWorkflow_PrefixOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptEnvironmentWorkflow_Prefix = string;

export type Cli_Utility_Configure_Runner_PromptEnvironmentWorkflow_NextEnvironment = Shared_NovaConfigEnvironment;

/**
 * CLI - Utility - Configure - Prompt Flow.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_PromptFlow_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptFlow_Returns = Promise<Exclude<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptFlow_CategoryType_Label = string;

export type Cli_Utility_Configure_Runner_PromptFlow_CategoryType_Description = string;

export type Cli_Utility_Configure_Runner_PromptFlow_CategoryType_Handler = (config: Shared_NovaConfig) => Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptFlow_CategoryType = {
  label: Cli_Utility_Configure_Runner_PromptFlow_CategoryType_Label;
  description: Cli_Utility_Configure_Runner_PromptFlow_CategoryType_Description;
  handler: Cli_Utility_Configure_Runner_PromptFlow_CategoryType_Handler;
};

export type Cli_Utility_Configure_Runner_PromptFlow_Category = Record<Shared_NovaConfigCategory, Cli_Utility_Configure_Runner_PromptFlow_CategoryType>;

export type Cli_Utility_Configure_Runner_PromptFlow_Choice_Title = string;

export type Cli_Utility_Configure_Runner_PromptFlow_Choice_Description = string;

export type Cli_Utility_Configure_Runner_PromptFlow_Choice_Value = Shared_NovaConfigCategory | Exclude<Shared_DialogAction, 'back'>;

export type Cli_Utility_Configure_Runner_PromptFlow_Choice = {
  title: Cli_Utility_Configure_Runner_PromptFlow_Choice_Title;
  description: Cli_Utility_Configure_Runner_PromptFlow_Choice_Description;
  value: Cli_Utility_Configure_Runner_PromptFlow_Choice_Value;
};

export type Cli_Utility_Configure_Runner_PromptFlow_CategoryKeys = Shared_NovaConfigCategory[];

export type Cli_Utility_Configure_Runner_PromptFlow_Choices = Cli_Utility_Configure_Runner_PromptFlow_Choice[];

export type Cli_Utility_Configure_Runner_PromptFlow_SelectMenuOutputKey = 'action';

export type Cli_Utility_Configure_Runner_PromptFlow_SelectMenuOutputResult = Shared_NovaConfigCategory | Exclude<Shared_DialogAction, 'back'>;

export type Cli_Utility_Configure_Runner_PromptFlow_MenuOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptFlow_SelectMenuOutputKey, Cli_Utility_Configure_Runner_PromptFlow_SelectMenuOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptFlow_MenuOutputResult = Record<Cli_Utility_Configure_Runner_PromptFlow_SelectMenuOutputKey, Cli_Utility_Configure_Runner_PromptFlow_SelectMenuOutputResult>;

export type Cli_Utility_Configure_Runner_PromptFlow_CategoryKey = Shared_NovaConfigCategory;

export type Cli_Utility_Configure_Runner_PromptFlow_CategoryHandler = Cli_Utility_Configure_Runner_PromptFlow_CategoryType_Handler;

/**
 * CLI - Utility - Configure - Prompt GitHub.
 *
 * @since 0.16.0
 */
export type Cli_Utility_Configure_Runner_PromptGithub_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptGithub_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptGithub_ExistingGithub = Shared_NovaConfig_Github | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_Github = Partial<Shared_NovaConfig_Github>;

export type Cli_Utility_Configure_Runner_PromptGithub_GithubOwnerValue = unknown;

export type Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubOwner = (githubOwnerValue: Cli_Utility_Configure_Runner_PromptGithub_GithubOwnerValue) => Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubOwner_Returns;

export type Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubOwner_Returns = true | string;

export type Cli_Utility_Configure_Runner_PromptGithub_OwnerOutput = Shared_PromptWithCancelResolved<'githubOwner', string> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithub_OwnerOutputResult = Record<'githubOwner', string>;

export type Cli_Utility_Configure_Runner_PromptGithub_GithubOwnerInput = string;

export type Cli_Utility_Configure_Runner_PromptGithub_GithubRepoValue = unknown;

export type Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubRepo = (githubRepoValue: Cli_Utility_Configure_Runner_PromptGithub_GithubRepoValue) => Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubRepo_Returns;

export type Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubRepo_Returns = true | string;

export type Cli_Utility_Configure_Runner_PromptGithub_RepoOutput = Shared_PromptWithCancelResolved<'githubRepo', string> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithub_RepoOutputResult = Record<'githubRepo', string>;

export type Cli_Utility_Configure_Runner_PromptGithub_GithubRepoInput = string;

export type Cli_Utility_Configure_Runner_PromptGithub_ExistingRecipes = Shared_NovaConfig_Recipes_Github | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_SyncActionsInitial = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_SyncFeaturesInitial = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_SyncIdentityInitial = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_SyncLabelsInitial = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_SyncPoliciesInitial = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_SyncRulesetsInitial = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_SyncSecurityInitial = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_RecipesOutputKey =
  'githubRecipeSyncActions'
  | 'githubRecipeSyncFeatures'
  | 'githubRecipeSyncIdentity'
  | 'githubRecipeSyncLabels'
  | 'githubRecipeSyncPolicies'
  | 'githubRecipeSyncRulesets'
  | 'githubRecipeSyncSecurity';

export type Cli_Utility_Configure_Runner_PromptGithub_RecipesOutputValue = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_RecipesOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithub_RecipesOutputKey, Cli_Utility_Configure_Runner_PromptGithub_RecipesOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithub_RecipesOutputResult = Record<Cli_Utility_Configure_Runner_PromptGithub_RecipesOutputKey, Cli_Utility_Configure_Runner_PromptGithub_RecipesOutputValue>;

export type Cli_Utility_Configure_Runner_PromptGithub_GithubRecipesInput = Shared_NovaConfig_Recipes_Github;

export type Cli_Utility_Configure_Runner_PromptGithub_GithubTopicsValue = unknown;

export type Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubTopics = (githubTopicsValue: Cli_Utility_Configure_Runner_PromptGithub_GithubTopicsValue) => Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubTopics_Returns;

export type Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubTopics_Returns = string | true;

export type Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubTopics_CandidateTopics = string[];

export type Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubTopics_Destination = Shared_KeywordDestination;

export type Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubTopics_Keywords = string[] | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_ExistingTopics = Shared_NovaConfig_Github_Topics | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_TopicsHasExisting = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_TopicsTitle = string;

export type Cli_Utility_Configure_Runner_PromptGithub_TopicsValue = Shared_NovaConfig_Github_Topics | Cli_Utility_Configure_Runner_PromptGithub_TopicsSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_TopicsInitial = number;

export type Cli_Utility_Configure_Runner_PromptGithub_TopicsOutputKey = 'githubTopics';

export type Cli_Utility_Configure_Runner_PromptGithub_TopicsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithub_TopicsOutputKey, Cli_Utility_Configure_Runner_PromptGithub_TopicsValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithub_TopicsSkip = 'skip';

export type Cli_Utility_Configure_Runner_PromptGithub_TopicsOutputResult = Record<Cli_Utility_Configure_Runner_PromptGithub_TopicsOutputKey, Cli_Utility_Configure_Runner_PromptGithub_TopicsValue>;

export type Cli_Utility_Configure_Runner_PromptGithub_TopicsTextOutput = Shared_PromptWithCancelResolved<'githubTopics', string> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithub_RawTopics = string;

export type Cli_Utility_Configure_Runner_PromptGithub_ParsedTopics = string[];

export type Cli_Utility_Configure_Runner_PromptGithub_GithubTopicsInput = Shared_NovaConfig_Github_Topics | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_ExistingFeatures = Shared_NovaConfig_Github_Features | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesIssuesInitial = number;

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesWikiInitial = number;

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesProjectsInitial = number;

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesDiscussionsInitial = number;

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesSponsorshipsInitial = number;

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesOutputKey =
  'githubFeaturesIssues'
  | 'githubFeaturesWiki'
  | 'githubFeaturesProjects'
  | 'githubFeaturesDiscussions'
  | 'githubFeaturesSponsorships';

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesValue = boolean | Cli_Utility_Configure_Runner_PromptGithub_FeaturesSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithub_FeaturesOutputKey, Cli_Utility_Configure_Runner_PromptGithub_FeaturesValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesSkip = 'skip';

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesOutputResult = Record<Cli_Utility_Configure_Runner_PromptGithub_FeaturesOutputKey, Cli_Utility_Configure_Runner_PromptGithub_FeaturesValue>;

export type Cli_Utility_Configure_Runner_PromptGithub_GithubFeaturesInput = Shared_NovaConfig_Github_Features | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesIssuesValue = boolean | Cli_Utility_Configure_Runner_PromptGithub_FeaturesSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesWikiValue = boolean | Cli_Utility_Configure_Runner_PromptGithub_FeaturesSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesProjectsValue = boolean | Cli_Utility_Configure_Runner_PromptGithub_FeaturesSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesDiscussionsValue = boolean | Cli_Utility_Configure_Runner_PromptGithub_FeaturesSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_FeaturesSponsorshipsValue = boolean | Cli_Utility_Configure_Runner_PromptGithub_FeaturesSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_ExistingPolicies = Shared_NovaConfig_Github_Policies | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_ExistingVisibility = string | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_VisibilityOrder = string[];

export type Cli_Utility_Configure_Runner_PromptGithub_VisibilityInitial = number;

export type Cli_Utility_Configure_Runner_PromptGithub_PoliciesVisibilityOutputKey = 'githubPoliciesVisibility';

export type Cli_Utility_Configure_Runner_PromptGithub_PoliciesVisibilityValue = 'public' | 'private' | 'internal' | Cli_Utility_Configure_Runner_PromptGithub_PoliciesVisibilitySkip;

export type Cli_Utility_Configure_Runner_PromptGithub_VisibilityOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithub_PoliciesVisibilityOutputKey, Cli_Utility_Configure_Runner_PromptGithub_PoliciesVisibilityValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithub_PoliciesVisibilitySkip = 'skip';

export type Cli_Utility_Configure_Runner_PromptGithub_VisibilityOutputResult = Record<Cli_Utility_Configure_Runner_PromptGithub_PoliciesVisibilityOutputKey, Cli_Utility_Configure_Runner_PromptGithub_PoliciesVisibilityValue>;

export type Cli_Utility_Configure_Runner_PromptGithub_GithubPoliciesVisibilityValue = 'public' | 'private' | 'internal' | Cli_Utility_Configure_Runner_PromptGithub_PoliciesVisibilitySkip;

export type Cli_Utility_Configure_Runner_PromptGithub_ExistingDefaultBranch = string | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_DefaultBranchTitle = string;

export type Cli_Utility_Configure_Runner_PromptGithub_DefaultBranchChoiceValue = string | Cli_Utility_Configure_Runner_PromptGithub_PoliciesDefaultBranchSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_DefaultBranchInitial = number;

export type Cli_Utility_Configure_Runner_PromptGithub_PoliciesDefaultBranchOutputKey = 'githubPoliciesDefaultBranch';

export type Cli_Utility_Configure_Runner_PromptGithub_PoliciesDefaultBranchValue = string | Cli_Utility_Configure_Runner_PromptGithub_PoliciesDefaultBranchSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_DefaultBranchOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithub_PoliciesDefaultBranchOutputKey, Cli_Utility_Configure_Runner_PromptGithub_PoliciesDefaultBranchValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithub_PoliciesDefaultBranchSkip = 'skip';

export type Cli_Utility_Configure_Runner_PromptGithub_DefaultBranchOutputResult = Record<Cli_Utility_Configure_Runner_PromptGithub_PoliciesDefaultBranchOutputKey, Cli_Utility_Configure_Runner_PromptGithub_PoliciesDefaultBranchValue>;

export type Cli_Utility_Configure_Runner_PromptGithub_GithubPoliciesDefaultBranchValue = string | Cli_Utility_Configure_Runner_PromptGithub_PoliciesDefaultBranchSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_DefaultBranchTextOutput = Shared_PromptWithCancelResolved<'githubRepo', string> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithub_RawDefaultBranch = string;

export type Cli_Utility_Configure_Runner_PromptGithub_ExistingMergeMethods = Shared_NovaConfig_Github_Policies | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_ExistingMergeMethodsObj = Shared_NovaConfig_Github_Policies_MergeMethods | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_MergeInitial = number;

export type Cli_Utility_Configure_Runner_PromptGithub_SquashInitial = number;

export type Cli_Utility_Configure_Runner_PromptGithub_RebaseInitial = number;

export type Cli_Utility_Configure_Runner_PromptGithub_PoliciesMergeMethodsOutputKey =
  'githubPoliciesMergeMethodsMerge'
  | 'githubPoliciesMergeMethodsSquash'
  | 'githubPoliciesMergeMethodsRebase';

export type Cli_Utility_Configure_Runner_PromptGithub_PoliciesMergeMethodsValue = boolean | Cli_Utility_Configure_Runner_PromptGithub_PoliciesMergeMethodsSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_MergeMethodsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithub_PoliciesMergeMethodsOutputKey, Cli_Utility_Configure_Runner_PromptGithub_PoliciesMergeMethodsValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithub_PoliciesMergeMethodsSkip = 'skip';

export type Cli_Utility_Configure_Runner_PromptGithub_MergeMethodsOutputResult = Record<Cli_Utility_Configure_Runner_PromptGithub_PoliciesMergeMethodsOutputKey, Cli_Utility_Configure_Runner_PromptGithub_PoliciesMergeMethodsValue>;

export type Cli_Utility_Configure_Runner_PromptGithub_GithubPoliciesMergeMethodsInput = Shared_NovaConfig_Github_Policies_MergeMethods | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_MergeMethodsMergeValue = boolean | Cli_Utility_Configure_Runner_PromptGithub_PoliciesMergeMethodsSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_MergeMethodsSquashValue = boolean | Cli_Utility_Configure_Runner_PromptGithub_PoliciesMergeMethodsSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_MergeMethodsRebaseValue = boolean | Cli_Utility_Configure_Runner_PromptGithub_PoliciesMergeMethodsSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_ExistingAutoDelete = boolean | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_AutoDeleteInitial = number;

export type Cli_Utility_Configure_Runner_PromptGithub_PoliciesAutoDeleteHeadBranchOutputKey = 'githubPoliciesAutoDeleteHeadBranch';

export type Cli_Utility_Configure_Runner_PromptGithub_PoliciesAutoDeleteHeadBranchValue = boolean | Cli_Utility_Configure_Runner_PromptGithub_PoliciesAutoDeleteHeadBranchSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_AutoDeleteOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithub_PoliciesAutoDeleteHeadBranchOutputKey, Cli_Utility_Configure_Runner_PromptGithub_PoliciesAutoDeleteHeadBranchValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithub_PoliciesAutoDeleteHeadBranchSkip = 'skip';

export type Cli_Utility_Configure_Runner_PromptGithub_AutoDeleteOutputResult = Record<Cli_Utility_Configure_Runner_PromptGithub_PoliciesAutoDeleteHeadBranchOutputKey, Cli_Utility_Configure_Runner_PromptGithub_PoliciesAutoDeleteHeadBranchValue>;

export type Cli_Utility_Configure_Runner_PromptGithub_GithubPoliciesAutoDeleteValue = boolean | Cli_Utility_Configure_Runner_PromptGithub_PoliciesAutoDeleteHeadBranchSkip;

export type Cli_Utility_Configure_Runner_PromptGithub_GithubPoliciesInput = Shared_NovaConfig_Github_Policies | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_ExistingGithubForIssueTemplate = Shared_NovaConfig_Github_IssueTemplate | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_ExistingBugReportFields = Shared_NovaConfig_Github_IssueTemplate_BugReportFields;

export type Cli_Utility_Configure_Runner_PromptGithub_HasExplicitBugReportFields = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_SuggestedBugReportFields = Shared_NovaConfig_Github_IssueTemplate_BugReportFields;

export type Cli_Utility_Configure_Runner_PromptGithub_ConfiguredPlatforms = Shared_NovaConfig_Project_Platforms | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_ConfiguredUrls = Shared_NovaConfig_Urls | undefined;

export type Cli_Utility_Configure_Runner_PromptGithub_HasNodejsPlatform = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_HasNpmUrl = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_HasSwiftPlatform = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_HasIosPlatform = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_HasMacosPlatform = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_HasVisionosPlatform = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_HasAndroidPlatform = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_HasJavaPlatform = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_HasKotlinPlatform = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_SuggestedPlatformField = Extract<Shared_NovaConfig_Github_IssueTemplate_BugReportFields[number], Shared_NovaConfigProjectPlatform>;

export type Cli_Utility_Configure_Runner_PromptGithub_SuggestedPlatformFields = Cli_Utility_Configure_Runner_PromptGithub_SuggestedPlatformField[];

export type Cli_Utility_Configure_Runner_PromptGithub_HasDockerUrl = boolean;

export type Cli_Utility_Configure_Runner_PromptGithub_SelectedBugReportFields = Shared_NovaConfig_Github_IssueTemplate_BugReportFields;

export type Cli_Utility_Configure_Runner_PromptGithub_BugReportFieldsOutputKey = 'bugReportFields';

export type Cli_Utility_Configure_Runner_PromptGithub_BugReportFieldsResult = Shared_NovaConfig_Github_IssueTemplate_BugReportFields;

export type Cli_Utility_Configure_Runner_PromptGithub_IssueTemplateOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithub_BugReportFieldsOutputKey, Cli_Utility_Configure_Runner_PromptGithub_BugReportFieldsResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithub_BugReportFields = Shared_NovaConfig_Github_IssueTemplate_BugReportFields;

export type Cli_Utility_Configure_Runner_PromptGithub_IssueTemplateInput = Shared_NovaConfig_Github_IssueTemplate;

export type Cli_Utility_Configure_Runner_PromptGithub_GithubConfig = Partial<Shared_NovaConfig_Github>;

export type Cli_Utility_Configure_Runner_PromptGithub_RecipesConfig = Shared_NovaConfig_Recipes;

/**
 * CLI - Utility - Configure - Prompt GitHub - Validate GitHub Owner.
 *
 * @since 0.16.0
 */
export type Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubOwner_Trimmed = string;

/**
 * CLI - Utility - Configure - Prompt GitHub - Validate GitHub Repo.
 *
 * @since 0.16.0
 */
export type Cli_Utility_Configure_Runner_PromptGithub_ValidateGithubRepo_Trimmed = string;

/**
 * CLI - Utility - Configure - Prompt GitHub Actions.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_PromptGithubActions_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptGithubActions_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptGithubActions_Github = Shared_NovaConfig_Github;

export type Cli_Utility_Configure_Runner_PromptGithubActions_Existing = Shared_NovaConfig_Github_Actions;

export type Cli_Utility_Configure_Runner_PromptGithubActions_OutputKey =
  | 'enabled'
  | 'allowedActions'
  | 'shaPinningRequired'
  | 'selectedActionsGithubOwned'
  | 'selectedActionsVerified'
  | 'selectedActionsPatterns'
  | 'defaultWorkflowPermissions'
  | 'canApprovePullRequestReviews'
  | 'artifactRetentionDays';

export type Cli_Utility_Configure_Runner_PromptGithubActions_OutputValue = boolean | string;

export type Cli_Utility_Configure_Runner_PromptGithubActions_Output = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithubActions_OutputKey, Cli_Utility_Configure_Runner_PromptGithubActions_OutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithubActions_OutputResult = Record<Cli_Utility_Configure_Runner_PromptGithubActions_OutputKey, Cli_Utility_Configure_Runner_PromptGithubActions_OutputValue>;

export type Cli_Utility_Configure_Runner_PromptGithubActions_SelectedActions = Shared_NovaConfig_Github_Actions_SelectedActions;

export type Cli_Utility_Configure_Runner_PromptGithubActions_Patterns = string[];

export type Cli_Utility_Configure_Runner_PromptGithubActions_ArtifactRetentionDaysRaw = string;

export type Cli_Utility_Configure_Runner_PromptGithubActions_Actions = Shared_NovaConfig_Github_Actions;

export type Cli_Utility_Configure_Runner_PromptGithubActions_ArtifactRetentionDays = number;

/**
 * CLI - Utility - Configure - Prompt GitHub Labels.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_PromptGithubLabels_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_Labels = Shared_NovaConfig_Github_Labels;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_Choice_Title = string;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_Choice_Description = string;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_Choice_Value = string;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_Choice = {
  title: Cli_Utility_Configure_Runner_PromptGithubLabels_Choice_Title;
  description: Cli_Utility_Configure_Runner_PromptGithubLabels_Choice_Description;
  value: Cli_Utility_Configure_Runner_PromptGithubLabels_Choice_Value;
};

export type Cli_Utility_Configure_Runner_PromptGithubLabels_Choices = Cli_Utility_Configure_Runner_PromptGithubLabels_Choice[];

export type Cli_Utility_Configure_Runner_PromptGithubLabels_ChoiceLabel = Shared_NovaConfig_Github_Label | undefined;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_Description = string;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_MenuOutputKey = 'action';

export type Cli_Utility_Configure_Runner_PromptGithubLabels_MenuOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_MenuOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithubLabels_MenuOutputKey, Cli_Utility_Configure_Runner_PromptGithubLabels_MenuOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_Github = Shared_NovaConfig_Github;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_Action = string;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_ActionPrefix = 'move-up:' | 'move-down:';

export type Cli_Utility_Configure_Runner_PromptGithubLabels_MoveLabelIndex = number;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_DestinationIndex = number;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_MoveLabel = Shared_NovaConfig_Github_Label | undefined;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_EditLabelIndex = number;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_EditableLabel = Shared_NovaConfig_Github_Label | undefined;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_FormOutputKey = 'name' | 'color' | 'description';

export type Cli_Utility_Configure_Runner_PromptGithubLabels_FormOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_FormOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithubLabels_FormOutputKey, Cli_Utility_Configure_Runner_PromptGithubLabels_FormOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_Label = Shared_NovaConfig_Github_Label;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_RemoveLabelIndex = number;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_RemoveLabel = Shared_NovaConfig_Github_Label | undefined;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_RemoveOutputKey = 'confirm';

export type Cli_Utility_Configure_Runner_PromptGithubLabels_RemoveOutputResult = boolean;

export type Cli_Utility_Configure_Runner_PromptGithubLabels_RemoveOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithubLabels_RemoveOutputKey, Cli_Utility_Configure_Runner_PromptGithubLabels_RemoveOutputResult> | Shared_PromptWithCancelReject;

/**
 * CLI - Utility - Configure - Prompt GitHub Menu.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_PromptGithubMenu_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptGithubMenu_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptGithubMenu_Choice_Title = string;

export type Cli_Utility_Configure_Runner_PromptGithubMenu_Choice_Description = string;

export type Cli_Utility_Configure_Runner_PromptGithubMenu_Choice_Value = string;

export type Cli_Utility_Configure_Runner_PromptGithubMenu_Choice = {
  title: Cli_Utility_Configure_Runner_PromptGithubMenu_Choice_Title;
  description: Cli_Utility_Configure_Runner_PromptGithubMenu_Choice_Description;
  value: Cli_Utility_Configure_Runner_PromptGithubMenu_Choice_Value;
};

export type Cli_Utility_Configure_Runner_PromptGithubMenu_Choices = Cli_Utility_Configure_Runner_PromptGithubMenu_Choice[];

export type Cli_Utility_Configure_Runner_PromptGithubMenu_OutputKey = 'section';

export type Cli_Utility_Configure_Runner_PromptGithubMenu_OutputResult = string;

export type Cli_Utility_Configure_Runner_PromptGithubMenu_Output = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithubMenu_OutputKey, Cli_Utility_Configure_Runner_PromptGithubMenu_OutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithubMenu_Section = string;

/**
 * CLI - Utility - Configure - Prompt GitHub Policies.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_PromptGithubPolicies_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptGithubPolicies_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptGithubPolicies_Github = Shared_NovaConfig_Github;

export type Cli_Utility_Configure_Runner_PromptGithubPolicies_Existing = Shared_NovaConfig_Github_Policies;

export type Cli_Utility_Configure_Runner_PromptGithubPolicies_OutputKey =
  | 'visibility'
  | 'defaultBranch'
  | 'merge'
  | 'squash'
  | 'rebase'
  | 'mergeCommitTitle'
  | 'mergeCommitMessage'
  | 'squashMergeTitle'
  | 'squashMergeMessage'
  | 'autoDeleteHeadBranch'
  | 'autoMerge'
  | 'allowUpdateBranch'
  | 'webCommitSignoffRequired';

export type Cli_Utility_Configure_Runner_PromptGithubPolicies_OutputValue = boolean | string;

export type Cli_Utility_Configure_Runner_PromptGithubPolicies_Output = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithubPolicies_OutputKey, Cli_Utility_Configure_Runner_PromptGithubPolicies_OutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithubPolicies_OutputResult = Record<Cli_Utility_Configure_Runner_PromptGithubPolicies_OutputKey, Cli_Utility_Configure_Runner_PromptGithubPolicies_OutputValue>;

export type Cli_Utility_Configure_Runner_PromptGithubPolicies_MergeMethods = Shared_NovaConfig_Github_Policies_MergeMethods;

export type Cli_Utility_Configure_Runner_PromptGithubPolicies_MergeCommit = Shared_NovaConfig_Github_Policies_MergeCommit;

export type Cli_Utility_Configure_Runner_PromptGithubPolicies_SquashMerge = Shared_NovaConfig_Github_Policies_SquashMerge;

export type Cli_Utility_Configure_Runner_PromptGithubPolicies_Policies = Shared_NovaConfig_Github_Policies;

/**
 * CLI - Utility - Configure - Prompt GitHub Rulesets.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_PromptGithubRulesets_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_Github = Shared_NovaConfig_Github;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_ExistingRulesets = Shared_NovaConfig_Github_Rulesets;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_Existing = Shared_NovaConfig_Github_Rulesets_DefaultBranch;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_RequiredStatusChecksModeInitial = number;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_OutputKey =
  | 'enforcement'
  | 'blockDeletions'
  | 'blockForcePushes'
  | 'requireLinearHistory'
  | 'requireSignedCommits'
  | 'requirePullRequest'
  | 'allowedMergeMethods'
  | 'dismissStaleReviews'
  | 'requireCodeOwnerReview'
  | 'requireLastPushApproval'
  | 'requiredApprovals'
  | 'requireConversationResolution'
  | 'requiredStatusChecksMode'
  | 'requireBranchesToBeUpToDate';

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_OutputValue = boolean | string | string[];

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_Output = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithubRulesets_OutputKey, Cli_Utility_Configure_Runner_PromptGithubRulesets_OutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_OutputResult = Record<Cli_Utility_Configure_Runner_PromptGithubRulesets_OutputKey, Cli_Utility_Configure_Runner_PromptGithubRulesets_OutputValue>;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_AllowedMergeMethods = Shared_NovaConfig_Github_Rulesets_DefaultBranch_AllowedMergeMethods;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_DefaultBranch = Shared_NovaConfig_Github_Rulesets_DefaultBranch;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_RequiredStatusChecksMode = 'unset' | 'none' | 'list';

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_RequiredApprovalsRaw = string;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_RequiredApprovals = number;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_RequiredStatusChecksOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithubRulesets_RequiredStatusChecksOutputKey, string> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_RequiredStatusChecksOutputKey = 'requiredStatusChecks';

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_RequiredStatusChecksOutputResult = Record<Cli_Utility_Configure_Runner_PromptGithubRulesets_RequiredStatusChecksOutputKey, string>;

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_RequiredStatusChecks = string[];

export type Cli_Utility_Configure_Runner_PromptGithubRulesets_Rulesets = Shared_NovaConfig_Github_Rulesets;

/**
 * CLI - Utility - Configure - Prompt GitHub Security.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_PromptGithubSecurity_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptGithubSecurity_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptGithubSecurity_Github = Shared_NovaConfig_Github;

export type Cli_Utility_Configure_Runner_PromptGithubSecurity_Existing = Shared_NovaConfig_Github_Security;

export type Cli_Utility_Configure_Runner_PromptGithubSecurity_OutputKey = 'vulnerabilityAlerts' | 'dependabotSecurityUpdates' | 'secretScanning' | 'pushProtection';

export type Cli_Utility_Configure_Runner_PromptGithubSecurity_OutputValue = boolean | 'unset';

export type Cli_Utility_Configure_Runner_PromptGithubSecurity_Output = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGithubSecurity_OutputKey, Cli_Utility_Configure_Runner_PromptGithubSecurity_OutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGithubSecurity_OutputResult = Record<Cli_Utility_Configure_Runner_PromptGithubSecurity_OutputKey, Cli_Utility_Configure_Runner_PromptGithubSecurity_OutputValue>;

export type Cli_Utility_Configure_Runner_PromptGithubSecurity_Security = Shared_NovaConfig_Github_Security;

/**
 * CLI - Utility - Configure - Prompt Gitignore.
 *
 * @since 0.20.0
 */
export type Cli_Utility_Configure_Runner_PromptGitignore_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptGitignore_TargetPath = string;

export type Cli_Utility_Configure_Runner_PromptGitignore_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptGitignore_ExistingIgnoreFiles = Shared_NovaConfig_IgnoreFiles;

export type Cli_Utility_Configure_Runner_PromptGitignore_Existing = Shared_NovaConfig_IgnoreFile | undefined;

export type Cli_Utility_Configure_Runner_PromptGitignore_Bundles = Shared_NovaConfig_IgnoreFile_Bundles;

export type Cli_Utility_Configure_Runner_PromptGitignore_Excludes = string[];

export type Cli_Utility_Configure_Runner_PromptGitignore_Imported = string[];

export type Cli_Utility_Configure_Runner_PromptGitignore_Sync = () => Cli_Utility_Configure_Runner_PromptGitignore_Sync_Returns;

export type Cli_Utility_Configure_Runner_PromptGitignore_Choice_Title = string;

export type Cli_Utility_Configure_Runner_PromptGitignore_Choice_Description = string;

export type Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueAdd_Kind = 'add';

export type Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueAdd = {
  kind: Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueAdd_Kind;
};

export type Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueEdit_Kind = 'edit';

export type Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueEdit_Index = number;

export type Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueEdit = {
  kind: Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueEdit_Kind;
  index: Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueEdit_Index;
};

export type Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueRemove_Kind = 'remove';

export type Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueRemove_Index = number;

export type Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueRemove = {
  kind: Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueRemove_Kind;
  index: Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueRemove_Index;
};

export type Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueBack_Kind = 'back';

export type Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueBack = {
  kind: Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueBack_Kind;
};

export type Cli_Utility_Configure_Runner_PromptGitignore_Choice_Value =
  Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueAdd
  | Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueEdit
  | Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueRemove
  | Cli_Utility_Configure_Runner_PromptGitignore_ChoiceValueBack;

export type Cli_Utility_Configure_Runner_PromptGitignore_Choice = {
  title: Cli_Utility_Configure_Runner_PromptGitignore_Choice_Title;
  description: Cli_Utility_Configure_Runner_PromptGitignore_Choice_Description;
  value: Cli_Utility_Configure_Runner_PromptGitignore_Choice_Value;
};

export type Cli_Utility_Configure_Runner_PromptGitignore_Choices = Cli_Utility_Configure_Runner_PromptGitignore_Choice[];

export type Cli_Utility_Configure_Runner_PromptGitignore_Pattern = string | undefined;

export type Cli_Utility_Configure_Runner_PromptGitignore_MenuOutputKey = 'action';

export type Cli_Utility_Configure_Runner_PromptGitignore_MenuOutputResult = Cli_Utility_Configure_Runner_PromptGitignore_Choice_Value;

export type Cli_Utility_Configure_Runner_PromptGitignore_MenuOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGitignore_MenuOutputKey, Cli_Utility_Configure_Runner_PromptGitignore_MenuOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGitignore_MenuOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptGitignore_MenuOutputKey, Cli_Utility_Configure_Runner_PromptGitignore_MenuOutputResult>;

export type Cli_Utility_Configure_Runner_PromptGitignore_AddOutputKey = 'pattern';

export type Cli_Utility_Configure_Runner_PromptGitignore_AddOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptGitignore_AddOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGitignore_AddOutputKey, Cli_Utility_Configure_Runner_PromptGitignore_AddOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGitignore_AddOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptGitignore_AddOutputKey, Cli_Utility_Configure_Runner_PromptGitignore_AddOutputValue>;

export type Cli_Utility_Configure_Runner_PromptGitignore_AddPattern = string;

export type Cli_Utility_Configure_Runner_PromptGitignore_EditIndex = number;

export type Cli_Utility_Configure_Runner_PromptGitignore_PatternToEdit = string | undefined;

export type Cli_Utility_Configure_Runner_PromptGitignore_EditOutputKey = 'pattern';

export type Cli_Utility_Configure_Runner_PromptGitignore_EditOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptGitignore_EditOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGitignore_EditOutputKey, Cli_Utility_Configure_Runner_PromptGitignore_EditOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGitignore_EditOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptGitignore_EditOutputKey, Cli_Utility_Configure_Runner_PromptGitignore_EditOutputValue>;

export type Cli_Utility_Configure_Runner_PromptGitignore_EditPattern = string;

export type Cli_Utility_Configure_Runner_PromptGitignore_RemoveIndex = number;

export type Cli_Utility_Configure_Runner_PromptGitignore_PatternToRemove = string | undefined;

export type Cli_Utility_Configure_Runner_PromptGitignore_RemoveOutputKey = 'confirm';

export type Cli_Utility_Configure_Runner_PromptGitignore_RemoveOutputValue = boolean;

export type Cli_Utility_Configure_Runner_PromptGitignore_RemoveOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptGitignore_RemoveOutputKey, Cli_Utility_Configure_Runner_PromptGitignore_RemoveOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptGitignore_RemoveOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptGitignore_RemoveOutputKey, Cli_Utility_Configure_Runner_PromptGitignore_RemoveOutputValue>;

/**
 * CLI - Utility - Configure - Prompt Gitignore - Sync.
 *
 * @since 0.20.0
 */
export type Cli_Utility_Configure_Runner_PromptGitignore_Sync_Returns = void;

/**
 * CLI - Utility - Configure - Prompt Ignore File Bundles.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_PromptIgnoreFileBundles_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptIgnoreFileBundles_TargetPath = string;

export type Cli_Utility_Configure_Runner_PromptIgnoreFileBundles_Returns = Promise<boolean>;

export type Cli_Utility_Configure_Runner_PromptIgnoreFileBundles_IgnoreFiles = Shared_NovaConfig_IgnoreFiles;

export type Cli_Utility_Configure_Runner_PromptIgnoreFileBundles_Existing = Shared_NovaConfig_IgnoreFile | undefined;

export type Cli_Utility_Configure_Runner_PromptIgnoreFileBundles_SupportedBundles = string[];

export type Cli_Utility_Configure_Runner_PromptIgnoreFileBundles_OutputKey = 'bundles';

export type Cli_Utility_Configure_Runner_PromptIgnoreFileBundles_OutputResult = string[];

export type Cli_Utility_Configure_Runner_PromptIgnoreFileBundles_Output = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptIgnoreFileBundles_OutputKey, Cli_Utility_Configure_Runner_PromptIgnoreFileBundles_OutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptIgnoreFileBundles_SelectedBundles = Shared_NovaConfig_IgnoreFile_Bundles;

/**
 * CLI - Utility - Configure - Prompt Ignore Files.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_IgnoreFiles = Shared_NovaConfig_IgnoreFiles;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_Paths = string[];

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_Choice_Title = string;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_Choice_Description = string;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_Choice_Value = string;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_Choice = {
  title: Cli_Utility_Configure_Runner_PromptIgnoreFiles_Choice_Title;
  description: Cli_Utility_Configure_Runner_PromptIgnoreFiles_Choice_Description;
  value: Cli_Utility_Configure_Runner_PromptIgnoreFiles_Choice_Value;
};

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_Choices = Cli_Utility_Configure_Runner_PromptIgnoreFiles_Choice[];

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_Entry = Shared_NovaConfig_IgnoreFile | undefined;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_PatternCount = number;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_MenuOutputKey = 'action';

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_MenuOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_MenuOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptIgnoreFiles_MenuOutputKey, Cli_Utility_Configure_Runner_PromptIgnoreFiles_MenuOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_Action = string;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_PathOutputKey = 'path';

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_PathOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_PathOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptIgnoreFiles_PathOutputKey, Cli_Utility_Configure_Runner_PromptIgnoreFiles_PathOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_AddedTargetPath = string;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_SeparatorIndex = number;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_SelectedTargetPath = string;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_RemoveOutputKey = 'confirm';

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_RemoveOutputResult = boolean;

export type Cli_Utility_Configure_Runner_PromptIgnoreFiles_RemoveOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptIgnoreFiles_RemoveOutputKey, Cli_Utility_Configure_Runner_PromptIgnoreFiles_RemoveOutputResult> | Shared_PromptWithCancelReject;

/**
 * CLI - Utility - Configure - Prompt Miscellaneous Recipes.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_Entries = Shared_NovaConfig_Recipes_Miscellaneous | undefined;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_Returns = Promise<Shared_NovaConfig_Recipes_Miscellaneous | undefined>;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_ExistingFixMarkdownTables = Shared_NovaConfig_RecipeEntry | undefined;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_ExistingRemoveOperatingSystemFiles = Shared_NovaConfigOperatingSystemFileRecipeEntry | undefined;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_ExistingSyncVersions = Shared_NovaConfig_RecipeEntry | undefined;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_PromptEntries = Record<string, Shared_NovaConfig_RecipeEntry>;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_SelectedEntries = Record<string, Shared_NovaConfig_RecipeEntry> | undefined;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_SelectedFixMarkdownTables = Shared_NovaConfig_RecipeEntry;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_SelectedRemoveOperatingSystemFiles = Shared_NovaConfig_RecipeEntry;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_SelectedSyncVersions = Shared_NovaConfig_RecipeEntry;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_Settings = Shared_NovaConfigOperatingSystemFileSettings;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_Platforms = Shared_NovaConfigOperatingSystemFilePlatform[];

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_ExistingPlatformSettings = Shared_NovaConfigOperatingSystemFileSettings[Shared_NovaConfigOperatingSystemFilePlatform];

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_SupportedFileNames = readonly Shared_NovaConfigOperatingSystemFileName[];

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_FileSettings = Partial<Record<Shared_NovaConfigOperatingSystemFileName, boolean>>;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_SelectedFileNames = Shared_NovaConfigOperatingSystemFileName[];

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_FileOutputKey = 'fileNames';

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_FileOutputResult = Shared_NovaConfigOperatingSystemFileName[];

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_FileOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_FileOutputKey, Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_FileOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_FixMarkdownTables = Shared_NovaConfig_RecipeEntry;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_RemoveOperatingSystemFiles = Shared_NovaConfigOperatingSystemFileRecipeEntry;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_SyncVersions = Shared_NovaConfig_RecipeEntry;

export type Cli_Utility_Configure_Runner_PromptMiscellaneousRecipes_NextEntries = Shared_NovaConfig_Recipes_Miscellaneous;

/**
 * CLI - Utility - Configure - Prompt Project.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_PromptProject_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptProject_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptProject_ExistingProject = Shared_NovaConfig['project'];

export type Cli_Utility_Configure_Runner_PromptProject_ExistingProjectName = Shared_NovaConfig_Project_Name | undefined;

export type Cli_Utility_Configure_Runner_PromptProject_ExistingProjectDescription = Shared_NovaConfig_Project_Description | undefined;

export type Cli_Utility_Configure_Runner_PromptProject_ExistingProjectKeywords = Shared_NovaConfig_Project_Keywords | undefined;

export type Cli_Utility_Configure_Runner_PromptProject_ExistingProjectLegalName = Shared_NovaConfig_Project_LegalName | undefined;

export type Cli_Utility_Configure_Runner_PromptProject_ExistingProjectPronouns = Shared_NovaConfig_Project_Pronouns | undefined;

export type Cli_Utility_Configure_Runner_PromptProject_ExistingProjectPlatforms = Shared_NovaConfig_Project_Platforms | undefined;

export type Cli_Utility_Configure_Runner_PromptProject_ExistingProjectStartingYear = Shared_NovaConfig_Project_StartingYear | undefined;

export type Cli_Utility_Configure_Runner_PromptProject_ExistingProjectLicense = Shared_NovaConfig_Project_License | undefined;

export type Cli_Utility_Configure_Runner_PromptProject_Project = Partial<Shared_NovaConfig['project'] & object>;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectName = Partial<Shared_NovaConfig_Project_Name>;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectDescription = Partial<Shared_NovaConfig_Project_Description>;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectKeywords = Shared_NovaConfig_Project_Keywords;

export type Cli_Utility_Configure_Runner_PromptProject_ShortDescriptionDestination = Shared_DescriptionDestination | undefined;

export type Cli_Utility_Configure_Runner_PromptProject_ShortDescriptionLimit = number;

export type Cli_Utility_Configure_Runner_PromptProject_ShortDescriptionCount = number;

export type Cli_Utility_Configure_Runner_PromptProject_ShortDescriptionMessage = string;

export type Cli_Utility_Configure_Runner_PromptProject_KeywordsDestination = Shared_KeywordDestination | undefined;

export type Cli_Utility_Configure_Runner_PromptProject_KeywordsMessage = string;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectNameTitleValue = unknown;

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectNameTitle = (projectNameTitleValue: Cli_Utility_Configure_Runner_PromptProject_ProjectNameTitleValue) => Cli_Utility_Configure_Runner_PromptProject_ValidateProjectNameTitle_Returns;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectNameSlugValue = unknown;

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectNameSlug = (projectNameSlugValue: Cli_Utility_Configure_Runner_PromptProject_ProjectNameSlugValue) => Cli_Utility_Configure_Runner_PromptProject_ValidateProjectNameSlug_Returns;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectDescriptionShortValue = unknown;

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectDescriptionShort = (projectDescriptionShortValue: Cli_Utility_Configure_Runner_PromptProject_ProjectDescriptionShortValue) => Cli_Utility_Configure_Runner_PromptProject_ValidateProjectDescriptionShort_Returns;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectDescriptionLongValue = unknown;

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectDescriptionLong = (projectDescriptionLongValue: Cli_Utility_Configure_Runner_PromptProject_ProjectDescriptionLongValue) => Cli_Utility_Configure_Runner_PromptProject_ValidateProjectDescriptionLong_Returns;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectKeywordsValue = unknown;

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectKeywords = (projectKeywordsValue: Cli_Utility_Configure_Runner_PromptProject_ProjectKeywordsValue) => Cli_Utility_Configure_Runner_PromptProject_ValidateProjectKeywords_Returns;

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectDescriptionLong_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectDescriptionShort_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectDescriptionShort_ShortDescriptionLimitMessage = string | undefined;

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectKeywords_Returns = Shared_NormalizedResult<string[]>['result'];

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectKeywords_NormalizedKeywords = Shared_NormalizedResult<string[]>;

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectKeywords_KeywordsLimitMessage = string | undefined;

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectNameSlug_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectNameTitle_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptProject_QuestionsOutputKey =
  'projectNameTitle'
  | 'projectNameSlug'
  | 'projectDescriptionShort'
  | 'projectDescriptionLong'
  | 'projectKeywords';

export type Cli_Utility_Configure_Runner_PromptProject_QuestionsOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptProject_QuestionsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptProject_QuestionsOutputKey, Cli_Utility_Configure_Runner_PromptProject_QuestionsOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptProject_QuestionsOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptProject_QuestionsOutputKey, Cli_Utility_Configure_Runner_PromptProject_QuestionsOutputResult>;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectNameTitleInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectNameSlugInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectDescriptionShortInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectDescriptionLongInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectKeywordsInput = Shared_NormalizedResult_Sanitized<string[]>;

export type Cli_Utility_Configure_Runner_PromptProject_LegalNameOutputKey = 'projectLegalName';

export type Cli_Utility_Configure_Runner_PromptProject_LegalNameOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptProject_LegalNameOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptProject_LegalNameOutputKey, Cli_Utility_Configure_Runner_PromptProject_LegalNameOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectLegalNameInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptProject_PronounsOutputKey = 'projectPronouns';

export type Cli_Utility_Configure_Runner_PromptProject_PronounsOutputResult = Shared_NovaConfig_Project_Pronouns;

export type Cli_Utility_Configure_Runner_PromptProject_PronounsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptProject_PronounsOutputKey, Cli_Utility_Configure_Runner_PromptProject_PronounsOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectPronounsInput = Shared_NovaConfig_Project_Pronouns;

export type Cli_Utility_Configure_Runner_PromptProject_PlatformChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptProject_PlatformChoice_Value = Shared_NovaConfigProjectPlatform;

export type Cli_Utility_Configure_Runner_PromptProject_PlatformChoice_Selected = boolean;

export type Cli_Utility_Configure_Runner_PromptProject_PlatformChoice = {
  title: Cli_Utility_Configure_Runner_PromptProject_PlatformChoice_Title;
  value: Cli_Utility_Configure_Runner_PromptProject_PlatformChoice_Value;
  selected: Cli_Utility_Configure_Runner_PromptProject_PlatformChoice_Selected;
};

export type Cli_Utility_Configure_Runner_PromptProject_PlatformChoices = Cli_Utility_Configure_Runner_PromptProject_PlatformChoice[];

export type Cli_Utility_Configure_Runner_PromptProject_PlatformsOutputKey = 'projectPlatforms';

export type Cli_Utility_Configure_Runner_PromptProject_PlatformsOutputResult = Shared_NovaConfigProjectPlatform[];

export type Cli_Utility_Configure_Runner_PromptProject_PlatformsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptProject_PlatformsOutputKey, Cli_Utility_Configure_Runner_PromptProject_PlatformsOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectPlatformsInput = Shared_NovaConfig_Project_Platforms;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectStartingYearValue = unknown;

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectStartingYear = (projectStartingYearValue: Cli_Utility_Configure_Runner_PromptProject_ProjectStartingYearValue) => Cli_Utility_Configure_Runner_PromptProject_ValidateProjectStartingYear_Returns;

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectStartingYear_Returns = true | string;

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectStartingYear_Trimmed = string;

export type Cli_Utility_Configure_Runner_PromptProject_ValidateProjectStartingYear_Parsed = number;

export type Cli_Utility_Configure_Runner_PromptProject_StartingYearOutputKey = 'projectStartingYear';

export type Cli_Utility_Configure_Runner_PromptProject_StartingYearOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptProject_StartingYearOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptProject_StartingYearOutputKey, Cli_Utility_Configure_Runner_PromptProject_StartingYearOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptProject_StartingYearRaw = string;

export type Cli_Utility_Configure_Runner_PromptProject_StartingYearParsed = number | undefined;

export type Cli_Utility_Configure_Runner_PromptProject_LicenseChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptProject_LicenseChoice_Value = Shared_NovaConfig_Project_License;

export type Cli_Utility_Configure_Runner_PromptProject_LicenseChoice = {
  title: Cli_Utility_Configure_Runner_PromptProject_LicenseChoice_Title;
  value: Cli_Utility_Configure_Runner_PromptProject_LicenseChoice_Value;
};

export type Cli_Utility_Configure_Runner_PromptProject_LicenseChoices = Cli_Utility_Configure_Runner_PromptProject_LicenseChoice[];

export type Cli_Utility_Configure_Runner_PromptProject_LicenseInitialIndex = number;

export type Cli_Utility_Configure_Runner_PromptProject_LicenseOutputKey = 'projectLicense';

export type Cli_Utility_Configure_Runner_PromptProject_LicenseOutputResult = Shared_NovaConfig_Project_License;

export type Cli_Utility_Configure_Runner_PromptProject_LicenseOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptProject_LicenseOutputKey, Cli_Utility_Configure_Runner_PromptProject_LicenseOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptProject_ProjectLicenseInput = Shared_NovaConfig_Project_License;

export type Cli_Utility_Configure_Runner_PromptProject_PreviousSlug = string;

export type Cli_Utility_Configure_Runner_PromptProject_CurrentSlug = string;

export type Cli_Utility_Configure_Runner_PromptProject_SlugChanged = boolean;

export type Cli_Utility_Configure_Runner_PromptProject_RolesToSync = Shared_NovaConfigWorkspace_Role[];

export type Cli_Utility_Configure_Runner_PromptProject_SlugPrefix = RegExp;

export type Cli_Utility_Configure_Runner_PromptProject_PreviousLabel = string;

export type Cli_Utility_Configure_Runner_PromptProject_CurrentLabel = string;

export type Cli_Utility_Configure_Runner_PromptProject_Name = string;

/**
 * CLI - Utility - Configure - Prompt Read Me.
 *
 * @since 0.29.0
 */
export type Cli_Utility_Configure_Runner_PromptReadMe_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptReadMe_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptReadMe_ExistingReadMe = Shared_NovaConfig_ReadMe | undefined;

export type Cli_Utility_Configure_Runner_PromptReadMe_ExistingBadges = Shared_NovaConfig_ReadMe_Badges;

export type Cli_Utility_Configure_Runner_PromptReadMe_ExistingProfile = Shared_NovaConfig_ReadMe_Profile | undefined;

export type Cli_Utility_Configure_Runner_PromptReadMe_HasExplicitBadges = boolean;

export type Cli_Utility_Configure_Runner_PromptReadMe_SuggestedBadges = Shared_NovaConfig_ReadMe_Badges;

export type Cli_Utility_Configure_Runner_PromptReadMe_Project = Shared_NovaConfig['project'];

export type Cli_Utility_Configure_Runner_PromptReadMe_Platforms = Shared_NovaConfig_Project_Platforms | undefined;

export type Cli_Utility_Configure_Runner_PromptReadMe_Urls = Shared_NovaConfig_Urls | undefined;

export type Cli_Utility_Configure_Runner_PromptReadMe_Github = Shared_NovaConfig_Github | undefined;

export type Cli_Utility_Configure_Runner_PromptReadMe_FundSources = string[];

export type Cli_Utility_Configure_Runner_PromptReadMe_SelectedBadges = Shared_NovaConfig_ReadMe_Badges;

export type Cli_Utility_Configure_Runner_PromptReadMe_BadgesOutputKey = 'readMeBadges';

export type Cli_Utility_Configure_Runner_PromptReadMe_BadgesOutputResult = Shared_NovaConfig_ReadMe_Badges;

export type Cli_Utility_Configure_Runner_PromptReadMe_BadgesOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptReadMe_BadgesOutputKey, Cli_Utility_Configure_Runner_PromptReadMe_BadgesOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptReadMe_Badges = Shared_NovaConfig_ReadMe_Badges;

export type Cli_Utility_Configure_Runner_PromptReadMe_ModeOutputKey = 'readMeMode';

export type Cli_Utility_Configure_Runner_PromptReadMe_ModeOutputResult = 'project' | 'profile';

export type Cli_Utility_Configure_Runner_PromptReadMe_ModeOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptReadMe_ModeOutputKey, Cli_Utility_Configure_Runner_PromptReadMe_ModeOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptReadMe_Mode = Cli_Utility_Configure_Runner_PromptReadMe_ModeOutputResult;

export type Cli_Utility_Configure_Runner_PromptReadMe_ReadMe = Shared_NovaConfig_ReadMe;

export type Cli_Utility_Configure_Runner_PromptReadMe_ProfileOutputKey = 'readMeProfile';

export type Cli_Utility_Configure_Runner_PromptReadMe_ProfileOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptReadMe_ProfileOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptReadMe_ProfileOutputKey, Cli_Utility_Configure_Runner_PromptReadMe_ProfileOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptReadMe_ProfileInput = string;

export type Cli_Utility_Configure_Runner_PromptReadMe_Profile = Shared_NovaConfig_ReadMe_Profile;

/**
 * CLI - Utility - Configure - Prompt Recipe Entries.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_PromptRecipeEntries_Entries = Record<string, Shared_NovaConfig_RecipeEntry> | undefined;

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_AllowedRecipeNames = readonly string[];

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_SettingsRecipeNames = readonly string[] | undefined;

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_Label = string;

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_Returns = Promise<Cli_Utility_Configure_Runner_PromptRecipeEntries_NextEntries | undefined>;

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_ExistingEntries = Record<string, Shared_NovaConfig_RecipeEntry>;

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_AllowedSettingsRecipeNames = readonly string[];

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_EnabledRecipes = string[];

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_EnabledOutputKey = 'enabledRecipes';

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_EnabledOutputResult = string[];

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_EnabledOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptRecipeEntries_EnabledOutputKey, Cli_Utility_Configure_Runner_PromptRecipeEntries_EnabledOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_SettingsRecipes = string[];

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_SettingsOutputKey = 'settingsRecipes';

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_SettingsOutputResult = string[];

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_SettingsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptRecipeEntries_SettingsOutputKey, Cli_Utility_Configure_Runner_PromptRecipeEntries_SettingsOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_SettingsByRecipe = Record<string, Shared_NovaConfig_RecipeEntry_Settings>;

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_ExistingSettings = Shared_NovaConfig_RecipeEntry_Settings;

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_RecipeSettingsOutputKey = 'recipeSettings';

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_RecipeSettingsOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_RecipeSettingsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptRecipeEntries_RecipeSettingsOutputKey, Cli_Utility_Configure_Runner_PromptRecipeEntries_RecipeSettingsOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_NextEntries = Record<string, Shared_NovaConfig_RecipeEntry>;

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_Entry = Shared_NovaConfig_RecipeEntry;

export type Cli_Utility_Configure_Runner_PromptRecipeEntries_RecipeSettings = Shared_NovaConfig_RecipeEntry_Settings;

/**
 * CLI - Utility - Configure - Prompt Recipes.
 *
 * @since 0.32.0
 */
export type Cli_Utility_Configure_Runner_PromptRecipes_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptRecipes_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptRecipes_Recipes = Shared_NovaConfig_Recipes;

export type Cli_Utility_Configure_Runner_PromptRecipes_PackageJsonRecipes = Shared_NovaConfig_Recipes_PackageJson;

export type Cli_Utility_Configure_Runner_PromptRecipes_TargetPaths = string[];

export type Cli_Utility_Configure_Runner_PromptRecipes_Choice_Title = string;

export type Cli_Utility_Configure_Runner_PromptRecipes_Choice_Description = string;

export type Cli_Utility_Configure_Runner_PromptRecipes_Choice_Value = string;

export type Cli_Utility_Configure_Runner_PromptRecipes_Choice = {
  title: Cli_Utility_Configure_Runner_PromptRecipes_Choice_Title;
  description: Cli_Utility_Configure_Runner_PromptRecipes_Choice_Description;
  value: Cli_Utility_Configure_Runner_PromptRecipes_Choice_Value;
};

export type Cli_Utility_Configure_Runner_PromptRecipes_Choices = Cli_Utility_Configure_Runner_PromptRecipes_Choice[];

export type Cli_Utility_Configure_Runner_PromptRecipes_MenuOutputKey = 'target';

export type Cli_Utility_Configure_Runner_PromptRecipes_MenuOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptRecipes_MenuOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptRecipes_MenuOutputKey, Cli_Utility_Configure_Runner_PromptRecipes_MenuOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptRecipes_Target = string;

export type Cli_Utility_Configure_Runner_PromptRecipes_Entries = Record<string, Shared_NovaConfig_RecipeEntry> | undefined;

export type Cli_Utility_Configure_Runner_PromptRecipes_AllowedRecipeNames = readonly string[];

export type Cli_Utility_Configure_Runner_PromptRecipes_Label = string;

export type Cli_Utility_Configure_Runner_PromptRecipes_WorkspacePath = string;

export type Cli_Utility_Configure_Runner_PromptRecipes_WorkspaceEntries = Record<string, Shared_NovaConfig_RecipeEntry> | undefined;

export type Cli_Utility_Configure_Runner_PromptRecipes_MiscellaneousEntries = Shared_NovaConfig_Recipes_Miscellaneous | undefined;

export type Cli_Utility_Configure_Runner_PromptRecipes_CategoryEntries = Record<string, Shared_NovaConfig_RecipeEntry> | undefined;

/**
 * CLI - Utility - Configure - Prompt Settings.
 *
 * @since 0.23.0
 */
export type Cli_Utility_Configure_Runner_PromptSettings_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptSettings_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptSettings_Settings = Shared_NovaConfig_Settings;

export type Cli_Utility_Configure_Runner_PromptSettings_CurrentStrategy = Shared_NovaConfigSettings_VersionStrategy;

export type Cli_Utility_Configure_Runner_PromptSettings_CurrentDirectory = string;

export type Cli_Utility_Configure_Runner_PromptSettings_LockedStrategy = Shared_NovaConfigSettings_VersionStrategy | undefined;

export type Cli_Utility_Configure_Runner_PromptSettings_StrategyInput = Shared_NovaConfigSettings_VersionStrategy;

export type Cli_Utility_Configure_Runner_PromptSettings_StrategyChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptSettings_StrategyChoice_Description = string;

export type Cli_Utility_Configure_Runner_PromptSettings_StrategyChoice_Value = Shared_NovaConfigSettings_VersionStrategy;

export type Cli_Utility_Configure_Runner_PromptSettings_StrategyChoice = {
  title: Cli_Utility_Configure_Runner_PromptSettings_StrategyChoice_Title;
  description: Cli_Utility_Configure_Runner_PromptSettings_StrategyChoice_Description;
  value: Cli_Utility_Configure_Runner_PromptSettings_StrategyChoice_Value;
};

export type Cli_Utility_Configure_Runner_PromptSettings_StrategyChoices = Cli_Utility_Configure_Runner_PromptSettings_StrategyChoice[];

export type Cli_Utility_Configure_Runner_PromptSettings_StrategyInitial = number;

export type Cli_Utility_Configure_Runner_PromptSettings_StrategyOutputKey = 'versionStrategy';

export type Cli_Utility_Configure_Runner_PromptSettings_StrategyOutputValue = Shared_NovaConfigSettings_VersionStrategy;

export type Cli_Utility_Configure_Runner_PromptSettings_StrategyOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptSettings_StrategyOutputKey, Cli_Utility_Configure_Runner_PromptSettings_StrategyOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptSettings_StrategyOutputResult = Record<Cli_Utility_Configure_Runner_PromptSettings_StrategyOutputKey, Cli_Utility_Configure_Runner_PromptSettings_StrategyOutputValue>;

export type Cli_Utility_Configure_Runner_PromptSettings_LockStepVersioningInitial = boolean;

export type Cli_Utility_Configure_Runner_PromptSettings_LockStepVersioningOutputKey = 'lockStepVersioning';

export type Cli_Utility_Configure_Runner_PromptSettings_LockStepVersioningOutputValue = boolean;

export type Cli_Utility_Configure_Runner_PromptSettings_LockStepVersioningOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptSettings_LockStepVersioningOutputKey, Cli_Utility_Configure_Runner_PromptSettings_LockStepVersioningOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptSettings_LockStepVersioningOutputResult = Record<Cli_Utility_Configure_Runner_PromptSettings_LockStepVersioningOutputKey, Cli_Utility_Configure_Runner_PromptSettings_LockStepVersioningOutputValue>;

export type Cli_Utility_Configure_Runner_PromptSettings_WorkspaceNames = string[];

export type Cli_Utility_Configure_Runner_PromptSettings_ExistingChangelog = Shared_NovaConfigSettings_Changelog | undefined;

export type Cli_Utility_Configure_Runner_PromptSettings_WorkspaceOrderInitial = string;

export type Cli_Utility_Configure_Runner_PromptSettings_WorkspaceOrderOutputKey = 'workspaceOrder';

export type Cli_Utility_Configure_Runner_PromptSettings_WorkspaceOrderOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptSettings_WorkspaceOrderOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptSettings_WorkspaceOrderOutputKey, Cli_Utility_Configure_Runner_PromptSettings_WorkspaceOrderOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptSettings_WorkspaceOrderValidationValue = string[];

export type Cli_Utility_Configure_Runner_PromptSettings_UnknownWorkspaceName = string | undefined;

export type Cli_Utility_Configure_Runner_PromptSettings_HasDuplicateWorkspaceName = boolean;

export type Cli_Utility_Configure_Runner_PromptSettings_WorkspaceOrderOutputResult = Record<Cli_Utility_Configure_Runner_PromptSettings_WorkspaceOrderOutputKey, Cli_Utility_Configure_Runner_PromptSettings_WorkspaceOrderOutputValue>;

export type Cli_Utility_Configure_Runner_PromptSettings_WorkspaceOrderInput = string;

export type Cli_Utility_Configure_Runner_PromptSettings_WorkspaceOrder = Shared_NovaConfigSettings_Changelog_WorkspaceOrder;

export type Cli_Utility_Configure_Runner_PromptSettings_RunWorkspacesSettings = Shared_NovaConfigSettings_RunWorkspaces | undefined;

export type Cli_Utility_Configure_Runner_PromptSettings_ExistingConcurrency = Shared_NovaConfigSettings_RunWorkspacesConcurrency;

export type Cli_Utility_Configure_Runner_PromptSettings_ConcurrencyInitial = string;

export type Cli_Utility_Configure_Runner_PromptSettings_ConcurrencyOutputKey = 'concurrency';

export type Cli_Utility_Configure_Runner_PromptSettings_ConcurrencyOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptSettings_ConcurrencyOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptSettings_ConcurrencyOutputKey, Cli_Utility_Configure_Runner_PromptSettings_ConcurrencyOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptSettings_ConcurrencyOutputResult = Record<Cli_Utility_Configure_Runner_PromptSettings_ConcurrencyOutputKey, Cli_Utility_Configure_Runner_PromptSettings_ConcurrencyOutputValue>;

export type Cli_Utility_Configure_Runner_PromptSettings_Concurrency = Shared_NovaConfigSettings_RunWorkspacesConcurrency;

export type Cli_Utility_Configure_Runner_PromptSettings_ExistingCache = Shared_NovaConfigSettings_RunWorkspacesCache;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheEnabledInitial = boolean;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheEnabledOutputKey = 'cacheEnabled';

export type Cli_Utility_Configure_Runner_PromptSettings_CacheEnabledOutputValue = boolean;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheEnabledOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptSettings_CacheEnabledOutputKey, Cli_Utility_Configure_Runner_PromptSettings_CacheEnabledOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheEnabledOutputResult = Record<Cli_Utility_Configure_Runner_PromptSettings_CacheEnabledOutputKey, Cli_Utility_Configure_Runner_PromptSettings_CacheEnabledOutputValue>;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheDirectoryInitial = string;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheDirectoryOutputKey = 'cacheDirectory';

export type Cli_Utility_Configure_Runner_PromptSettings_CacheDirectoryOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheDirectoryOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptSettings_CacheDirectoryOutputKey, Cli_Utility_Configure_Runner_PromptSettings_CacheDirectoryOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheDirectoryOutputResult = Record<Cli_Utility_Configure_Runner_PromptSettings_CacheDirectoryOutputKey, Cli_Utility_Configure_Runner_PromptSettings_CacheDirectoryOutputValue>;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheDirectory = string;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheScriptsInitial = string;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheScriptsOutputKey = 'cacheScripts';

export type Cli_Utility_Configure_Runner_PromptSettings_CacheScriptsOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheScriptsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptSettings_CacheScriptsOutputKey, Cli_Utility_Configure_Runner_PromptSettings_CacheScriptsOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheScriptsOutputResult = Record<Cli_Utility_Configure_Runner_PromptSettings_CacheScriptsOutputKey, Cli_Utility_Configure_Runner_PromptSettings_CacheScriptsOutputValue>;

export type Cli_Utility_Configure_Runner_PromptSettings_CacheScripts = string[];

export type Cli_Utility_Configure_Runner_PromptSettings_RootIncludedInitial = boolean;

export type Cli_Utility_Configure_Runner_PromptSettings_RootIncludedOutputKey = 'rootIncluded';

export type Cli_Utility_Configure_Runner_PromptSettings_RootIncludedOutputValue = boolean;

export type Cli_Utility_Configure_Runner_PromptSettings_RootIncludedOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptSettings_RootIncludedOutputKey, Cli_Utility_Configure_Runner_PromptSettings_RootIncludedOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptSettings_RootIncludedOutputResult = Record<Cli_Utility_Configure_Runner_PromptSettings_RootIncludedOutputKey, Cli_Utility_Configure_Runner_PromptSettings_RootIncludedOutputValue>;

export type Cli_Utility_Configure_Runner_PromptSettings_RunWorkspaces = Shared_NovaConfigSettings_RunWorkspaces;

export type Cli_Utility_Configure_Runner_PromptSettings_ExistingCoverage = Shared_NovaConfigSettings_Coverage | undefined;

export type Cli_Utility_Configure_Runner_PromptSettings_CoverageMinimumInitial = string;

export type Cli_Utility_Configure_Runner_PromptSettings_CoverageMinimumOutputKey = 'coverageMinimum';

export type Cli_Utility_Configure_Runner_PromptSettings_CoverageMinimumOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptSettings_CoverageMinimumOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptSettings_CoverageMinimumOutputKey, Cli_Utility_Configure_Runner_PromptSettings_CoverageMinimumOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptSettings_CoverageMinimumOutputResult = Record<Cli_Utility_Configure_Runner_PromptSettings_CoverageMinimumOutputKey, Cli_Utility_Configure_Runner_PromptSettings_CoverageMinimumOutputValue>;

export type Cli_Utility_Configure_Runner_PromptSettings_CoverageMinimumInput = string;

export type Cli_Utility_Configure_Runner_PromptSettings_UpdatedSettings = Shared_NovaConfig_Settings;

/**
 * CLI - Utility - Configure - Prompt URLs.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_PromptUrls_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptUrls_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptUrls_ExistingUrls = Shared_NovaConfig_Urls | undefined;

export type Cli_Utility_Configure_Runner_PromptUrls_Urls = Partial<Shared_NovaConfig_Urls>;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsHomepageValue = unknown;

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsHomepage = (urlsHomepageValue: Cli_Utility_Configure_Runner_PromptUrls_UrlsHomepageValue) => Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsHomepage_Returns;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsRepositoryValue = unknown;

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsRepository = (urlsRepositoryValue: Cli_Utility_Configure_Runner_PromptUrls_UrlsRepositoryValue) => Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsRepository_Returns;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsBugsValue = unknown;

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsBugs = (urlsBugsValue: Cli_Utility_Configure_Runner_PromptUrls_UrlsBugsValue) => Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsBugs_Returns;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsLicenseValue = unknown;

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsLicense = (urlsLicenseValue: Cli_Utility_Configure_Runner_PromptUrls_UrlsLicenseValue) => Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsLicense_Returns;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsLogoValue = unknown;

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsLogo = (urlsLogoValue: Cli_Utility_Configure_Runner_PromptUrls_UrlsLogoValue) => Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsLogo_Returns;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsDocumentationValue = unknown;

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsDocumentation = (urlsDocumentationValue: Cli_Utility_Configure_Runner_PromptUrls_UrlsDocumentationValue) => Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsDocumentation_Returns;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsNpmValue = unknown;

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsNpm = (urlsNpmValue: Cli_Utility_Configure_Runner_PromptUrls_UrlsNpmValue) => Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsNpm_Returns;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsDockerValue = unknown;

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsDocker = (urlsDockerValue: Cli_Utility_Configure_Runner_PromptUrls_UrlsDockerValue) => Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsDocker_Returns;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsFundSourcesValue = unknown;

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsFundSources = (urlsFundSourcesValue: Cli_Utility_Configure_Runner_PromptUrls_UrlsFundSourcesValue) => Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsFundSources_Returns;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsPrivacyPolicyValue = unknown;

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsPrivacyPolicy = (urlsPrivacyPolicyValue: Cli_Utility_Configure_Runner_PromptUrls_UrlsPrivacyPolicyValue) => Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsPrivacyPolicy_Returns;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsTermsOfUseValue = unknown;

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsTermsOfUse = (urlsTermsOfUseValue: Cli_Utility_Configure_Runner_PromptUrls_UrlsTermsOfUseValue) => Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsTermsOfUse_Returns;

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsBugs_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsDocker_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsDocumentation_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsFundSources_Returns = Shared_NormalizedResult<string[]>['result'];

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsHomepage_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsLicense_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsLogo_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsNpm_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsPrivacyPolicy_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsRepository_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptUrls_ValidateUrlsTermsOfUse_Returns = Shared_NormalizedResult<string>['result'];

export type Cli_Utility_Configure_Runner_PromptUrls_QuestionsOutputKey =
  'urlsHomepage'
  | 'urlsRepository'
  | 'urlsBugs'
  | 'urlsLicense'
  | 'urlsLogo'
  | 'urlsDocumentation'
  | 'urlsNpm'
  | 'urlsDocker'
  | 'urlsFundSources'
  | 'urlsPrivacyPolicy'
  | 'urlsTermsOfUse';

export type Cli_Utility_Configure_Runner_PromptUrls_QuestionsOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptUrls_QuestionsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptUrls_QuestionsOutputKey, Cli_Utility_Configure_Runner_PromptUrls_QuestionsOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptUrls_QuestionsOutputResult = Record<Cli_Utility_Configure_Runner_PromptUrls_QuestionsOutputKey, Cli_Utility_Configure_Runner_PromptUrls_QuestionsOutputValue>;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsHomepageInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsRepositoryInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsBugsInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsLicenseInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsLogoInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsDocumentationInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsNpmInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsDockerInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsFundSourcesInput = Shared_NormalizedResult_Sanitized<string[]>;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsPrivacyPolicyInput = Shared_NormalizedResult_Sanitized<string>;

export type Cli_Utility_Configure_Runner_PromptUrls_UrlsTermsOfUseInput = Shared_NormalizedResult_Sanitized<string>;

/**
 * CLI - Utility - Configure - Prompt With Cancel.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_PromptWithCancel_Questions<Keys extends string> = PromptObject<Keys> | PromptObject<Keys>[];

export type Cli_Utility_Configure_Runner_PromptWithCancel_Returns<Keys extends string, Result> = Promise<Shared_PromptWithCancelResolved<Keys, Result> | Shared_PromptWithCancelReject>;

export type Cli_Utility_Configure_Runner_PromptWithCancel_Cancelled = boolean;

export type Cli_Utility_Configure_Runner_PromptWithCancel_Result<Keys extends string, Result> = Record<Keys, Result>;

/**
 * CLI - Utility - Configure - Prompt Workflows.
 *
 * @since 0.15.0
 */
export type Cli_Utility_Configure_Runner_PromptWorkflows_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Workflows = Shared_BlueprintConfig_Workflows;

export type Cli_Utility_Configure_Runner_PromptWorkflows_ConfigWorkflowsRaw = unknown;

export type Cli_Utility_Configure_Runner_PromptWorkflows_ConfigWorkflows = Shared_BlueprintConfig_Workflows;

export type Cli_Utility_Configure_Runner_PromptWorkflows_ClonedWorkflow = Shared_BlueprintConfigWorkflow;

export type Cli_Utility_Configure_Runner_PromptWorkflows_ClonedTrigger = Shared_BlueprintConfigTriggerObject;

export type Cli_Utility_Configure_Runner_PromptWorkflows_ClonedTarget = Shared_BlueprintConfigDeployTarget;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Sync_Returns = void;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Sync_NormalizedWorkflows = Shared_BlueprintConfig_Workflows;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Choice_Title = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Choice_Description = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueAdd_Kind = 'add';

export type Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueAdd = {
  kind: Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueAdd_Kind;
};

export type Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueEdit_Kind = 'edit';

export type Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueEdit_Index = number;

export type Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueEdit = {
  kind: Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueEdit_Kind;
  index: Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueEdit_Index;
};

export type Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueRemove_Kind = 'remove';

export type Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueRemove_Index = number;

export type Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueRemove = {
  kind: Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueRemove_Kind;
  index: Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueRemove_Index;
};

export type Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueBack_Kind = 'back';

export type Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueBack = {
  kind: Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueBack_Kind;
};

export type Cli_Utility_Configure_Runner_PromptWorkflows_Choice_Value =
  Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueAdd
  | Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueEdit
  | Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueRemove
  | Cli_Utility_Configure_Runner_PromptWorkflows_ChoiceValueBack;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Choice = {
  title: Cli_Utility_Configure_Runner_PromptWorkflows_Choice_Title;
  description: Cli_Utility_Configure_Runner_PromptWorkflows_Choice_Description;
  value: Cli_Utility_Configure_Runner_PromptWorkflows_Choice_Value;
};

export type Cli_Utility_Configure_Runner_PromptWorkflows_Sync = () => Cli_Utility_Configure_Runner_PromptWorkflows_Sync_Returns;

export type Cli_Utility_Configure_Runner_PromptWorkflows_TemplateA = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_TemplateB = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_TemplateCompare = number;

export type Cli_Utility_Configure_Runner_PromptWorkflows_SuffixA = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_SuffixB = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Choices = Cli_Utility_Configure_Runner_PromptWorkflows_Choice[];

export type Cli_Utility_Configure_Runner_PromptWorkflows_Workflow = Shared_BlueprintConfigWorkflow | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Template = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Suffix = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Triggers = Shared_BlueprintConfigWorkflow_Triggers;

export type Cli_Utility_Configure_Runner_PromptWorkflows_TriggerNames = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflows_Label = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_TriggersLabel = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_OutputFileName = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Description = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_MenuOutputKey = 'action';

export type Cli_Utility_Configure_Runner_PromptWorkflows_MenuOutputResult = Cli_Utility_Configure_Runner_PromptWorkflows_Choice_Value;

export type Cli_Utility_Configure_Runner_PromptWorkflows_MenuOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflows_MenuOutputKey, Cli_Utility_Configure_Runner_PromptWorkflows_MenuOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflows_MenuOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflows_MenuOutputKey, Cli_Utility_Configure_Runner_PromptWorkflows_MenuOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Result = Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsApply | Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsBack;

export type Cli_Utility_Configure_Runner_PromptWorkflows_WorkflowIndex = number;

export type Cli_Utility_Configure_Runner_PromptWorkflows_WorkflowToEdit = Shared_BlueprintConfigWorkflow | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflows_WorkflowResult = Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsApply | Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsBack;

export type Cli_Utility_Configure_Runner_PromptWorkflows_RemoveWorkflowIndex = number;

export type Cli_Utility_Configure_Runner_PromptWorkflows_WorkflowToRemove = Shared_BlueprintConfigWorkflow | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflows_RemoveTemplate = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_RemoveSuffix = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_WorkflowLabel = string;

export type Cli_Utility_Configure_Runner_PromptWorkflows_ShouldRemove = boolean;

/**
 * CLI - Utility - Configure - Prompt Workflows - Sync.
 *
 * @since 0.15.0
 */
export type Cli_Utility_Configure_Runner_PromptWorkflows_Sync_NormalizedWorkflow = Shared_BlueprintConfigWorkflow;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Sync_ClonedTrigger = Shared_BlueprintConfigTriggerObject;

export type Cli_Utility_Configure_Runner_PromptWorkflows_Sync_ClonedTarget = Shared_BlueprintConfigDeployTarget;

/**
 * CLI - Utility - Configure - Prompt Workflows Delete Form.
 *
 * @since 0.15.0
 */
export type Cli_Utility_Configure_Runner_PromptWorkflowsDeleteForm_Label = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsDeleteForm_Returns = Promise<boolean>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsDeleteForm_ConfirmOutputKey = 'confirm';

export type Cli_Utility_Configure_Runner_PromptWorkflowsDeleteForm_ConfirmOutputValue = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsDeleteForm_ConfirmOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsDeleteForm_ConfirmOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsDeleteForm_ConfirmOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsDeleteForm_ConfirmOutputResult = Record<Cli_Utility_Configure_Runner_PromptWorkflowsDeleteForm_ConfirmOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsDeleteForm_ConfirmOutputValue>;

/**
 * CLI - Utility - Configure - Prompt Workflows Form.
 *
 * @since 0.26.0
 */
export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_Workflow = Shared_BlueprintConfigWorkflow | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_Mode = 'create' | 'update';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_Workflows = Shared_BlueprintConfig_Workflows;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsApply_Action = 'apply';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsApply_Workflow = Shared_BlueprintConfigWorkflow;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsApply = {
  action: Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsApply_Action;
  workflow: Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsApply_Workflow;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsBack_Action = Extract<Shared_DialogAction, 'back'>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsBack = {
  action: Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsBack_Action;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_Returns = Promise<Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsApply | Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReturnsBack>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_RunnerImages = Shared_GithubRunnerImages | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectableRunnerLabels = Shared_GithubRunnerSelectableLabels;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingRunsOn = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_RunnerChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_RunnerChoice_Description = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_RunnerChoice_Value = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_RunnerChoice = {
  title: Cli_Utility_Configure_Runner_PromptWorkflowsForm_RunnerChoice_Title;
  description: Cli_Utility_Configure_Runner_PromptWorkflowsForm_RunnerChoice_Description;
  value: Cli_Utility_Configure_Runner_PromptWorkflowsForm_RunnerChoice_Value;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_RunnerChoices = Cli_Utility_Configure_Runner_PromptWorkflowsForm_RunnerChoice[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_PaidSuffix = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_RunnerInitialIndex = number;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateChoice_Description = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateChoice_Value = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateChoice = {
  title: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateChoice_Title;
  description: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateChoice_Description;
  value: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateChoice_Value;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingTemplate = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingSuffix = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingTimeoutMinutes = Shared_BlueprintConfigWorkflow_TimeoutMinutes | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingBuildTimeoutMinutes = Shared_BlueprintConfigWorkflow_BuildTimeoutMinutes | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingStepTimeoutMinutes = Shared_BlueprintConfigWorkflow_StepTimeoutMinutes | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingEnvironmentSelection = Shared_BlueprintConfigWorkflow_EnvironmentSelection | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingContainerPlatforms = Shared_BlueprintConfigWorkflow_ContainerPlatforms;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingTriggers = Shared_BlueprintConfigWorkflow_Triggers;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingTriggerNames = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingTargets = Shared_BlueprintConfigWorkflow_Deploy;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingUpstreamWorkflows = Shared_BlueprintConfigTriggerObject_Workflows;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingScopes = Shared_BlueprintConfigWorkflow_Build;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateChoices = Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateChoice[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateInitialIndex = number;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_FoundIndex = number;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateOutputKey = 'template';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TemplateOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedTemplate = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SuffixOutputKey = 'suffix';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SuffixOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SuffixOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_SuffixOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_SuffixOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_Trimmed = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_CompositeKey = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_EditIndex = number;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_IsDuplicate = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingKey = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SuffixOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_SuffixOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_SuffixOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedSuffix = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExecutionOutputKey = 'runsOn' | 'timeoutMinutes' | 'buildTimeoutMinutes' | 'stepTimeoutMinutes';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExecutionOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExecutionOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExecutionOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExecutionOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExecutionOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExecutionOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExecutionOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedRunsOn = Shared_BlueprintConfigWorkflow_RunsOn;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TimeoutMinutesRaw = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedTimeoutMinutes = Shared_BlueprintConfigWorkflow_TimeoutMinutes | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_BuildTimeoutMinutesRaw = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedBuildTimeoutMinutes = Shared_BlueprintConfigWorkflow_BuildTimeoutMinutes | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_StepTimeoutMinutesRaw = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedStepTimeoutMinutes = Shared_BlueprintConfigWorkflow_StepTimeoutMinutes | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggersDir = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggersDirExists = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerChoice_Value = Shared_NovaConfigWorkflowTrigger;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerChoice_Selected = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerChoice = {
  title: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerChoice_Title;
  value: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerChoice_Value;
  selected: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerChoice_Selected;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerChoices = Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerChoice[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedTriggers = Shared_NovaConfigWorkflowTrigger[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggersFiles = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerName = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggersOutputKey = 'triggers';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggersOutputResult = Shared_NovaConfigWorkflowTrigger[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggersOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggersOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggersOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggersOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggersOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggersOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScheduleVariants = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_AdvancedTriggerChoices = Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerChoices;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_AdvancedTriggerNames = Shared_NovaConfigWorkflowTrigger[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_AdvancedTriggersOutputKey = 'advancedTriggers';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_AdvancedTriggersOutputResult = Shared_NovaConfigWorkflowTrigger[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_AdvancedTriggersOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_AdvancedTriggersOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_AdvancedTriggersOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_AdvancedTriggersOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_AdvancedTriggersOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_AdvancedTriggersOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ResolvedTriggers = Shared_BlueprintConfigWorkflow_Triggers;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingTrigger = Shared_BlueprintConfigTriggerObject | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerFilterOutputKey = 'branches' | 'paths' | 'tags' | 'workflows';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerFilterOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerFilterOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerFilterOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerFilterOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerFilterOutputResult = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerFilterOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerFilterOutputValue>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_Branches = Shared_BlueprintConfigTriggerObject_Branches;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_Paths = Shared_BlueprintConfigTriggerObject_Paths;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_Tags = Shared_BlueprintConfigTriggerObject_Tags;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerWorkflows = Shared_BlueprintConfigTriggerObject_Workflows;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedUpstreamWorkflows = Shared_BlueprintConfigTriggerObject_Workflows | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowChoice_Value = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowChoice_Selected = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowChoice = {
  title: Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowChoice_Title;
  value: Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowChoice_Value;
  selected: Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowChoice_Selected;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowChoices = Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowChoice[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowKey = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowsOutputKey = 'upstreamWorkflows';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowsOutputResult = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowsOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowsOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowsOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowsOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_UpstreamWorkflowsOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TriggerObject = Shared_BlueprintConfigTriggerObject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_MatchedMetadata = Lib_WorkflowTemplates_Entry | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_WorkspaceKeys = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_BuildWorkspaceKeys = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedTargets = Shared_BlueprintConfigWorkflow_Deploy;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueAdd_Kind = 'add';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueAdd = {
  kind: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueAdd_Kind;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueEdit_Kind = 'edit';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueEdit_Index = number;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueEdit = {
  kind: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueEdit_Kind;
  index: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueEdit_Index;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueRemove_Kind = 'remove';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueRemove_Index = number;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueRemove = {
  kind: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueRemove_Kind;
  index: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueRemove_Index;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueDone_Kind = 'done';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueDone = {
  kind: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueDone_Kind;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoice_Value =
  Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueAdd
  | Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueEdit
  | Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueRemove
  | Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoiceValueDone;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoice = {
  title: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoice_Title;
  value: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoice_Value;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_AvailableTargetTypes = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_AvailableTargetMetadata = Shared_WorkflowTemplateTarget | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_AvailableTargetWorkspace = Shared_NovaConfigWorkspace | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExistingTargetTypes = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_HasContainerTargetInAnotherWorkflow = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoices = Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoice[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_CurrentTarget = Shared_BlueprintConfigDeployTarget | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_CurrentTargetType = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_CurrentTargetWorkingDir = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_CurrentTargetIsContainer = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuOutputKey = 'targetAction';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuOutputResult = Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoice_Value;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuAction = Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMenuChoice_Value;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_HasContainerTargetCollision = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_HasDuplicateContainerTarget = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetToRemoveIndex = number;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetEditIndex = number;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetToEdit = Shared_BlueprintConfigDeployTarget | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectableTargetTypes = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_AvailableTargetIsContainer = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeChoice_Value = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeChoice = {
  title: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeChoice_Title;
  value: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeChoice_Value;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeInitial = number;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeChoices = Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeChoice[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeOutputKey = 'targetType';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTypeOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedTargetType = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_IsContainerTarget = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedTargetWorkingDir = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetPathMetadata = Shared_WorkflowTemplateTarget | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkspaceKeys = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetPathWorkspace = Shared_NovaConfigWorkspace | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirChoice_Value = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirChoice = {
  title: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirChoice_Title;
  value: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirChoice_Value;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirInitial = number;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirChoices = Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirChoice[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirOutputKey = 'targetWorkingDir';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDirOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetIsDuplicate = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedTargetNeeds = Shared_BlueprintConfigDeployTarget_After | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsChoice_Value = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsChoice_Selected = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsChoice = {
  title: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsChoice_Title;
  value: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsChoice_Value;
  selected: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsChoice_Selected;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetToEditExistingNeeds = Shared_BlueprintConfigDeployTarget_After;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsChoices = Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsChoice[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsOutputKey = 'targetNeeds';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsOutputResult = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetEntry_Type = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetEntry_WorkingDir = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetEntry_Needs = Shared_NovaConfigWorkflowTarget_Needs;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetNeedsOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetSettingsOutputKey = 'targetTimeoutMinutes' | 'targetSettings';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetSettingsOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetSettingsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetSettingsOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetSettingsOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetTimeoutMinutesRaw = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedTargetTimeoutMinutes = number | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetSettings = Shared_BlueprintConfigDeployTarget_With;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedTargetMetadata = Shared_WorkflowTemplateTarget | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiterals = Shared_WorkflowTemplateTarget_RequiredLiterals;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralEntry = [string, Shared_WorkflowTemplateTargetRequiredLiteral];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralEntries = Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralEntry[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralPromptCancelled = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralKey = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralMetadata = Shared_WorkflowTemplateTargetRequiredLiteral;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralInitial = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralPromptMessage = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralOutputKey = 'targetRequiredLiteral';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetRequiredLiteralValue = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetEntry = {
  type: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetEntry_Type;
  workingDir: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetEntry_WorkingDir;
  needs?: Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetEntry_Needs;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_NewTarget = Shared_BlueprintConfigDeployTarget;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ProfilesEnabled = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SupportsEnvironmentSelection = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ResolvedTriggerName = Shared_NovaConfigWorkflowTrigger;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedEnvironmentSelection = Shared_BlueprintConfigWorkflow_EnvironmentSelection | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_EnvironmentSelectionEnabledOutputKey = 'environmentSelectionEnabled';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_EnvironmentSelectionEnabledOutputResult = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_EnvironmentSelectionEnabledOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_EnvironmentSelectionEnabledOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_EnvironmentSelectionEnabledOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_EnvironmentSelectionManualOutputKey = 'manual';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_EnvironmentSelectionManualOutputResult = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_EnvironmentSelectionManualOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_EnvironmentSelectionManualOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_EnvironmentSelectionManualOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_HasContainerTarget = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedContainerPlatforms = Shared_BlueprintConfigWorkflow_ContainerPlatforms;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformChoice_Value = Shared_BlueprintConfigWorkflow_ContainerPlatforms[number];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformChoice_Selected = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformChoice = {
  title: Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformChoice_Title;
  value: Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformChoice_Value;
  selected: Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformChoice_Selected;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformChoices = Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformChoice[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformsOutputKey = 'containerPlatforms';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformsOutputResult = Shared_BlueprintConfigWorkflow_ContainerPlatforms;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformsOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformsOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformsOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformsOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_ContainerPlatformsOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SelectedScopes = Shared_BlueprintConfigWorkflow_Build;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_LockedPaths = Set<string>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopeCandidates = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopeChoice_Title = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopeChoice_Value = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopeChoice_Selected = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopeChoice = {
  title: Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopeChoice_Title;
  value: Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopeChoice_Value;
  selected: Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopeChoice_Selected;
};

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExtraWorkspaceKeys = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopeChoices = Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopeChoice[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopesOutputKey = 'scopes';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopesOutputResult = Shared_NovaConfigWorkflowScope[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopesOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopesOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopesOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopesOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopesOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_ScopesOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExtraScopes = Shared_NovaConfigWorkflowScope[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_Settings = Record<string, string>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_MergedVariables = Shared_WorkflowTemplateVariables;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_VariableNameToTargetWorkingDir = Record<string, string>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetType = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetWorkingDir = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetMetadata = Shared_WorkflowTemplateTargets;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetVariables = Shared_WorkflowTemplateVariables;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetVariableEntry = [string, Shared_WorkflowTemplateVariable];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetVarEntries = Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetVariableEntry[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetVarKey = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetVarValue = Shared_WorkflowTemplateVariable;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetVariableNames = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_TargetVariableNameKey = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_VariableEntries = [string, Shared_WorkflowTemplateVariable][];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_VariableName = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_VariableConfig = Shared_WorkflowTemplateVariable;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_PromptMessage = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_VariableEntry = [string, Shared_WorkflowTemplateVariable];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_InitialValue = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_Parts = string[];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExampleRaw = Shared_WorkflowTemplateVariable['example'];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExampleWorkingDir = string | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ExampleResolved = Shared_WorkflowTemplateVariable['example'];

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SettingsOutputKey = 'settingValue';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SettingsOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SettingsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_SettingsOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_SettingsOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SettingsOutputResultValue = Record<Cli_Utility_Configure_Runner_PromptWorkflowsForm_SettingsOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_SettingsOutputResult>;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_SettingValue = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_IsDefaultRootWorkingDir = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReviewedSettingsOutputKey = 'reviewedSettings';

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReviewedSettingsOutputResult = string;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReviewedSettingsOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReviewedSettingsOutputKey, Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReviewedSettingsOutputResult> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ReviewedSettings = Shared_BlueprintConfigWorkflow_With;

export type Cli_Utility_Configure_Runner_PromptWorkflowsForm_ResolvedWorkflow = Shared_BlueprintConfigWorkflow;

/**
 * CLI - Utility - Configure - Prompt Workspaces.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_PromptWorkspaces_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_Returns = Promise<Extract<Shared_DialogAction, 'back'>>;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_Workspaces = Shared_NovaConfig_Workspaces;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_Recipes = Shared_NovaConfig_Recipes;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_PackageJsonRecipes = Shared_NovaConfig_Recipes_PackageJson;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_ScaffoldTemplateRoot = string;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_RawWorkspacePaths = string[];

export type Cli_Utility_Configure_Runner_PromptWorkspaces_WorkspacePaths = string[];

export type Cli_Utility_Configure_Runner_PromptWorkspaces_CurrentWorkingDirectory = string;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_RelativePath = string;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_Choice_Title = string;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_Choice_Description = string;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_Choice_Value = string;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_Choice = {
  title: Cli_Utility_Configure_Runner_PromptWorkspaces_Choice_Title;
  description: Cli_Utility_Configure_Runner_PromptWorkspaces_Choice_Description;
  value: Cli_Utility_Configure_Runner_PromptWorkspaces_Choice_Value;
};

export type Cli_Utility_Configure_Runner_PromptWorkspaces_Choices = Cli_Utility_Configure_Runner_PromptWorkspaces_Choice[];

export type Cli_Utility_Configure_Runner_PromptWorkspaces_Workspace = Shared_NovaConfigWorkspace | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_SummaryParts = string[];

export type Cli_Utility_Configure_Runner_PromptWorkspaces_MenuOutputKey = 'workspacePath';

export type Cli_Utility_Configure_Runner_PromptWorkspaces_MenuOutputValue = string;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_MenuOutput = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkspaces_MenuOutputKey, Cli_Utility_Configure_Runner_PromptWorkspaces_MenuOutputValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_MenuOutputResult = Record<Cli_Utility_Configure_Runner_PromptWorkspaces_MenuOutputKey, Cli_Utility_Configure_Runner_PromptWorkspaces_MenuOutputValue>;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_WorkspacePath = string;

export type Cli_Utility_Configure_Runner_PromptWorkspaces_FormResult = Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply | Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsBack;

/**
 * CLI - Utility - Configure - Prompt Workspaces Form.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options_WorkspacePath = string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options_ExistingWorkspace = Shared_NovaConfigWorkspace | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options_ExistingPackageJsonRecipes = Shared_NovaConfig_Recipes_PackageJsonWorkspace | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options_ProjectSlug = Shared_NovaConfig_Project_Name_Slug | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options = {
  workspacePath: Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options_WorkspacePath;
  existingWorkspace: Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options_ExistingWorkspace;
  existingPackageJsonRecipes: Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options_ExistingPackageJsonRecipes;
  projectSlug: Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options_ProjectSlug;
  config: Cli_Utility_Configure_Runner_PromptWorkspacesForm_Options_Config;
};

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply_Action = 'apply';

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply_Workspace = Shared_NovaConfigWorkspace;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply_PackageJsonRecipes = Shared_NovaConfig_Recipes_PackageJsonWorkspace;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply = {
  action: Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply_Action;
  workspace: Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply_Workspace;
  packageJsonRecipes: Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply_PackageJsonRecipes;
};

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsBack_Action = Extract<Shared_DialogAction, 'back'>;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsBack = {
  action: Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsBack_Action;
};

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_Returns = Promise<Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsApply | Cli_Utility_Configure_Runner_PromptWorkspacesForm_ReturnsBack>;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_AllowedRole_Title = string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_AllowedRole_Description = string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_AllowedRole_Value = Shared_NovaConfigWorkspace_Role;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_AllowedRole = {
  title: Cli_Utility_Configure_Runner_PromptWorkspacesForm_AllowedRole_Title;
  description: Cli_Utility_Configure_Runner_PromptWorkspacesForm_AllowedRole_Description;
  value: Cli_Utility_Configure_Runner_PromptWorkspacesForm_AllowedRole_Value;
};

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_AllowedRoles = Cli_Utility_Configure_Runner_PromptWorkspacesForm_AllowedRole[];

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_PolicyType_Label = string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_PolicyType_Description = string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_PolicyType = {
  label: Cli_Utility_Configure_Runner_PromptWorkspacesForm_PolicyType_Label;
  description: Cli_Utility_Configure_Runner_PromptWorkspacesForm_PolicyType_Description;
};

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_Policy = Record<Shared_NovaConfigWorkspace_Policy, Cli_Utility_Configure_Runner_PromptWorkspacesForm_PolicyType>;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_Role = Shared_NovaConfigWorkspace_Role;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName = (role: Cli_Utility_Configure_Runner_PromptWorkspacesForm_Role) => Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName_Returns;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_GithubActionDescriptionValue = unknown;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ValidateGithubActionDescription = (githubActionDescriptionValue: Cli_Utility_Configure_Runner_PromptWorkspacesForm_GithubActionDescriptionValue) => Cli_Utility_Configure_Runner_PromptWorkspacesForm_ValidateGithubActionDescription_Returns;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_PfsenseCommentValue = unknown;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ValidatePfsenseComment = (pfsenseCommentValue: Cli_Utility_Configure_Runner_PromptWorkspacesForm_PfsenseCommentValue) => Cli_Utility_Configure_Runner_PromptWorkspacesForm_ValidatePfsenseComment_Returns;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ExistingRoleIndex = number;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_RolePromptKey = 'workspaceRole';

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_RolePromptValue = Shared_NovaConfigWorkspace_Role;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_RolePrompt = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkspacesForm_RolePromptKey, Cli_Utility_Configure_Runner_PromptWorkspacesForm_RolePromptValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_SelectedRole = Shared_NovaConfigWorkspace_Role;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_NonNpmTargets = string[];

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_AllowedPolicies = Shared_NovaConfigWorkspace_Policy[];

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ExistingPolicyIndex = number;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_PolicyPromptKey = 'workspacePolicy';

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_PolicyPromptValue = Shared_NovaConfigWorkspace_Policy;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_PolicyPrompt = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkspacesForm_PolicyPromptKey, Cli_Utility_Configure_Runner_PromptWorkspacesForm_PolicyPromptValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_PolicyEntry = Cli_Utility_Configure_Runner_PromptWorkspacesForm_PolicyType;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_SelectedPolicy = Shared_NovaConfigWorkspace_Policy;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolvedName = string | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ExistingRecipes = Shared_NovaConfig_Recipes_PackageJsonWorkspace | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipesPromptKey = 'workspaceRecipes';

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipesPromptValue = Shared_NovaConfigWorkspaceRecipeName[];

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipesPrompt = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipesPromptKey, Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipesPromptValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeEntry = Shared_NovaConfig_RecipeEntry | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeSelected = boolean;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_SelectedRecipes = Shared_NovaConfigWorkspaceRecipeName[];

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_Recipes = Shared_NovaConfig_Recipes_PackageJsonWorkspace;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ExistingEntry = Shared_NovaConfig_RecipeEntry | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ExistingSettings = Shared_NovaConfig_RecipeEntry_Settings | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeSettingsPromptKey = 'workspaceRecipeSettings';

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeSettingsPromptValue = string[];

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_IdentitySettingsPrompt = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeSettingsPromptKey, Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeSettingsPromptValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_IdentitySelectedSettings = string[];

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_IdentitySettings = Shared_NovaConfigWorkspaceRecipeSettings;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_OwnershipSettingsPrompt = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeSettingsPromptKey, Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeSettingsPromptValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_OwnershipSelectedSettings = string[];

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_OwnershipSettings = Shared_NovaConfigWorkspaceRecipeSettings;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_EnvironmentSettingsPrompt = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeSettingsPromptKey, Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeSettingsPromptValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_EnvironmentSelectedSettings = string[];

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_EnvironmentSettings = Shared_NovaConfigWorkspaceRecipeSettings;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_CleanupSettingsPrompt = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeSettingsPromptKey, Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeSettingsPromptValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_CleanupSelectedSettings = string[];

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_CleanupSettings = Shared_NovaConfigWorkspaceRecipeSettings;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_DependenciesSettingsPrompt = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeSettingsPromptKey, Cli_Utility_Configure_Runner_PromptWorkspacesForm_RecipeSettingsPromptValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_DependenciesSelectedSettings = string[];

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_DependenciesSettings = Shared_NovaConfigWorkspaceRecipeSettings;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_Workspace = Shared_NovaConfigWorkspace;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ExistingGithubAction = Shared_NovaConfigWorkspace_GithubAction | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ExistingPfsense = Shared_NovaConfigWorkspace_Pfsense | undefined;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_DeployTargets = Shared_NovaConfigWorkflow_Deploy;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_GithubActionPromptKey = 'workspaceGithubActionDescription';

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_GithubActionPromptValue = string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_GithubActionPrompt = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkspacesForm_GithubActionPromptKey, Cli_Utility_Configure_Runner_PromptWorkspacesForm_GithubActionPromptValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_GithubActionDescription = string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_PfsensePromptKey = 'workspacePfsenseComment';

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_PfsensePromptValue = string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_PfsensePrompt = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkspacesForm_PfsensePromptKey, Cli_Utility_Configure_Runner_PromptWorkspacesForm_PfsensePromptValue> | Shared_PromptWithCancelReject;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_PfsenseComment = string;

/**
 * CLI - Utility - Configure - Prompt Workspaces Form - Resolve Name.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName_Returns = Promise<string | undefined>;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName_Base = string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName_WorkspaceNameValue = unknown;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName_ValidateWorkspaceName = (workspaceNameValue: Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName_WorkspaceNameValue) => Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName_ValidateWorkspaceName_Returns;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName_PromptKey = 'workspaceName';

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName_PromptValue = string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName_NamePrompt = Shared_PromptWithCancelResolved<Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName_PromptKey, Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName_PromptValue> | Shared_PromptWithCancelReject;

/**
 * CLI - Utility - Configure - Prompt Workspaces Form - Resolve Name - Validate Workspace Name.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ResolveName_ValidateWorkspaceName_Returns = Shared_NormalizedResult<string>['result'];

/**
 * CLI - Utility - Configure - Prompt Workspaces Form - Validate GitHub Action Description.
 *
 * @since 0.49.0
 */
export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ValidateGithubActionDescription_Returns = true | string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ValidateGithubActionDescription_Trimmed = string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ValidateGithubActionDescription_Destination = Shared_DescriptionDestination;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ValidateGithubActionDescription_Description = string | undefined;

/**
 * CLI - Utility - Configure - Prompt Workspaces Form - Validate Pfsense Comment.
 *
 * @since 0.49.0
 */
export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ValidatePfsenseComment_Returns = true | string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ValidatePfsenseComment_Trimmed = string;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ValidatePfsenseComment_Destination = Shared_DescriptionDestination;

export type Cli_Utility_Configure_Runner_PromptWorkspacesForm_ValidatePfsenseComment_Description = string | undefined;

/**
 * CLI - Utility - Configure - Read Local Filled Keys.
 *
 * @since 0.21.0
 */
export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_Config = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_Returns = Promise<Cli_Utility_Configure_Runner_ReadLocalFilledKeys_Result>;

export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_Environment = Shared_NovaConfigEnvironment;

export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_Workspaces = Shared_NovaConfigEnvironment_Workspaces;

export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_ProfilesEnabled = boolean;

export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_EnvFileName = '.env' | '.env.development';

export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_Result = {
  [key: string]: string[];
};

export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_Filled = string[];

export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_EnvPath = string;

export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_Raw = string;

export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_KeyMatch = RegExpMatchArray | null;

export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_SeparatorIndex = number;

export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_RawValue = string;

export type Cli_Utility_Configure_Runner_ReadLocalFilledKeys_Inner = string;

/**
 * CLI - Utility - Configure - Run.
 *
 * @since 0.11.0
 */
export type Cli_Utility_Configure_Runner_Run_Options_DryRun = true;

export type Cli_Utility_Configure_Runner_Run_Options_ReplaceFile = true;

export type Cli_Utility_Configure_Runner_Run_Options_Status = true;

export type Cli_Utility_Configure_Runner_Run_Options = {
  dryRun?: Cli_Utility_Configure_Runner_Run_Options_DryRun;
  replaceFile?: Cli_Utility_Configure_Runner_Run_Options_ReplaceFile;
  status?: Cli_Utility_Configure_Runner_Run_Options_Status;
};

export type Cli_Utility_Configure_Runner_Run_Returns = Promise<void>;

export type Cli_Utility_Configure_Runner_Run_CurrentDirectory = string;

export type Cli_Utility_Configure_Runner_Run_IsProjectRoot = boolean;

export type Cli_Utility_Configure_Runner_Run_IsDryRun = boolean;

export type Cli_Utility_Configure_Runner_Run_IsReplaceFile = boolean;

export type Cli_Utility_Configure_Runner_Run_ReplaceFileNotice = string;

export type Cli_Utility_Configure_Runner_Run_NovaConfig = LibNovaConfig;

export type Cli_Utility_Configure_Runner_Run_WorkingFile = Shared_NovaConfig;

export type Cli_Utility_Configure_Runner_Run_CurrentProfilesEnabled = boolean;

export type Cli_Utility_Configure_Runner_Run_CurrentStrategy = Shared_NovaConfigSettings_VersionStrategy;

export type Cli_Utility_Configure_Runner_Run_PromptFlowResult = Exclude<Shared_DialogAction, 'back'>;

export type Cli_Utility_Configure_Runner_Run_NextStrategy = Shared_NovaConfigSettings_VersionStrategy;

export type Cli_Utility_Configure_Runner_Run_NextProfilesEnabled = boolean;

export type Cli_Utility_Configure_Runner_Run_MigrationPlan_CurrentStrategy = Shared_NovaConfigSettings_VersionStrategy;

export type Cli_Utility_Configure_Runner_Run_MigrationPlan_NextStrategy = Shared_NovaConfigSettings_VersionStrategy;

export type Cli_Utility_Configure_Runner_Run_MigrationPlan_Write_Path = string;

export type Cli_Utility_Configure_Runner_Run_MigrationPlan_Write_Content = string;

export type Cli_Utility_Configure_Runner_Run_MigrationPlan_Write = {
  path: Cli_Utility_Configure_Runner_Run_MigrationPlan_Write_Path;
  content: Cli_Utility_Configure_Runner_Run_MigrationPlan_Write_Content;
};

export type Cli_Utility_Configure_Runner_Run_MigrationPlan_Writes = Cli_Utility_Configure_Runner_Run_MigrationPlan_Write[];

export type Cli_Utility_Configure_Runner_Run_MigrationPlan = {
  currentStrategy: Cli_Utility_Configure_Runner_Run_MigrationPlan_CurrentStrategy;
  nextStrategy: Cli_Utility_Configure_Runner_Run_MigrationPlan_NextStrategy;
  writes: Cli_Utility_Configure_Runner_Run_MigrationPlan_Writes;
} | undefined;

export type Cli_Utility_Configure_Runner_Run_MigrationEnvironment = Shared_NovaConfigEnvironment;
