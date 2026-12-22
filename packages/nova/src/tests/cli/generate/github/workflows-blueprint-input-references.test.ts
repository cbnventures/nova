import { deepStrictEqual, ok } from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, it } from 'vitest';
import { parse } from 'yaml';

import {
  LIB_REGEX_PATTERN_SHELL_PIPE_INTO_QUIET_GREP,
  LIB_REGEX_PATTERN_WORKFLOW_CONTEXT_EXPRESSION,
  LIB_REGEX_PATTERN_WORKFLOW_INPUT_REFERENCE,
} from '../../../../lib/regex.js';

import type {
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_NeverPipesIntoAQuietGrepUnderPipefail_Contents,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_NeverPipesIntoAQuietGrepUnderPipefail_FixtureNames,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_NeverPipesIntoAQuietGrepUnderPipefail_FixturesDir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_NeverPipesIntoAQuietGrepUnderPipefail_Violations,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_CallTrigger,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_Contents,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_DefinedInputs,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_DispatchTrigger,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_ExpressionPattern,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_FixtureNames,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_FixturesDir,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_InputPattern,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_Parsed,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_Triggers,
  Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_Violations,
} from '../../../../types/tests/cli/generate/github/workflows-blueprint-input-references.test.d.ts';

/**
 * Tests - CLI - Generate - GitHub - Workflows Blueprint Input References - Workflows Blueprint Input References.
 *
 * The parity tests keep every fixture equal to the generator output, so
 * these fixtures stand for the generated workflows. Each "inputs.<name>"
 * reference must match a defined input, the same rule actionlint enforces.
 *
 * @since 0.70.0
 */
describe('WorkflowsBlueprintInputReferences', () => {
  it('references only inputs that each generated workflow defines', async () => {
    const fixturesDir: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_FixturesDir = join(dirname(fileURLToPath(import.meta.url)), 'fixtures');
    const fixtureNames: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_FixtureNames = (await readdir(fixturesDir)).filter((fileName) => fileName.endsWith('.yml')).sort();
    const violations: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_Violations = [];

    ok(fixtureNames.length > 0);

    for (const fixtureName of fixtureNames) {
      const contents: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_Contents = await readFile(join(fixturesDir, fixtureName), 'utf-8');
      const parsed: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_Parsed = parse(contents) as Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_Parsed;
      const triggers: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_Triggers = parsed['on'] ?? {};
      const dispatchTrigger: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_DispatchTrigger = triggers['workflow_dispatch'] ?? {};
      const callTrigger: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_CallTrigger = triggers['workflow_call'] ?? {};
      const definedInputs: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_DefinedInputs = new Set([
        ...Object.keys(dispatchTrigger['inputs'] ?? {}),
        ...Object.keys(callTrigger['inputs'] ?? {}),
      ]);
      const expressionPattern: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_ExpressionPattern = new RegExp(LIB_REGEX_PATTERN_WORKFLOW_CONTEXT_EXPRESSION.source, 'g');

      for (const expressionMatch of contents.matchAll(expressionPattern)) {
        const inputPattern: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_ReferencesOnlyInputsThatEachGeneratedWorkflowDefines_InputPattern = new RegExp(LIB_REGEX_PATTERN_WORKFLOW_INPUT_REFERENCE.source, 'g');

        for (const inputMatch of (expressionMatch[1] ?? '').matchAll(inputPattern)) {
          if (definedInputs.has(inputMatch[1] ?? '') === false) {
            violations.push(`${fixtureName}: inputs.${inputMatch[1] ?? ''}`);
          }
        }
      }
    }

    deepStrictEqual([...new Set(violations)], []);

    return;
  });

  it('never pipes into a quiet grep under pipefail', async () => {
    const fixturesDir: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_NeverPipesIntoAQuietGrepUnderPipefail_FixturesDir = join(dirname(fileURLToPath(import.meta.url)), 'fixtures');
    const fixtureNames: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_NeverPipesIntoAQuietGrepUnderPipefail_FixtureNames = (await readdir(fixturesDir)).filter((fileName) => fileName.endsWith('.yml')).sort();
    const violations: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_NeverPipesIntoAQuietGrepUnderPipefail_Violations = [];

    for (const fixtureName of fixtureNames) {
      const contents: Tests_Cli_Generate_Github_WorkflowsBlueprintInputReferences_WorkflowsBlueprintInputReferences_NeverPipesIntoAQuietGrepUnderPipefail_Contents = await readFile(join(fixturesDir, fixtureName), 'utf-8');

      for (const line of contents.split('\n')) {
        if (LIB_REGEX_PATTERN_SHELL_PIPE_INTO_QUIET_GREP.test(line) === true) {
          violations.push(`${fixtureName}: ${line.trim()}`);
        }
      }
    }

    deepStrictEqual(violations, []);

    return;
  });

  return;
});
