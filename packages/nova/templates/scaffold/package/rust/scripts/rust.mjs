import { spawnSync } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';

/**
 * Rust - Command Arguments.
 *
 * Holds the Rust tool name followed by the arguments passed to it from the
 * package script, such as "cargo test --workspace".
 *
 * @since UNRELEASED
 */
const commandArguments = process.argv.slice(2);

/**
 * Rust - Installation.
 *
 * Installs the toolchain, components, and targets pinned in
 * rust-toolchain.toml. rustup skips the download when they are present.
 *
 * @since UNRELEASED
 */
const installation = (commandArguments.length === 0) ? undefined : spawnSync('rustup', [
  'toolchain',
  'install',
], {
  encoding: 'utf-8',
});

/**
 * Rust - Installed.
 *
 * Tells whether rustup ran and the pinned toolchain is ready to use. The
 * remaining rustup calls only run after this succeeds.
 *
 * @since UNRELEASED
 */
const installed = (
  installation !== undefined
  && installation.error === undefined
  && installation.status === 0
);

/**
 * Rust - Active Toolchain.
 *
 * Asks rustup which toolchain rust-toolchain.toml selects for this
 * workspace.
 *
 * @since UNRELEASED
 */
const activeToolchain = (installed === true) ? spawnSync('rustup', [
  'show',
  'active-toolchain',
], {
  encoding: 'utf-8',
}) : undefined;

/**
 * Rust - Resolution.
 *
 * Asks rustup for the path of the requested tool so its toolchain directory
 * can lead PATH. Some rustup installs, such as Homebrew, do not put the
 * cargo and rustc proxies on PATH.
 *
 * @since UNRELEASED
 */
const resolution = (installed === true) ? spawnSync('rustup', [
  'which',
  commandArguments[0] ?? '',
], {
  encoding: 'utf-8',
}) : undefined;

if (installation === undefined) {
  process.stderr.write('Pass a Rust tool followed by its arguments, for example "node ./scripts/rust.mjs cargo test".\n');

  process.exitCode = 2;
} else if (installation.error !== undefined) {
  process.stderr.write('rustup was not found on PATH. Install Rust from https://rustup.rs, then run this command again.\n');

  process.exitCode = 1;
} else if (installation.status !== 0) {
  process.stderr.write(`${installation.stdout}${installation.stderr}`);

  process.exitCode = installation.status ?? 1;
} else if (activeToolchain === undefined || activeToolchain.status !== 0) {
  process.stderr.write((activeToolchain !== undefined) ? activeToolchain.stderr : 'rustup could not report the active toolchain.\n');

  process.exitCode = 1;
} else if (resolution === undefined || resolution.status !== 0) {
  process.stderr.write((resolution !== undefined) ? resolution.stderr : 'rustup could not find the requested tool.\n');

  process.exitCode = 1;
} else {
  /**
   * Rust - Toolchain Name.
   *
   * Holds the toolchain name, which rustup prints before the reason it is
   * active.
   *
   * @since UNRELEASED
   */
  const toolchainName = activeToolchain.stdout.trim().split(' ')[0] ?? '';

  /**
   * Rust - Toolchain Directory.
   *
   * Holds the directory of the resolved tool, which also contains cargo and
   * rustc for the pinned toolchain.
   *
   * @since UNRELEASED
   */
  const toolchainDirectory = path.dirname(resolution.stdout.trim());

  /**
   * Rust - Result.
   *
   * Runs the tool through "rustup run" so it gets the same environment as
   * the rustup proxies, with the toolchain directory first on PATH.
   *
   * @since UNRELEASED
   */
  const result = spawnSync('rustup', [
    'run',
    toolchainName,
    ...commandArguments,
  ], {
    env: {
      ...process.env,
      PATH: `${toolchainDirectory}${path.delimiter}${process.env['PATH'] ?? ''}`,
    },
    stdio: 'inherit',
  });

  if (result.error !== undefined) {
    process.stderr.write(`${result.error.message}\n`);
  }

  process.exitCode = result.status ?? 1;
}
