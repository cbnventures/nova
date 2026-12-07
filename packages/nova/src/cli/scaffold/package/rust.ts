import {
  LIB_REGEX_PATTERN_RUST_CRATE_LEADING_DIGIT,
  LIB_REGEX_PLACEHOLDER_RUST_BINDINGS,
  LIB_REGEX_PLACEHOLDER_RUST_CRATE_IDENTIFIER,
} from '../../../lib/regex.js';
import { getScaffoldVersion } from '../../../lib/scaffold-versions.js';
import {
  runScaffold,
  updateScaffoldPackageJson,
} from '../../../lib/scaffold.js';
import { Logger } from '../../../toolkit/index.js';

import type {
  Cli_Scaffold_Package_Rust_CompletionNotes,
  Cli_Scaffold_Package_Rust_ResolveBindingsScripts_Returns,
  Cli_Scaffold_Package_Rust_ResolveBindingsScripts_WorkspaceName,
  Cli_Scaffold_Package_Rust_ResolveWorkspaceTemplateSubpaths_Answers,
  Cli_Scaffold_Package_Rust_ResolveWorkspaceTemplateSubpaths_Returns,
  Cli_Scaffold_Package_Rust_Runner_ResolveReplacements_ConfigRoot,
  Cli_Scaffold_Package_Rust_Runner_ResolveReplacements_Returns,
  Cli_Scaffold_Package_Rust_Runner_ResolveReplacements_WorkspaceName,
  Cli_Scaffold_Package_Rust_Runner_Run_Options,
  Cli_Scaffold_Package_Rust_Runner_Run_Returns,
  Cli_Scaffold_Package_Rust_TemplateQuestions,
} from '../../../types/cli/scaffold/package/rust.d.ts';

/**
 * CLI - Scaffold - Package - Rust - Template Questions.
 *
 * Keeps the default workspace a plain Rust library while allowing it to opt
 * into UniFFI bindings for Swift and Kotlin clients.
 *
 * @since 0.60.0
 */
export const cliScaffoldPackageRustTemplateQuestions: Cli_Scaffold_Package_Rust_TemplateQuestions = [{
  choices: [
    {
      title: 'No (default)',
      description: 'Create a plain Rust library workspace',
      replacement: 'false',
      value: 'disabled',
    },
    {
      title: 'Yes',
      description: 'Add UniFFI FFI and bindgen crates for Swift and Kotlin bindings',
      replacement: 'true',
      value: 'enabled',
    },
  ],
  defaultValue: 'disabled',
  flag: '--bindings',
  flagValue: 'enabled',
  initial: 0,
  message: 'Add UniFFI bindings for Swift and Kotlin?',
  name: 'bindings',
  placeholder: LIB_REGEX_PLACEHOLDER_RUST_BINDINGS,
}];

/**
 * CLI - Scaffold - Package - Rust - Completion Notes.
 *
 * Tells the user how the pinned Rust toolchain becomes available, because the
 * workspace scripts resolve every Rust tool through rustup.
 *
 * @since 0.60.0
 */
const completionNotes: Cli_Scaffold_Package_Rust_CompletionNotes = ['Install Rust with rustup (https://rustup.rs); the toolchain pinned in rust-toolchain.toml installs on first use.'];

/**
 * CLI - Scaffold - Package - Rust - Resolve Bindings Scripts.
 *
 * Builds the package scripts that check the FFI crate for mobile targets and
 * generate Swift, Kotlin, and Android native libraries.
 *
 * @param {Cli_Scaffold_Package_Rust_ResolveBindingsScripts_WorkspaceName} workspaceName - Workspace name.
 *
 * @returns {Cli_Scaffold_Package_Rust_ResolveBindingsScripts_Returns}
 *
 * @since 0.60.0
 */
export function resolveBindingsScripts(workspaceName: Cli_Scaffold_Package_Rust_ResolveBindingsScripts_WorkspaceName): Cli_Scaffold_Package_Rust_ResolveBindingsScripts_Returns {
  return {
    'check:target-android': `node ./scripts/rust.mjs cargo check --package ${workspaceName}-ffi --target aarch64-linux-android`,
    'check:target-ios': `node ./scripts/rust.mjs cargo check --package ${workspaceName}-ffi --target aarch64-apple-ios`,
    'check:target-ios-simulator': `node ./scripts/rust.mjs cargo check --package ${workspaceName}-ffi --target aarch64-apple-ios-sim`,
    'bindings': 'nova utility run-scripts --sequential "bindings:*"',
    'bindings:build': `node ./scripts/rust.mjs cargo build --release --package ${workspaceName}-ffi`,
    'bindings:swift': 'node ./scripts/bindings.mjs swift',
    'bindings:kotlin': 'node ./scripts/bindings.mjs kotlin',
    'bindings:android': `node ./scripts/rust.mjs cargo ndk --target arm64-v8a --target armeabi-v7a --target x86_64 --platform ${getScaffoldVersion('androidMinSdk')} --output-dir ./build/bindings/jni-libs build --release --package ${workspaceName}-ffi`,
  };
}

/**
 * CLI - Scaffold - Package - Rust - Resolve Workspace Template Subpaths.
 *
 * Picks exactly one layer for the workspace manifest and toolchain file, because
 * template layers are written together and must never share a file path.
 *
 * @param {Cli_Scaffold_Package_Rust_ResolveWorkspaceTemplateSubpaths_Answers} answers - Answers.
 *
 * @returns {Cli_Scaffold_Package_Rust_ResolveWorkspaceTemplateSubpaths_Returns}
 *
 * @since 0.60.0
 */
function resolveWorkspaceTemplateSubpaths(answers: Cli_Scaffold_Package_Rust_ResolveWorkspaceTemplateSubpaths_Answers): Cli_Scaffold_Package_Rust_ResolveWorkspaceTemplateSubpaths_Returns {
  if (answers.get('bindings') === 'enabled') {
    return ['scaffold-options/package/rust/bindings'];
  }

  return ['scaffold-options/package/rust/library'];
}

/**
 * CLI - Scaffold - Package - Rust.
 *
 * Scaffolds a Cargo workspace whose version Nova keeps in step with the
 * workspace package.json, with optional UniFFI mobile bindings.
 *
 * @since 0.60.0
 */
export class Runner {
  /**
   * CLI - Scaffold - Package - Rust - Run.
   *
   * Delegates to the shared scaffold pipeline and registers a trackable Rust
   * package workspace.
   *
   * @param {Cli_Scaffold_Package_Rust_Runner_Run_Options} options - Options.
   *
   * @returns {Cli_Scaffold_Package_Rust_Runner_Run_Returns}
   *
   * @since 0.60.0
   */
  public static async run(options: Cli_Scaffold_Package_Rust_Runner_Run_Options): Cli_Scaffold_Package_Rust_Runner_Run_Returns {
    await runScaffold(options, {
      allowScriptProfiles: ['file-watching'],
      category: 'package',
      completionNotes,
      displayName: 'Rust',
      importMetaUrl: import.meta.url,
      platforms: ['rust'],
      primaryScript: 'build',
      publishesToNpm: false,
      resolveReplacements: Runner['resolveReplacements'],
      resolveWorkspaceTemplateSubpaths,
      templateQuestions: cliScaffoldPackageRustTemplateQuestions,
      templateSubpath: 'scaffold/package/rust',
      typeName: 'rust',
      workspaceFinalizer: async (workspaceDirectory, workspaceName, _configRoot, answers) => {
        if (answers.get('bindings') === 'enabled') {
          await updateScaffoldPackageJson(workspaceDirectory, {
            scripts: resolveBindingsScripts(workspaceName),
          });
        }

        return;
      },
    });

    return;
  }

  /**
   * CLI - Scaffold - Package - Rust - Resolve Replacements.
   *
   * Derives the snake_case crate identifier from the workspace name and stops
   * before any file is written when Cargo would reject the crate names.
   *
   * @param {Cli_Scaffold_Package_Rust_Runner_ResolveReplacements_WorkspaceName} workspaceName - Workspace name.
   * @param {Cli_Scaffold_Package_Rust_Runner_ResolveReplacements_ConfigRoot}    _configRoot   - Config root.
   *
   * @private
   *
   * @returns {Cli_Scaffold_Package_Rust_Runner_ResolveReplacements_Returns}
   *
   * @since 0.60.0
   */
  private static async resolveReplacements(workspaceName: Cli_Scaffold_Package_Rust_Runner_ResolveReplacements_WorkspaceName, _configRoot: Cli_Scaffold_Package_Rust_Runner_ResolveReplacements_ConfigRoot): Cli_Scaffold_Package_Rust_Runner_ResolveReplacements_Returns {
    if (LIB_REGEX_PATTERN_RUST_CRATE_LEADING_DIGIT.test(workspaceName) === true) {
      Logger.customize({
        name: 'CliScaffoldPackageRust.resolveReplacements',
        purpose: 'config',
      }).error(`The workspace name "${workspaceName}" starts with a digit, which Cargo does not allow in crate names. Choose a name that starts with a letter. No scaffold files were written.`);

      process.exitCode = 1;

      return undefined;
    }

    return new Map([[
      LIB_REGEX_PLACEHOLDER_RUST_CRATE_IDENTIFIER,
      workspaceName.replaceAll('-', '_'),
    ]]);
  }
}
