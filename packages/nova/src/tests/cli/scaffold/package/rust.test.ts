import {
  deepStrictEqual,
  ok,
  rejects,
  strictEqual,
} from 'node:assert/strict';
import {
  access,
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

import { Runner as CliScaffoldPackageRust } from '../../../../cli/scaffold/package/rust.js';
import { Runner as LibCargoManifest } from '../../../../lib/cargo-manifest.js';
import { findPackageScriptContractViolations } from '../../../../lib/package-scripts.js';
import { getScaffoldVersion } from '../../../../lib/scaffold-versions.js';

import type {
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_CargoPlan,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_FfiLibrary,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_FfiManifest,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_PackageJson,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_ProjectDirectory,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_ScriptNames,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_Toolchain,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_UniffiConfig,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_WorkspaceDirectory,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_WorkspaceManifest,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_CargoPlan,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfigPath,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_PackageJson,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_ProjectDirectory,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_ScriptNames,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_Toolchain,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_WorkspaceDirectory,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_WorkspaceManifest,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_CreateProject_ProjectDirectory,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_CreateProject_Returns,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_OriginalCwd,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_RefusesALeadingDigit_ProjectDirectory,
  Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_SandboxRoot,
} from '../../../../types/tests/cli/scaffold/package/rust.test.d.ts';

/**
 * Tests - CLI - Scaffold - Package - Rust - Run.
 *
 * @since 0.60.0
 */
describe.sequential('CliScaffoldPackageRust.run', async () => {
  const originalCwd: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_OriginalCwd = process.cwd();
  const sandboxRoot: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_SandboxRoot = await mkdtemp(join(tmpdir(), 'nova-scaffold-rust-'));

  /**
   * Tests - CLI - Scaffold - Package - Rust - Create Project.
   *
   * @param {Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_CreateProject_ProjectDirectory} projectDirectory - Project directory.
   *
   * @returns {Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_CreateProject_Returns}
   *
   * @since 0.60.0
   */
  async function createProject(projectDirectory: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_CreateProject_ProjectDirectory): Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_CreateProject_Returns {
    await mkdir(projectDirectory, { recursive: true });

    await Promise.all([
      writeFile(join(projectDirectory, 'package.json'), `${JSON.stringify({
        name: 'rust-project',
        private: true,
        workspaces: ['packages/*'],
      }, null, 2)}\n`, 'utf-8'),
      writeFile(join(projectDirectory, 'nova.config.json'), `${JSON.stringify({
        project: {
          name: {
            slug: 'rust-project',
            title: 'Rust Project',
          },
          platforms: ['nodejs'],
        },
        workspaces: {
          './': {
            name: 'rust-project',
            role: 'project',
            policy: 'freezable',
          },
        },
      }, null, 2)}\n`, 'utf-8'),
    ]);

    process.chdir(projectDirectory);

    return;
  }

  afterAll(async () => {
    process.chdir(originalCwd);

    await rm(sandboxRoot, {
      force: true,
      recursive: true,
    });

    return;
  });

  afterEach(() => {
    process.exitCode = undefined;

    return;
  });

  it('adds a plain workspace', async () => {
    const projectDirectory: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_ProjectDirectory = join(sandboxRoot, 'plain');
    const workspaceDirectory: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_WorkspaceDirectory = join(projectDirectory, 'packages', 'text-tools');
    const novaConfigPath: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfigPath = join(projectDirectory, 'nova.config.json');

    await createProject(projectDirectory);

    await CliScaffoldPackageRust.run({
      install: false,
      nonInteractive: true,
      output: './packages/text-tools',
      workspaceName: 'text-tools',
    });

    await Promise.all([
      access(join(workspaceDirectory, 'crates', 'text-tools-core', 'Cargo.toml')),
      access(join(workspaceDirectory, 'crates', 'text-tools-core', 'src', 'lib.rs')),
      access(join(workspaceDirectory, 'scripts', 'rust.mjs')),
    ]);

    await rejects(access(join(workspaceDirectory, 'crates', 'text-tools-ffi')));
    await rejects(access(join(workspaceDirectory, 'crates', 'text-tools-bindgen')));
    await rejects(access(join(workspaceDirectory, 'scripts', 'bindings.mjs')));

    const packageJson: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_PackageJson = JSON.parse(await readFile(join(workspaceDirectory, 'package.json'), 'utf-8')) as Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_PackageJson;
    const workspaceManifest: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_WorkspaceManifest = await readFile(join(workspaceDirectory, 'Cargo.toml'), 'utf-8');
    const toolchain: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_Toolchain = await readFile(join(workspaceDirectory, 'rust-toolchain.toml'), 'utf-8');
    const cargoPlan: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_CargoPlan = await LibCargoManifest.plan(workspaceDirectory, packageJson['version'], packageJson['version']);
    const novaConfig: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig = JSON.parse(await readFile(novaConfigPath, 'utf-8')) as Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig;
    const scriptNames: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_ScriptNames = Object.keys(packageJson['scripts']);

    strictEqual(process.exitCode, undefined);
    ok(workspaceManifest.includes(`version = "${packageJson['version']}"`));
    ok(workspaceManifest.includes('resolver = "3"'));
    ok(workspaceManifest.includes([
      'members = [',
      '  "crates/text-tools-core",',
      ']',
    ].join('\n')));
    ok(toolchain.includes(`channel = "${getScaffoldVersion('rustToolchain')}"`));
    strictEqual(toolchain.includes('targets'), false);
    ok(cargoPlan !== undefined);
    strictEqual(cargoPlan['currentVersion'], packageJson['version']);
    deepStrictEqual(cargoPlan['crateNames'], ['text-tools-core']);
    strictEqual(packageJson['scripts']['build:release'], 'node ./scripts/rust.mjs cargo build --workspace --release');
    strictEqual(packageJson['scripts']['check:lint'], 'node ./scripts/rust.mjs cargo clippy --workspace --all-targets -- -D warnings');
    strictEqual(scriptNames.some((scriptName) => scriptName.startsWith('bindings') || scriptName.startsWith('check:target-')), false);
    ok(novaConfig['project']['platforms'].includes('rust'));
    deepStrictEqual(novaConfig['workspaces']['./packages/text-tools'], {
      name: packageJson['name'],
      role: 'package',
      policy: 'trackable',
    });

    return;
  });

  it('adds a bindings workspace', async () => {
    const projectDirectory: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_ProjectDirectory = join(sandboxRoot, 'bindings');
    const workspaceDirectory: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_WorkspaceDirectory = join(projectDirectory, 'packages', 'text-tools');

    await createProject(projectDirectory);

    await CliScaffoldPackageRust.run({
      bindings: true,
      install: false,
      nonInteractive: true,
      output: './packages/text-tools',
      workspaceName: 'text-tools',
    });

    await Promise.all([
      access(join(workspaceDirectory, 'crates', 'text-tools-bindgen', 'src', 'main.rs')),
      access(join(workspaceDirectory, 'crates', 'text-tools-core', 'src', 'lib.rs')),
      access(join(workspaceDirectory, 'scripts', 'bindings.mjs')),
    ]);

    const packageJson: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_PackageJson = JSON.parse(await readFile(join(workspaceDirectory, 'package.json'), 'utf-8')) as Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_PackageJson;
    const workspaceManifest: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_WorkspaceManifest = await readFile(join(workspaceDirectory, 'Cargo.toml'), 'utf-8');
    const ffiManifest: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_FfiManifest = await readFile(join(workspaceDirectory, 'crates', 'text-tools-ffi', 'Cargo.toml'), 'utf-8');
    const ffiLibrary: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_FfiLibrary = await readFile(join(workspaceDirectory, 'crates', 'text-tools-ffi', 'src', 'lib.rs'), 'utf-8');
    const uniffiConfig: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_UniffiConfig = await readFile(join(workspaceDirectory, 'crates', 'text-tools-ffi', 'uniffi.toml'), 'utf-8');
    const toolchain: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_Toolchain = await readFile(join(workspaceDirectory, 'rust-toolchain.toml'), 'utf-8');
    const cargoPlan: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_CargoPlan = await LibCargoManifest.plan(workspaceDirectory, packageJson['version'], packageJson['version']);
    const scriptNames: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_ScriptNames = Object.keys(packageJson['scripts']);

    strictEqual(process.exitCode, undefined);
    ok(workspaceManifest.includes(`uniffi = "=${getScaffoldVersion('uniffi')}"`));
    ok(ffiManifest.includes('text-tools-core = { path = "../text-tools-core" }'));
    ok(ffiLibrary.includes('text_tools_core::greeting(name)'));
    ok(uniffiConfig.includes('package_name = "uniffi.text_tools"'));
    ok(toolchain.includes('"aarch64-linux-android"'));
    ok(toolchain.includes('"aarch64-apple-ios-sim"'));
    ok(cargoPlan !== undefined);
    strictEqual(cargoPlan['currentVersion'], packageJson['version']);
    deepStrictEqual([...cargoPlan['crateNames']].sort(), [
      'text-tools-bindgen',
      'text-tools-core',
      'text-tools-ffi',
    ]);
    strictEqual(packageJson['scripts']['check:target-android'], 'node ./scripts/rust.mjs cargo check --package text-tools-ffi --target aarch64-linux-android');
    strictEqual(packageJson['scripts']['check:target-ios'], 'node ./scripts/rust.mjs cargo check --package text-tools-ffi --target aarch64-apple-ios');
    strictEqual(packageJson['scripts']['check:target-ios-simulator'], 'node ./scripts/rust.mjs cargo check --package text-tools-ffi --target aarch64-apple-ios-sim');
    strictEqual(packageJson['scripts']['bindings'], 'nova utility run-scripts --sequential "bindings:*"');
    strictEqual(packageJson['scripts']['bindings:build'], 'node ./scripts/rust.mjs cargo build --release --package text-tools-ffi');
    strictEqual(packageJson['scripts']['bindings:swift'], 'node ./scripts/bindings.mjs swift');
    strictEqual(packageJson['scripts']['bindings:kotlin'], 'node ./scripts/bindings.mjs kotlin');
    strictEqual(packageJson['scripts']['bindings:android'], `node ./scripts/rust.mjs cargo ndk --target arm64-v8a --target armeabi-v7a --target x86_64 --platform ${getScaffoldVersion('androidMinSdk')} --output-dir ./build/bindings/jni-libs build --release --package text-tools-ffi`);
    deepStrictEqual(findPackageScriptContractViolations(packageJson['scripts']), []);
    ok(scriptNames.indexOf('check:target-android') < scriptNames.indexOf('build'));
    ok(scriptNames.indexOf('bindings:kotlin') > scriptNames.indexOf('bindings'));

    return;
  });

  it('refuses a leading digit', async () => {
    const projectDirectory: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_RefusesALeadingDigit_ProjectDirectory = join(sandboxRoot, 'leading-digit');

    await createProject(projectDirectory);

    await CliScaffoldPackageRust.run({
      install: false,
      nonInteractive: true,
      output: './packages/2d-tools',
      workspaceName: '2d-tools',
    });

    strictEqual(process.exitCode, 1);
    await rejects(access(join(projectDirectory, 'packages', '2d-tools')));

    return;
  });

  return;
});
