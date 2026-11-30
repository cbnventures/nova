import { strictEqual } from 'node:assert/strict';
import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterAll, describe, it } from 'vitest';

import { Runner as CliUtilityChangelog } from '../../../cli/utility/changelog.js';
import { LIB_REGEX_PATTERN_ANSI } from '../../../lib/regex.js';

import type {
  Tests_Cli_Utility_ChangelogLockStep_AfterEntries,
  Tests_Cli_Utility_ChangelogLockStep_AndroidChangelog,
  Tests_Cli_Utility_ChangelogLockStep_AndroidGradle,
  Tests_Cli_Utility_ChangelogLockStep_AndroidPackage,
  Tests_Cli_Utility_ChangelogLockStep_AppleChangelog,
  Tests_Cli_Utility_ChangelogLockStep_ApplePackage,
  Tests_Cli_Utility_ChangelogLockStep_AppleProject,
  Tests_Cli_Utility_ChangelogLockStep_BeforeAndroidChangelog,
  Tests_Cli_Utility_ChangelogLockStep_BeforeAndroidGradle,
  Tests_Cli_Utility_ChangelogLockStep_BeforeAppleChangelog,
  Tests_Cli_Utility_ChangelogLockStep_BeforeAppleProject,
  Tests_Cli_Utility_ChangelogLockStep_CapturedOutput,
  Tests_Cli_Utility_ChangelogLockStep_CoreChangelog,
  Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AndroidBuild,
  Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AndroidDirectory,
  Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AppleBuild,
  Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AppleDirectory,
  Tests_Cli_Utility_ChangelogLockStep_CreateFixture_ChangelogDirectory,
  Tests_Cli_Utility_ChangelogLockStep_CreateFixture_CoreDirectory,
  Tests_Cli_Utility_ChangelogLockStep_CreateFixture_FixtureName,
  Tests_Cli_Utility_ChangelogLockStep_CreateFixture_IncludeAndroid,
  Tests_Cli_Utility_ChangelogLockStep_CreateFixture_LockStepVersioning,
  Tests_Cli_Utility_ChangelogLockStep_CreateFixture_ProjectDirectory,
  Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Returns,
  Tests_Cli_Utility_ChangelogLockStep_CreateFixture_SandboxRoot,
  Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Workspaces,
  Tests_Cli_Utility_ChangelogLockStep_Fixture,
  Tests_Cli_Utility_ChangelogLockStep_OriginalCwd,
  Tests_Cli_Utility_ChangelogLockStep_OriginalStdoutWrite,
  Tests_Cli_Utility_ChangelogLockStep_PlainOutput,
  Tests_Cli_Utility_ChangelogLockStep_SandboxPrefix,
  Tests_Cli_Utility_ChangelogLockStep_SandboxRoot,
  Tests_Cli_Utility_ChangelogLockStep_WriteEntries_Bump,
  Tests_Cli_Utility_ChangelogLockStep_WriteEntries_ChangelogDirectory,
  Tests_Cli_Utility_ChangelogLockStep_WriteEntries_Count,
  Tests_Cli_Utility_ChangelogLockStep_WriteEntries_EntryPaths,
  Tests_Cli_Utility_ChangelogLockStep_WriteEntries_PackageName,
  Tests_Cli_Utility_ChangelogLockStep_WriteEntries_Returns,
} from '../../../types/tests/cli/utility/changelog-lock-step.test.d.ts';

/**
 * Tests - CLI - Utility - Changelog Lock Step - Create Fixture.
 *
 * Creates one isolated project with Android, Apple, and package workspaces at 2.1.1.
 * Lock-step build tests reuse it so each scenario starts from known build numbers.
 *
 * @param {Tests_Cli_Utility_ChangelogLockStep_CreateFixture_SandboxRoot}        sandboxRoot        - Sandbox root.
 * @param {Tests_Cli_Utility_ChangelogLockStep_CreateFixture_FixtureName}        fixtureName        - Fixture name.
 * @param {Tests_Cli_Utility_ChangelogLockStep_CreateFixture_LockStepVersioning} lockStepVersioning - Lock step versioning.
 * @param {Tests_Cli_Utility_ChangelogLockStep_CreateFixture_IncludeAndroid}     includeAndroid     - Include android.
 * @param {Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AndroidBuild}       androidBuild       - Android build.
 * @param {Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AppleBuild}         appleBuild         - Apple build.
 *
 * @returns {Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Returns}
 *
 * @since 0.55.0
 */
async function createFixture(
  sandboxRoot: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_SandboxRoot,
  fixtureName: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_FixtureName,
  lockStepVersioning: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_LockStepVersioning,
  includeAndroid: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_IncludeAndroid,
  androidBuild: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AndroidBuild,
  appleBuild: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AppleBuild,
): Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Returns {
  const projectDirectory: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_ProjectDirectory = join(sandboxRoot, fixtureName);
  const changelogDirectory: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_ChangelogDirectory = join(projectDirectory, '.changelog');
  const androidDirectory: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AndroidDirectory = join(projectDirectory, 'apps', 'android');
  const appleDirectory: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AppleDirectory = join(projectDirectory, 'apps', 'apple');
  const coreDirectory: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_CoreDirectory = join(projectDirectory, 'packages', 'core');
  const workspaces: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Workspaces = {
    './apps/apple': {
      name: 'example-app-apple',
      role: 'app',
      policy: 'trackable',
    },
    './packages/core': {
      name: '@example/core',
      role: 'package',
      policy: 'distributable',
    },
  };

  if (includeAndroid === true) {
    Reflect.set(workspaces, './apps/android', {
      name: 'example-app-android',
      role: 'app',
      policy: 'trackable',
    });
  }

  await Promise.all([
    mkdir(changelogDirectory, { recursive: true }),
    mkdir(join(androidDirectory, 'app'), { recursive: true }),
    mkdir(appleDirectory, { recursive: true }),
    mkdir(coreDirectory, { recursive: true }),
  ]);

  await Promise.all([
    writeFile(join(projectDirectory, 'package.json'), `${JSON.stringify({ name: 'example-project' }, null, 2)}\n`, 'utf-8'),
    writeFile(join(projectDirectory, 'nova.config.json'), `${JSON.stringify({
      project: {
        name: {
          slug: 'example',
        },
      },
      workspaces,
      settings: {
        lockStepVersioning,
        versionStrategy: 'semver',
      },
    }, null, 2)}\n`, 'utf-8'),
    writeFile(join(androidDirectory, 'package.json'), `${JSON.stringify({
      name: 'example-app-android',
      version: '2.1.1',
    }, null, 2)}\n`, 'utf-8'),
    writeFile(join(androidDirectory, 'app', 'build.gradle.kts'), [
      'android {',
      '  defaultConfig {',
      `    versionCode = ${androidBuild}`,
      '    versionName = "2.1.1"',
      '  }',
      '}',
      '',
    ].join('\n'), 'utf-8'),
    writeFile(join(androidDirectory, 'CHANGELOG.md'), [
      '# example-app-android',
      '',
      `## 2.1.1 (${androidBuild}) - 2026-11-01`,
      '',
      '### FIXED',
      '',
      '- The Android sign-in screen opens again.',
      '',
    ].join('\n'), 'utf-8'),
    writeFile(join(appleDirectory, 'package.json'), `${JSON.stringify({
      name: 'example-app-apple',
      version: '2.1.1',
    }, null, 2)}\n`, 'utf-8'),
    writeFile(join(appleDirectory, 'project.yml'), [
      'settings:',
      '  base:',
      '    MARKETING_VERSION: "2.1.1"',
      `    CURRENT_PROJECT_VERSION: "${appleBuild}"`,
      '',
    ].join('\n'), 'utf-8'),
    writeFile(join(appleDirectory, 'CHANGELOG.md'), [
      '# example-app-apple',
      '',
      `## 2.1.1 (${appleBuild}) - 2026-11-01`,
      '',
      '### FIXED',
      '',
      '- The Apple sign-in screen opens again.',
      '',
    ].join('\n'), 'utf-8'),
    writeFile(join(coreDirectory, 'package.json'), `${JSON.stringify({
      name: '@example/core',
      version: '2.1.1',
    }, null, 2)}\n`, 'utf-8'),
    writeFile(join(coreDirectory, 'CHANGELOG.md'), [
      '# @example/core',
      '',
      '## 2.1.1 - 2026-11-01',
      '',
      'No changes.',
      '',
    ].join('\n'), 'utf-8'),
  ]);

  return {
    projectDirectory,
    changelogDirectory,
    androidPackagePath: join(androidDirectory, 'package.json'),
    androidGradlePath: join(androidDirectory, 'app', 'build.gradle.kts'),
    androidChangelogPath: join(androidDirectory, 'CHANGELOG.md'),
    applePackagePath: join(appleDirectory, 'package.json'),
    appleProjectPath: join(appleDirectory, 'project.yml'),
    appleChangelogPath: join(appleDirectory, 'CHANGELOG.md'),
    coreChangelogPath: join(coreDirectory, 'CHANGELOG.md'),
  };
}

/**
 * Tests - CLI - Utility - Changelog Lock Step - Write Entries.
 *
 * Writes a numbered set of pending changelog entries for one workspace.
 * Scenarios use different counts so the largest native entry count is visible.
 *
 * @param {Tests_Cli_Utility_ChangelogLockStep_WriteEntries_ChangelogDirectory} changelogDirectory - Changelog directory.
 * @param {Tests_Cli_Utility_ChangelogLockStep_WriteEntries_PackageName}        packageName        - Package name.
 * @param {Tests_Cli_Utility_ChangelogLockStep_WriteEntries_Bump}               bump               - Bump.
 * @param {Tests_Cli_Utility_ChangelogLockStep_WriteEntries_Count}              count              - Count.
 *
 * @returns {Tests_Cli_Utility_ChangelogLockStep_WriteEntries_Returns}
 *
 * @since 0.55.0
 */
async function writeEntries(
  changelogDirectory: Tests_Cli_Utility_ChangelogLockStep_WriteEntries_ChangelogDirectory,
  packageName: Tests_Cli_Utility_ChangelogLockStep_WriteEntries_PackageName,
  bump: Tests_Cli_Utility_ChangelogLockStep_WriteEntries_Bump,
  count: Tests_Cli_Utility_ChangelogLockStep_WriteEntries_Count,
): Tests_Cli_Utility_ChangelogLockStep_WriteEntries_Returns {
  const entryPaths: Tests_Cli_Utility_ChangelogLockStep_WriteEntries_EntryPaths = [];

  for (let i = 1; i <= count; i += 1) {
    entryPaths.push(join(changelogDirectory, `${packageName.replace('/', '-').replace('@', '')}-${i}.md`));
  }

  await Promise.all(entryPaths.map((entryPath, index) => writeFile(entryPath, [
    '---',
    `package: "${packageName}"`,
    'category: fixed',
    `bump: ${bump}`,
    '---',
    '',
    `The ${packageName} change ${index + 1} ships.`,
    '',
  ].join('\n'), 'utf-8')));

  return;
}

/**
 * Tests - CLI - Utility - Changelog Lock Step - CliUtilityChangelog.run Lock-step Native Builds.
 *
 * @since 0.55.0
 */
describe('CliUtilityChangelog.run lock-step native builds', async () => {
  const originalCwd: Tests_Cli_Utility_ChangelogLockStep_OriginalCwd = process.cwd();
  const sandboxPrefix: Tests_Cli_Utility_ChangelogLockStep_SandboxPrefix = join(tmpdir(), 'nova-changelog-lock-step-');
  const sandboxRoot: Tests_Cli_Utility_ChangelogLockStep_SandboxRoot = await mkdtemp(sandboxPrefix);

  afterAll(async () => {
    process.chdir(originalCwd);

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('moves every native app to the build driven by the largest entry count', async () => {
    const fixture: Tests_Cli_Utility_ChangelogLockStep_Fixture = await createFixture(sandboxRoot, 'release-max', true, true, 1, 1);

    await writeEntries(fixture['changelogDirectory'], 'example-app-apple', 'minor', 7);
    await writeEntries(fixture['changelogDirectory'], 'example-app-android', 'patch', 5);

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      release: true,
    });

    const androidPackage: Tests_Cli_Utility_ChangelogLockStep_AndroidPackage = JSON.parse(await readFile(fixture['androidPackagePath'], 'utf-8'));
    const applePackage: Tests_Cli_Utility_ChangelogLockStep_ApplePackage = JSON.parse(await readFile(fixture['applePackagePath'], 'utf-8'));
    const androidGradle: Tests_Cli_Utility_ChangelogLockStep_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const appleProject: Tests_Cli_Utility_ChangelogLockStep_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');
    const androidChangelog: Tests_Cli_Utility_ChangelogLockStep_AndroidChangelog = await readFile(fixture['androidChangelogPath'], 'utf-8');
    const appleChangelog: Tests_Cli_Utility_ChangelogLockStep_AppleChangelog = await readFile(fixture['appleChangelogPath'], 'utf-8');
    const coreChangelog: Tests_Cli_Utility_ChangelogLockStep_CoreChangelog = await readFile(fixture['coreChangelogPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(androidPackage['version'], '2.2.0');
    strictEqual(applePackage['version'], '2.2.0');
    strictEqual(androidGradle.includes('versionCode = 8'), true);
    strictEqual(androidGradle.includes('versionName = "2.2.0"'), true);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "8"'), true);
    strictEqual(appleProject.includes('MARKETING_VERSION: "2.2.0"'), true);
    strictEqual(androidChangelog.includes('## 2.2.0 (8) - '), true);
    strictEqual(appleChangelog.includes('## 2.2.0 (8) - '), true);
    strictEqual(coreChangelog.includes('## 2.2.0 - '), true);

    return;
  });

  it('moves a native app with no entries to the shared build', async () => {
    const fixture: Tests_Cli_Utility_ChangelogLockStep_Fixture = await createFixture(sandboxRoot, 'release-no-entries', true, true, 4, 4);

    await writeEntries(fixture['changelogDirectory'], 'example-app-apple', 'patch', 3);

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      release: true,
    });

    const androidGradle: Tests_Cli_Utility_ChangelogLockStep_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const appleProject: Tests_Cli_Utility_ChangelogLockStep_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');
    const androidChangelog: Tests_Cli_Utility_ChangelogLockStep_AndroidChangelog = await readFile(fixture['androidChangelogPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(androidGradle.includes('versionCode = 7'), true);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "7"'), true);
    strictEqual(androidChangelog.includes('## 2.1.2 (7) - '), true);
    strictEqual(androidChangelog.includes('No changes.'), true);

    return;
  });

  it('moves every native app by one when only a package has entries', async () => {
    const fixture: Tests_Cli_Utility_ChangelogLockStep_Fixture = await createFixture(sandboxRoot, 'release-package-only', true, true, 2, 2);

    await writeEntries(fixture['changelogDirectory'], '@example/core', 'patch', 2);

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      release: true,
    });

    const androidGradle: Tests_Cli_Utility_ChangelogLockStep_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const appleProject: Tests_Cli_Utility_ChangelogLockStep_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(androidGradle.includes('versionCode = 3'), true);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "3"'), true);

    return;
  });

  it('shows the resulting builds in the dry-run summary without writing', async () => {
    const fixture: Tests_Cli_Utility_ChangelogLockStep_Fixture = await createFixture(sandboxRoot, 'release-dry-run', true, true, 1, 1);

    await writeEntries(fixture['changelogDirectory'], 'example-app-apple', 'minor', 7);
    await writeEntries(fixture['changelogDirectory'], 'example-app-android', 'patch', 5);

    const beforeAndroidGradle: Tests_Cli_Utility_ChangelogLockStep_BeforeAndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const beforeAppleProject: Tests_Cli_Utility_ChangelogLockStep_BeforeAppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');
    const originalStdoutWrite: Tests_Cli_Utility_ChangelogLockStep_OriginalStdoutWrite = process.stdout.write;
    let capturedOutput: Tests_Cli_Utility_ChangelogLockStep_CapturedOutput = '';

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;
    process.stdout.write = (chunk) => {
      capturedOutput += String(chunk);

      return true;
    };

    try {
      await CliUtilityChangelog.run({
        release: true,
        dryRun: true,
      });
    } finally {
      process.stdout.write = originalStdoutWrite;
    }

    const plainOutput: Tests_Cli_Utility_ChangelogLockStep_PlainOutput = capturedOutput.replace(new RegExp(LIB_REGEX_PATTERN_ANSI, 'g'), '');

    strictEqual(process.exitCode, undefined);
    strictEqual(plainOutput.includes('example-app-apple: 2.1.1 → 2.2.0 (minor), build 1 → 8'), true);
    strictEqual(plainOutput.includes('example-app-android: 2.1.1 → 2.2.0 (patch), build 1 → 8'), true);
    strictEqual(plainOutput.includes('@example/core: 2.1.1 → 2.2.0 (patch)\n'), true);
    strictEqual(await readFile(fixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);
    strictEqual(await readFile(fixture['appleProjectPath'], 'utf-8'), beforeAppleProject);

    return;
  });

  it('stops before writing when native builds differ', async () => {
    const fixture: Tests_Cli_Utility_ChangelogLockStep_Fixture = await createFixture(sandboxRoot, 'release-mismatch', true, true, 5, 3);

    await writeEntries(fixture['changelogDirectory'], 'example-app-apple', 'patch', 2);

    const beforeAndroidGradle: Tests_Cli_Utility_ChangelogLockStep_BeforeAndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const beforeAppleProject: Tests_Cli_Utility_ChangelogLockStep_BeforeAppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');
    const beforeAppleChangelog: Tests_Cli_Utility_ChangelogLockStep_BeforeAppleChangelog = await readFile(fixture['appleChangelogPath'], 'utf-8');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      release: true,
    });

    const applePackage: Tests_Cli_Utility_ChangelogLockStep_ApplePackage = JSON.parse(await readFile(fixture['applePackagePath'], 'utf-8'));
    const afterEntries: Tests_Cli_Utility_ChangelogLockStep_AfterEntries = await readdir(fixture['changelogDirectory']);

    strictEqual(process.exitCode, 1);
    strictEqual(applePackage['version'], '2.1.1');
    strictEqual(await readFile(fixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);
    strictEqual(await readFile(fixture['appleProjectPath'], 'utf-8'), beforeAppleProject);
    strictEqual(await readFile(fixture['appleChangelogPath'], 'utf-8'), beforeAppleChangelog);
    strictEqual(afterEntries.length, 2);

    process.exitCode = undefined;

    return;
  });

  it('keeps per-workspace builds when lock-step versioning is off', async () => {
    const fixture: Tests_Cli_Utility_ChangelogLockStep_Fixture = await createFixture(sandboxRoot, 'release-independent', false, true, 1, 1);

    await writeEntries(fixture['changelogDirectory'], 'example-app-apple', 'minor', 7);
    await writeEntries(fixture['changelogDirectory'], 'example-app-android', 'patch', 5);

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      release: true,
    });

    const androidGradle: Tests_Cli_Utility_ChangelogLockStep_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const appleProject: Tests_Cli_Utility_ChangelogLockStep_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');
    const androidChangelog: Tests_Cli_Utility_ChangelogLockStep_AndroidChangelog = await readFile(fixture['androidChangelogPath'], 'utf-8');
    const appleChangelog: Tests_Cli_Utility_ChangelogLockStep_AppleChangelog = await readFile(fixture['appleChangelogPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(androidGradle.includes('versionCode = 6'), true);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "8"'), true);
    strictEqual(androidChangelog.includes('## 2.1.2 (6) - '), true);
    strictEqual(appleChangelog.includes('## 2.2.0 (8) - '), true);

    return;
  });

  it('shows each native app\'s own build in the summary when lock-step versioning is off', async () => {
    const fixture: Tests_Cli_Utility_ChangelogLockStep_Fixture = await createFixture(sandboxRoot, 'release-independent-dry-run', false, true, 1, 1);

    await writeEntries(fixture['changelogDirectory'], 'example-app-apple', 'minor', 7);
    await writeEntries(fixture['changelogDirectory'], 'example-app-android', 'patch', 5);

    const originalStdoutWrite: Tests_Cli_Utility_ChangelogLockStep_OriginalStdoutWrite = process.stdout.write;
    let capturedOutput: Tests_Cli_Utility_ChangelogLockStep_CapturedOutput = '';

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;
    process.stdout.write = (chunk) => {
      capturedOutput += String(chunk);

      return true;
    };

    try {
      await CliUtilityChangelog.run({
        release: true,
        dryRun: true,
      });
    } finally {
      process.stdout.write = originalStdoutWrite;
    }

    const plainOutput: Tests_Cli_Utility_ChangelogLockStep_PlainOutput = capturedOutput.replace(new RegExp(LIB_REGEX_PATTERN_ANSI, 'g'), '');

    strictEqual(process.exitCode, undefined);
    strictEqual(plainOutput.includes('example-app-apple: 2.1.1 → 2.2.0 (minor), build 1 → 8'), true);
    strictEqual(plainOutput.includes('example-app-android: 2.1.1 → 2.1.2 (patch), build 1 → 6'), true);

    return;
  });

  it('keeps a single native app on its own entry count', async () => {
    const fixture: Tests_Cli_Utility_ChangelogLockStep_Fixture = await createFixture(sandboxRoot, 'release-single-native', true, false, 1, 10);

    await writeEntries(fixture['changelogDirectory'], 'example-app-apple', 'patch', 2);

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      release: true,
    });

    const appleProject: Tests_Cli_Utility_ChangelogLockStep_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');
    const appleChangelog: Tests_Cli_Utility_ChangelogLockStep_AppleChangelog = await readFile(fixture['appleChangelogPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "12"'), true);
    strictEqual(appleChangelog.includes('## 2.1.2 (12) - '), true);

    return;
  });

  it('advances every native app and its current heading when folding', async () => {
    const fixture: Tests_Cli_Utility_ChangelogLockStep_Fixture = await createFixture(sandboxRoot, 'fold-together', true, true, 8, 8);

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      fold: true,
      add: true,
      package: 'example-app-apple',
      category: 'fixed',
      message: 'The Apple share sheet keeps its link.',
    });

    const androidGradle: Tests_Cli_Utility_ChangelogLockStep_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const appleProject: Tests_Cli_Utility_ChangelogLockStep_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');
    const androidChangelog: Tests_Cli_Utility_ChangelogLockStep_AndroidChangelog = await readFile(fixture['androidChangelogPath'], 'utf-8');
    const appleChangelog: Tests_Cli_Utility_ChangelogLockStep_AppleChangelog = await readFile(fixture['appleChangelogPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(androidGradle.includes('versionCode = 9'), true);
    strictEqual(androidGradle.includes('versionName = "2.1.1"'), true);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "9"'), true);
    strictEqual(androidChangelog.includes('## 2.1.1 (9) - 2026-11-01'), true);
    strictEqual(androidChangelog.includes('- The Android sign-in screen opens again.'), true);
    strictEqual(appleChangelog.includes('## 2.1.1 (9) - 2026-11-01'), true);
    strictEqual(appleChangelog.includes('- The Apple share sheet keeps its link.'), true);

    return;
  });

  it('leaves every native build alone when folding with the build bump disabled', async () => {
    const fixture: Tests_Cli_Utility_ChangelogLockStep_Fixture = await createFixture(sandboxRoot, 'fold-no-build-bump', true, true, 8, 8);
    const beforeAndroidGradle: Tests_Cli_Utility_ChangelogLockStep_BeforeAndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const beforeAndroidChangelog: Tests_Cli_Utility_ChangelogLockStep_BeforeAndroidChangelog = await readFile(fixture['androidChangelogPath'], 'utf-8');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      fold: true,
      add: true,
      package: 'example-app-apple',
      category: 'fixed',
      message: 'The Apple share sheet keeps its link.',
      buildBump: false,
    });

    const appleProject: Tests_Cli_Utility_ChangelogLockStep_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');
    const appleChangelog: Tests_Cli_Utility_ChangelogLockStep_AppleChangelog = await readFile(fixture['appleChangelogPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "8"'), true);
    strictEqual(appleChangelog.includes('## 2.1.1 (8) - 2026-11-01'), true);
    strictEqual(appleChangelog.includes('- The Apple share sheet keeps its link.'), true);
    strictEqual(await readFile(fixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);
    strictEqual(await readFile(fixture['androidChangelogPath'], 'utf-8'), beforeAndroidChangelog);

    return;
  });

  it('stops a fold before writing when native builds differ', async () => {
    const fixture: Tests_Cli_Utility_ChangelogLockStep_Fixture = await createFixture(sandboxRoot, 'fold-mismatch', true, true, 6, 8);
    const beforeAndroidGradle: Tests_Cli_Utility_ChangelogLockStep_BeforeAndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const beforeAppleProject: Tests_Cli_Utility_ChangelogLockStep_BeforeAppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');
    const beforeAppleChangelog: Tests_Cli_Utility_ChangelogLockStep_BeforeAppleChangelog = await readFile(fixture['appleChangelogPath'], 'utf-8');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      fold: true,
      add: true,
      package: 'example-app-apple',
      category: 'fixed',
      message: 'The Apple share sheet keeps its link.',
    });

    strictEqual(process.exitCode, 1);
    strictEqual(await readFile(fixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);
    strictEqual(await readFile(fixture['appleProjectPath'], 'utf-8'), beforeAppleProject);
    strictEqual(await readFile(fixture['appleChangelogPath'], 'utf-8'), beforeAppleChangelog);

    process.exitCode = undefined;

    return;
  });

  return;
});
