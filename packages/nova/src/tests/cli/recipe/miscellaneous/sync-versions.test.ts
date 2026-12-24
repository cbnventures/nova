import { ok, strictEqual } from 'node:assert/strict';
import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  realpath,
  rm,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterAll,
  afterEach,
  beforeEach,
  describe,
  it,
  vi,
} from 'vitest';

import { Runner as CliRecipeMiscellaneousSyncVersions } from '../../../../cli/recipe/miscellaneous/sync-versions.js';
import * as toolkit from '../../../../toolkit/index.js';

import type {
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_BackupNames,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_BlockScalarXcodeGenContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_CargoLock,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_CargoManifest,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_CommentedGradleContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_ConditionalPbxprojContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_FlavoredGradleContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_FlowMapXcodeGenContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_GradleContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_InlineGradleContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_MatchingGradleContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_MatchingPbxprojContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_MatchingXcodeGenContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_MixedGradleContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_OriginalCwd,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_PbxprojContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_PinnedCargoManifest,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_QuotedPbxprojContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_CalverMonth,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_CalverYear,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_CurrentDate,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_FutureVersion,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_PackageVersion,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_TestBuildVersion,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_CustomizedLoggerMock,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_InfoMessages,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_LoggerCustomizeReturn,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_IsEnabled,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_PackageVersion,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_Policy,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_ProjectDirectory,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_Returns,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_VersionStrategy,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_SandboxRoot,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_ShellScriptPbxprojContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_TemporaryPrefix,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_TestBuildGradleContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_TestBuildXcodeGenContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_VariablePbxprojContent,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory,
  Tests_Cli_Recipe_Miscellaneous_SyncVersions_XcodeGenContent,
} from '../../../../types/tests/cli/recipe/miscellaneous/sync-versions.test.d.ts';

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run.
 *
 * @since 0.60.0
 */
describe('run', async () => {
  const originalCwd: Tests_Cli_Recipe_Miscellaneous_SyncVersions_OriginalCwd = process.cwd();
  const temporaryPrefix: Tests_Cli_Recipe_Miscellaneous_SyncVersions_TemporaryPrefix = join(tmpdir(), 'nova-sync-versions-');
  const sandboxRoot: Tests_Cli_Recipe_Miscellaneous_SyncVersions_SandboxRoot = await realpath(await mkdtemp(temporaryPrefix));
  const gradleContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_GradleContent = [
    'android {',
    '    defaultConfig {',
    '        versionCode = 7',
    '        versionName = "1.0.0" // Kept in step by Nova.',
    '    }',
    '}',
    '',
  ].join('\n');
  const xcodeGenContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_XcodeGenContent = [
    'settings:',
    '  base:',
    '    MARKETING_VERSION: "1.0.0"',
    '    CURRENT_PROJECT_VERSION: 7',
    '',
  ].join('\n');
  const pbxprojContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_PbxprojContent = [
    '\t\tA1 /* Debug */ = {',
    '\t\t\tCURRENT_PROJECT_VERSION = 3;',
    '\t\t\tMARKETING_VERSION = 1.0.0;',
    '\t\t};',
    '\t\tA2 /* Release */ = {',
    '\t\t\tCURRENT_PROJECT_VERSION = 3;',
    '\t\t\tMARKETING_VERSION = 1.0.0;',
    '\t\t};',
    '',
  ].join('\n');
  const cargoManifest: Tests_Cli_Recipe_Miscellaneous_SyncVersions_CargoManifest = [
    '[package]',
    'name = "example-app"',
    'version = "1.0.0"',
    '',
  ].join('\n');
  const cargoLock: Tests_Cli_Recipe_Miscellaneous_SyncVersions_CargoLock = [
    'version = 4',
    '',
    '[[package]]',
    'name = "example-app"',
    'version = "1.0.0"',
    '',
  ].join('\n');

  /**
   * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Write Project.
   *
   * Writes a project with one workspace at package.json version "2.0.0" (or the given
   * version), the version strategy, and the recipe toggle, then returns the workspace
   * directory for version files.
   *
   * @param {Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_ProjectDirectory} projectDirectory - Project directory.
   * @param {Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_Policy}           policy           - Policy.
   * @param {Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_IsEnabled}        isEnabled        - Is enabled.
   * @param {Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_VersionStrategy}  versionStrategy  - Version strategy.
   * @param {Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_PackageVersion}   packageVersion   - Package version.
   *
   * @returns {Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_Returns}
   *
   * @since 0.60.0
   */
  async function writeProject(projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_ProjectDirectory, policy: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_Policy, isEnabled: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_IsEnabled, versionStrategy: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_VersionStrategy = 'semver', packageVersion: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_PackageVersion = '2.0.0'): Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_Returns {
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = join(projectDirectory, 'apps', 'mobile');

    await mkdir(workspaceDirectory, { recursive: true });

    await Promise.all([
      writeFile(join(projectDirectory, 'package.json'), `${JSON.stringify({ name: 'example' }, null, 2)}\n`, 'utf-8'),
      writeFile(join(projectDirectory, 'nova.config.json'), `${JSON.stringify({
        project: {
          name: {
            slug: 'example',
          },
        },
        settings: {
          versionStrategy,
        },
        workspaces: {
          './apps/mobile': {
            name: 'example-package-mobile',
            role: 'package',
            policy,
          },
        },
        recipes: {
          miscellaneous: {
            'sync-versions': {
              enabled: isEnabled,
            },
          },
        },
      }, null, 2)}\n`, 'utf-8'),
      writeFile(join(workspaceDirectory, 'package.json'), `${JSON.stringify({
        name: 'example-package-mobile',
        version: (policy === 'freezable') ? '0.0.0' : packageVersion,
      }, null, 2)}\n`, 'utf-8'),
    ]);

    return workspaceDirectory;
  }

  beforeEach(() => {
    process.exitCode = undefined;

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  afterAll(async () => {
    process.chdir(originalCwd);
    process.exitCode = undefined;

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('skips every file when the recipe is disabled', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'disabled');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', false);

    await mkdir(join(workspaceDirectory, 'app'), { recursive: true });
    await writeFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), gradleContent, 'utf-8');

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8'), gradleContent);

    return;
  });

  it('aligns Cargo, Android, and XcodeGen versions without touching build numbers', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'aligned');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);

    await mkdir(join(workspaceDirectory, 'app'), { recursive: true });

    await Promise.all([
      writeFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), gradleContent, 'utf-8'),
      writeFile(join(workspaceDirectory, 'project.yml'), xcodeGenContent, 'utf-8'),
      writeFile(join(workspaceDirectory, 'Cargo.toml'), cargoManifest, 'utf-8'),
      writeFile(join(workspaceDirectory, 'Cargo.lock'), cargoLock, 'utf-8'),
    ]);

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8'), gradleContent.replace('"1.0.0"', '"2.0.0"'));
    strictEqual(await readFile(join(workspaceDirectory, 'project.yml'), 'utf-8'), xcodeGenContent.replace('"1.0.0"', '"2.0.0"'));
    strictEqual(await readFile(join(workspaceDirectory, 'Cargo.toml'), 'utf-8'), cargoManifest.replace('"1.0.0"', '"2.0.0"'));
    strictEqual(await readFile(join(workspaceDirectory, 'Cargo.lock'), 'utf-8'), cargoLock.replace('"1.0.0"', '"2.0.0"'));
    strictEqual(process.exitCode, undefined);

    return;
  });

  it('aligns every MARKETING_VERSION in a checked-in Xcode project', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'pbxproj');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);

    await mkdir(join(workspaceDirectory, 'Example.xcodeproj'), { recursive: true });
    await writeFile(join(workspaceDirectory, 'Example.xcodeproj', 'project.pbxproj'), pbxprojContent, 'utf-8');

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'Example.xcodeproj', 'project.pbxproj'), 'utf-8'), pbxprojContent.replaceAll('MARKETING_VERSION = 1.0.0;', 'MARKETING_VERSION = 2.0.0;'));

    return;
  });

  it('leaves Android and XcodeGen versions that already match package.json unchanged', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'matching');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);
    const matchingGradleContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_MatchingGradleContent = gradleContent.replace('"1.0.0"', '"2.0.0"');
    const matchingXcodeGenContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_MatchingXcodeGenContent = xcodeGenContent.replace('"1.0.0"', '"2.0.0"');

    await mkdir(join(workspaceDirectory, 'app'), { recursive: true });

    await Promise.all([
      writeFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), matchingGradleContent, 'utf-8'),
      writeFile(join(workspaceDirectory, 'project.yml'), matchingXcodeGenContent, 'utf-8'),
    ]);

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({});

    strictEqual(await readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8'), matchingGradleContent);
    strictEqual(await readFile(join(workspaceDirectory, 'project.yml'), 'utf-8'), matchingXcodeGenContent);
    strictEqual((await readdir(workspaceDirectory)).some((entryName) => entryName.includes('.nova-backup')), false);
    strictEqual(process.exitCode, undefined);

    return;
  });

  it('keeps Android and XcodeGen test build versions that are ahead of package.json', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'test-build');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);
    const testBuildGradleContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_TestBuildGradleContent = gradleContent.replace('"1.0.0"', '"2.1.0"');
    const testBuildXcodeGenContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_TestBuildXcodeGenContent = xcodeGenContent.replace('"1.0.0"', '"2.1.0"');

    await mkdir(join(workspaceDirectory, 'app'), { recursive: true });

    await Promise.all([
      writeFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), testBuildGradleContent, 'utf-8'),
      writeFile(join(workspaceDirectory, 'project.yml'), testBuildXcodeGenContent, 'utf-8'),
    ]);

    const customizedLoggerMock: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_CustomizedLoggerMock = {
      debug: vi.fn(),
      dev: vi.fn(),
      info: vi.fn(),
      warn: vi.fn(),
      error: vi.fn(),
    };

    vi.spyOn(toolkit['Logger'], 'customize').mockReturnValue(customizedLoggerMock as Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_LoggerCustomizeReturn);

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({});

    const infoMessages: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_InfoMessages = customizedLoggerMock['info']['mock']['calls'].map((call) => String(call[0]));
    const backupNames: Tests_Cli_Recipe_Miscellaneous_SyncVersions_BackupNames = [
      ...await readdir(join(workspaceDirectory, 'app')),
      ...await readdir(workspaceDirectory),
    ].filter((entryName) => entryName.includes('.nova-backup'));

    strictEqual(await readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8'), testBuildGradleContent);
    strictEqual(await readFile(join(workspaceDirectory, 'project.yml'), 'utf-8'), testBuildXcodeGenContent);
    strictEqual(backupNames.length, 0);
    ok(infoMessages.includes('Skipping "apps/mobile". The Android versionName keeps test build version "2.1.0" ahead of package.json version "2.0.0".'), 'Expected an info line for the Android test build');
    ok(infoMessages.includes('Skipping "apps/mobile". The Apple MARKETING_VERSION keeps test build version "2.1.0" ahead of package.json version "2.0.0".'), 'Expected an info line for the Apple test build');
    ok(infoMessages.includes('sync-versions summary: 0 updated, 0 already up to date, 2 skipped.'), 'Expected both platforms in the skipped count');
    strictEqual(customizedLoggerMock['warn']['mock']['calls'].length, 0);
    strictEqual(process.exitCode, undefined);

    return;
  });

  it('rewrites Android and XcodeGen versions that are ahead of package.json but are not test build versions', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'invalid-test-build');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);

    await mkdir(join(workspaceDirectory, 'app'), { recursive: true });

    await Promise.all([
      writeFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), gradleContent.replace('"1.0.0"', '"2.1"'), 'utf-8'),
      writeFile(join(workspaceDirectory, 'project.yml'), xcodeGenContent.replace('"1.0.0"', '"2.1"'), 'utf-8'),
    ]);

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8'), gradleContent.replace('"1.0.0"', '"2.0.0"'));
    strictEqual(await readFile(join(workspaceDirectory, 'project.yml'), 'utf-8'), xcodeGenContent.replace('"1.0.0"', '"2.0.0"'));

    return;
  });

  it('rewrites Xcode projects that mix a test build version with the package.json version', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'mixed-test-build');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);
    const matchingPbxprojContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_MatchingPbxprojContent = pbxprojContent.replaceAll('MARKETING_VERSION = 1.0.0;', 'MARKETING_VERSION = 2.0.0;');

    await Promise.all([
      mkdir(join(workspaceDirectory, 'Alpha.xcodeproj'), { recursive: true }),
      mkdir(join(workspaceDirectory, 'Beta.xcodeproj'), { recursive: true }),
    ]);

    await Promise.all([
      writeFile(join(workspaceDirectory, 'Alpha.xcodeproj', 'project.pbxproj'), pbxprojContent.replaceAll('MARKETING_VERSION = 1.0.0;', 'MARKETING_VERSION = 2.1.0;'), 'utf-8'),
      writeFile(join(workspaceDirectory, 'Beta.xcodeproj', 'project.pbxproj'), matchingPbxprojContent, 'utf-8'),
    ]);

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'Alpha.xcodeproj', 'project.pbxproj'), 'utf-8'), matchingPbxprojContent);
    strictEqual(await readFile(join(workspaceDirectory, 'Beta.xcodeproj', 'project.pbxproj'), 'utf-8'), matchingPbxprojContent);

    return;
  });

  it('keeps a CalVer test build version and rewrites a CalVer version from a future period', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'calver');
    const currentDate: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_CurrentDate = new Date();
    const calverYear: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_CalverYear = currentDate.getUTCFullYear();
    const calverMonth: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_CalverMonth = currentDate.getUTCMonth() + 1;
    const packageVersion: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_PackageVersion = `${calverYear}.${calverMonth}.0`;
    const testBuildVersion: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_TestBuildVersion = `${calverYear}.${calverMonth}.1`;
    const futureVersion: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_FutureVersion = `${calverYear + 1}.1.0`;
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true, 'calver', packageVersion);
    const testBuildGradleContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_TestBuildGradleContent = gradleContent.replace('"1.0.0"', `"${testBuildVersion}"`);

    await mkdir(join(workspaceDirectory, 'app'), { recursive: true });

    await Promise.all([
      writeFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), testBuildGradleContent, 'utf-8'),
      writeFile(join(workspaceDirectory, 'project.yml'), xcodeGenContent.replace('"1.0.0"', `"${futureVersion}"`), 'utf-8'),
    ]);

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8'), testBuildGradleContent);
    strictEqual(await readFile(join(workspaceDirectory, 'project.yml'), 'utf-8'), xcodeGenContent.replace('"1.0.0"', `"${packageVersion}"`));
    strictEqual(process.exitCode, undefined);

    return;
  });

  it('refuses versions it cannot align safely and leaves those files unchanged', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'refused');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);
    const mixedGradleContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_MixedGradleContent = [
      'android {',
      '    productFlavors {',
      '        create("free") {',
      '            versionCode = 7',
      '            versionName = "1.0.0"',
      '        }',
      '        create("paid") {',
      '            versionCode = 7',
      '            versionName = "1.1.0"',
      '        }',
      '    }',
      '}',
      '',
    ].join('\n');
    const variablePbxprojContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_VariablePbxprojContent = [
      '\t\t\tCURRENT_PROJECT_VERSION = 3;',
      '\t\t\tMARKETING_VERSION = "$(APP_VERSION)";',
      '',
    ].join('\n');
    const pinnedCargoManifest: Tests_Cli_Recipe_Miscellaneous_SyncVersions_PinnedCargoManifest = [
      cargoManifest,
      '[dependencies]',
      'helper = { path = "helper", version = "1.0.0" }',
      '',
    ].join('\n');

    await Promise.all([
      mkdir(join(workspaceDirectory, 'app'), { recursive: true }),
      mkdir(join(workspaceDirectory, 'Example.xcodeproj'), { recursive: true }),
    ]);
    await Promise.all([
      writeFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), mixedGradleContent, 'utf-8'),
      writeFile(join(workspaceDirectory, 'Example.xcodeproj', 'project.pbxproj'), variablePbxprojContent, 'utf-8'),
      writeFile(join(workspaceDirectory, 'Cargo.toml'), pinnedCargoManifest, 'utf-8'),
    ]);

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8'), mixedGradleContent);
    strictEqual(await readFile(join(workspaceDirectory, 'Example.xcodeproj', 'project.pbxproj'), 'utf-8'), variablePbxprojContent);
    strictEqual(await readFile(join(workspaceDirectory, 'Cargo.toml'), 'utf-8'), pinnedCargoManifest);

    return;
  });

  it('refuses a flavor version name set from an expression', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'flavored-dynamic');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);
    const flavoredGradleContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_FlavoredGradleContent = [
      'android {',
      '    defaultConfig {',
      '        versionCode = 7',
      '        versionName = "1.0.0"',
      '    }',
      '    productFlavors {',
      '        create("free") {',
      '            versionName = freeVersion',
      '        }',
      '    }',
      '}',
      '',
    ].join('\n');

    await mkdir(join(workspaceDirectory, 'app'), { recursive: true });
    await writeFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), flavoredGradleContent, 'utf-8');

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8'), flavoredGradleContent);

    return;
  });

  it('refuses a one line version name override', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'inline-override');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);
    const inlineGradleContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_InlineGradleContent = [
      'android {',
      '    defaultConfig {',
      '        versionCode = 7',
      '        versionName = "1.0.0"',
      '    }',
      '    buildTypes {',
      '        getByName("debug") { versionName = "1.0.0" }',
      '    }',
      '}',
      '',
    ].join('\n');

    await mkdir(join(workspaceDirectory, 'app'), { recursive: true });
    await writeFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), inlineGradleContent, 'utf-8');

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8'), inlineGradleContent);

    return;
  });

  it('refuses a flow map release override in the project spec', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'flow-map');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);
    const flowMapXcodeGenContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_FlowMapXcodeGenContent = [
      'settings:',
      '  base:',
      '    MARKETING_VERSION: "1.0.0"',
      '    CURRENT_PROJECT_VERSION: 7',
      '  configs: { Release: { MARKETING_VERSION: "1.0.0" } }',
      '',
    ].join('\n');

    await writeFile(join(workspaceDirectory, 'project.yml'), flowMapXcodeGenContent, 'utf-8');

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'project.yml'), 'utf-8'), flowMapXcodeGenContent);

    return;
  });

  it('ignores version names inside block comments', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'block-comment');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);
    const commentedGradleContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_CommentedGradleContent = [
      'android {',
      '    defaultConfig {',
      '        versionCode = 7',
      '        versionName = "1.0.0"',
      '    }',
      '    /*',
      '    productFlavors {',
      '        create("free") {',
      '            versionName = "0.9.0"',
      '        }',
      '    }',
      '    */',
      '}',
      '',
    ].join('\n');

    await mkdir(join(workspaceDirectory, 'app'), { recursive: true });
    await writeFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), commentedGradleContent, 'utf-8');

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8'), commentedGradleContent.replace('"1.0.0"', '"2.0.0"'));

    return;
  });

  it('keeps the quotes on a quoted Xcode project version', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'quoted-pbxproj');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);
    const quotedPbxprojContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_QuotedPbxprojContent = [
      '\t\t\tCURRENT_PROJECT_VERSION = 3;',
      '\t\t\tMARKETING_VERSION = "1.0.0";',
      '\t\t\tPRODUCT_NAME = "$(TARGET_NAME) $(MARKETING_VERSION)";',
      '',
    ].join('\n');

    await mkdir(join(workspaceDirectory, 'Example.xcodeproj'), { recursive: true });
    await writeFile(join(workspaceDirectory, 'Example.xcodeproj', 'project.pbxproj'), quotedPbxprojContent, 'utf-8');

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'Example.xcodeproj', 'project.pbxproj'), 'utf-8'), quotedPbxprojContent.replace('"1.0.0"', '"2.0.0"'));

    return;
  });

  it('ignores setting text inside a project spec block scalar', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'block-scalar');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);
    const blockScalarXcodeGenContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_BlockScalarXcodeGenContent = [
      'settings:',
      '  base:',
      '    MARKETING_VERSION: "1.0.0"',
      '    CURRENT_PROJECT_VERSION: 7',
      'targets:',
      '  Example:',
      '    preBuildScripts:',
      '      - script: |',
      '          echo "stamp"',
      '          MARKETING_VERSION: 1.0.0',
      '        name: Stamp',
      '      - script: >-',
      '          MARKETING_VERSION: "1.0.0"',
      '        name: Fold',
      '',
    ].join('\n');

    await writeFile(join(workspaceDirectory, 'project.yml'), blockScalarXcodeGenContent, 'utf-8');

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'project.yml'), 'utf-8'), blockScalarXcodeGenContent.replace('"1.0.0"', '"2.0.0"'));

    return;
  });

  it('ignores setting text inside an Xcode project string', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'shell-script');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);
    const shellScriptPbxprojContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ShellScriptPbxprojContent = [
      '\t\tA1 /* Release */ = {',
      '\t\t\tCURRENT_PROJECT_VERSION = 3;',
      '\t\t\tMARKETING_VERSION = 1.0.0;',
      '\t\t};',
      '\t\tB1 /* ShellScript */ = {',
      '\t\t\tshellScript = "echo \\"MARKETING_VERSION = 1.0.0;\\"; echo MARKETING_VERSION = 1.0.0;";',
      '\t\t};',
      '',
    ].join('\n');

    await mkdir(join(workspaceDirectory, 'Example.xcodeproj'), { recursive: true });
    await writeFile(join(workspaceDirectory, 'Example.xcodeproj', 'project.pbxproj'), shellScriptPbxprojContent, 'utf-8');

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'Example.xcodeproj', 'project.pbxproj'), 'utf-8'), shellScriptPbxprojContent.replace('MARKETING_VERSION = 1.0.0;', 'MARKETING_VERSION = 2.0.0;'));

    return;
  });

  it('refuses a conditional Xcode project version key', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'conditional-key');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);
    const conditionalPbxprojContent: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ConditionalPbxprojContent = [
      '\t\t\tCURRENT_PROJECT_VERSION = 3;',
      '\t\t\tMARKETING_VERSION = 1.0.0;',
      '\t\t\t"MARKETING_VERSION[sdk=iphoneos*]" = 1.0.0;',
      '',
    ].join('\n');

    await mkdir(join(workspaceDirectory, 'Example.xcodeproj'), { recursive: true });
    await writeFile(join(workspaceDirectory, 'Example.xcodeproj', 'project.pbxproj'), conditionalPbxprojContent, 'utf-8');

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'Example.xcodeproj', 'project.pbxproj'), 'utf-8'), conditionalPbxprojContent);

    return;
  });

  it('previews changes in a dry run without writing', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'dry-run');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);

    await mkdir(join(workspaceDirectory, 'app'), { recursive: true });

    await Promise.all([
      writeFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), gradleContent, 'utf-8'),
      writeFile(join(workspaceDirectory, 'project.yml'), xcodeGenContent, 'utf-8'),
      writeFile(join(workspaceDirectory, 'Cargo.toml'), cargoManifest, 'utf-8'),
    ]);

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ dryRun: true });

    strictEqual(await readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8'), gradleContent);
    strictEqual(await readFile(join(workspaceDirectory, 'project.yml'), 'utf-8'), xcodeGenContent);
    strictEqual(await readFile(join(workspaceDirectory, 'Cargo.toml'), 'utf-8'), cargoManifest);
    strictEqual((await readdir(workspaceDirectory)).some((entryName) => entryName.includes('.nova-backup')), false);

    return;
  });

  it('keeps a backup of each rewritten file unless replace file is set', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'backups');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'trackable', true);

    await mkdir(join(workspaceDirectory, 'app'), { recursive: true });

    await Promise.all([
      writeFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), gradleContent, 'utf-8'),
      writeFile(join(workspaceDirectory, 'Cargo.toml'), cargoManifest, 'utf-8'),
    ]);

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({});

    const backupNames: Tests_Cli_Recipe_Miscellaneous_SyncVersions_BackupNames = [
      ...await readdir(join(workspaceDirectory, 'app')),
      ...await readdir(workspaceDirectory),
    ].filter((entryName) => entryName.includes('.nova-backup'));

    strictEqual(backupNames.length, 2);
    strictEqual(await readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8'), gradleContent.replace('"1.0.0"', '"2.0.0"'));
    strictEqual(await readFile(join(workspaceDirectory, 'Cargo.toml'), 'utf-8'), cargoManifest.replace('"1.0.0"', '"2.0.0"'));

    return;
  });

  it('skips freezable workspaces', async () => {
    const projectDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = join(sandboxRoot, 'freezable');
    const workspaceDirectory: Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = await writeProject(projectDirectory, 'freezable', true);

    await mkdir(join(workspaceDirectory, 'app'), { recursive: true });

    await Promise.all([
      writeFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), gradleContent, 'utf-8'),
      writeFile(join(workspaceDirectory, 'Cargo.toml'), cargoManifest, 'utf-8'),
    ]);

    process.chdir(projectDirectory);

    await CliRecipeMiscellaneousSyncVersions.run({ replaceFile: true });

    strictEqual(await readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8'), gradleContent);
    strictEqual(await readFile(join(workspaceDirectory, 'Cargo.toml'), 'utf-8'), cargoManifest);

    return;
  });

  return;
});
