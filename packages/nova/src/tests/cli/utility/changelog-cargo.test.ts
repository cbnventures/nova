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

import prompts from 'prompts';
import {
  afterAll,
  describe,
  it,
  vi,
} from 'vitest';

import { Runner as CliUtilityChangelog } from '../../../cli/utility/changelog.js';

import type {
  Tests_Cli_Utility_ChangelogCargo_AppDirectory,
  Tests_Cli_Utility_ChangelogCargo_CargoVersion,
  Tests_Cli_Utility_ChangelogCargo_LockContent,
  Tests_Cli_Utility_ChangelogCargo_ManifestContent,
  Tests_Cli_Utility_ChangelogCargo_OriginalCwd,
  Tests_Cli_Utility_ChangelogCargo_ProjectDirectory,
  Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_WriteProject_CargoVersion,
  Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_WriteProject_ProjectDirectory,
  Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_WriteProject_Returns,
  Tests_Cli_Utility_ChangelogCargo_SandboxRoot,
  Tests_Cli_Utility_ChangelogCargo_TemporaryPrefix,
  Tests_Cli_Utility_ChangelogCargo_UpdatedAppPackage,
  Tests_Cli_Utility_ChangelogCargo_UpdatedLock,
  Tests_Cli_Utility_ChangelogCargo_UpdatedManifest,
  Tests_Cli_Utility_ChangelogCargo_UpdatedPackage,
  Tests_Cli_Utility_ChangelogCargo_WorkspaceDirectory,
} from '../../../types/tests/cli/utility/changelog-cargo.test.d.ts';

vi.mock('prompts', () => {
  return {
    default: vi.fn(),
  };
});

/**
 * Tests - CLI - Utility - Changelog Cargo - Run Cargo Releases.
 *
 * @since 0.60.0
 */
describe.sequential('run Cargo releases', async () => {
  const originalCwd: Tests_Cli_Utility_ChangelogCargo_OriginalCwd = process.cwd();
  const temporaryPrefix: Tests_Cli_Utility_ChangelogCargo_TemporaryPrefix = join(tmpdir(), `nova-${'cargo-changelog'}-`);
  const sandboxRoot: Tests_Cli_Utility_ChangelogCargo_SandboxRoot = await mkdtemp(temporaryPrefix);

  /**
   * Tests - CLI - Utility - Changelog Cargo - Write Project.
   *
   * Writes a project with one Rust package workspace at "1.4.0" and a pending patch
   * entry, so each test changes only the version written into "Cargo.toml".
   *
   * @param {Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_WriteProject_ProjectDirectory} projectDirectory - Project directory.
   * @param {Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_WriteProject_CargoVersion}     cargoVersion     - Cargo version.
   *
   * @returns {Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_WriteProject_Returns}
   *
   * @since 0.60.0
   */
  async function writeProject(projectDirectory: Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_WriteProject_ProjectDirectory, cargoVersion: Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_WriteProject_CargoVersion): Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_WriteProject_Returns {
    const workspaceDirectory: Tests_Cli_Utility_ChangelogCargo_WorkspaceDirectory = join(projectDirectory, 'packages', 'core');

    await Promise.all([
      mkdir(join(projectDirectory, '.changelog'), { recursive: true }),
      mkdir(workspaceDirectory, { recursive: true }),
    ]);

    await Promise.all([
      writeFile(join(projectDirectory, 'package.json'), `${JSON.stringify({ name: 'example' }, null, 2)}\n`, 'utf-8'),
      writeFile(join(projectDirectory, 'nova.config.json'), `${JSON.stringify({
        project: {
          name: {
            slug: 'example',
          },
        },
        workspaces: {
          './packages/core': {
            name: 'example-package-core',
            role: 'package',
            policy: 'trackable',
          },
        },
      }, null, 2)}\n`, 'utf-8'),
      writeFile(join(workspaceDirectory, 'package.json'), `${JSON.stringify({
        name: 'example-package-core',
        version: '1.4.0',
      }, null, 2)}\n`, 'utf-8'),
      writeFile(join(workspaceDirectory, 'Cargo.toml'), [
        '[package]',
        'name = "example-core"',
        `version = "${cargoVersion}"`,
        'edition = "2021"',
        '',
      ].join('\n'), 'utf-8'),
      writeFile(join(workspaceDirectory, 'Cargo.lock'), [
        'version = 4',
        '',
        '[[package]]',
        'name = "example-core"',
        `version = "${cargoVersion}"`,
        '',
      ].join('\n'), 'utf-8'),
      writeFile(join(projectDirectory, '.changelog', 'cargo-release.md'), [
        '---',
        'package: "example-package-core"',
        'category: fixed',
        'bump: patch',
        '---',
        '',
        'Fixed the shared core.',
        '',
      ].join('\n'), 'utf-8'),
    ]);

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

  it('moves Cargo.toml and the local Cargo.lock entry with the release', async () => {
    const projectDirectory: Tests_Cli_Utility_ChangelogCargo_ProjectDirectory = join(sandboxRoot, 'cargo-release');
    const workspaceDirectory: Tests_Cli_Utility_ChangelogCargo_WorkspaceDirectory = join(projectDirectory, 'packages', 'core');
    const cargoVersion: Tests_Cli_Utility_ChangelogCargo_CargoVersion = '1.4.0';

    await writeProject(projectDirectory, cargoVersion);

    process.chdir(projectDirectory);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      release: true,
    });

    const updatedPackage: Tests_Cli_Utility_ChangelogCargo_UpdatedPackage = JSON.parse(await readFile(join(workspaceDirectory, 'package.json'), 'utf-8'));
    const updatedManifest: Tests_Cli_Utility_ChangelogCargo_UpdatedManifest = await readFile(join(workspaceDirectory, 'Cargo.toml'), 'utf-8');
    const updatedLock: Tests_Cli_Utility_ChangelogCargo_UpdatedLock = await readFile(join(workspaceDirectory, 'Cargo.lock'), 'utf-8');

    strictEqual(process.exitCode, undefined);
    strictEqual(updatedPackage['version'], '1.4.1');
    strictEqual(updatedManifest.includes('version = "1.4.1"'), true);
    strictEqual(updatedLock.includes([
      'name = "example-core"',
      'version = "1.4.1"',
    ].join('\n')), true);

    return;
  });

  it('stops before writing anything when Cargo.toml has drifted from package.json', async () => {
    const projectDirectory: Tests_Cli_Utility_ChangelogCargo_ProjectDirectory = join(sandboxRoot, 'cargo-drift');
    const workspaceDirectory: Tests_Cli_Utility_ChangelogCargo_WorkspaceDirectory = join(projectDirectory, 'packages', 'core');
    const cargoVersion: Tests_Cli_Utility_ChangelogCargo_CargoVersion = '0.1.0';

    await writeProject(projectDirectory, cargoVersion);

    const manifestContent: Tests_Cli_Utility_ChangelogCargo_ManifestContent = await readFile(join(workspaceDirectory, 'Cargo.toml'), 'utf-8');
    const lockContent: Tests_Cli_Utility_ChangelogCargo_LockContent = await readFile(join(workspaceDirectory, 'Cargo.lock'), 'utf-8');

    process.chdir(projectDirectory);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({
      release: true,
    });

    const updatedPackage: Tests_Cli_Utility_ChangelogCargo_UpdatedPackage = JSON.parse(await readFile(join(workspaceDirectory, 'package.json'), 'utf-8'));

    strictEqual(process.exitCode, 1);
    strictEqual(updatedPackage['version'], '1.4.0');
    strictEqual(await readFile(join(workspaceDirectory, 'Cargo.toml'), 'utf-8'), manifestContent);
    strictEqual(await readFile(join(workspaceDirectory, 'Cargo.lock'), 'utf-8'), lockContent);

    process.exitCode = undefined;

    return;
  });

  it('rechecks Cargo after confirmation and writes nothing when it changed meanwhile', async () => {
    const projectDirectory: Tests_Cli_Utility_ChangelogCargo_ProjectDirectory = join(sandboxRoot, 'cargo-confirm-drift');
    const workspaceDirectory: Tests_Cli_Utility_ChangelogCargo_WorkspaceDirectory = join(projectDirectory, 'packages', 'core');
    const appDirectory: Tests_Cli_Utility_ChangelogCargo_AppDirectory = join(projectDirectory, 'packages', 'app');
    const cargoVersion: Tests_Cli_Utility_ChangelogCargo_CargoVersion = '1.4.0';

    await writeProject(projectDirectory, cargoVersion);
    await mkdir(appDirectory, { recursive: true });

    await Promise.all([
      writeFile(join(projectDirectory, 'nova.config.json'), `${JSON.stringify({
        project: {
          name: {
            slug: 'example',
          },
        },
        workspaces: {
          './packages/app': {
            name: 'example-package-app',
            role: 'package',
            policy: 'trackable',
          },
          './packages/core': {
            name: 'example-package-core',
            role: 'package',
            policy: 'trackable',
          },
        },
      }, null, 2)}\n`, 'utf-8'),
      writeFile(join(appDirectory, 'package.json'), `${JSON.stringify({
        name: 'example-package-app',
        version: '2.0.0',
      }, null, 2)}\n`, 'utf-8'),
      writeFile(join(projectDirectory, '.changelog', 'app-release.md'), [
        '---',
        'package: "example-package-app"',
        'category: fixed',
        'bump: patch',
        '---',
        '',
        'Fixed the app.',
        '',
      ].join('\n'), 'utf-8'),
    ]);

    vi.mocked(prompts)
      .mockResolvedValueOnce({ action: 'release' })
      .mockImplementationOnce(async () => {
        await writeFile(join(workspaceDirectory, 'Cargo.toml'), [
          '[package]',
          'name = "example-core"',
          'version = "9.9.9"',
          '',
        ].join('\n'), 'utf-8');

        return { confirm: true };
      });

    process.chdir(projectDirectory);
    process.exitCode = undefined;

    await CliUtilityChangelog.run({});

    const updatedPackage: Tests_Cli_Utility_ChangelogCargo_UpdatedPackage = JSON.parse(await readFile(join(workspaceDirectory, 'package.json'), 'utf-8'));
    const updatedAppPackage: Tests_Cli_Utility_ChangelogCargo_UpdatedAppPackage = JSON.parse(await readFile(join(appDirectory, 'package.json'), 'utf-8'));
    const updatedLock: Tests_Cli_Utility_ChangelogCargo_UpdatedLock = await readFile(join(workspaceDirectory, 'Cargo.lock'), 'utf-8');

    strictEqual(vi.mocked(prompts).mock.calls.length, 2);
    strictEqual(process.exitCode, 1);
    strictEqual(updatedPackage['version'], '1.4.0');
    strictEqual(updatedAppPackage['version'], '2.0.0');
    strictEqual(updatedLock.includes('version = "1.4.0"'), true);

    process.exitCode = undefined;

    return;
  });

  return;
});
