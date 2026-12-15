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

import { Bootstrap, Logger } from '@cbnventures/nova/toolkit';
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
import {
  deploy,
  getWorkersDevUrl,
  readEnvValue,
  resolveAccountId,
} from './deploy.js';
import { getWranglerTomlPath } from './generate.js';

import type {
  Cli_Commands_DeployTest_CancelPrompt_Options,
  Cli_Commands_DeployTest_CancelPrompt_Questions,
  Cli_Commands_DeployTest_CancelPrompt_Returns,
  Cli_Commands_DeployTest_ConfigHome,
  Cli_Commands_DeployTest_ConfigPath,
  Cli_Commands_DeployTest_EnvKeys,
  Cli_Commands_DeployTest_EnvPath,
  Cli_Commands_DeployTest_FileTime,
  Cli_Commands_DeployTest_OriginalCwd,
  Cli_Commands_DeployTest_OriginalEnv,
  Cli_Commands_DeployTest_OriginalValue,
  Cli_Commands_DeployTest_PromptCall,
  Cli_Commands_DeployTest_PromptQuestion,
  Cli_Commands_DeployTest_PromptsMock,
  Cli_Commands_DeployTest_Rejection,
  Cli_Commands_DeployTest_Spy,
  Cli_Commands_DeployTest_StderrSpy,
  Cli_Commands_DeployTest_TempRoot,
  Cli_Commands_DeployTest_TempRoots,
  Cli_Commands_DeployTest_TomlContent,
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
 * Deploy - Cancel Prompt.
 *
 * Stands in for prompts when the user presses Ctrl+C: it runs the caller's
 * onCancel handler and answers nothing, like the real library.
 *
 * @param {Cli_Commands_DeployTest_CancelPrompt_Questions} _questions - Questions.
 * @param {Cli_Commands_DeployTest_CancelPrompt_Options}   options    - Options.
 *
 * @returns {Cli_Commands_DeployTest_CancelPrompt_Returns}
 *
 * @since 0.0.0
 */
async function cancelPrompt(
  _questions: Cli_Commands_DeployTest_CancelPrompt_Questions,
  options: Cli_Commands_DeployTest_CancelPrompt_Options,
): Cli_Commands_DeployTest_CancelPrompt_Returns {
  if (options !== undefined && options['onCancel'] !== undefined) {
    options.onCancel({
      type: 'select',
      name: 'cancelled',
    }, {});
  }

  return {};
}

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
  'CLOUDFLARE_ACCOUNT_ID',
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

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_ACCOUNT_ID');
    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

    vi.mocked(prompts).mockReset();

    vi.spyOn(CloudflareClient, 'verifyToken').mockResolvedValue(true);

    vi.spyOn(CloudflareClient, 'listAccounts').mockResolvedValue([{
      id: '0123456789abcdef0123456789abcd01',
      name: 'Account 1',
    }]);

    vi.spyOn(CloudflareClient, 'findMissingPermissions').mockResolvedValue([]);

    vi.spyOn(CloudflareClient, 'getWorkersSubdomain').mockResolvedValue('acme');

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

    expect(wranglerDeploySpy).toHaveBeenCalledWith(tomlPath, 'prompted-token', '0123456789abcdef0123456789abcd01');

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();

    return;
  });

  it('does not reuse the previous worker token for a worker without a .env', async () => {
    const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
    const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);

    writeFileSync(join(workspace['workerAConfigPath'], '..', '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

    await deploy(workspace['workerAConfigPath'], false);

    expect(wranglerDeploySpy).toHaveBeenCalledTimes(1);

    expect(wranglerDeploySpy).toHaveBeenLastCalledWith(getWranglerTomlPath(workspace['workerAConfigPath']), 'worker-a-token', '0123456789abcdef0123456789abcd01');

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

  describe('workers.dev mode', () => {
    it('deploys with the only account the token reaches and prints the workers.dev URL', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);
      const findZoneSpy: Cli_Commands_DeployTest_Spy = vi.spyOn(CloudflareClient, 'findZone');
      const infoSpy: Cli_Commands_DeployTest_Spy = vi.spyOn(Logger, 'info');
      const tomlPath: Cli_Commands_DeployTest_TomlPath = getWranglerTomlPath(workspace['workerAConfigPath']);

      writeFileSync(join(dirname(workspace['workerAConfigPath']), '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

      await deploy(workspace['workerAConfigPath'], false);

      expect(CloudflareClient['listAccounts']).toHaveBeenCalledWith('worker-a-token');

      expect(findZoneSpy).not.toHaveBeenCalled();

      expect(CloudflareClient['findMissingPermissions']).toHaveBeenCalledWith('worker-a-token', undefined, '0123456789abcdef0123456789abcd01');

      expect(wranglerDeploySpy).toHaveBeenCalledWith(tomlPath, 'worker-a-token', '0123456789abcdef0123456789abcd01');

      const tomlContent: Cli_Commands_DeployTest_TomlContent = readFileSync(tomlPath, 'utf-8');

      expect(tomlContent).toContain('workers_dev = true');

      expect(tomlContent).toContain('account_id = "0123456789abcdef0123456789abcd01"');

      expect(CloudflareClient['getWorkersSubdomain']).toHaveBeenCalledWith('worker-a-token', '0123456789abcdef0123456789abcd01');

      expect(infoSpy).toHaveBeenCalledWith('No custom domain set. Finding the Cloudflare account for workers.dev...');

      expect(infoSpy).toHaveBeenCalledWith('Worker URL: https://worker-a.acme.workers.dev');

      return;
    });

    it('looks up the workers.dev subdomain before Wrangler uploads the Worker', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);
      const subdomainSpy: Cli_Commands_DeployTest_Spy = vi.mocked(CloudflareClient['getWorkersSubdomain']);

      writeFileSync(join(dirname(workspace['workerAConfigPath']), '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

      await deploy(workspace['workerAConfigPath'], false);

      expect(subdomainSpy).toHaveBeenCalledTimes(1);

      expect(subdomainSpy.mock.invocationCallOrder[0]).toBeLessThan(wranglerDeploySpy.mock.invocationCallOrder[0] ?? 0);

      return;
    });

    it('uses CLOUDFLARE_ACCOUNT_ID from the worker .env first, then the shell, when the token reaches several accounts', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);
      const workerEnvPath: Cli_Commands_DeployTest_EnvPath = join(workerDir, '.env');

      vi.mocked(CloudflareClient['listAccounts']).mockResolvedValue([
        {
          id: '0123456789abcdef0123456789abcd01',
          name: 'Account 1',
        },
        {
          id: '0123456789abcdef0123456789abcd02',
          name: 'Account 2',
        },
        {
          id: '0123456789abcdef0123456789abcd03',
          name: 'Account 3',
        },
      ]);

      Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', '0123456789abcdef0123456789abcd03');

      writeFileSync(workerEnvPath, 'CLOUDFLARE_ACCOUNT_ID=0123456789abcdef0123456789abcd02\n', 'utf-8');

      expect(await resolveAccountId('cf-token', workerDir, false)).toBe('0123456789abcdef0123456789abcd02');

      rmSync(workerEnvPath);

      expect(await resolveAccountId('cf-token', workerDir, false)).toBe('0123456789abcdef0123456789abcd03');

      expect(prompts).not.toHaveBeenCalled();

      return;
    });

    it('fails in non-interactive mode when the token reaches several accounts and no account ID is set', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);

      vi.mocked(CloudflareClient['listAccounts']).mockResolvedValue([
        {
          id: '0123456789abcdef0123456789abcd01',
          name: 'Account 1',
        },
        {
          id: '0123456789abcdef0123456789abcd02',
          name: 'Account 2',
        },
      ]);

      writeFileSync(join(dirname(workspace['workerAConfigPath']), '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

      await expect(deploy(workspace['workerAConfigPath'], false)).rejects.toThrow('This API token can reach more than one Cloudflare account. Set CLOUDFLARE_ACCOUNT_ID in ".env" or the environment, or run interactive mode.');

      expect(wranglerDeploySpy).not.toHaveBeenCalled();

      return;
    });

    it('asks which account to use in interactive mode when the token reaches several accounts', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);

      vi.mocked(CloudflareClient['listAccounts']).mockResolvedValue([
        {
          id: '0123456789abcdef0123456789abcd01',
          name: 'Account 1',
        },
        {
          id: '0123456789abcdef0123456789abcd02',
          name: 'Account 2',
        },
      ]);

      vi.mocked(prompts).mockResolvedValueOnce({ accountId: '0123456789abcdef0123456789abcd02' });

      expect(await resolveAccountId('cf-token', workerDir, true)).toBe('0123456789abcdef0123456789abcd02');

      const firstCall: Cli_Commands_DeployTest_PromptCall = vi.mocked(prompts).mock.calls[0];
      const question: Cli_Commands_DeployTest_PromptQuestion = (firstCall !== undefined) ? firstCall[0] : undefined;

      expect(question).toEqual(expect.objectContaining({
        type: 'select',
        name: 'accountId',
        choices: [
          {
            title: 'Account 1 (0123456789abcdef0123456789abcd01)',
            value: '0123456789abcdef0123456789abcd01',
          },
          {
            title: 'Account 2 (0123456789abcdef0123456789abcd02)',
            value: '0123456789abcdef0123456789abcd02',
          },
        ],
      }));

      return;
    });

    it('removes control characters from account names shown in the account choice', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();

      vi.mocked(CloudflareClient['listAccounts']).mockResolvedValue([
        {
          id: '0123456789abcdef0123456789abcd01',
          name: 'Acme\u001b[2J Corp\u0007\u009b\u007f',
        },
        {
          id: '0123456789abcdef0123456789abcd02',
          name: [
            'Account\r',
            '\t2',
            '',
          ].join('\n'),
        },
      ]);

      vi.mocked(prompts).mockResolvedValueOnce({ accountId: '0123456789abcdef0123456789abcd01' });

      await resolveAccountId('cf-token', dirname(workspace['workerAConfigPath']), true);

      const firstCall: Cli_Commands_DeployTest_PromptCall = vi.mocked(prompts).mock.calls[0];
      const question: Cli_Commands_DeployTest_PromptQuestion = (firstCall !== undefined) ? firstCall[0] : undefined;

      expect(question).toEqual(expect.objectContaining({
        choices: [
          {
            title: 'Acme[2J Corp (0123456789abcdef0123456789abcd01)',
            value: '0123456789abcdef0123456789abcd01',
          },
          {
            title: 'Account 2 (0123456789abcdef0123456789abcd02)',
            value: '0123456789abcdef0123456789abcd02',
          },
        ],
      }));

      return;
    });

    it('rejects an account ID the token cannot reach and shows only its last 4 characters', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);

      vi.mocked(CloudflareClient['listAccounts']).mockResolvedValue([
        {
          id: '0123456789abcdef0123456789abcd01',
          name: 'Account 1',
        },
        {
          id: '0123456789abcdef0123456789abcd02',
          name: 'Account 2',
        },
      ]);

      Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', 'ffffffffffffffffffffffffffff9a7c');

      const rejection: Cli_Commands_DeployTest_Rejection = resolveAccountId('cf-token', workerDir, true);

      await expect(rejection).rejects.toThrow('CLOUDFLARE_ACCOUNT_ID ending in "9a7c" is not an account this API token can reach. Check the account ID in ".env" or the environment.');

      await expect(rejection).rejects.not.toThrow('ffffffffffffffffffffffffffff9a7c');

      expect(prompts).not.toHaveBeenCalled();

      return;
    });

    it('rejects a malformed account ID without repeating its value', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);

      Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', 'secret-looking-value-1234');

      const rejection: Cli_Commands_DeployTest_Rejection = resolveAccountId('cf-token', workerDir, true);

      await expect(rejection).rejects.toThrow('CLOUDFLARE_ACCOUNT_ID in ".env" or the environment is not a valid account ID. An account ID is 32 characters long and uses only 0-9 and a-f.');

      await expect(rejection).rejects.not.toThrow('secret-looking-value');

      return;
    });

    it('rejects a valid account ID followed by extra characters', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);

      Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', '0123456789abcdef0123456789abcd01/x');

      await expect(resolveAccountId('cf-token', workerDir, true)).rejects.toThrow('CLOUDFLARE_ACCOUNT_ID in ".env" or the environment is not a valid account ID. An account ID is 32 characters long and uses only 0-9 and a-f.');

      return;
    });

    it('rejects a valid account ID with extra characters before it', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);

      Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', 'x/0123456789abcdef0123456789abcd01');

      await expect(resolveAccountId('cf-token', workerDir, true)).rejects.toThrow('CLOUDFLARE_ACCOUNT_ID in ".env" or the environment is not a valid account ID. An account ID is 32 characters long and uses only 0-9 and a-f.');

      return;
    });

    it('checks a configured account ID even when the token reaches only one account', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);

      Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', '0123456789abcdef0123456789abcd01');

      expect(await resolveAccountId('cf-token', workerDir, false)).toBe('0123456789abcdef0123456789abcd01');

      Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', '0123456789abcdef0123456789abcd02');

      await expect(resolveAccountId('cf-token', workerDir, false)).rejects.toThrow('CLOUDFLARE_ACCOUNT_ID ending in "cd02" is not an account this API token can reach.');

      return;
    });

    it('fails with a link to the token settings when the token reaches no account', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();

      vi.mocked(CloudflareClient['listAccounts']).mockResolvedValue([]);

      await expect(resolveAccountId('cf-token', dirname(workspace['workerAConfigPath']), true)).rejects.toThrow('This API token can\'t reach any Cloudflare account. Give it access to the account that should run the Worker at https://dash.cloudflare.com/profile/api-tokens.');

      return;
    });

    it('stops before Wrangler when the token lacks the Workers Scripts permission', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);

      vi.mocked(CloudflareClient['findMissingPermissions']).mockResolvedValue(['Account > Workers Scripts > Edit']);

      writeFileSync(join(dirname(workspace['workerAConfigPath']), '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

      const rejection: Cli_Commands_DeployTest_Rejection = deploy(workspace['workerAConfigPath'], false);

      await expect(rejection).rejects.toThrow('Cloudflare API token needs these permissions:');

      await expect(rejection).rejects.toThrow('  - Account > Workers Scripts > Edit');

      expect(wranglerDeploySpy).not.toHaveBeenCalled();

      return;
    });

    it('stops before Wrangler uploads anything when the account has no workers.dev subdomain', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);

      vi.mocked(CloudflareClient['getWorkersSubdomain']).mockResolvedValue(undefined);

      writeFileSync(join(dirname(workspace['workerAConfigPath']), '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

      await expect(deploy(workspace['workerAConfigPath'], false)).rejects.toThrow('This Cloudflare account has no workers.dev subdomain yet, so the Worker would have no public address. Register one at https://dash.cloudflare.com/0123456789abcdef0123456789abcd01/workers/onboarding, then run deploy again.');

      expect(wranglerDeploySpy).not.toHaveBeenCalled();

      return;
    });

    it('stops before Wrangler uploads anything when the workers.dev subdomain lookup fails', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);

      vi.mocked(CloudflareClient['getWorkersSubdomain']).mockRejectedValue(new Error('Authentication error'));

      writeFileSync(join(dirname(workspace['workerAConfigPath']), '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

      await expect(deploy(workspace['workerAConfigPath'], false)).rejects.toThrow('Authentication error');

      expect(wranglerDeploySpy).not.toHaveBeenCalled();

      return;
    });

    it('returns the workers.dev URL, or undefined when no subdomain is registered', async () => {
      expect(await getWorkersDevUrl('cf-token', '0123456789abcdef0123456789abcd01', 'my-worker')).toBe('https://my-worker.acme.workers.dev');

      vi.mocked(CloudflareClient['getWorkersSubdomain']).mockResolvedValue(undefined);

      expect(await getWorkersDevUrl('cf-token', '0123456789abcdef0123456789abcd01', 'my-worker')).toBeUndefined();

      return;
    });

    it('stops before Wrangler when the user cancels the account choice', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const workerDir: Cli_Commands_DeployTest_WorkerDir = dirname(workspace['workerAConfigPath']);
      const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);
      const warnSpy: Cli_Commands_DeployTest_Spy = vi.spyOn(Logger, 'warn');

      vi.mocked(CloudflareClient['listAccounts']).mockResolvedValue([
        {
          id: '0123456789abcdef0123456789abcd01',
          name: 'Account 1',
        },
        {
          id: '0123456789abcdef0123456789abcd02',
          name: 'Account 2',
        },
      ]);

      vi.mocked(prompts).mockImplementation(cancelPrompt);

      writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

      expect(await resolveAccountId('worker-a-token', workerDir, true)).toBeUndefined();

      await expect(deploy(workspace['workerAConfigPath'], true)).resolves.toBeUndefined();

      expect(wranglerDeploySpy).not.toHaveBeenCalled();

      expect(warnSpy).toHaveBeenCalledWith('Deployment cancelled.');

      return;
    });

    it('checks permissions again after the user confirms the token was updated, then deploys', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);

      vi.mocked(CloudflareClient['findMissingPermissions']).mockResolvedValueOnce(['Account > Workers Scripts > Edit']).mockResolvedValueOnce([]);

      vi.mocked(prompts).mockResolvedValueOnce({ ready: true });

      writeFileSync(join(dirname(workspace['workerAConfigPath']), '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

      await deploy(workspace['workerAConfigPath'], true);

      expect(CloudflareClient['findMissingPermissions']).toHaveBeenCalledTimes(2);

      expect(CloudflareClient['findMissingPermissions']).toHaveBeenNthCalledWith(1, 'worker-a-token', undefined, '0123456789abcdef0123456789abcd01');

      expect(CloudflareClient['findMissingPermissions']).toHaveBeenNthCalledWith(2, 'worker-a-token', undefined, '0123456789abcdef0123456789abcd01');

      expect(wranglerDeploySpy).toHaveBeenCalledWith(getWranglerTomlPath(workspace['workerAConfigPath']), 'worker-a-token', '0123456789abcdef0123456789abcd01');

      return;
    });

    it('stops before Wrangler when the user cancels the permissions retry', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);
      const warnSpy: Cli_Commands_DeployTest_Spy = vi.spyOn(Logger, 'warn');

      vi.mocked(CloudflareClient['findMissingPermissions']).mockResolvedValue(['Account > Workers Scripts > Edit']);

      vi.mocked(prompts).mockImplementation(cancelPrompt);

      writeFileSync(join(dirname(workspace['workerAConfigPath']), '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

      await expect(deploy(workspace['workerAConfigPath'], true)).resolves.toBeUndefined();

      expect(CloudflareClient['findMissingPermissions']).toHaveBeenCalledTimes(1);

      expect(wranglerDeploySpy).not.toHaveBeenCalled();

      expect(warnSpy).toHaveBeenCalledWith('Deployment cancelled.');

      return;
    });

    return;
  });

  describe('custom domain mode', () => {
    it('uses the zone account for a custom domain and skips the workers.dev lookups', async () => {
      const workspace: Cli_Commands_DeployTest_Workspace = createWorkspace();
      const wranglerDeploySpy: Cli_Commands_DeployTest_WranglerDeploySpy = vi.spyOn(WranglerAdapter, 'deploy').mockReturnValue(true);
      const tomlPath: Cli_Commands_DeployTest_TomlPath = getWranglerTomlPath(workspace['workerAConfigPath']);

      vi.spyOn(CloudflareClient, 'findZone').mockImplementation(async (_token, name) => ((name === 'example.com') ? {
        zoneId: 'zone-1',
        accountId: 'zone-account',
        zoneName: 'example.com',
      } : undefined));

      writeFileSync(workspace['workerAConfigPath'], `${JSON.stringify({
        settings: {
          worker_name: 'worker-a',
          base_domain: 'service.example.com',
        },
      }, null, 2)}\n`, 'utf-8');
      writeFileSync(join(dirname(workspace['workerAConfigPath']), '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

      await deploy(workspace['workerAConfigPath'], false);

      expect(CloudflareClient['findMissingPermissions']).toHaveBeenCalledWith('worker-a-token', 'zone-1', 'zone-account');

      expect(wranglerDeploySpy).toHaveBeenCalledWith(tomlPath, 'worker-a-token', 'zone-account');

      expect(readFileSync(tomlPath, 'utf-8')).toContain('workers_dev = false');

      expect(CloudflareClient['listAccounts']).not.toHaveBeenCalled();

      expect(CloudflareClient['getWorkersSubdomain']).not.toHaveBeenCalled();

      return;
    });

    return;
  });

  return;
});
