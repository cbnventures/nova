import { spawnSync } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

/**
 * Bindings - Language.
 *
 * Names the foreign language to generate, passed by the "bindings:swift" or
 * "bindings:kotlin" package script.
 *
 * @since UNRELEASED
 */
const language = process.argv[2] ?? '';

/**
 * Bindings - Supported Languages.
 *
 * Lists the languages UniFFI generates for this workspace. Other languages
 * stop the script before Cargo runs.
 *
 * @since UNRELEASED
 */
const supportedLanguages = [
  'kotlin',
  'swift',
];

/**
 * Bindings - Library Extensions.
 *
 * Maps each operating system to the file extension of the dynamic library that
 * "cargo build" produces for the FFI crate. Linux and other systems use ".so".
 *
 * @since UNRELEASED
 */
const libraryExtensions = new Map([
  [
    'darwin',
    'dylib',
  ],
  [
    'win32',
    'dll',
  ],
]);

/**
 * Bindings - Library Prefix.
 *
 * Holds the prefix of the FFI library file name, which Windows writes without
 * the "lib" prefix used on other systems.
 *
 * @since UNRELEASED
 */
const libraryPrefix = (process.platform === 'win32') ? '' : 'lib';

/**
 * Bindings - Library Extension.
 *
 * Holds the dynamic library extension for the current operating system,
 * falling back to ".so" for Linux and other systems.
 *
 * @since UNRELEASED
 */
const libraryExtension = libraryExtensions.get(process.platform) ?? 'so';

/**
 * Bindings - Library File Name.
 *
 * Holds the FFI library file name that "bindings:build" writes to the release
 * target directory.
 *
 * @since UNRELEASED
 */
const libraryFileName = `${libraryPrefix}[__RUST_CRATE_IDENTIFIER__]_ffi.${libraryExtension}`;

/**
 * Bindings - Rust Script Path.
 *
 * Points at the Rust wrapper next to this script, so the generator runs with
 * the toolchain pinned in rust-toolchain.toml.
 *
 * @since UNRELEASED
 */
const rustScriptPath = fileURLToPath(new URL('./rust.mjs', import.meta.url));

if (supportedLanguages.includes(language) === false) {
  process.stderr.write(`Pass one of ${supportedLanguages.join(', ')}, for example "node ./scripts/bindings.mjs swift".\n`);

  process.exitCode = 2;
} else {
  /**
   * Bindings - Result.
   *
   * Runs the workspace's own UniFFI generator against the release FFI library,
   * which "bindings:build" produces first.
   *
   * @since UNRELEASED
   */
  const result = spawnSync(process.execPath, [
    rustScriptPath,
    'cargo',
    'run',
    '--release',
    '--package',
    '[__WORKSPACE_NAME__]-bindgen',
    '--',
    'generate',
    '--library',
    path.join('target', 'release', libraryFileName),
    '--language',
    language,
    '--out-dir',
    path.join('build', 'bindings', language),
    '--no-format',
  ], {
    stdio: 'inherit',
  });

  if (result.error !== undefined) {
    process.stderr.write(`${result.error.message}\n`);
  }

  process.exitCode = result.status ?? 1;
}
