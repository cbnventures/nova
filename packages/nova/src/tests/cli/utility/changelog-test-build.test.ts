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
  Tests_Cli_Utility_ChangelogTestBuild_AfterEntries,
  Tests_Cli_Utility_ChangelogTestBuild_AndroidChangelog,
  Tests_Cli_Utility_ChangelogTestBuild_AndroidGradle,
  Tests_Cli_Utility_ChangelogTestBuild_AndroidPackage,
  Tests_Cli_Utility_ChangelogTestBuild_AppleChangelog,
  Tests_Cli_Utility_ChangelogTestBuild_ApplePackage,
  Tests_Cli_Utility_ChangelogTestBuild_AppleProject,
  Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidChangelog,
  Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidGradle,
  Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidPackage,
  Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleChangelog,
  Tests_Cli_Utility_ChangelogTestBuild_BeforeApplePackage,
  Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleProject,
  Tests_Cli_Utility_ChangelogTestBuild_BeforeEntry,
  Tests_Cli_Utility_ChangelogTestBuild_CalendarMonth,
  Tests_Cli_Utility_ChangelogTestBuild_CalendarNextVersion,
  Tests_Cli_Utility_ChangelogTestBuild_CalendarVersion,
  Tests_Cli_Utility_ChangelogTestBuild_CalendarYear,
  Tests_Cli_Utility_ChangelogTestBuild_CapturedOutput,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AndroidBuild,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AndroidDirectory,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AppleBuild,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AppleDirectory,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_ChangelogDirectory,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_CoreDirectory,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_FixtureName,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_HeadingDate,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_IncludeNative,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_LockStepVersioning,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_NativeVersion,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_PackageVersion,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_ProjectDirectory,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Returns,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_SandboxRoot,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_VersionStrategy,
  Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Workspaces,
  Tests_Cli_Utility_ChangelogTestBuild_EntryPath,
  Tests_Cli_Utility_ChangelogTestBuild_ErrorOutput,
  Tests_Cli_Utility_ChangelogTestBuild_Fixture,
  Tests_Cli_Utility_ChangelogTestBuild_FoldErrorOutput,
  Tests_Cli_Utility_ChangelogTestBuild_FoldFixture,
  Tests_Cli_Utility_ChangelogTestBuild_MalformedVersions,
  Tests_Cli_Utility_ChangelogTestBuild_OriginalCwd,
  Tests_Cli_Utility_ChangelogTestBuild_OriginalStdoutWrite,
  Tests_Cli_Utility_ChangelogTestBuild_PlainOutput,
  Tests_Cli_Utility_ChangelogTestBuild_ReleaseErrorOutput,
  Tests_Cli_Utility_ChangelogTestBuild_ReleaseFixture,
  Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_CapturedErrors,
  Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_Options,
  Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_OriginalStderrWrite,
  Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_Returns,
  Tests_Cli_Utility_ChangelogTestBuild_SandboxPrefix,
  Tests_Cli_Utility_ChangelogTestBuild_SandboxRoot,
  Tests_Cli_Utility_ChangelogTestBuild_TestBuildErrorOutput,
  Tests_Cli_Utility_ChangelogTestBuild_TestBuildFixture,
  Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_Bump,
  Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_ChangelogDirectory,
  Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_EntryPath,
  Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_PackageName,
  Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_Returns,
} from '../../../types/tests/cli/utility/changelog-test-build.test.d.ts';

/**
 * Tests - CLI - Utility - Changelog Test Build - Create Fixture.
 *
 * Creates one isolated project with Android, Apple, and package workspaces at the given
 * package version. Native files start at the given marketing version and build numbers.
 *
 * @param {Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_SandboxRoot}        sandboxRoot        - Sandbox root.
 * @param {Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_FixtureName}        fixtureName        - Fixture name.
 * @param {Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_LockStepVersioning} lockStepVersioning - Lock step versioning.
 * @param {Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_IncludeNative}      includeNative      - Include native.
 * @param {Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_VersionStrategy}    versionStrategy    - Version strategy.
 * @param {Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_PackageVersion}     packageVersion     - Package version.
 * @param {Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_NativeVersion}      nativeVersion      - Native version.
 * @param {Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AndroidBuild}       androidBuild       - Android build.
 * @param {Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AppleBuild}         appleBuild         - Apple build.
 *
 * @returns {Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Returns}
 *
 * @since 0.61.0
 */
async function createFixture(
  sandboxRoot: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_SandboxRoot,
  fixtureName: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_FixtureName,
  lockStepVersioning: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_LockStepVersioning,
  includeNative: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_IncludeNative,
  versionStrategy: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_VersionStrategy,
  packageVersion: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_PackageVersion,
  nativeVersion: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_NativeVersion,
  androidBuild: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AndroidBuild,
  appleBuild: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AppleBuild,
): Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Returns {
  const projectDirectory: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_ProjectDirectory = join(sandboxRoot, fixtureName);
  const changelogDirectory: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_ChangelogDirectory = join(projectDirectory, '.changelog');
  const androidDirectory: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AndroidDirectory = join(projectDirectory, 'apps', 'android');
  const appleDirectory: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AppleDirectory = join(projectDirectory, 'apps', 'apple');
  const coreDirectory: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_CoreDirectory = join(projectDirectory, 'packages', 'core');
  const workspaces: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Workspaces = {
    './packages/core': {
      name: '@example/core',
      role: 'package',
      policy: 'distributable',
    },
  };

  // CalVer release headings carry no date, so the fixture history must match the configured strategy.
  const headingDate: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_HeadingDate = (versionStrategy === 'calver') ? '' : ' - 2026-11-01';

  if (includeNative === true) {
    Reflect.set(workspaces, './apps/android', {
      name: 'example-app-android',
      role: 'app',
      policy: 'trackable',
    });
    Reflect.set(workspaces, './apps/apple', {
      name: 'example-app-apple',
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
        versionStrategy,
      },
    }, null, 2)}\n`, 'utf-8'),
    writeFile(join(androidDirectory, 'package.json'), `${JSON.stringify({
      name: 'example-app-android',
      version: packageVersion,
    }, null, 2)}\n`, 'utf-8'),
    writeFile(join(androidDirectory, 'app', 'build.gradle.kts'), [
      'android {',
      '  defaultConfig {',
      `    versionCode = ${androidBuild}`,
      `    versionName = "${nativeVersion}"`,
      '  }',
      '}',
      '',
    ].join('\n'), 'utf-8'),
    writeFile(join(androidDirectory, 'CHANGELOG.md'), [
      '# example-app-android',
      '',
      `## ${packageVersion} (13)${headingDate}`,
      '',
      '### FIXED',
      '',
      '- The Android sign-in screen opens again.',
      '',
    ].join('\n'), 'utf-8'),
    writeFile(join(appleDirectory, 'package.json'), `${JSON.stringify({
      name: 'example-app-apple',
      version: packageVersion,
    }, null, 2)}\n`, 'utf-8'),
    writeFile(join(appleDirectory, 'project.yml'), [
      'settings:',
      '  base:',
      `    MARKETING_VERSION: "${nativeVersion}"`,
      `    CURRENT_PROJECT_VERSION: "${appleBuild}"`,
      '',
    ].join('\n'), 'utf-8'),
    writeFile(join(appleDirectory, 'CHANGELOG.md'), [
      '# example-app-apple',
      '',
      `## ${packageVersion} (13)${headingDate}`,
      '',
      '### FIXED',
      '',
      '- The Apple sign-in screen opens again.',
      '',
    ].join('\n'), 'utf-8'),
    writeFile(join(coreDirectory, 'package.json'), `${JSON.stringify({
      name: '@example/core',
      version: packageVersion,
    }, null, 2)}\n`, 'utf-8'),
    writeFile(join(coreDirectory, 'CHANGELOG.md'), [
      '# @example/core',
      '',
      `## ${packageVersion}${headingDate}`,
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
  };
}

/**
 * Tests - CLI - Utility - Changelog Test Build - Run And Capture Errors.
 *
 * Runs the changelog command and returns everything it wrote to stderr without color codes,
 * so refusal tests can check the message as well as the exit code.
 *
 * @param {Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_Options} options - Options.
 *
 * @returns {Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_Returns}
 *
 * @since 0.61.0
 */
async function runAndCaptureErrors(options: Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_Options): Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_Returns {
  const originalStderrWrite: Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_OriginalStderrWrite = process.stderr.write;
  let capturedErrors: Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_CapturedErrors = '';

  process.stderr.write = (chunk) => {
    capturedErrors += String(chunk);

    return true;
  };

  try {
    await CliUtilityChangelog.run(options);
  } finally {
    process.stderr.write = originalStderrWrite;
  }

  return capturedErrors.replace(new RegExp(LIB_REGEX_PATTERN_ANSI, 'g'), '');
}

/**
 * Tests - CLI - Utility - Changelog Test Build - Write Entry.
 *
 * Writes one pending changelog entry so the test build can derive the upcoming version
 * the same way a release would. CalVer entries leave the bump out.
 *
 * @param {Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_ChangelogDirectory} changelogDirectory - Changelog directory.
 * @param {Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_PackageName}        packageName        - Package name.
 * @param {Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_Bump}               bump               - Bump.
 *
 * @returns {Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_Returns}
 *
 * @since 0.61.0
 */
async function writeEntry(
  changelogDirectory: Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_ChangelogDirectory,
  packageName: Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_PackageName,
  bump: Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_Bump,
): Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_Returns {
  const entryPath: Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_EntryPath = join(changelogDirectory, `${packageName.replace('/', '-').replace('@', '')}-entry.md`);

  await writeFile(entryPath, [
    '---',
    `package: "${packageName}"`,
    'category: added',
    ...(bump === undefined) ? [] : [`bump: ${bump}`],
    '---',
    '',
    `The ${packageName} database mode ships.`,
    '',
  ].join('\n'), 'utf-8');

  return entryPath;
}

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build.
 *
 * @since 0.61.0
 */
describe('CliUtilityChangelog.run test build', async () => {
  const originalCwd: Tests_Cli_Utility_ChangelogTestBuild_OriginalCwd = process.cwd();
  const sandboxPrefix: Tests_Cli_Utility_ChangelogTestBuild_SandboxPrefix = join(tmpdir(), 'nova-changelog-test-build-');
  const sandboxRoot: Tests_Cli_Utility_ChangelogTestBuild_SandboxRoot = await mkdtemp(sandboxPrefix);

  afterAll(async () => {
    process.chdir(originalCwd);
    process.exitCode = undefined;

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('moves both native apps to the upcoming version and one shared build', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'first-build', true, true, 'semver', '2.2.3', '2.2.3', 13, 13);
    const entryPath: Tests_Cli_Utility_ChangelogTestBuild_EntryPath = await writeEntry(fixture['changelogDirectory'], 'example-app-apple', 'minor');
    const beforeEntry: Tests_Cli_Utility_ChangelogTestBuild_BeforeEntry = await readFile(entryPath, 'utf-8');
    const beforeAndroidPackage: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidPackage = await readFile(fixture['androidPackagePath'], 'utf-8');
    const beforeAndroidChangelog: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidChangelog = await readFile(fixture['androidChangelogPath'], 'utf-8');
    const beforeApplePackage: Tests_Cli_Utility_ChangelogTestBuild_BeforeApplePackage = await readFile(fixture['applePackagePath'], 'utf-8');
    const beforeAppleChangelog: Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleChangelog = await readFile(fixture['appleChangelogPath'], 'utf-8');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      testBuild: true,
    });

    const androidGradle: Tests_Cli_Utility_ChangelogTestBuild_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const appleProject: Tests_Cli_Utility_ChangelogTestBuild_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');
    const afterEntries: Tests_Cli_Utility_ChangelogTestBuild_AfterEntries = await readdir(fixture['changelogDirectory']);

    strictEqual(process.exitCode, undefined);
    strictEqual(androidGradle.includes('versionName = "2.3.0"'), true);
    strictEqual(androidGradle.includes('versionCode = 14'), true);
    strictEqual(appleProject.includes('MARKETING_VERSION: "2.3.0"'), true);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "14"'), true);
    strictEqual(await readFile(fixture['androidPackagePath'], 'utf-8'), beforeAndroidPackage);
    strictEqual(await readFile(fixture['androidChangelogPath'], 'utf-8'), beforeAndroidChangelog);
    strictEqual(await readFile(fixture['applePackagePath'], 'utf-8'), beforeApplePackage);
    strictEqual(await readFile(fixture['appleChangelogPath'], 'utf-8'), beforeAppleChangelog);
    strictEqual(afterEntries.length, 1);
    strictEqual(await readFile(entryPath, 'utf-8'), beforeEntry);

    return;
  });

  it('raises the build again on a repeat test build', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'repeat-build', true, true, 'semver', '2.2.3', '2.2.3', 13, 13);

    await writeEntry(fixture['changelogDirectory'], 'example-app-apple', 'minor');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      testBuild: true,
    });

    await CliUtilityChangelog.run({
      testBuild: true,
    });

    const androidGradle: Tests_Cli_Utility_ChangelogTestBuild_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const appleProject: Tests_Cli_Utility_ChangelogTestBuild_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(androidGradle.includes('versionName = "2.3.0"'), true);
    strictEqual(androidGradle.includes('versionCode = 15'), true);
    strictEqual(appleProject.includes('MARKETING_VERSION: "2.3.0"'), true);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "15"'), true);

    return;
  });

  it('moves mismatched lock-step builds to one build above the highest', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'mismatched-builds', true, true, 'semver', '2.2.3', '2.2.3', 13, 20);

    await writeEntry(fixture['changelogDirectory'], 'example-app-android', 'patch');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      testBuild: true,
    });

    const androidGradle: Tests_Cli_Utility_ChangelogTestBuild_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const appleProject: Tests_Cli_Utility_ChangelogTestBuild_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(androidGradle.includes('versionName = "2.2.4"'), true);
    strictEqual(androidGradle.includes('versionCode = 21'), true);
    strictEqual(appleProject.includes('MARKETING_VERSION: "2.2.4"'), true);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "21"'), true);

    return;
  });

  it('raises only native apps with pending entries when lock-step versioning is off', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'independent-builds', false, true, 'semver', '2.2.3', '2.2.3', 13, 20);

    await writeEntry(fixture['changelogDirectory'], 'example-app-android', 'patch');

    const beforeAppleProject: Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      testBuild: true,
      version: '2.3.0',
    });

    const androidGradle: Tests_Cli_Utility_ChangelogTestBuild_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(androidGradle.includes('versionName = "2.3.0"'), true);
    strictEqual(androidGradle.includes('versionCode = 14'), true);
    strictEqual(await readFile(fixture['appleProjectPath'], 'utf-8'), beforeAppleProject);

    return;
  });

  it('stops when lock-step versioning is off and no native app has pending entries', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'independent-no-entries', false, true, 'semver', '2.2.3', '2.2.3', 13, 20);
    const beforeAndroidGradle: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const beforeAppleProject: Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    const errorOutput: Tests_Cli_Utility_ChangelogTestBuild_ErrorOutput = await runAndCaptureErrors({
      testBuild: true,
      version: '2.3.0',
    });

    strictEqual(process.exitCode, 1);
    strictEqual(errorOutput.includes('Record a changelog entry for the app you want to test, or enable lockStepVersioning'), true);
    strictEqual(await readFile(fixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);
    strictEqual(await readFile(fixture['appleProjectPath'], 'utf-8'), beforeAppleProject);

    process.exitCode = undefined;

    return;
  });

  it('uses --version when no changelog entries are pending', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'explicit-version', true, true, 'semver', '2.2.3', '2.2.3', 13, 13);

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      testBuild: true,
      version: '2.3.0',
    });

    const androidGradle: Tests_Cli_Utility_ChangelogTestBuild_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const appleProject: Tests_Cli_Utility_ChangelogTestBuild_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(androidGradle.includes('versionName = "2.3.0"'), true);
    strictEqual(androidGradle.includes('versionCode = 14'), true);
    strictEqual(appleProject.includes('MARKETING_VERSION: "2.3.0"'), true);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "14"'), true);

    return;
  });

  it('shows the plan in a dry run without writing', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'dry-run', true, true, 'semver', '2.2.3', '2.2.3', 13, 13);
    const entryPath: Tests_Cli_Utility_ChangelogTestBuild_EntryPath = await writeEntry(fixture['changelogDirectory'], 'example-app-apple', 'minor');
    const beforeEntry: Tests_Cli_Utility_ChangelogTestBuild_BeforeEntry = await readFile(entryPath, 'utf-8');
    const beforeAndroidGradle: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const beforeAppleProject: Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');
    const beforeAndroidPackage: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidPackage = await readFile(fixture['androidPackagePath'], 'utf-8');
    const beforeAndroidChangelog: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidChangelog = await readFile(fixture['androidChangelogPath'], 'utf-8');
    const beforeApplePackage: Tests_Cli_Utility_ChangelogTestBuild_BeforeApplePackage = await readFile(fixture['applePackagePath'], 'utf-8');
    const beforeAppleChangelog: Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleChangelog = await readFile(fixture['appleChangelogPath'], 'utf-8');
    const originalStdoutWrite: Tests_Cli_Utility_ChangelogTestBuild_OriginalStdoutWrite = process.stdout.write;
    let capturedOutput: Tests_Cli_Utility_ChangelogTestBuild_CapturedOutput = '';

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;
    process.stdout.write = (chunk) => {
      capturedOutput += String(chunk);

      return true;
    };

    try {
      await CliUtilityChangelog.run({
        testBuild: true,
        dryRun: true,
      });
    } finally {
      process.stdout.write = originalStdoutWrite;
    }

    const plainOutput: Tests_Cli_Utility_ChangelogTestBuild_PlainOutput = capturedOutput.replace(new RegExp(LIB_REGEX_PATTERN_ANSI, 'g'), '');
    const afterEntries: Tests_Cli_Utility_ChangelogTestBuild_AfterEntries = await readdir(fixture['changelogDirectory']);

    strictEqual(process.exitCode, undefined);
    strictEqual(plainOutput.includes('example-app-android: 2.2.3 (build 13) → 2.3.0 (build 14)'), true);
    strictEqual(plainOutput.includes('example-app-apple: 2.2.3 (build 13) → 2.3.0 (build 14)'), true);
    strictEqual(plainOutput.includes('@example/core'), false);
    strictEqual(await readFile(fixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);
    strictEqual(await readFile(fixture['appleProjectPath'], 'utf-8'), beforeAppleProject);
    strictEqual(await readFile(fixture['androidPackagePath'], 'utf-8'), beforeAndroidPackage);
    strictEqual(await readFile(fixture['androidChangelogPath'], 'utf-8'), beforeAndroidChangelog);
    strictEqual(await readFile(fixture['applePackagePath'], 'utf-8'), beforeApplePackage);
    strictEqual(await readFile(fixture['appleChangelogPath'], 'utf-8'), beforeAppleChangelog);
    strictEqual(afterEntries.length, 1);
    strictEqual(await readFile(entryPath, 'utf-8'), beforeEntry);

    return;
  });

  it('stops when no entries are pending and no version is given', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'no-entries', true, true, 'semver', '2.2.3', '2.2.3', 13, 13);
    const beforeAndroidGradle: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    const errorOutput: Tests_Cli_Utility_ChangelogTestBuild_ErrorOutput = await runAndCaptureErrors({
      testBuild: true,
    });

    strictEqual(process.exitCode, 1);
    strictEqual(errorOutput.includes('No changelog entries found in ".changelog/". Record an entry, or pass --version'), true);
    strictEqual(await readFile(fixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);

    process.exitCode = undefined;

    return;
  });

  it('stops when no native app workspace exists', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'no-native', true, false, 'semver', '2.2.3', '2.2.3', 13, 13);

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    const errorOutput: Tests_Cli_Utility_ChangelogTestBuild_ErrorOutput = await runAndCaptureErrors({
      testBuild: true,
      version: '2.3.0',
    });

    strictEqual(process.exitCode, 1);
    strictEqual(errorOutput.includes('No native app workspace can take a test build.'), true);

    process.exitCode = undefined;

    return;
  });

  it('stops when the version is not above package.json', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'same-version', true, true, 'semver', '2.2.3', '2.2.3', 13, 13);
    const beforeAndroidGradle: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const beforeAppleProject: Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    const errorOutput: Tests_Cli_Utility_ChangelogTestBuild_ErrorOutput = await runAndCaptureErrors({
      testBuild: true,
      version: '2.2.3',
    });

    strictEqual(process.exitCode, 1);
    strictEqual(errorOutput.includes('must be greater than its package.json version "2.2.3"'), true);
    strictEqual(await readFile(fixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);
    strictEqual(await readFile(fixture['appleProjectPath'], 'utf-8'), beforeAppleProject);

    process.exitCode = undefined;

    return;
  });

  it('stops when a native version is ahead of the test build version', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'native-ahead', true, true, 'semver', '2.2.3', '2.4.0', 13, 13);
    const beforeAndroidGradle: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    const errorOutput: Tests_Cli_Utility_ChangelogTestBuild_ErrorOutput = await runAndCaptureErrors({
      testBuild: true,
      version: '2.3.0',
    });

    strictEqual(process.exitCode, 1);
    strictEqual(errorOutput.includes('"2.4.0"'), true);
    strictEqual(errorOutput.includes('cannot move back to "2.3.0"'), true);
    strictEqual(await readFile(fixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);

    process.exitCode = undefined;

    return;
  });

  it('stops when a native manifest sets only one of the version and build fields', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'half-android', true, true, 'semver', '2.2.3', '2.2.3', 13, 13);
    const testBuildFixture: Tests_Cli_Utility_ChangelogTestBuild_TestBuildFixture = await createFixture(sandboxRoot, 'half-apple', true, true, 'semver', '2.2.3', '2.2.3', 13, 13);

    await writeFile(fixture['androidGradlePath'], [
      'android {',
      '  defaultConfig {',
      '    versionName = "2.2.3"',
      '  }',
      '}',
      '',
    ].join('\n'), 'utf-8');

    await writeFile(testBuildFixture['appleProjectPath'], [
      'settings:',
      '  base:',
      '    MARKETING_VERSION: "2.2.3"',
      '',
    ].join('\n'), 'utf-8');

    const beforeAppleProject: Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');
    const beforeAndroidGradle: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidGradle = await readFile(testBuildFixture['androidGradlePath'], 'utf-8');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    const errorOutput: Tests_Cli_Utility_ChangelogTestBuild_ErrorOutput = await runAndCaptureErrors({
      testBuild: true,
      version: '2.3.0',
    });

    strictEqual(process.exitCode, 1);
    strictEqual(errorOutput.includes('must define both versionName and versionCode.'), true);
    strictEqual(await readFile(fixture['appleProjectPath'], 'utf-8'), beforeAppleProject);

    process.chdir(testBuildFixture['projectDirectory']);
    process.exitCode = undefined;

    const testBuildErrorOutput: Tests_Cli_Utility_ChangelogTestBuild_TestBuildErrorOutput = await runAndCaptureErrors({
      testBuild: true,
      version: '2.3.0',
    });

    strictEqual(process.exitCode, 1);
    strictEqual(testBuildErrorOutput.includes('must define both MARKETING_VERSION and CURRENT_PROJECT_VERSION.'), true);
    strictEqual(await readFile(testBuildFixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);

    process.exitCode = undefined;

    return;
  });

  it('stops when a test build would pass the Android build number limit', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'build-limit', true, true, 'semver', '2.2.3', '2.2.3', 2100000000, 13);
    const beforeAndroidGradle: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const beforeAppleProject: Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    const errorOutput: Tests_Cli_Utility_ChangelogTestBuild_ErrorOutput = await runAndCaptureErrors({
      testBuild: true,
      version: '2.3.0',
    });

    strictEqual(process.exitCode, 1);
    strictEqual(errorOutput.includes('cannot advance beyond 2100000000'), true);
    strictEqual(await readFile(fixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);
    strictEqual(await readFile(fixture['appleProjectPath'], 'utf-8'), beforeAppleProject);

    process.exitCode = undefined;

    return;
  });

  it('raises only the Android app when the project has no Apple version file', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'android-only', true, true, 'semver', '2.2.3', '2.2.3', 13, 13);

    await rm(fixture['appleProjectPath']);

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      testBuild: true,
      version: '2.3.0',
    });

    const androidGradle: Tests_Cli_Utility_ChangelogTestBuild_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(androidGradle.includes('versionName = "2.3.0"'), true);
    strictEqual(androidGradle.includes('versionCode = 14'), true);

    return;
  });

  it('raises only the Apple app when the project has no Android version file', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'apple-only', true, true, 'semver', '2.2.3', '2.2.3', 13, 13);

    await rm(fixture['androidGradlePath']);

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      testBuild: true,
      version: '2.3.0',
    });

    const appleProject: Tests_Cli_Utility_ChangelogTestBuild_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(appleProject.includes('MARKETING_VERSION: "2.3.0"'), true);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "14"'), true);

    return;
  });

  it('releases after two test builds with a higher build', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'release-after', true, true, 'semver', '2.2.3', '2.2.3', 13, 13);

    await writeEntry(fixture['changelogDirectory'], 'example-app-apple', 'minor');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      testBuild: true,
    });

    await CliUtilityChangelog.run({
      testBuild: true,
    });

    await CliUtilityChangelog.run({
      release: true,
    });

    const androidPackage: Tests_Cli_Utility_ChangelogTestBuild_AndroidPackage = JSON.parse(await readFile(fixture['androidPackagePath'], 'utf-8'));
    const applePackage: Tests_Cli_Utility_ChangelogTestBuild_ApplePackage = JSON.parse(await readFile(fixture['applePackagePath'], 'utf-8'));
    const androidGradle: Tests_Cli_Utility_ChangelogTestBuild_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const appleProject: Tests_Cli_Utility_ChangelogTestBuild_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');
    const androidChangelog: Tests_Cli_Utility_ChangelogTestBuild_AndroidChangelog = await readFile(fixture['androidChangelogPath'], 'utf-8');
    const appleChangelog: Tests_Cli_Utility_ChangelogTestBuild_AppleChangelog = await readFile(fixture['appleChangelogPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(androidPackage['version'], '2.3.0');
    strictEqual(applePackage['version'], '2.3.0');
    strictEqual(androidGradle.includes('versionName = "2.3.0"'), true);
    strictEqual(androidGradle.includes('versionCode = 16'), true);
    strictEqual(appleProject.includes('MARKETING_VERSION: "2.3.0"'), true);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "16"'), true);
    strictEqual(androidChangelog.includes('## 2.3.0 (16) - '), true);
    strictEqual(appleChangelog.includes('## 2.3.0 (16) - '), true);

    return;
  });

  it('releases when the native version sits between package.json and the release version', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'release-between', true, true, 'semver', '2.2.3', '2.2.5', 14, 14);

    await writeEntry(fixture['changelogDirectory'], 'example-app-apple', 'minor');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      release: true,
    });

    const applePackage: Tests_Cli_Utility_ChangelogTestBuild_ApplePackage = JSON.parse(await readFile(fixture['applePackagePath'], 'utf-8'));
    const androidGradle: Tests_Cli_Utility_ChangelogTestBuild_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const appleProject: Tests_Cli_Utility_ChangelogTestBuild_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(applePackage['version'], '2.3.0');
    strictEqual(androidGradle.includes('versionName = "2.3.0"'), true);
    strictEqual(androidGradle.includes('versionCode = 15'), true);
    strictEqual(appleProject.includes('MARKETING_VERSION: "2.3.0"'), true);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "15"'), true);

    return;
  });

  it('runs a calendar version test build and then a release', async () => {
    const calendarYear: Tests_Cli_Utility_ChangelogTestBuild_CalendarYear = new Date().getUTCFullYear();
    const calendarMonth: Tests_Cli_Utility_ChangelogTestBuild_CalendarMonth = new Date().getUTCMonth() + 1;
    const calendarVersion: Tests_Cli_Utility_ChangelogTestBuild_CalendarVersion = `${calendarYear}.${calendarMonth}.0`;
    const calendarNextVersion: Tests_Cli_Utility_ChangelogTestBuild_CalendarNextVersion = `${calendarYear}.${calendarMonth}.1`;
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'calendar-version', true, true, 'calver', calendarVersion, calendarVersion, 13, 13);

    await writeEntry(fixture['changelogDirectory'], 'example-app-apple', undefined);

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    const errorOutput: Tests_Cli_Utility_ChangelogTestBuild_ErrorOutput = await runAndCaptureErrors({
      testBuild: true,
    });

    const androidGradle: Tests_Cli_Utility_ChangelogTestBuild_AndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');

    strictEqual(errorOutput, '');
    strictEqual(process.exitCode, undefined);
    strictEqual(androidGradle.includes(`versionName = "${calendarNextVersion}"`), true);
    strictEqual(androidGradle.includes('versionCode = 14'), true);

    await CliUtilityChangelog.run({
      release: true,
    });

    const applePackage: Tests_Cli_Utility_ChangelogTestBuild_ApplePackage = JSON.parse(await readFile(fixture['applePackagePath'], 'utf-8'));
    const appleProject: Tests_Cli_Utility_ChangelogTestBuild_AppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(applePackage['version'], calendarNextVersion);
    strictEqual(appleProject.includes(`MARKETING_VERSION: "${calendarNextVersion}"`), true);
    strictEqual(appleProject.includes('CURRENT_PROJECT_VERSION: "15"'), true);

    return;
  });

  it('stops a fold after a test build unless the build bump is disabled', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'fold-after', true, true, 'semver', '2.2.3', '2.3.0', 14, 14);
    const beforeAndroidGradle: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');
    const beforeAppleProject: Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleProject = await readFile(fixture['appleProjectPath'], 'utf-8');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    const errorOutput: Tests_Cli_Utility_ChangelogTestBuild_ErrorOutput = await runAndCaptureErrors({
      fold: true,
      add: true,
      package: 'example-app-apple',
      category: 'fixed',
      message: 'The Apple share sheet keeps its link.',
    });

    strictEqual(process.exitCode, 1);
    strictEqual(errorOutput.includes('is ahead of package.json version "2.2.3"'), true);
    strictEqual(errorOutput.includes('--no-build-bump'), true);
    strictEqual(await readFile(fixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);
    strictEqual(await readFile(fixture['appleProjectPath'], 'utf-8'), beforeAppleProject);

    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      fold: true,
      add: true,
      package: 'example-app-apple',
      category: 'fixed',
      message: 'The Apple share sheet keeps its link.',
      buildBump: false,
    });

    const appleChangelog: Tests_Cli_Utility_ChangelogTestBuild_AppleChangelog = await readFile(fixture['appleChangelogPath'], 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(appleChangelog.includes('- The Apple share sheet keeps its link.'), true);
    strictEqual(await readFile(fixture['appleProjectPath'], 'utf-8'), beforeAppleProject);

    return;
  });

  it('stops a release when native versions are ahead of the release version', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'release-ahead', true, true, 'semver', '2.2.3', '2.4.0', 15, 15);

    await writeEntry(fixture['changelogDirectory'], 'example-app-apple', 'minor');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    const errorOutput: Tests_Cli_Utility_ChangelogTestBuild_ErrorOutput = await runAndCaptureErrors({
      release: true,
    });

    const applePackage: Tests_Cli_Utility_ChangelogTestBuild_ApplePackage = JSON.parse(await readFile(fixture['applePackagePath'], 'utf-8'));
    const afterEntries: Tests_Cli_Utility_ChangelogTestBuild_AfterEntries = await readdir(fixture['changelogDirectory']);

    strictEqual(process.exitCode, 1);
    strictEqual(errorOutput.includes('cannot move back to "2.3.0"'), true);
    strictEqual(applePackage['version'], '2.2.3');
    strictEqual(afterEntries.length, 1);

    process.exitCode = undefined;

    return;
  });

  it('stops a release when native versions are below package.json', async () => {
    const fixture: Tests_Cli_Utility_ChangelogTestBuild_Fixture = await createFixture(sandboxRoot, 'release-below', true, true, 'semver', '2.2.3', '2.2.0', 13, 13);

    await writeEntry(fixture['changelogDirectory'], 'example-app-apple', 'minor');

    const beforeAndroidGradle: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidGradle = await readFile(fixture['androidGradlePath'], 'utf-8');

    process.chdir(fixture['projectDirectory']);
    process.exitCode = undefined;

    const errorOutput: Tests_Cli_Utility_ChangelogTestBuild_ErrorOutput = await runAndCaptureErrors({
      release: true,
    });

    const applePackage: Tests_Cli_Utility_ChangelogTestBuild_ApplePackage = JSON.parse(await readFile(fixture['applePackagePath'], 'utf-8'));
    const afterEntries: Tests_Cli_Utility_ChangelogTestBuild_AfterEntries = await readdir(fixture['changelogDirectory']);

    strictEqual(process.exitCode, 1);
    strictEqual(errorOutput.includes('"2.2.0"'), true);
    strictEqual(errorOutput.includes('must be package.json version "2.2.3" or a test build version after it'), true);
    strictEqual(applePackage['version'], '2.2.3');
    strictEqual(afterEntries.length, 1);
    strictEqual(await readFile(fixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);

    process.exitCode = undefined;

    return;
  });

  it('stops a release, a fold, and a test build on malformed native versions', async () => {
    const malformedVersions: Tests_Cli_Utility_ChangelogTestBuild_MalformedVersions = [
      '2.3',
      '2.3.0-beta.1',
      '2.2.3.9',
    ];

    for (const malformedVersion of malformedVersions) {
      const releaseFixture: Tests_Cli_Utility_ChangelogTestBuild_ReleaseFixture = await createFixture(sandboxRoot, `malformed-release-${malformedVersion}`, true, true, 'semver', '2.2.3', malformedVersion, 13, 13);
      const foldFixture: Tests_Cli_Utility_ChangelogTestBuild_FoldFixture = await createFixture(sandboxRoot, `malformed-fold-${malformedVersion}`, true, true, 'semver', '2.2.3', malformedVersion, 13, 13);
      const testBuildFixture: Tests_Cli_Utility_ChangelogTestBuild_TestBuildFixture = await createFixture(sandboxRoot, `malformed-test-build-${malformedVersion}`, true, true, 'semver', '2.2.3', malformedVersion, 13, 13);

      await writeEntry(releaseFixture['changelogDirectory'], 'example-app-apple', 'minor');

      process.chdir(releaseFixture['projectDirectory']);
      process.exitCode = undefined;

      const releaseErrorOutput: Tests_Cli_Utility_ChangelogTestBuild_ReleaseErrorOutput = await runAndCaptureErrors({
        release: true,
      });

      const applePackage: Tests_Cli_Utility_ChangelogTestBuild_ApplePackage = JSON.parse(await readFile(releaseFixture['applePackagePath'], 'utf-8'));

      strictEqual(process.exitCode, 1);
      strictEqual(releaseErrorOutput.includes(`Invalid version "${malformedVersion}" in "`), true);
      strictEqual(applePackage['version'], '2.2.3');

      const beforeAppleProject: Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleProject = await readFile(foldFixture['appleProjectPath'], 'utf-8');

      process.chdir(foldFixture['projectDirectory']);
      process.exitCode = undefined;

      const foldErrorOutput: Tests_Cli_Utility_ChangelogTestBuild_FoldErrorOutput = await runAndCaptureErrors({
        fold: true,
        add: true,
        package: 'example-app-apple',
        category: 'fixed',
        message: 'The Apple share sheet keeps its link.',
      });

      strictEqual(process.exitCode, 1);
      strictEqual(foldErrorOutput.includes(`Invalid version "${malformedVersion}" in "`), true);
      strictEqual(await readFile(foldFixture['appleProjectPath'], 'utf-8'), beforeAppleProject);

      const beforeAndroidGradle: Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidGradle = await readFile(testBuildFixture['androidGradlePath'], 'utf-8');

      process.chdir(testBuildFixture['projectDirectory']);
      process.exitCode = undefined;

      const testBuildErrorOutput: Tests_Cli_Utility_ChangelogTestBuild_TestBuildErrorOutput = await runAndCaptureErrors({
        testBuild: true,
        version: '2.4.0',
      });

      strictEqual(process.exitCode, 1);
      strictEqual(testBuildErrorOutput.includes(`Invalid version "${malformedVersion}" in "`), true);
      strictEqual(await readFile(testBuildFixture['androidGradlePath'], 'utf-8'), beforeAndroidGradle);
    }

    process.exitCode = undefined;

    return;
  });

  return;
});
