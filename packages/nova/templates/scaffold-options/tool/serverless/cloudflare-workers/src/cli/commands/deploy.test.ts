import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
  utimesSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

import { Bootstrap } from '@cbnventures/nova/toolkit';
import prompts from 'prompts';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { Runner as CloudflareClient } from '../../lib/cloudflare.js';
import { APP_NAME } from '../../lib/item.js';
import { Runner as WranglerAdapter } from '../../lib/wrangler.js';
import { loadEnvForConfig } from './config-io.js';
import { deploy, readEnvValue } from './deploy.js';
import { getWranglerTomlPath } from './generate.js';

import type {
  Cli_Commands_DeployTest_ConfigHome,
  Cli_Commands_DeployTest_ConfigPath,
  Cli_Commands_DeployTest_EnvKeys,
  Cli_Commands_DeployTest_EnvPath,
  Cli_Commands_DeployTest_FileTime,
  Cli_Commands_DeployTest_OriginalCwd,
  Cli_Commands_DeployTest_OriginalEnv,
  Cli_Commands_DeployTest_OriginalValue,
  Cli_Commands_DeployTest_PromptsMock,
  Cli_Commands_DeployTest_StderrSpy,
  Cli_Commands_DeployTest_TempRoot,
  Cli_Commands_DeployTest_TempRoots,
  Cli_Commands_DeployTest_TomlPath,
  Cli_Commands_DeployTest_TrackedKeys,
  Cli_Commands_DeployTest_Warnings,
  Cli_Commands_DeployTest_WorkDir,
  Cli_Commands_DeployTest_WorkerDir,
  Cli_Commands_DeployTest_WorkerName,
  Cli_Commands_DeployTest_Workspace,
  Cli_Commands_DeployTest_WranglerDeploySpy,
} from '../../types/cli/commands/deploy.test.d.ts';

vi.mock('prompts', () => {
  const mockedPrompts: Cli_Commands_DeployTest_PromptsMock = vi.fn();

  return {
    default: mockedPrompts,
  };
});

/**
 * Deploy - Tracked Keys.
 *
 * Environment keys these tests read or write, saved before each test and
 * restored afterward so no value leaks into the rest of the suite.
 *
 * @since 0.0.0
 */
const trackedKeys: Cli_Commands_DeployTest_TrackedKeys = [
  'APPDATA',
  'CLOUDFLARE_API_TOKEN',
  'XDG_CONFIG_HOME',
];

describe('deploy', () => {
  const tempRoots: Cli_Commands_DeployTest_TempRoots = [];
  const originalEnv: Cli_Commands_DeployTest_OriginalEnv = {};
  let originalCwd: Cli_Commands_DeployTest_OriginalCwd = process.cwd();
  let workDir: Cli_Commands_DeployTest_WorkDir = '';

  /**
   * Deploy - Write Worker Config.
   *
   * Creates one worker folder with a config.json that skips custom domains,
   * so deploy needs no Cloudflare zone lookup.
   *
   * @param {Cli_Commands_DeployTest_WorkerDir}  workerDir  - Worker dir.
   * @param {Cli_Commands_DeployTest_WorkerName} workerName - Worker name.
   *
   * @returns {Cli_Commands_DeployTest_ConfigPath}
   *
   * @since 0.0.0
   */
  function writeWorkerConfig(workerDir: Cli_Commands_DeployTest_WorkerDir, workerName: Cli_Commands_DeployTest_WorkerName): Cli_Commands_DeployTest_ConfigPath {
    const configPath: Cli_Commands_DeployTest_ConfigPath = join(workerDir, 'config.json');

    mkdirSync(workerDir, { recursive: true });

    writeFileSync(configPath, `${JSON.stringify({
      settings: {
        worker_name: workerName,
        base_domain: '',
      },
    }, null, 2)}\n`, 'utf-8');

    return configPath;
  }

  /**
   * Deploy - Create Workspace.
   *
   * Builds an isolated temporary working directory, XDG config home, and two
   * worker folders, then points the process at them.
   *
   * @returns {Cli_Commands_DeployTest_Workspace}
   *
   * @since 0.0.0
   */
  function createWorkspace(): Cli_Commands_DeployTest_Workspace {
    const tempRoot: Cli_Commands_DeployTest_TempRoot = mkdtempSync(join(tmpdir(), 'cloudflare-workers-deploy-test-'));
    const configHome: Cli_Commands_DeployTest_ConfigHome = join(tempRoot, 'xdg-config');

    tempRoots.push(tempRoot);

    workDir = join(tempRoot, 'work');

    mkdirSync(workDir, { recursive: true });
    mkdirSync(configHome, { recursive: true });

    Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
    Reflect.set(process.env, 'APPDATA', configHome);

    process.chdir(workDir);

    return {
      workDir,
      workerAConfigPath: writeWorkerConfig(join(tempRoot, 'workers', 'worker-a'), 'worker-a'),
      workerBConfigPath: writeWorkerConfig(join(tempRoot, 'workers', 'worker-b'), 'worker-b'),
    };
  }

  beforeEach(() => {
    originalCwd = process.cwd();

    for (const key of trackedKeys) {
      Reflect.set(originalEnv, key, process.env[key]);
    }

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

    vi.spyOn(CloudflareClient, 'verifyToken').mockResolvedValue(true);

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();

    // Loading an empty folder releases whatever the last test loaded.
    if (workDir !== '') {
      loadEnvForConfig(workDir);
    }

    process.chdir(originalCwd);

    for (const key of trackedKeys) {
      const originalValue: Cli_Commands_DeployTest_OriginalValue = originalEnv[key];

      if (originalValue === undefined) {
        Reflect.deleteProperty(process.env, key);
      } else {
        Reflect.set(process.env, key, originalValue);
      }
    }

    for (const tempRoot of tempRoots.splice(0, tempRoots.length)) {
      rmSync(tempRoot, {
        force: true,
        recursive: true,
      });
    }

    workDir = '';

    return;
  });

  it('passes a prompted token only to Wrangler and keeps it out of process.env', async () => {
    const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
    const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);
    const tomlPath: Cli_Commands_DeployTest_TomlPath = getWranglerTomlPath(workspace['workerAConfigPath']);

    vi.mocked(prompts).mockResolvedValueOnce({ apiToken: 'prompted-token' });

    await deploy(workspace['workerAConfigPath'], true);

    expect(wranglerDeploySpy).toHaveBeenCalledTimes(1);

    expect(wranglerDeploySpy).toHaveBeenCalledWith(tomlPath, 'prompted-token');

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();

    return;
  });

  it('does not reuse the previous worker token for a worker without a .env', async () => {
    const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
    const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);

    writeFileSync(join(workspace['workerAConfigPath'], '..', '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

    await deploy(workspace['workerAConfigPath'], false);

    expect(wranglerDeploySpy).toHaveBeenCalledTimes(1);

    expect(wranglerDeploySpy).toHaveBeenLastCalledWith(getWranglerTomlPath(workspace['workerAConfigPath']), 'worker-a-token');

    await expect(deploy(workspace['workerBConfigPath'], false)).rejects.toThrow('No Cloudflare API token found.');

    expect(wranglerDeploySpy).toHaveBeenCalledTimes(1);

    return;
  });

  it('reads the token only from the .env next to config.json, then from process.env', () => {
    const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
    const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);
    const workerEnvPath: Cli_Commands_DeployTest_EnvPath = join(workerDir, '.env');

    Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', 'shell-token');

    writeFileSync(join(workspace['workDir'], '.env'), 'CLOUDFLARE_API_TOKEN=project-token\n', 'utf-8');
    writeFileSync(workerEnvPath, 'CLOUDFLARE_API_TOKEN=worker-token\n', 'utf-8');

    expect(readEnvValue('CLOUDFLARE_API_TOKEN', workerDir)).toBe('worker-token');

    writeFileSync(workerEnvPath, 'OTHER_KEY=other-value\n', 'utf-8');

    expect(readEnvValue('CLOUDFLARE_API_TOKEN', workerDir)).toBe('shell-token');

    rmSync(workerEnvPath);

    expect(readEnvValue('CLOUDFLARE_API_TOKEN', workerDir)).toBe('shell-token');

    return;
  });

  it('warns once on stderr about a token left in the shared root .env and never uses it', () => {
    const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
    const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);
    const appConfigDir: Cli_Commands_DeployTest_WorkerDir = dirname(Bootstrap.getConfigSubdirPath(APP_NAME, 'default'));
    const stderrSpy: Cli_Commands_DeployTest_StderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);

    mkdirSync(appConfigDir, { recursive: true });

    writeFileSync(join(appConfigDir, '.env'), 'CLOUDFLARE_API_TOKEN=shared-root-token\n', 'utf-8');

    expect(readEnvValue('CLOUDFLARE_API_TOKEN', workerDir)).toBeUndefined();

    expect(readEnvValue('CLOUDFLARE_API_TOKEN', workerDir)).toBeUndefined();

    const warnings: Cli_Commands_DeployTest_Warnings = stderrSpy.mock.calls.map((call) => String(call[0])).filter((line) => line.startsWith('CLOUDFLARE_API_TOKEN is in ') === true);

    expect(warnings).toEqual([`CLOUDFLARE_API_TOKEN is in "${join(appConfigDir, '.env')}", which isn't read for this Worker anymore. Move it into "${join(workerDir, '.env')}".\n`]);

    return;
  });

  it('reads each .env value exactly as Bootstrap.loadEnv loads it', () => {
    const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
    const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);
    const keys: Cli_Commands_DeployTest_EnvKeys = [
      'DEPLOY_TEST_DOUBLE',
      'DEPLOY_TEST_SINGLE',
      'DEPLOY_TEST_PLAIN',
      'DEPLOY_TEST_ESCAPED',
      'DEPLOY_TEST_EXPORTED',
      'DEPLOY_TEST_UNCLOSED',
    ];

    writeFileSync(join(workerDir, '.env'), [
      'DEPLOY_TEST_DOUBLE="double # value" # note',
      'DEPLOY_TEST_SINGLE=\'single value\'   # note',
      'DEPLOY_TEST_PLAIN=plain # kept',
      'DEPLOY_TEST_ESCAPED="a \\"quoted\\" word"',
      'export DEPLOY_TEST_EXPORTED=exported',
      'DEPLOY_TEST_UNCLOSED="never closed',
      '',
    ].join('\n'), 'utf-8');

    try {
      Bootstrap.loadEnv(workerDir);

      for (const key of keys) {
        expect(readEnvValue(key, workerDir), key).toBe(process.env[key]);
      }

      expect(readEnvValue('DEPLOY_TEST_DOUBLE', workerDir)).toBe('double # value');
    } finally {
      for (const key of keys) {
        Reflect.deleteProperty(process.env, key);
      }
    }

    return;
  });

  it('removes stale temp files from the worker folder when saving a prompted token', async () => {
    const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
    const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);
    const stalePath: Cli_Commands_DeployTest_EnvPath = join(workerDir, '.env.0123456789ab.tmp');
    const staleTime: Cli_Commands_DeployTest_FileTime = new Date(Date.now() - (10 * 60 * 1000));

    vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);

    writeFileSync(stalePath, 'CLOUDFLARE_API_TOKEN=half-written', 'utf-8');
    utimesSync(stalePath, staleTime, staleTime);

    vi.mocked(prompts).mockResolvedValueOnce({ apiToken: 'prompted-token' });

    await deploy(workspace['workerAConfigPath'], true);

    expect(existsSync(stalePath)).toBe(false);

    expect(readFileSync(join(workerDir, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=prompted-token\n');

    return;
  });

  it('prints no shared root warning when the shared root .env lacks the key or does not exist', () => {
    const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
    const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);
    const appConfigDir: Cli_Commands_DeployTest_WorkerDir = dirname(Bootstrap.getConfigSubdirPath(APP_NAME, 'default'));
    const stderrSpy: Cli_Commands_DeployTest_StderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);

    rmSync(join(appConfigDir, '.env'), { force: true });

    expect(readEnvValue('CLOUDFLARE_API_TOKEN', workerDir)).toBeUndefined();

    mkdirSync(appConfigDir, { recursive: true });

    writeFileSync(join(appConfigDir, '.env'), 'OTHER_KEY=other-value\n', 'utf-8');

    expect(readEnvValue('CLOUDFLARE_API_TOKEN', workerDir)).toBeUndefined();

    expect(stderrSpy.mock.calls.map((call) => String(call[0])).filter((line) => line.startsWith('CLOUDFLARE_API_TOKEN is in '))).toEqual([]);

    return;
  });

  it('does not deploy with a token from a project-folder .env when the worker folder has none', async () => {
    const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
    const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);

    writeFileSync(join(workspace['workDir'], '.env'), 'CLOUDFLARE_API_TOKEN=project-token\n', 'utf-8');

    await expect(deploy(workspace['workerAConfigPath'], false)).rejects.toThrow('No Cloudflare API token found.');

    expect(wranglerDeploySpy).not.toHaveBeenCalled();

    return;
  });

  it('saves a prompted token into the worker .env atomically without following a symlink', async () => {
    const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
    const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);
    const workerEnvPath: Cli_Commands_DeployTest_EnvPath = join(workerDir, '.env');
    const outsidePath: Cli_Commands_DeployTest_EnvPath = join(workspace['workDir'], 'outside.env');

    vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);

    writeFileSync(outsidePath, 'OTHER_KEY=other-value\n', 'utf-8');
    symlinkSync(outsidePath, workerEnvPath);

    vi.mocked(prompts).mockResolvedValueOnce({ apiToken: 'prompted-token' });

    await deploy(workspace['workerAConfigPath'], true);

    expect(readFileSync(outsidePath, 'utf-8')).toBe('OTHER_KEY=other-value\n');

    expect(lstatSync(workerEnvPath).isSymbolicLink()).toBe(false);

    expect(readFileSync(workerEnvPath, 'utf-8')).toBe([
      'OTHER_KEY=other-value',
      'CLOUDFLARE_API_TOKEN=prompted-token',
      '',
    ].join('\n'));

    expect(statSync(workerEnvPath).mode.toString(8).slice(-3)).toBe('600');

    expect(readdirSync(workerDir).filter((entry) => entry.endsWith('.tmp'))).toEqual([]);

    return;
  });

  return;
});
