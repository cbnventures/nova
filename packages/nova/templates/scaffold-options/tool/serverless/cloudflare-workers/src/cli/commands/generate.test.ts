import {
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest';

import { APP_NAME } from '../../lib/item.js';
import { generateWranglerToml, getWranglerTomlPath } from './generate.js';
import { validateConfig } from './validate.js';

import type {
  Cli_Commands_GenerateTest_ConfigPath,
  Cli_Commands_GenerateTest_StagedConfig,
  Cli_Commands_GenerateTest_StagedWorker,
  Cli_Commands_GenerateTest_TempDir,
  Cli_Commands_GenerateTest_TempDirs,
  Cli_Commands_GenerateTest_TomlContent,
  Cli_Commands_GenerateTest_TomlPath,
  Cli_Commands_GenerateTest_Validated,
} from '../../types/cli/commands/generate.test.d.ts';

describe('generateWranglerToml', () => {
  const tempDirs: Cli_Commands_GenerateTest_TempDirs = [];

  afterEach(() => {
    for (const dir of tempDirs.splice(0, tempDirs.length)) {
      rmSync(dir, {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('validates config.json and emits wrangler.toml plus staged bundle files', () => {
    const tempDir: Cli_Commands_GenerateTest_TempDir = mkdtempSync(join(tmpdir(), `${APP_NAME}-generate-test-`));

    tempDirs.push(tempDir);

    const configPath: Cli_Commands_GenerateTest_ConfigPath = join(tempDir, 'config.json');

    writeFileSync(configPath, `${JSON.stringify({
      settings: {
        worker_name: '[__WORKSPACE_PACKAGE_NAME__]',
        base_domain: 'service.example.com',
      },
    }, null, 2)}\n`, 'utf-8');

    const validated: Cli_Commands_GenerateTest_Validated = validateConfig(configPath);

    expect(validated['settings']['worker_name']).toBe('[__WORKSPACE_PACKAGE_NAME__]');

    const tomlPath: Cli_Commands_GenerateTest_TomlPath = getWranglerTomlPath(configPath);

    generateWranglerToml(configPath, tomlPath);

    const tomlContent: Cli_Commands_GenerateTest_TomlContent = readFileSync(tomlPath, 'utf-8');
    const stagedWorker: Cli_Commands_GenerateTest_StagedWorker = readFileSync(join(tempDir, '.wrangler', APP_NAME, 'worker.js'), 'utf-8');
    const stagedConfig: Cli_Commands_GenerateTest_StagedConfig = readFileSync(join(tempDir, '.wrangler', APP_NAME, 'config.json'), 'utf-8');

    expect(tomlContent).toContain('name = "[__WORKSPACE_PACKAGE_NAME__]"');

    expect(tomlContent).toContain(`main = ".wrangler/${APP_NAME}/worker.js"`);

    expect(tomlContent).toContain('pattern = "service.example.com"');

    expect(stagedWorker).toContain('export default createWorker(config);');

    expect(stagedConfig).toContain('"worker_name": "[__WORKSPACE_PACKAGE_NAME__]"');

    return;
  });

  it('turns off the workers.dev address when a custom domain is set', () => {
    const tempDir: Cli_Commands_GenerateTest_TempDir = mkdtempSync(join(tmpdir(), `${APP_NAME}-generate-test-`));

    tempDirs.push(tempDir);

    const configPath: Cli_Commands_GenerateTest_ConfigPath = join(tempDir, 'config.json');

    writeFileSync(configPath, `${JSON.stringify({
      settings: {
        worker_name: 'custom-domain-worker',
        base_domain: 'service.example.com',
      },
    }, null, 2)}\n`, 'utf-8');

    generateWranglerToml(configPath, getWranglerTomlPath(configPath), 'account-123');

    const tomlContent: Cli_Commands_GenerateTest_TomlContent = readFileSync(getWranglerTomlPath(configPath), 'utf-8');

    expect(tomlContent).toContain('account_id = "account-123"');

    expect(tomlContent).toContain('workers_dev = false');

    expect(tomlContent).not.toContain('workers_dev = true');

    expect(tomlContent).toContain('{ pattern = "service.example.com", custom_domain = true },');

    return;
  });

  it('turns on the workers.dev address and writes no routes when no custom domain is set', () => {
    const tempDir: Cli_Commands_GenerateTest_TempDir = mkdtempSync(join(tmpdir(), `${APP_NAME}-generate-test-`));

    tempDirs.push(tempDir);

    const configPath: Cli_Commands_GenerateTest_ConfigPath = join(tempDir, 'config.json');

    writeFileSync(configPath, `${JSON.stringify({
      settings: {
        worker_name: 'workers-dev-worker',
        base_domain: '',
      },
    }, null, 2)}\n`, 'utf-8');

    generateWranglerToml(configPath, getWranglerTomlPath(configPath), 'account-123');

    const tomlContent: Cli_Commands_GenerateTest_TomlContent = readFileSync(getWranglerTomlPath(configPath), 'utf-8');

    expect(tomlContent).toContain('account_id = "account-123"');

    expect(tomlContent).toContain('workers_dev = true');

    expect(tomlContent).not.toContain('workers_dev = false');

    expect(tomlContent).not.toContain('routes');

    return;
  });

  return;
});
