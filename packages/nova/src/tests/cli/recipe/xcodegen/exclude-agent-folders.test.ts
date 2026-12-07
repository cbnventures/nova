import { strictEqual } from 'node:assert/strict';
import {
  mkdir,
  mkdtemp,
  readFile,
  rm,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterAll,
  afterEach,
  describe,
  it,
} from 'vitest';

import { Runner as CliRecipeXcodegenExcludeAgentFolders } from '../../../../cli/recipe/xcodegen/exclude-agent-folders.js';

import type {
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_DryRunOutput,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_Expected,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_Original,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_Output,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_ProjectDirectory,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_ProjectPath,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_Rerun,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_WorkspaceDirectory,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_LeavesProjectYmlUntouchedWhenTheRecipeIsDisabled_Original,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_LeavesProjectYmlUntouchedWhenTheRecipeIsDisabled_Output,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_LeavesProjectYmlUntouchedWhenTheRecipeIsDisabled_ProjectDirectory,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_LeavesProjectYmlUntouchedWhenTheRecipeIsDisabled_WorkspaceDirectory,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_OriginalCwd,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_SandboxRoot,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_TemporaryBase,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_WriteProject_Enabled,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_WriteProject_ProjectDirectory,
  Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_WriteProject_Returns,
} from '../../../../types/tests/cli/recipe/xcodegen/exclude-agent-folders.test.d.ts';

/**
 * Tests - CLI - Recipe - Xcodegen - Exclude Agent Folders - Run.
 *
 * @since 0.56.0
 */
describe.sequential('CliRecipeXcodegenExcludeAgentFolders.run', async () => {
  const originalCwd: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_OriginalCwd = process.cwd();
  const temporaryBase: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_TemporaryBase = join(tmpdir(), `nova-${'exclude-agent-folders'}-`);
  const sandboxRoot: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_SandboxRoot = await mkdtemp(temporaryBase);

  /**
   * Tests - CLI - Recipe - Xcodegen - Exclude Agent Folders - Write Project.
   *
   * Writes a project root with one Apple workspace and one Node.js workspace, so
   * each test starts from the same config with only the recipe toggle changed.
   *
   * @param {Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_WriteProject_ProjectDirectory} projectDirectory - Project directory.
   * @param {Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_WriteProject_Enabled}          enabled          - Enabled.
   *
   * @returns {Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_WriteProject_Returns}
   *
   * @since 0.56.0
   */
  async function writeProject(projectDirectory: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_WriteProject_ProjectDirectory, enabled: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_WriteProject_Enabled): Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_WriteProject_Returns {
    await mkdir(join(projectDirectory, 'packages', 'tool'), { recursive: true });

    await writeFile(join(projectDirectory, 'package.json'), '{"name":"project"}\n', 'utf-8');
    await writeFile(join(projectDirectory, 'nova.config.json'), `${JSON.stringify({
      project: {
        name: {
          slug: 'example',
        },
      },
      workspaces: {
        './': {
          name: 'example-project',
          role: 'project',
          policy: 'freezable',
        },
        './apps/apple': {
          name: 'example-app-apple',
          role: 'app',
          policy: 'trackable',
        },
        './packages/tool': {
          name: 'tool',
          role: 'package',
          policy: 'trackable',
        },
      },
      recipes: {
        xcodegen: {
          'exclude-agent-folders': {
            enabled,
          },
        },
      },
    }, null, 2)}\n`, 'utf-8');

    return;
  }

  afterAll(async () => {
    process.chdir(originalCwd);

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  afterEach(() => {
    process.exitCode = undefined;

    return;
  });

  it('adds the agent excludes to every source folder and keeps the rest of the file', async () => {
    const projectDirectory: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_ProjectDirectory = join(sandboxRoot, 'enabled');
    const workspaceDirectory: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_WorkspaceDirectory = join(projectDirectory, 'apps', 'apple');
    const projectPath: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_ProjectPath = join(workspaceDirectory, 'project.yml');

    await writeProject(projectDirectory, true);

    for (const folder of [
      'Sources/iOS',
      'Sources/.claude',
      'Tests',
      'PacketTunnel',
      'Settings.bundle',
      'Resources',
      'UI Tests',
    ]) {
      await mkdir(join(workspaceDirectory, folder), { recursive: true });
    }

    await writeFile(join(workspaceDirectory, 'PacketTunnel', 'Helpers.swift'), '', 'utf-8');

    const original: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_Original = [
      '# Generated by hand.',
      'name: Example',
      'targets:',
      '  Example:',
      '    type: application',
      '    sources:',
      '      - path: "Sources"',
      '        excludes:',
      '          - "iOS/**"',
      '          - "**/.claude"',
      '      - path: Sources/iOS',
      '        group: Sources',
      '        destinationFilters: [iOS]',
      '      - path: "PacketTunnel"',
      '        excludes: ["Info.plist"]',
      '      - "PacketTunnel/Helpers.swift"',
      '      - "Settings.bundle"',
      '      - path: Resources',
      '        type: folder',
      '      - path: Missing',
      '    settings:',
      '      base:',
      '        PRODUCT_NAME: Example',
      '  "UI Tests":',
      '    type: bundle.ui-testing',
      '    sources:',
      '      - path: "UI Tests"',
      '  ExampleTests:',
      '    type: bundle.unit-test',
      '    sources:',
      '      - Tests # unit tests',
      '',
    ].join('\n');

    await writeFile(projectPath, original, 'utf-8');

    process.chdir(projectDirectory);

    await CliRecipeXcodegenExcludeAgentFolders.run({
      dryRun: true,
    });

    const dryRunOutput: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_DryRunOutput = await readFile(projectPath, 'utf-8');

    strictEqual(dryRunOutput, original);

    await CliRecipeXcodegenExcludeAgentFolders.run({
      replaceFile: true,
    });

    strictEqual(process.exitCode, undefined);

    const output: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_Output = await readFile(projectPath, 'utf-8');
    const expected: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_Expected = [
      '# Generated by hand.',
      'name: Example',
      'targets:',
      '  Example:',
      '    type: application',
      '    sources:',
      '      - path: "Sources"',
      '        excludes:',
      '          - "iOS/**"',
      '          - "**/.claude"',
      '          - "**/.aider*"',
      '          - "**/.amazonq"',
      '          - "**/.antigravity"',
      '          - "**/.cline"',
      '          - "**/.codex"',
      '          - "**/.codex-artifacts"',
      '          - "**/.continue"',
      '          - "**/.cursor"',
      '          - "**/.gemini"',
      '          - "**/.graphifyignore"',
      '          - "**/.junie"',
      '          - "**/.kilocode"',
      '          - "**/.opencode"',
      '          - "**/.playwright-mcp"',
      '          - "**/.roo"',
      '          - "**/.windsurf"',
      '          - "**/graphify-out"',
      '      - path: Sources/iOS',
      '        group: Sources',
      '        destinationFilters: [iOS]',
      '        excludes:',
      '          - "**/.aider*"',
      '          - "**/.amazonq"',
      '          - "**/.antigravity"',
      '          - "**/.claude"',
      '          - "**/.cline"',
      '          - "**/.codex"',
      '          - "**/.codex-artifacts"',
      '          - "**/.continue"',
      '          - "**/.cursor"',
      '          - "**/.gemini"',
      '          - "**/.graphifyignore"',
      '          - "**/.junie"',
      '          - "**/.kilocode"',
      '          - "**/.opencode"',
      '          - "**/.playwright-mcp"',
      '          - "**/.roo"',
      '          - "**/.windsurf"',
      '          - "**/graphify-out"',
      '      - path: "PacketTunnel"',
      '        excludes: ["Info.plist", "**/.aider*", "**/.amazonq", "**/.antigravity", "**/.claude", "**/.cline", "**/.codex", "**/.codex-artifacts", "**/.continue", "**/.cursor", "**/.gemini", "**/.graphifyignore", "**/.junie", "**/.kilocode", "**/.opencode", "**/.playwright-mcp", "**/.roo", "**/.windsurf", "**/graphify-out"]',
      '      - "PacketTunnel/Helpers.swift"',
      '      - "Settings.bundle"',
      '      - path: Resources',
      '        type: folder',
      '      - path: Missing',
      '    settings:',
      '      base:',
      '        PRODUCT_NAME: Example',
      '  "UI Tests":',
      '    type: bundle.ui-testing',
      '    sources:',
      '      - path: "UI Tests"',
      '        excludes:',
      '          - "**/.aider*"',
      '          - "**/.amazonq"',
      '          - "**/.antigravity"',
      '          - "**/.claude"',
      '          - "**/.cline"',
      '          - "**/.codex"',
      '          - "**/.codex-artifacts"',
      '          - "**/.continue"',
      '          - "**/.cursor"',
      '          - "**/.gemini"',
      '          - "**/.graphifyignore"',
      '          - "**/.junie"',
      '          - "**/.kilocode"',
      '          - "**/.opencode"',
      '          - "**/.playwright-mcp"',
      '          - "**/.roo"',
      '          - "**/.windsurf"',
      '          - "**/graphify-out"',
      '  ExampleTests:',
      '    type: bundle.unit-test',
      '    sources:',
      '      - path: Tests # unit tests',
      '        excludes:',
      '          - "**/.aider*"',
      '          - "**/.amazonq"',
      '          - "**/.antigravity"',
      '          - "**/.claude"',
      '          - "**/.cline"',
      '          - "**/.codex"',
      '          - "**/.codex-artifacts"',
      '          - "**/.continue"',
      '          - "**/.cursor"',
      '          - "**/.gemini"',
      '          - "**/.graphifyignore"',
      '          - "**/.junie"',
      '          - "**/.kilocode"',
      '          - "**/.opencode"',
      '          - "**/.playwright-mcp"',
      '          - "**/.roo"',
      '          - "**/.windsurf"',
      '          - "**/graphify-out"',
      '',
    ].join('\n');

    strictEqual(output, expected);

    // A second run finds nothing missing and leaves the file as it is.
    await CliRecipeXcodegenExcludeAgentFolders.run({
      replaceFile: true,
    });

    const rerun: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_AddsTheAgentExcludesToEverySourceFolderAndKeepsTheRestOfTheFile_Rerun = await readFile(projectPath, 'utf-8');

    strictEqual(rerun, expected);

    return;
  });

  it('leaves project.yml untouched when the recipe is disabled', async () => {
    const projectDirectory: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_LeavesProjectYmlUntouchedWhenTheRecipeIsDisabled_ProjectDirectory = join(sandboxRoot, 'disabled');
    const workspaceDirectory: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_LeavesProjectYmlUntouchedWhenTheRecipeIsDisabled_WorkspaceDirectory = join(projectDirectory, 'apps', 'apple');
    const original: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_LeavesProjectYmlUntouchedWhenTheRecipeIsDisabled_Original = [
      'name: Example',
      'targets:',
      '  Example:',
      '    type: application',
      '    sources:',
      '      - Sources',
      '',
    ].join('\n');

    await writeProject(projectDirectory, false);
    await mkdir(join(workspaceDirectory, 'Sources'), { recursive: true });
    await writeFile(join(workspaceDirectory, 'project.yml'), original, 'utf-8');

    process.chdir(projectDirectory);

    await CliRecipeXcodegenExcludeAgentFolders.run({
      replaceFile: true,
    });

    const output: Tests_Cli_Recipe_Xcodegen_ExcludeAgentFolders_CliRecipeXcodegenExcludeAgentFoldersRun_LeavesProjectYmlUntouchedWhenTheRecipeIsDisabled_Output = await readFile(join(workspaceDirectory, 'project.yml'), 'utf-8');

    strictEqual(output, original);

    return;
  });

  return;
});
