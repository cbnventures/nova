import { spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import {
  dirname,
  join,
  resolve,
} from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Generate Wrangler Types - Package Dir.
 *
 * Workspace directory that owns the generated worker-configuration.d.ts file.
 * Keeps Wrangler lookups anchored to this workspace regardless of shell cwd.
 *
 * @since 0.0.0
 */
const packageDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Generate Wrangler Types - Output File.
 *
 * Target path for the Wrangler-generated runtime type declarations.
 * Regenerated during check and build so worker-configuration.d.ts stays untracked.
 *
 * @since 0.0.0
 */
const outputFile = resolve(packageDir, 'worker-configuration.d.ts');

/**
 * Generate Wrangler Types - Local Config.
 *
 * Candidate path for a workspace-local gitignored wrangler.toml file.
 * Checked before the monorepo root so package settings take precedence.
 *
 * @since 0.0.0
 */
const localConfig = resolve(packageDir, 'wrangler.toml');

/**
 * Generate Wrangler Types - Root Config.
 *
 * Candidate path for a monorepo-root gitignored wrangler.toml file.
 * Used as a fallback when no workspace-local wrangler.toml is present.
 *
 * @since 0.0.0
 */
const rootConfig = resolve(packageDir, '..', '..', 'wrangler.toml');

/**
 * Generate Wrangler Types - Wrangler Config.
 *
 * Resolved wrangler.toml path when a local or root configuration exists.
 * Falls back to a temporary minimal config in CI when no local file is present.
 *
 * @since 0.0.0
 */
let wranglerConfig = undefined;

/**
 * Generate Wrangler Types - Temp Dir.
 *
 * Temporary directory created when synthesizing a minimal wrangler.toml in CI.
 * Always removed in the finally block after Wrangler finishes.
 *
 * @since 0.0.0
 */
let tempDir = undefined;

if (existsSync(localConfig) === true) {
  wranglerConfig = localConfig;
} else if (existsSync(rootConfig) === true) {
  wranglerConfig = rootConfig;
}

try {
  if (wranglerConfig === undefined) {
    tempDir = mkdtempSync(join(tmpdir(), 'nova-wrangler-types-'));
    wranglerConfig = join(tempDir, 'wrangler.toml');

    /**
     * Generate Wrangler Types - Temp Config.
     *
     * Minimal valid Wrangler configuration used when no local wrangler.toml
     * exists so CI generates matching Worker runtime types cleanly.
     *
     * @since 0.0.0
     */
    const tempConfig = [
      'name = "[__WORKSPACE_NAME__]"',
      'compatibility_date = "[__SCAFFOLD_VERSION_CLOUDFLARE_COMPATIBILITY_DATE__]"',
      '',
    ].join('\n');

    writeFileSync(wranglerConfig, tempConfig, 'utf-8');
  }

  /**
   * Generate Wrangler Types - Wrangler Path.
   *
   * Resolves the installed Wrangler CLI entry point from this workspace.
   * Avoids relying on a global binary or shell PATH shim during type generation.
   *
   * @since 0.0.0
   */
  const wranglerPath = createRequire(import.meta.url).resolve('wrangler');

  /**
   * Generate Wrangler Types - Result.
   *
   * Executes Wrangler type generation against the active wrangler.toml.
   * Propagates any non-zero exit status to the calling check or build script.
   *
   * @since 0.0.0
   */
  const result = spawnSync(process.execPath, [
    wranglerPath,
    'types',
    '--config',
    wranglerConfig,
    outputFile,
  ], {
    cwd: packageDir,
    stdio: 'inherit',
  });

  if (result['status'] !== 0) {
    process.exitCode = result['status'] ?? 1;
  } else {
    /**
     * Generate Wrangler Types - Content.
     *
     * Raw declaration file emitted by Wrangler before removing build-output references.
     * Read from disk so GlobalProps can be stripped when present.
     *
     * @since 0.0.0
     */
    const content = readFileSync(outputFile, 'utf-8');

    /**
     * Generate Wrangler Types - Global Props Pattern Source.
     *
     * Regular expression source matching the Cloudflare.GlobalProps interface block.
     * Kept as a named constant so Wrangler's build-output reference can be stripped cleanly.
     *
     * @since 0.0.0
     */
    const globalPropsPatternSource = '\\tinterface GlobalProps \\{[^}]*\\}\\n';

    /**
     * Generate Wrangler Types - Global Props Pattern.
     *
     * Compiled matcher for the Cloudflare.GlobalProps interface emitted by Wrangler.
     * Removes the mainModule import that points at the gitignored build output.
     *
     * @since 0.0.0
     */
    const globalPropsPattern = new RegExp(globalPropsPatternSource, 's');

    /**
     * Generate Wrangler Types - Stripped.
     *
     * Declaration contents with the GlobalProps interface removed.
     * Written back to disk only when Wrangler emitted that block.
     *
     * @since 0.0.0
     */
    const stripped = content.replace(globalPropsPattern, '');

    if (stripped !== content) {
      writeFileSync(outputFile, stripped);

      process.stdout.write('generate-wrangler-types: Stripped GlobalProps interface (references build output).\n');
    }
  }
} finally {
  if (tempDir !== undefined) {
    rmSync(tempDir, {
      force: true,
      recursive: true,
    });
  }
}
