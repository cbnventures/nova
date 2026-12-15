import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import {
  dirname,
  relative,
  resolve,
  sep,
} from 'node:path';

import { APP_NAME } from '../../lib/item.js';
import { getWorkerEntryPath } from '../../lib/package-runtime.js';
import { loadConfigSync } from './config-io.js';

import type {
  Cli_Commands_Generate_BundleDirectory,
  Cli_Commands_Generate_GenerateWranglerToml_AccountId,
  Cli_Commands_Generate_GenerateWranglerToml_BundleConfigPath,
  Cli_Commands_Generate_GenerateWranglerToml_BundleDir,
  Cli_Commands_Generate_GenerateWranglerToml_BundleEntryPath,
  Cli_Commands_Generate_GenerateWranglerToml_CompatibilityDate,
  Cli_Commands_Generate_GenerateWranglerToml_Config,
  Cli_Commands_Generate_GenerateWranglerToml_ConfigPath,
  Cli_Commands_Generate_GenerateWranglerToml_EntryLines,
  Cli_Commands_Generate_GenerateWranglerToml_Lines,
  Cli_Commands_Generate_GenerateWranglerToml_OutputDir,
  Cli_Commands_Generate_GenerateWranglerToml_OutputPath,
  Cli_Commands_Generate_GenerateWranglerToml_RealBundleDir,
  Cli_Commands_Generate_GenerateWranglerToml_Returns,
  Cli_Commands_Generate_GenerateWranglerToml_Settings,
  Cli_Commands_Generate_GenerateWranglerToml_WorkerEntryImport,
  Cli_Commands_Generate_GenerateWranglerToml_WorkerEntryImportPath,
  Cli_Commands_Generate_GenerateWranglerToml_WorkerEntryPath,
  Cli_Commands_Generate_GenerateWranglerToml_WorkerEntryRelativePath,
  Cli_Commands_Generate_GenerateWranglerToml_WorkersDev,
  Cli_Commands_Generate_GetWranglerTomlPath_ConfigPath,
  Cli_Commands_Generate_GetWranglerTomlPath_Returns,
} from '../../types/cli/commands/generate.d.ts';

/**
 * Generate - Bundle Directory.
 *
 * Folder beside wrangler.toml that holds the generated Worker entry and config.
 * Keeping it inside .wrangler keeps generated deployment artifacts out of Git.
 *
 * @since 0.0.0
 */
const bundleDirectory: Cli_Commands_Generate_BundleDirectory = `.wrangler/${APP_NAME}`;

/**
 * Generate - Get Wrangler Toml Path.
 *
 * Places wrangler.toml beside the active config.json so each worker folder or
 * repository checkout maintains its own isolated Wrangler configuration.
 *
 * @param {Cli_Commands_Generate_GetWranglerTomlPath_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Commands_Generate_GetWranglerTomlPath_Returns}
 *
 * @since 0.0.0
 */
export function getWranglerTomlPath(configPath: Cli_Commands_Generate_GetWranglerTomlPath_ConfigPath): Cli_Commands_Generate_GetWranglerTomlPath_Returns {
  return resolve(dirname(configPath), 'wrangler.toml');
}

/**
 * Generate - Wrangler Toml.
 *
 * Emits a gitignored wrangler.toml beside config.json along with the staged
 * .wrangler/<pkg>/{worker.js, config.json} files calling createWorker(config).
 * Turns workers.dev on only when settings.base_domain is empty.
 *
 * @param {Cli_Commands_Generate_GenerateWranglerToml_ConfigPath} configPath   - Config path.
 * @param {Cli_Commands_Generate_GenerateWranglerToml_OutputPath} [outputPath] - Output path.
 * @param {Cli_Commands_Generate_GenerateWranglerToml_AccountId}  [accountId]  - Account id.
 *
 * @returns {Cli_Commands_Generate_GenerateWranglerToml_Returns}
 *
 * @since 0.0.0
 */
export function generateWranglerToml(
  configPath: Cli_Commands_Generate_GenerateWranglerToml_ConfigPath,
  outputPath: Cli_Commands_Generate_GenerateWranglerToml_OutputPath = getWranglerTomlPath(configPath),
  accountId?: Cli_Commands_Generate_GenerateWranglerToml_AccountId,
): Cli_Commands_Generate_GenerateWranglerToml_Returns {
  const config: Cli_Commands_Generate_GenerateWranglerToml_Config = loadConfigSync(configPath);
  const settings: Cli_Commands_Generate_GenerateWranglerToml_Settings = config['settings'];
  const workersDev: Cli_Commands_Generate_GenerateWranglerToml_WorkersDev = settings['base_domain'] === '';
  const compatibilityDate: Cli_Commands_Generate_GenerateWranglerToml_CompatibilityDate = '[__SCAFFOLD_VERSION_CLOUDFLARE_COMPATIBILITY_DATE__]';
  const outputDir: Cli_Commands_Generate_GenerateWranglerToml_OutputDir = dirname(outputPath);
  const bundleDir: Cli_Commands_Generate_GenerateWranglerToml_BundleDir = resolve(outputDir, bundleDirectory);
  const bundleConfigPath: Cli_Commands_Generate_GenerateWranglerToml_BundleConfigPath = resolve(bundleDir, 'config.json');
  const bundleEntryPath: Cli_Commands_Generate_GenerateWranglerToml_BundleEntryPath = resolve(bundleDir, 'worker.js');

  mkdirSync(bundleDir, { recursive: true });

  const realBundleDir: Cli_Commands_Generate_GenerateWranglerToml_RealBundleDir = realpathSync(bundleDir);
  const workerEntryPath: Cli_Commands_Generate_GenerateWranglerToml_WorkerEntryPath = realpathSync(getWorkerEntryPath());
  const workerEntryRelativePath: Cli_Commands_Generate_GenerateWranglerToml_WorkerEntryRelativePath = relative(realBundleDir, workerEntryPath);
  const workerEntryImportPath: Cli_Commands_Generate_GenerateWranglerToml_WorkerEntryImportPath = workerEntryRelativePath.split(sep).join('/');
  const workerEntryImport: Cli_Commands_Generate_GenerateWranglerToml_WorkerEntryImport = JSON.stringify(
    (workerEntryImportPath.startsWith('.') === true) ? workerEntryImportPath : `./${workerEntryImportPath}`,
  );

  const entryLines: Cli_Commands_Generate_GenerateWranglerToml_EntryLines = [
    `// Generated by ${APP_NAME}. "${APP_NAME} generate" and "${APP_NAME} deploy" rewrite this file.`,
    `import { createWorker } from ${workerEntryImport};`,
    '',
    'import config from "./config.json";',
    '',
    'export default createWorker(config);',
  ];

  const lines: Cli_Commands_Generate_GenerateWranglerToml_Lines = [
    `name = ${JSON.stringify(settings['worker_name'])}`,
    `main = ${JSON.stringify(`${bundleDirectory}/worker.js`)}`,
    `compatibility_date = ${JSON.stringify(compatibilityDate)}`,
    ...((accountId !== undefined) ? [`account_id = ${JSON.stringify(accountId)}`] : []),

    // Without a custom domain the Worker is served at <worker_name>.<account subdomain>.workers.dev; with one, that address stays off.
    `workers_dev = ${String(workersDev)}`,
  ];

  if (workersDev === false) {
    lines.push('');
    lines.push('################');
    lines.push('#### Routes ####');
    lines.push('################');
    lines.push('routes = [');
    lines.push(`  { pattern = ${JSON.stringify(settings['base_domain'])}, custom_domain = true },`);
    lines.push(']');
  }

  lines.push('');
  lines.push('################');
  lines.push('#### Config ####');
  lines.push('################');
  lines.push(`# The config ships inside the Worker from ${bundleDirectory}/config.json, not as [vars].`);

  writeFileSync(bundleConfigPath, `${JSON.stringify(config, null, 2)}\n`, 'utf-8');
  writeFileSync(bundleEntryPath, `${entryLines.join('\n')}\n`, 'utf-8');
  writeFileSync(outputPath, `${lines.join('\n')}\n`, 'utf-8');

  return;
}
