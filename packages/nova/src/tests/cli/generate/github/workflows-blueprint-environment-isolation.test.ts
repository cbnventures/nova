import { ok, strictEqual, throws } from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, it } from 'vitest';

import { Runner as WorkflowsBlueprint } from '../../../../cli/generate/github/workflows-blueprint.js';
import { Bootstrap } from '../../../../toolkit/index.js';

import type {
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Close,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Cursor,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Inner,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_LookupName,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Namespace,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Open,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Opener,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Profile,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Returns,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Store,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Value,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Branch,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Branches,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Condition,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_ExpectedProfiles,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Name,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Profile,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Returns,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_SelectedName,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Selector,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_BuildJob,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_BuildStep,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_CheckStep,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_Ir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_PlainEntry,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_StepEnv,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_TempDir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_WriteEnvStep,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_Written,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_CompleteStore,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_Entry,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_Environment,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ExportsTheSelectedProfileForTheNovaCLI_Ir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ExportsTheSelectedProfileForTheNovaCLI_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_BuildJob,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_ErrorLines,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_Failed,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_Ir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_Passed,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_PreflightEnv,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_PreflightRun,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_PreflightStep,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_RequiredRun,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_StagingStore,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_WranglerIndex,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_BakedEnv,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_BuildJob,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_Ir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_PreflightStep,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_PreflightText,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_StepEnv,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_TempDir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_Unselected,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_WriteEnvStep,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_Written,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_BakedEnv,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_BuildJob,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_HijackEnvironment,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_Ir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_StepEnv,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_SyncStep,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_TempDir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_WriteEnvStep,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_Written,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsWorkflowsWithoutEnvironmentSelectionOnTheirOriginalNames_BuildJob,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsWorkflowsWithoutEnvironmentSelectionOnTheirOriginalNames_Ir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsWorkflowsWithoutEnvironmentSelectionOnTheirOriginalNames_PlainEntry,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsWorkflowsWithoutEnvironmentSelectionOnTheirOriginalNames_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReadsNothingFromAnotherProfileWhenTheSelectedValueIsMissing_Ir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReadsNothingFromAnotherProfileWhenTheSelectedValueIsMissing_LookupCount,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReadsNothingFromAnotherProfileWhenTheSelectedValueIsMissing_ProductionStore,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReadsNothingFromAnotherProfileWhenTheSelectedValueIsMissing_Resolved,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReadsNothingFromAnotherProfileWhenTheSelectedValueIsMissing_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReadsNothingFromAnotherProfileWhenTheSelectedValueIsMissing_Value,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RefusesProfiledDeployCredentialsWithoutAPrefix_UnprefixedEnvironment,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RejectsAProfileSelectorThatFallsBackToAnotherProfileName_FallbackSelector,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RejectsAProfileSelectorThatFallsBackToAnotherProfileName_FallbackValue,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReselectsTheDeploymentEnvironmentForTheNovaReport_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReselectsTheDeploymentEnvironmentForTheNovaReport_SelectIndex,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReselectsTheDeploymentEnvironmentForTheNovaReport_SummarySection,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReselectsTheDeploymentEnvironmentForTheNovaReport_WriteIndex,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_BuildJob,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_CarriageBake,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_Ir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_LoadedKeys,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_MultiLine,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_StepEnv,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_Store,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_TempDir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_TrickyValue,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_WriteEnvStep,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_Written,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_Ir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_LookupKeys,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_ProfileMarker,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_Profiles,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_Resolved,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_Value,
  Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_Workspaces,
} from '../../../../types/tests/cli/generate/github/workflows-blueprint-environment-isolation.test.d.ts';

/**
 * Tests - CLI - Generate - GitHub - Workflows Blueprint Environment Isolation - Select Profile Name.
 *
 * Mirrors GitHub expression evaluation for the generated profile-name selector. Only the
 * exact staging, production, then empty-string form is accepted, so a selector that could
 * fall back to another profile's name throws instead of passing.
 *
 * @param {Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Selector} selector - Selector.
 * @param {Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Profile}  profile  - Profile.
 *
 * @returns {Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Returns}
 *
 * @since 0.59.0
 */
function selectProfileName(selector: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Selector, profile: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Profile): Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Returns {
  const branches: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Branches = selector.split(' || ');
  const expectedProfiles: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_ExpectedProfiles = [
    'staging',
    'production',
  ];
  let selectedName: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_SelectedName = '';

  if (branches.length !== 3 || branches[2] !== '\'\'') {
    throw new Error(`Unsupported profile selector (it must end in an empty-string branch): ${selector}`);
  }

  for (const expectedProfileEntry of expectedProfiles.entries()) {
    const branch: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Branch = branches[expectedProfileEntry[0]] ?? '';
    const condition: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Condition = `env.DEPLOY_ENVIRONMENT == '${expectedProfileEntry[1]}' && '`;

    if (branch.startsWith(condition) === false || branch.endsWith('\'') === false) {
      throw new Error(`Unsupported profile selector branch: ${branch}`);
    }

    const name: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_SelectProfileName_Name = branch.slice(condition.length, -1);

    if (
      name === ''
      || name.includes('\'') === true
      || name.includes(' ') === true
    ) {
      throw new Error(`Unsupported profile name in selector: ${branch}`);
    }

    if (expectedProfileEntry[1] === profile) {
      selectedName = name;
    }
  }

  return selectedName;
}

/**
 * Tests - CLI - Generate - GitHub - Workflows Blueprint Environment Isolation - Evaluate GitHub Value.
 *
 * Replaces each generated profile lookup or profile-name selector in a step value with
 * what GitHub would produce for the profile and fake store, leaving other text untouched.
 *
 * @param {Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Value}   value   - Value.
 * @param {Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Profile} profile - Profile.
 * @param {Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Store}   store   - Store.
 *
 * @returns {Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Returns}
 *
 * @since 0.59.0
 */
function evaluateGithubValue(value: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Value, profile: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Profile, store: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Store): Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Returns {
  // Assemble the "${{" opener with the join trick so the literal placeholder
  // does not trip the template-curly lint rule.
  const opener: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Opener = [
    '$',
    '{{ ',
  ].join('');
  let result: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Result = '';
  let cursor: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Cursor = 0;

  while (cursor < value.length) {
    const open: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Open = value.indexOf(opener, cursor);

    if (open < 0) {
      result += value.slice(cursor);

      break;
    }

    const close: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Close = value.indexOf(' }}', open);
    const inner: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Inner = value.slice(open + opener.length, close);
    const namespace: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_Namespace = [
      'secrets[',
      'vars[',
    ].find((prefix) => inner.startsWith(prefix) === true && inner.endsWith(']') === true);

    result += value.slice(cursor, open);

    if (namespace !== undefined) {
      const lookupName: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_EvaluateGithubValue_LookupName = selectProfileName(inner.slice(namespace.length, -1), profile);

      result += store[lookupName] ?? '';
    } else if (inner.startsWith('env.DEPLOY_ENVIRONMENT == ') === true) {
      result += selectProfileName(inner, profile);
    } else {
      result += value.slice(open, close + 3);
    }

    cursor = close + 3;
  }

  return result;
}

/**
 * Tests - CLI - Generate - GitHub - Workflows Blueprint Environment Isolation - WorkflowsBlueprint Environment Isolation.
 *
 * @since 0.59.0
 */
describe('WorkflowsBlueprint environment isolation', () => {
  const entry: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_Entry = {
    template: 'publish',
    runsOn: 'ubuntu-24.04',
    name: 'project',
    triggers: [
      'release',
      'tag-push',
    ],
    build: ['./apps/site'],
    deploy: [{
      to: 'cloudflare-workers',
      path: './apps/site',
    }],
    environmentSelection: {
      versionTags: {
        prerelease: 'staging',
        stable: 'production',
      },
      manual: true,
    },
  };
  const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_Workspaces = {
    './apps/site': {
      name: 'site-app',
      role: 'app',
      policy: 'trackable',
    },
  };
  const environment: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_Environment = {
    profiles: {
      enabled: true,
    },
    project: {
      prefix: 'PROJECT_',
    },
    workspaces: {
      './apps/site': {
        prefix: 'SITE_',
        variables: [
          {
            key: 'PUBLIC_URL',
            secret: false,
            reach: 'build',
            defaultValue: 'https://fake.example.test',
          },
          {
            key: 'PUBLIC_SITE_KEY',
            secret: false,
            reach: 'build',
          },
          {
            key: 'MAIL_KEY',
            secret: true,
            reach: [
              'build',
              'runtime',
            ],
          },
          {
            key: 'RUNTIME_TOKEN',
            secret: true,
            reach: 'runtime',
          },
        ],
      },
    },
  };
  const completeStore: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_CompleteStore = {
    PROJECT_STAGING_CLOUDFLARE_DEPLOY_TOKEN: 'fake:PROJECT_STAGING_CLOUDFLARE_DEPLOY_TOKEN',
    PROJECT_PRODUCTION_CLOUDFLARE_DEPLOY_TOKEN: 'fake:PROJECT_PRODUCTION_CLOUDFLARE_DEPLOY_TOKEN',
    PROJECT_STAGING_CLOUDFLARE_ACCOUNT_ID: 'fake:PROJECT_STAGING_CLOUDFLARE_ACCOUNT_ID',
    PROJECT_PRODUCTION_CLOUDFLARE_ACCOUNT_ID: 'fake:PROJECT_PRODUCTION_CLOUDFLARE_ACCOUNT_ID',
    SITE_STAGING_PUBLIC_URL: 'fake:SITE_STAGING_PUBLIC_URL',
    SITE_PRODUCTION_PUBLIC_URL: 'fake:SITE_PRODUCTION_PUBLIC_URL',
    SITE_STAGING_PUBLIC_SITE_KEY: 'fake:SITE_STAGING_PUBLIC_SITE_KEY',
    SITE_PRODUCTION_PUBLIC_SITE_KEY: 'fake:SITE_PRODUCTION_PUBLIC_SITE_KEY',
    SITE_STAGING_MAIL_KEY: 'fake:SITE_STAGING_MAIL_KEY',
    SITE_PRODUCTION_MAIL_KEY: 'fake:SITE_PRODUCTION_MAIL_KEY',
    SITE_STAGING_RUNTIME_TOKEN: 'fake:SITE_STAGING_RUNTIME_TOKEN',
    SITE_PRODUCTION_RUNTIME_TOKEN: 'fake:SITE_PRODUCTION_RUNTIME_TOKEN',
  };

  it('selects only the selected profile names for build, runtime, and deploy values', () => {
    const ir: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_Ir = WorkflowsBlueprint.buildPublish(entry, workspaces, environment);
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_Result = WorkflowsBlueprint.serialize(ir);
    const profiles: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_Profiles = [
      'staging',
      'production',
    ];
    const lookupKeys: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_LookupKeys = new Set();

    for (const forbidden of [
      '&& secrets.',
      '&& vars.',
      '|| secrets.',
      '|| vars.',
    ]) {
      strictEqual(result.includes(forbidden), false, `no value-level fallback "${forbidden}" appears in the workflow`);
    }

    for (const profile of profiles) {
      const profileMarker: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_ProfileMarker = `_${profile.toUpperCase()}_`;

      for (const job of ir['jobs']) {
        for (const step of job['steps']) {
          for (const envEntry of step['env'] ?? []) {
            const value: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_Value = String(envEntry['value']);

            if (value.includes('secrets[') === false && value.includes('vars[') === false) {
              continue;
            }

            const resolved: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_SelectsOnlyTheSelectedProfileNamesForBuildRuntimeAndDeployValues_Resolved = evaluateGithubValue(value, profile, completeStore);

            lookupKeys.add(envEntry['key'].replace('NOVA_DELIVERY_', ''));

            ok(resolved.startsWith('fake:') === true && resolved.includes(profileMarker) === true, `${envEntry['key']} reads the ${profile} name; got "${resolved}"`);
          }
        }
      }
    }

    for (const expectedKey of [
      'PUBLIC_SITE_KEY',
      'MAIL_KEY',
      'RUNTIME_TOKEN',
      'CLOUDFLARE_API_TOKEN',
      'CLOUDFLARE_ACCOUNT_ID',
    ]) {
      ok(lookupKeys.has(expectedKey), `${expectedKey} is delivered through a profile lookup`);
    }

    return;
  });

  it('reads nothing from another profile when the selected value is missing', () => {
    const ir: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReadsNothingFromAnotherProfileWhenTheSelectedValueIsMissing_Ir = WorkflowsBlueprint.buildPublish(entry, workspaces, environment);
    const productionStore: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReadsNothingFromAnotherProfileWhenTheSelectedValueIsMissing_ProductionStore = Object.fromEntries(Object.entries(completeStore).filter((storeEntry) => storeEntry[0].includes('_PRODUCTION_') === true));
    let lookupCount: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReadsNothingFromAnotherProfileWhenTheSelectedValueIsMissing_LookupCount = 0;

    for (const job of ir['jobs']) {
      for (const step of job['steps']) {
        for (const envEntry of step['env'] ?? []) {
          const value: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReadsNothingFromAnotherProfileWhenTheSelectedValueIsMissing_Value = String(envEntry['value']);

          if (value.includes('secrets[') === false && value.includes('vars[') === false) {
            continue;
          }

          lookupCount += 1;

          const resolved: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReadsNothingFromAnotherProfileWhenTheSelectedValueIsMissing_Resolved = evaluateGithubValue(value, 'staging', productionStore);

          strictEqual(resolved, '', `${envEntry['key']} stays empty instead of reading production`);

          strictEqual(evaluateGithubValue(value, '', productionStore), '', `${envEntry['key']} stays empty when no profile is selected`);
        }
      }
    }

    ok(lookupCount > 0, 'the workflow has profile lookups to check');

    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReadsNothingFromAnotherProfileWhenTheSelectedValueIsMissing_Result = WorkflowsBlueprint.serialize(ir);

    strictEqual(result.includes('|| secrets.'), false, 'no secret falls back to another name');

    return;
  });

  it('fails the standalone preflight for missing and blank values, naming only the profile and key', () => {
    const ir: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_Ir = WorkflowsBlueprint.buildPublish(entry, workspaces, environment);
    const buildJob: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_BuildJob = ir['jobs'].find((job) => job['id'] === 'build');

    ok(buildJob !== undefined, 'the build job exists');

    const preflightStep: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_PreflightStep = buildJob['steps'].find((step) => step['name'] === 'Validate Cloudflare deployment environment');

    ok(preflightStep !== undefined, 'the preflight step exists');

    const preflightRun: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_PreflightRun = preflightStep['run'] ?? '';
    const wranglerIndex: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_WranglerIndex = preflightRun.indexOf('echo "Validating Cloudflare environment');

    strictEqual(preflightRun.includes('PUBLISH'), false, 'the required-value check does not depend on publishing');

    ok(wranglerIndex > 0, 'the Wrangler validation follows the required-value check');

    // Only the required-value check runs here; Wrangler validation needs the real project.
    const requiredRun: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_RequiredRun = preflightRun.slice(0, wranglerIndex);
    const stagingStore: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_StagingStore = {
      ...completeStore,
      SITE_STAGING_PUBLIC_SITE_KEY: ' \t ',
    };

    Reflect.deleteProperty(stagingStore, 'SITE_STAGING_MAIL_KEY');

    Reflect.deleteProperty(stagingStore, 'PROJECT_STAGING_CLOUDFLARE_DEPLOY_TOKEN');

    const preflightEnv: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_PreflightEnv = {
      PATH: process.env['PATH'] ?? '',
      PUBLISH: 'false',
      DEPLOY_ENVIRONMENT: 'staging',
    };

    for (const envEntry of preflightStep['env'] ?? []) {
      Reflect.set(preflightEnv, envEntry['key'], evaluateGithubValue(String(envEntry['value']), 'staging', stagingStore));
    }

    const failed: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_Failed = spawnSync('bash', [
      '-c',
      requiredRun,
    ], {
      encoding: 'utf-8',
      env: preflightEnv,
    });
    const errorLines: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_ErrorLines = failed['stdout'].split('\n').filter((line) => line.startsWith('::error::') === true);

    strictEqual(failed['status'], 1, 'a missing or blank selected value fails the preflight');

    strictEqual(errorLines.length, 3, `exactly the missing and blank values are reported; got: ${failed['stdout']}`);

    ok(errorLines.includes('::error::Missing or blank value for the "staging" profile: ./apps/site:PUBLIC_SITE_KEY (vars.SITE_STAGING_PUBLIC_SITE_KEY)'), 'the blank Variable is named by profile and key');

    ok(errorLines.includes('::error::Missing or blank value for the "staging" profile: ./apps/site:MAIL_KEY (secrets.SITE_STAGING_MAIL_KEY)'), 'the missing Secret is named by profile and key');

    ok(errorLines.includes('::error::Missing or blank value for the "staging" profile: ./apps/site:CLOUDFLARE_DEPLOY_TOKEN (secrets.PROJECT_STAGING_CLOUDFLARE_DEPLOY_TOKEN)'), 'the missing deploy credential is named by its GitHub name');

    strictEqual(failed['stdout'].includes('fake:'), false, 'no value is ever printed');

    const passed: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_FailsTheStandalonePreflightForMissingAndBlankValuesNamingOnlyTheProfileAndKey_Passed = spawnSync('bash', [
      '-c',
      requiredRun,
    ], {
      encoding: 'utf-8',
      env: {
        ...preflightEnv,
        ...Object.fromEntries((preflightStep['env'] ?? []).map((envEntry) => [
          envEntry['key'],
          evaluateGithubValue(String(envEntry['value']), 'production', completeStore),
        ])),
        DEPLOY_ENVIRONMENT: 'production',
      },
    });

    strictEqual(passed['status'], 0, `a complete production profile passes; got: ${passed['stdout']}`);

    strictEqual(passed['stdout'], '', 'a passing check prints nothing');

    return;
  });

  it('keeps an explicit non-secret default', () => {
    const ir: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_Ir = WorkflowsBlueprint.buildPublish(entry, workspaces, environment);
    const buildJob: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_BuildJob = ir['jobs'].find((job) => job['id'] === 'build');

    ok(buildJob !== undefined, 'the build job exists');

    const preflightStep: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_PreflightStep = buildJob['steps'].find((step) => step['name'] === 'Validate Cloudflare deployment environment');
    const writeEnvStep: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_WriteEnvStep = buildJob['steps'].find((step) => step['name'] === 'Write environment file (apps-site)');

    ok(preflightStep !== undefined && writeEnvStep !== undefined, 'the preflight and write-env steps exist');

    const preflightText: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_PreflightText = (preflightStep['env'] ?? []).map((envEntry) => String(envEntry['value'])).join('\n');

    strictEqual(preflightText.includes('PUBLIC_URL'), false, 'a defaulted Variable is not required');

    const stepEnv: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_StepEnv = {
      PATH: process.env['PATH'] ?? '',
      DEPLOY_ENVIRONMENT: 'staging',
    };

    for (const envEntry of writeEnvStep['env'] ?? []) {
      Reflect.set(stepEnv, envEntry['key'], evaluateGithubValue(String(envEntry['value']), 'staging', {}));
    }

    const tempDir: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_TempDir = mkdtempSync(join(tmpdir(), 'nova-environment-isolation-'));

    try {
      const written: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_Written = spawnSync('bash', [
        '-c',
        writeEnvStep['run'] ?? '',
      ], {
        cwd: tempDir,
        encoding: 'utf-8',
        env: stepEnv,
      });

      strictEqual(written['status'], 0, `the write-env step succeeds; got: ${written['stderr']}`);

      const bakedEnv: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_BakedEnv = readFileSync(join(tempDir, '.env.staging'), 'utf-8');

      strictEqual(existsSync(join(tempDir, '.env')), false, 'a profiled bake never writes a plain ".env"');

      ok(bakedEnv.includes('PUBLIC_URL="https://fake.example.test"'), `the unset Variable bakes its declared default; got: ${bakedEnv}`);

      ok(bakedEnv.includes('PUBLIC_SITE_KEY=""'), 'a required value without a default is never filled from another profile');

      const unselected: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsAnExplicitNonSecretDefault_Unselected = spawnSync('bash', [
        '-c',
        writeEnvStep['run'] ?? '',
      ], {
        cwd: tempDir,
        encoding: 'utf-8',
        env: {
          PATH: process.env['PATH'] ?? '',
        },
      });

      ok(unselected['status'] !== 0, 'the bake fails when no profile is selected');
    } finally {
      rmSync(tempDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('keeps workflows without environment selection on their original names', () => {
    const plainEntry: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsWorkflowsWithoutEnvironmentSelectionOnTheirOriginalNames_PlainEntry = {
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      build: ['./apps/site'],
      deploy: [{
        to: 'cloudflare-workers',
        path: './apps/site',
      }],
    };
    const ir: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsWorkflowsWithoutEnvironmentSelectionOnTheirOriginalNames_Ir = WorkflowsBlueprint.buildPublish(plainEntry, workspaces, environment);
    const buildJob: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsWorkflowsWithoutEnvironmentSelectionOnTheirOriginalNames_BuildJob = ir['jobs'].find((job) => job['id'] === 'build');
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsWorkflowsWithoutEnvironmentSelectionOnTheirOriginalNames_Result = WorkflowsBlueprint.serialize(ir);

    ok(buildJob !== undefined, 'the build job exists');

    strictEqual(buildJob['steps'].some((step) => step['name'] === 'Validate Cloudflare deployment environment'), false, 'no profile preflight is added');

    strictEqual(result.includes('DEPLOY_ENVIRONMENT'), false, 'no profile selection is added');

    ok(result.includes('vars.SITE_PUBLIC_SITE_KEY'), 'the original Variable name is kept');

    ok(result.includes('secrets.SITE_MAIL_KEY'), 'the original Secret name is kept');

    return;
  });

  it('rejects a profile selector that falls back to another profile name', () => {
    const fallbackSelector: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RejectsAProfileSelectorThatFallsBackToAnotherProfileName_FallbackSelector = 'env.DEPLOY_ENVIRONMENT == \'staging\' && \'SITE_STAGING_MAIL_KEY\' || \'SITE_PRODUCTION_MAIL_KEY\'';
    const fallbackValue: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RejectsAProfileSelectorThatFallsBackToAnotherProfileName_FallbackValue = [
      '$',
      '{{ ',
      `secrets[${fallbackSelector}]`,
      ' }}',
    ].join('');

    throws(() => {
      evaluateGithubValue(fallbackValue, 'staging', completeStore);

      return;
    }, Error);

    return;
  });

  it('exports the selected profile for the Nova CLI', () => {
    const ir: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ExportsTheSelectedProfileForTheNovaCLI_Ir = WorkflowsBlueprint.buildPublish(entry, workspaces, environment);
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ExportsTheSelectedProfileForTheNovaCLI_Result = WorkflowsBlueprint.serialize(ir);

    ok(result.includes('echo "NOVA_ENV_PROFILE=$deploy_environment"'), 'the selection step exports NOVA_ENV_PROFILE');

    return;
  });

  it('reselects the deployment environment for the nova report', () => {
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReselectsTheDeploymentEnvironmentForTheNovaReport_Result = WorkflowsBlueprint.dispatch(entry, workspaces, environment);
    const summarySection: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReselectsTheDeploymentEnvironmentForTheNovaReport_SummarySection = result.slice(result.indexOf('\n  summary:\n'));

    ok(summarySection.startsWith([
      '',
      '  summary:',
      '    name: "Nova report"',
    ].join('\n')), 'the summary job renders as the Nova report');

    const selectIndex: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReselectsTheDeploymentEnvironmentForTheNovaReport_SelectIndex = summarySection.indexOf('- name: "Select Cloudflare deployment environment"');
    const writeIndex: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_ReselectsTheDeploymentEnvironmentForTheNovaReport_WriteIndex = summarySection.indexOf('- name: "Write Nova workflow summary"');

    ok(selectIndex > 0 && selectIndex < writeIndex, 'the report reselects the environment before writing, so it can name the profile');

    strictEqual(summarySection.includes('secrets.'), false, 'the report job never reads secrets');

    return;
  });

  it('bakes the production profile when profiles are enabled without environment selection', () => {
    const plainEntry: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_PlainEntry = {
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      build: ['./apps/site'],
      deploy: [{
        to: 'cloudflare-workers',
        path: './apps/site',
      }],
    };
    const ir: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_Ir = WorkflowsBlueprint.buildPublish(plainEntry, workspaces, environment);
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_Result = WorkflowsBlueprint.serialize(ir);
    const buildJob: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_BuildJob = ir['jobs'].find((job) => job['id'] === 'build');

    ok(buildJob !== undefined, 'the build job exists');

    const writeEnvStep: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_WriteEnvStep = buildJob['steps'].find((step) => step['name'] === 'Write environment file (apps-site)');
    const checkStep: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_CheckStep = buildJob['steps'].find((step) => step['name'] === 'Check project');
    const buildStep: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_BuildStep = buildJob['steps'].find((step) => step['name'] === 'Build project');

    ok(
      writeEnvStep !== undefined
      && checkStep !== undefined
      && buildStep !== undefined,
      'the write-env, check, and build steps exist',
    );

    strictEqual(result.includes('secrets['), false, 'secrets keep their original names');

    strictEqual(result.includes('vars['), false, 'variables keep their original names');

    for (const step of [
      checkStep,
      buildStep,
    ]) {
      ok((step['env'] ?? []).some((envEntry) => envEntry['key'] === 'NOVA_ENV_PROFILE' && envEntry['value'] === 'production'), `${step['name']} selects the production profile for the Nova CLI`);
    }

    const stepEnv: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_StepEnv = {
      PATH: process.env['PATH'] ?? '',
    };

    for (const envEntry of writeEnvStep['env'] ?? []) {
      Reflect.set(stepEnv, envEntry['key'], 'fake-value');
    }

    const tempDir: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_TempDir = mkdtempSync(join(tmpdir(), 'nova-environment-isolation-'));

    try {
      const written: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_BakesTheProductionProfileWhenProfilesAreEnabledWithoutEnvironmentSelection_Written = spawnSync('bash', [
        '-c',
        writeEnvStep['run'] ?? '',
      ], {
        cwd: tempDir,
        encoding: 'utf-8',
        env: stepEnv,
      });

      strictEqual(written['status'], 0, `the write-env step succeeds; got: ${written['stderr']}`);

      ok(existsSync(join(tempDir, '.env.production')), 'a profiled project without selection bakes ".env.production"');

      strictEqual(existsSync(join(tempDir, '.env')), false, 'a profiled project never bakes a plain ".env"');
    } finally {
      rmSync(tempDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('keeps delivered keys from shadowing workflow control variables', () => {
    const hijackEnvironment: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_HijackEnvironment = {
      profiles: {
        enabled: true,
      },
      project: {
        prefix: 'PROJECT_',
      },
      workspaces: {
        './apps/site': {
          prefix: 'SITE_',
          variables: [
            {
              key: 'DEPLOY_ENVIRONMENT',
              secret: false,
              reach: 'build',
            },
            {
              key: 'CLOUDFLARE_ENV',
              secret: false,
              reach: 'runtime',
            },
          ],
        },
      },
    };
    const ir: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_Ir = WorkflowsBlueprint.buildPublish(entry, workspaces, hijackEnvironment);
    const buildJob: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_BuildJob = ir['jobs'].find((job) => job['id'] === 'build');
    const syncStep: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_SyncStep = ir['jobs'].flatMap((job) => job['steps']).find((step) => step['name'] === 'Sync worker runtime secrets');

    ok(buildJob !== undefined && syncStep !== undefined, 'the build job and the runtime sync step exist');

    for (const job of ir['jobs']) {
      for (const step of job['steps']) {
        for (const envEntry of step['env'] ?? []) {
          ok([
            'CLOUDFLARE_ENV',
            'DEPLOY_ENVIRONMENT',
            'NOVA_ENV_PROFILE',
          ].includes(envEntry['key']) === false, `step "${step['name']}" never sets the control variable ${envEntry['key']} from a delivered value`);
        }
      }
    }

    ok((syncStep['run'] ?? '').includes('--var CLOUDFLARE_ENV:"$NOVA_DELIVERY_CLOUDFLARE_ENV"'), 'the runtime value keeps its configured name on the worker while Wrangler keeps the selected CLOUDFLARE_ENV');

    const writeEnvStep: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_WriteEnvStep = buildJob['steps'].find((step) => step['name'] === 'Write environment file (apps-site)');

    ok(writeEnvStep !== undefined, 'the write-env step exists');

    const stepEnv: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_StepEnv = {
      PATH: process.env['PATH'] ?? '',
      DEPLOY_ENVIRONMENT: 'staging',
    };

    for (const envEntry of writeEnvStep['env'] ?? []) {
      Reflect.set(stepEnv, envEntry['key'], evaluateGithubValue(String(envEntry['value']), 'staging', {
        SITE_STAGING_DEPLOY_ENVIRONMENT: 'production',
      }));
    }

    const tempDir: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_TempDir = mkdtempSync(join(tmpdir(), 'nova-environment-isolation-'));

    try {
      const written: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_Written = spawnSync('bash', [
        '-c',
        writeEnvStep['run'] ?? '',
      ], {
        cwd: tempDir,
        encoding: 'utf-8',
        env: stepEnv,
      });

      strictEqual(written['status'], 0, `the write-env step succeeds; got: ${written['stderr']}`);

      strictEqual(existsSync(join(tempDir, '.env.production')), false, 'a delivered DEPLOY_ENVIRONMENT cannot redirect the bake');

      const bakedEnv: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_KeepsDeliveredKeysFromShadowingWorkflowControlVariables_BakedEnv = readFileSync(join(tempDir, '.env.staging'), 'utf-8');

      ok(bakedEnv.includes('DEPLOY_ENVIRONMENT="production"'), `the delivered value is still written under its configured key; got: ${bakedEnv}`);
    } finally {
      rmSync(tempDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('round-trips quotes, apostrophes, spaces, and backslashes through the bake and Bootstrap.loadEnv', () => {
    const trickyValue: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_TrickyValue = [
      '🚀 it\'s a "quoted" value with \\back\\slash, $HOME, `tick`, 🌕 and # hash',
      String.fromCharCode(8232),
      'line separator',
      String.fromCharCode(8233),
      'paragraph separator',
    ].join(' ');
    const ir: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_Ir = WorkflowsBlueprint.buildPublish(entry, workspaces, environment);
    const buildJob: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_BuildJob = ir['jobs'].find((job) => job['id'] === 'build');

    ok(buildJob !== undefined, 'the build job exists');

    const writeEnvStep: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_WriteEnvStep = buildJob['steps'].find((step) => step['name'] === 'Write environment file (apps-site)');

    ok(writeEnvStep !== undefined, 'the write-env step exists');

    const store: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_Store = {
      ...completeStore,
      SITE_STAGING_PUBLIC_SITE_KEY: trickyValue,
    };
    const stepEnv: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_StepEnv = {
      PATH: process.env['PATH'] ?? '',
      DEPLOY_ENVIRONMENT: 'staging',
    };

    for (const envEntry of writeEnvStep['env'] ?? []) {
      Reflect.set(stepEnv, envEntry['key'], evaluateGithubValue(String(envEntry['value']), 'staging', store));
    }

    const tempDir: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_TempDir = mkdtempSync(join(tmpdir(), 'nova-environment-isolation-'));
    const loadedKeys: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_LoadedKeys = [
      'PUBLIC_URL',
      'PUBLIC_SITE_KEY',
      'MAIL_KEY',
    ];

    for (const loadedKey of loadedKeys) {
      Reflect.deleteProperty(process.env, loadedKey);
    }

    try {
      writeFileSync(join(tempDir, 'nova.config.json'), JSON.stringify({
        environment: {
          profiles: {
            enabled: true,
          },
        },
      }));

      const written: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_Written = spawnSync('bash', [
        '-c',
        writeEnvStep['run'] ?? '',
      ], {
        cwd: tempDir,
        encoding: 'utf-8',
        env: stepEnv,
      });

      strictEqual(written['status'], 0, `the write-env step succeeds; got: ${written['stderr']}`);

      Bootstrap.loadEnv(tempDir, 'staging');

      strictEqual(process.env['PUBLIC_SITE_KEY'], trickyValue, 'the loader reads back the exact baked value');

      strictEqual(process.env['MAIL_KEY'], 'fake:SITE_STAGING_MAIL_KEY', 'a plain value still loads');

      strictEqual(process.env['PUBLIC_URL'], 'fake:SITE_STAGING_PUBLIC_URL', 'a value with a declared default still loads its stored value');

      const multiLine: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_MultiLine = spawnSync('bash', [
        '-c',
        writeEnvStep['run'] ?? '',
      ], {
        cwd: tempDir,
        encoding: 'utf-8',
        env: {
          ...stepEnv,
          NOVA_DELIVERY_PUBLIC_SITE_KEY: [
            'fake-first-line',
            'fake-second-line',
          ].join(String.fromCharCode(10)),
        },
      });

      ok(multiLine['status'] !== 0, 'a multi-line value fails the bake instead of corrupting the file');

      ok(multiLine['stderr'].includes('PUBLIC_SITE_KEY'), 'the failure names the key');

      strictEqual(multiLine['stderr'].includes('fake-first-line'), false, 'the failure never prints the value');

      const carriageBake: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RoundTripsQuotesApostrophesSpacesAndBackslashesThroughTheBakeAndBootstrapLoadEnv_CarriageBake = spawnSync('bash', [
        '-c',
        writeEnvStep['run'] ?? '',
      ], {
        cwd: tempDir,
        encoding: 'utf-8',
        env: {
          ...stepEnv,
          NOVA_DELIVERY_PUBLIC_SITE_KEY: [
            'fake-before-return',
            'fake-after-return',
          ].join(String.fromCharCode(13)),
        },
      });

      ok(carriageBake['status'] !== 0, 'a value with a carriage return fails the bake instead of being dropped on load');

      ok(carriageBake['stderr'].includes('PUBLIC_SITE_KEY'), 'the carriage-return failure names the key');

      strictEqual(carriageBake['stderr'].includes('fake-before-return'), false, 'the carriage-return failure never prints the value');
    } finally {
      for (const loadedKey of loadedKeys) {
        Reflect.deleteProperty(process.env, loadedKey);
      }

      rmSync(tempDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('refuses profiled deploy credentials without a prefix', () => {
    const unprefixedEnvironment: Tests_Cli_Generate_Github_WorkflowsBlueprintEnvironmentIsolation_WorkflowsBlueprintEnvironmentIsolation_RefusesProfiledDeployCredentialsWithoutAPrefix_UnprefixedEnvironment = {
      profiles: environment['profiles'] ?? {
        enabled: true,
      },
      workspaces: environment['workspaces'] ?? {},
    };

    throws(() => {
      WorkflowsBlueprint.buildPublish(entry, workspaces, unprefixedEnvironment);

      return;
    }, Error);

    return;
  });

  return;
});
