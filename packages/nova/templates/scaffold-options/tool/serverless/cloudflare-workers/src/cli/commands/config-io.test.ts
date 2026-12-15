import {
  chmodSync,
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
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { APP_NAME } from '../../lib/item.js';
import {
  createWorkerFolder,
  deleteWorkerFolder,
  getDeleteWorkerFolderPrompt,
  getMigrateSkippedMessage,
  loadEnvForConfig,
  migrateLegacyRootConfig,
  renameWorkerFolder,
  resolveActiveConfigPath,
  saveConfigSync,
  writeSecretFileSync,
} from './config-io.js';

import type {
  Cli_Commands_ConfigIoTest_AppConfigDir,
  Cli_Commands_ConfigIoTest_ConfigHome,
  Cli_Commands_ConfigIoTest_ConfigPath,
  Cli_Commands_ConfigIoTest_EnvContent,
  Cli_Commands_ConfigIoTest_FileMode,
  Cli_Commands_ConfigIoTest_FileNames,
  Cli_Commands_ConfigIoTest_FilePath,
  Cli_Commands_ConfigIoTest_FileTime,
  Cli_Commands_ConfigIoTest_LoadEnvDirectory,
  Cli_Commands_ConfigIoTest_MigrateResult,
  Cli_Commands_ConfigIoTest_OriginalCwd,
  Cli_Commands_ConfigIoTest_OriginalEnv,
  Cli_Commands_ConfigIoTest_OriginalValue,
  Cli_Commands_ConfigIoTest_PackageRuntimeModule,
  Cli_Commands_ConfigIoTest_SampleHolder,
  Cli_Commands_ConfigIoTest_StderrSpy,
  Cli_Commands_ConfigIoTest_TempRoot,
  Cli_Commands_ConfigIoTest_TempRoots,
  Cli_Commands_ConfigIoTest_TrackedKeys,
  Cli_Commands_ConfigIoTest_WorkDir,
  Cli_Commands_ConfigIoTest_WorkerADir,
  Cli_Commands_ConfigIoTest_WorkerBDir,
  Cli_Commands_ConfigIoTest_WorkerDir,
  Cli_Commands_ConfigIoTest_Workspace,
} from '../../types/cli/commands/config-io.test.d.ts';

/**
 * Config IO - Sample Holder.
 *
 * Points the mocked package runtime at a config.sample.json that each test
 * writes into its own temporary folder.
 *
 * @since 0.0.0
 */
const sampleHolder: Cli_Commands_ConfigIoTest_SampleHolder = vi.hoisted(() => {
  return {
    samplePath: '',
  };
});

vi.mock('../../lib/package-runtime.js', async (importOriginal) => {
  const original: Cli_Commands_ConfigIoTest_PackageRuntimeModule = await importOriginal();

  return {
    ...original,
    getConfigSamplePath: () => sampleHolder['samplePath'],
  };
});

/**
 * Config IO - File Mode.
 *
 * Reads the permission bits of a file so tests can check it is private to
 * the current user.
 *
 * @param {Cli_Commands_ConfigIoTest_FilePath} filePath - File path.
 *
 * @returns {Cli_Commands_ConfigIoTest_FileMode}
 *
 * @since 0.0.0
 */
function fileMode(filePath: Cli_Commands_ConfigIoTest_FilePath): Cli_Commands_ConfigIoTest_FileMode {
  return statSync(filePath).mode.toString(8).slice(-3);
}

/**
 * Config IO - Tracked Keys.
 *
 * Environment keys these tests read or write, saved before each test and
 * restored afterward so no value leaks into the rest of the suite.
 *
 * @since 0.0.0
 */
const trackedKeys: Cli_Commands_ConfigIoTest_TrackedKeys = [
  'APPDATA',
  'CLOUDFLARE_API_TOKEN',
  'CONFIG_IO_TEST_SHARED_KEY',
  'CONFIG_IO_TEST_WORKER_KEY',
  'NODE_OPTIONS',
  'NODE_TLS_REJECT_UNAUTHORIZED',
  'XDG_CONFIG_HOME',
];

describe('Config IO', () => {
  const tempRoots: Cli_Commands_ConfigIoTest_TempRoots = [];
  const originalEnv: Cli_Commands_ConfigIoTest_OriginalEnv = {};
  let originalCwd: Cli_Commands_ConfigIoTest_OriginalCwd = process.cwd();
  let workDir: Cli_Commands_ConfigIoTest_WorkDir = '';

  /**
   * Config IO - Create Workspace.
   *
   * Builds an isolated temporary working directory, XDG config home, and two
   * worker folders, then points the process at them.
   *
   * @returns {Cli_Commands_ConfigIoTest_Workspace}
   *
   * @since 0.0.0
   */
  function createWorkspace(): Cli_Commands_ConfigIoTest_Workspace {
    const tempRoot: Cli_Commands_ConfigIoTest_TempRoot = mkdtempSync(join(tmpdir(), 'cloudflare-workers-config-io-test-'));
    const configHome: Cli_Commands_ConfigIoTest_ConfigHome = join(tempRoot, 'xdg-config');
    const workerADir: Cli_Commands_ConfigIoTest_WorkerADir = join(tempRoot, 'workers', 'worker-a');
    const workerBDir: Cli_Commands_ConfigIoTest_WorkerBDir = join(tempRoot, 'workers', 'worker-b');

    tempRoots.push(tempRoot);

    workDir = join(tempRoot, 'work');

    mkdirSync(workDir, { recursive: true });
    mkdirSync(configHome, { recursive: true });
    mkdirSync(workerADir, { recursive: true });
    mkdirSync(workerBDir, { recursive: true });

    Reflect.set(sampleHolder, 'samplePath', join(tempRoot, 'config.sample.json'));

    writeFileSync(sampleHolder['samplePath'], `${JSON.stringify({
      settings: {
        worker_name: 'sample-worker',
        base_domain: '',
      },
    }, null, 2)}\n`, 'utf-8');
    chmodSync(sampleHolder['samplePath'], Number.parseInt('644', 8));

    Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
    Reflect.set(process.env, 'APPDATA', configHome);

    process.chdir(workDir);

    return {
      workDir,
      workerADir,
      workerBDir,
    };
  }

  beforeEach(() => {
    originalCwd = process.cwd();

    for (const key of trackedKeys) {
      Reflect.set(originalEnv, key, process.env[key]);
    }

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
    Reflect.deleteProperty(process.env, 'CONFIG_IO_TEST_SHARED_KEY');
    Reflect.deleteProperty(process.env, 'CONFIG_IO_TEST_WORKER_KEY');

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
      const originalValue: Cli_Commands_ConfigIoTest_OriginalValue = originalEnv[key];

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

  it('removes keys loaded for the previous worker when the next worker has no .env', () => {
    const workspace: Cli_Commands_ConfigIoTest_Workspace = createWorkspace();

    writeFileSync(join(workspace['workerADir'], '.env'), [
      'CLOUDFLARE_API_TOKEN=worker-a-token',
      'CONFIG_IO_TEST_WORKER_KEY=worker-a-value',
      '',
    ].join('\n'), 'utf-8');

    loadEnvForConfig(workspace['workerADir']);

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('worker-a-token');

    expect(process.env['CONFIG_IO_TEST_WORKER_KEY']).toBe('worker-a-value');

    loadEnvForConfig(workspace['workerBDir']);

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();

    expect(process.env['CONFIG_IO_TEST_WORKER_KEY']).toBeUndefined();

    return;
  });

  it('loads the next worker .env after releasing the previous worker keys', () => {
    const workspace: Cli_Commands_ConfigIoTest_Workspace = createWorkspace();

    writeFileSync(join(workspace['workerADir'], '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');
    writeFileSync(join(workspace['workerBDir'], '.env'), 'CLOUDFLARE_API_TOKEN=worker-b-token\n', 'utf-8');

    loadEnvForConfig(workspace['workerADir']);

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('worker-a-token');

    loadEnvForConfig(workspace['workerBDir']);

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('worker-b-token');

    return;
  });

  it('keeps a value changed after loading instead of restoring over it', () => {
    const workspace: Cli_Commands_ConfigIoTest_Workspace = createWorkspace();

    writeFileSync(join(workspace['workerADir'], '.env'), 'CONFIG_IO_TEST_WORKER_KEY=worker-a-value\n', 'utf-8');

    loadEnvForConfig(workspace['workerADir']);

    expect(process.env['CONFIG_IO_TEST_WORKER_KEY']).toBe('worker-a-value');

    Reflect.set(process.env, 'CONFIG_IO_TEST_WORKER_KEY', 'changed-by-user');

    loadEnvForConfig(workspace['workerBDir']);

    expect(process.env['CONFIG_IO_TEST_WORKER_KEY']).toBe('changed-by-user');

    return;
  });

  it('keeps a shell value that the worker .env did not replace', () => {
    const workspace: Cli_Commands_ConfigIoTest_Workspace = createWorkspace();

    Reflect.set(process.env, 'CONFIG_IO_TEST_SHARED_KEY', 'shell-value');

    writeFileSync(join(workspace['workerADir'], '.env'), 'CONFIG_IO_TEST_SHARED_KEY=worker-a-value\n', 'utf-8');

    loadEnvForConfig(workspace['workerADir']);

    expect(process.env['CONFIG_IO_TEST_SHARED_KEY']).toBe('shell-value');

    loadEnvForConfig(workspace['workerBDir']);

    expect(process.env['CONFIG_IO_TEST_SHARED_KEY']).toBe('shell-value');

    return;
  });

  it('restores the previous shell value after a worker .env replaced it', () => {
    const workspace: Cli_Commands_ConfigIoTest_Workspace = createWorkspace();

    Reflect.set(process.env, 'CONFIG_IO_TEST_SHARED_KEY', 'shell-value');

    writeFileSync(join(workspace['workerADir'], '.env'), 'CONFIG_IO_TEST_SHARED_KEY=worker-a-value\n', 'utf-8');

    // Profile-enabled projects let a dotenv file replace inherited values, so simulate that load.
    vi.spyOn(Bootstrap, 'loadEnv').mockImplementation((directory: Cli_Commands_ConfigIoTest_LoadEnvDirectory) => {
      if (directory === workspace['workerADir']) {
        Reflect.set(process.env, 'CONFIG_IO_TEST_SHARED_KEY', 'worker-a-value');
      }

      return;
    });

    loadEnvForConfig(workspace['workerADir']);

    expect(process.env['CONFIG_IO_TEST_SHARED_KEY']).toBe('worker-a-value');

    loadEnvForConfig(workspace['workerBDir']);

    expect(process.env['CONFIG_IO_TEST_SHARED_KEY']).toBe('shell-value');

    return;
  });

  it('releases keys from a worker .env load that failed partway', () => {
    const workspace: Cli_Commands_ConfigIoTest_Workspace = createWorkspace();

    writeFileSync(join(workspace['workerADir'], '.env'), 'CONFIG_IO_TEST_WORKER_KEY=partial-value\n', 'utf-8');

    vi.spyOn(Bootstrap, 'loadEnv').mockImplementation((directory: Cli_Commands_ConfigIoTest_LoadEnvDirectory) => {
      if (directory === workspace['workerADir']) {
        Reflect.set(process.env, 'CONFIG_IO_TEST_WORKER_KEY', 'partial-value');

        throw new Error('Malformed ".env" file.');
      }

      return;
    });

    expect(() => loadEnvForConfig(workspace['workerADir'])).toThrow('Malformed ".env" file.');

    expect(process.env['CONFIG_IO_TEST_WORKER_KEY']).toBe('partial-value');

    loadEnvForConfig(workspace['workerBDir']);

    expect(process.env['CONFIG_IO_TEST_WORKER_KEY']).toBeUndefined();

    return;
  });

  it('loads only the .env next to config.json and ignores working-directory and shared .env files', () => {
    const workspace: Cli_Commands_ConfigIoTest_Workspace = createWorkspace();
    const appConfigDir: Cli_Commands_ConfigIoTest_AppConfigDir = dirname(Bootstrap.getConfigSubdirPath(APP_NAME, 'default'));
    const outsideEnv: Cli_Commands_ConfigIoTest_EnvContent = [
      'CLOUDFLARE_API_TOKEN=outside-token',
      'CONFIG_IO_TEST_SHARED_KEY=outside-value',
      '',
    ].join('\n');

    mkdirSync(appConfigDir, { recursive: true });

    writeFileSync(join(workspace['workDir'], '.env'), outsideEnv, 'utf-8');
    writeFileSync(join(appConfigDir, '.env'), outsideEnv, 'utf-8');
    writeFileSync(join(workspace['workerADir'], '.env'), 'CONFIG_IO_TEST_WORKER_KEY=worker-a-value\n', 'utf-8');

    loadEnvForConfig(workspace['workerADir']);

    expect(process.env['CONFIG_IO_TEST_WORKER_KEY']).toBe('worker-a-value');

    expect(process.env['CONFIG_IO_TEST_SHARED_KEY']).toBeUndefined();

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();

    loadEnvForConfig(workspace['workerBDir']);

    expect(process.env['CONFIG_IO_TEST_WORKER_KEY']).toBeUndefined();

    expect(process.env['CONFIG_IO_TEST_SHARED_KEY']).toBeUndefined();

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();

    return;
  });

  it('moves the legacy root .env together with config.json into a worker folder', () => {
    createWorkspace();

    const appConfigDir: Cli_Commands_ConfigIoTest_AppConfigDir = dirname(Bootstrap.getConfigSubdirPath(APP_NAME, 'default'));

    mkdirSync(appConfigDir, { recursive: true });

    writeFileSync(join(appConfigDir, 'config.json'), '{}\n', 'utf-8');
    writeFileSync(join(appConfigDir, '.env'), 'CLOUDFLARE_API_TOKEN=legacy-token\n', 'utf-8');

    migrateLegacyRootConfig('default');

    expect(existsSync(join(appConfigDir, '.env'))).toBe(false);

    expect(readFileSync(join(appConfigDir, 'default', '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=legacy-token\n');

    expect(existsSync(join(appConfigDir, 'default', 'config.json'))).toBe(true);

    return;
  });

  it('renames and deletes the worker folder .env together with config.json', () => {
    createWorkspace();

    const oldConfigPath: Cli_Commands_ConfigIoTest_ConfigPath = createWorkerFolder('worker-old');

    writeFileSync(join(dirname(oldConfigPath), '.env'), 'CLOUDFLARE_API_TOKEN=worker-token\n', 'utf-8');

    const newDir: Cli_Commands_ConfigIoTest_WorkerDir = renameWorkerFolder('worker-old', 'worker-new');

    expect(existsSync(dirname(oldConfigPath))).toBe(false);

    expect(readFileSync(join(newDir, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=worker-token\n');

    expect(existsSync(join(newDir, 'config.json'))).toBe(true);

    deleteWorkerFolder('worker-new');

    expect(existsSync(join(newDir, '.env'))).toBe(false);

    expect(existsSync(newDir)).toBe(false);

    return;
  });

  it('saves config.json readable only by the current user, even over an existing file', () => {
    const workspace: Cli_Commands_ConfigIoTest_Workspace = createWorkspace();
    const configPath: Cli_Commands_ConfigIoTest_ConfigPath = join(workspace['workerADir'], 'config.json');

    writeFileSync(configPath, '{}\n', 'utf-8');
    chmodSync(configPath, Number.parseInt('644', 8));

    saveConfigSync(configPath, {
      settings: {
        worker_name: 'worker-a',
        base_domain: '',
      },
    });

    expect(fileMode(configPath)).toBe('600');

    return;
  });

  it('saves config.json atomically without writing through a symlink', () => {
    const workspace: Cli_Commands_ConfigIoTest_Workspace = createWorkspace();
    const configPath: Cli_Commands_ConfigIoTest_ConfigPath = join(workspace['workerADir'], 'config.json');
    const outsidePath: Cli_Commands_ConfigIoTest_FilePath = join(workspace['workDir'], 'outside.json');

    writeFileSync(outsidePath, '{}\n', 'utf-8');
    symlinkSync(outsidePath, configPath);

    saveConfigSync(configPath, {
      settings: {
        worker_name: 'worker-a',
        base_domain: '',
      },
    });

    expect(readFileSync(outsidePath, 'utf-8')).toBe('{}\n');

    expect(lstatSync(configPath).isSymbolicLink()).toBe(false);

    expect(readFileSync(configPath, 'utf-8')).toContain('"worker_name": "worker-a"');

    expect(fileMode(configPath)).toBe('600');

    expect(readdirSync(workspace['workerADir']).filter((entry) => entry.endsWith('.tmp'))).toEqual([]);

    return;
  });

  it('migrates nothing when the target worker folder already has a config.json', () => {
    createWorkspace();

    const appConfigDir: Cli_Commands_ConfigIoTest_AppConfigDir = dirname(Bootstrap.getConfigSubdirPath(APP_NAME, 'default'));

    mkdirSync(join(appConfigDir, 'default'), { recursive: true });

    writeFileSync(join(appConfigDir, 'config.json'), '{"root":true}\n', 'utf-8');
    writeFileSync(join(appConfigDir, '.env'), 'CLOUDFLARE_API_TOKEN=root-token\n', 'utf-8');
    writeFileSync(join(appConfigDir, 'default', 'config.json'), '{"target":true}\n', 'utf-8');

    const result: Cli_Commands_ConfigIoTest_MigrateResult = migrateLegacyRootConfig('default');

    expect(result['moved']).toEqual([]);

    expect(result['takenEntries']).toEqual(['config.json']);

    expect(result['skipped']).toEqual([
      'config.json',
      '.env',
    ]);

    expect(readFileSync(join(appConfigDir, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=root-token\n');

    expect(existsSync(join(appConfigDir, 'default', '.env'))).toBe(false);

    expect(readFileSync(join(appConfigDir, 'default', 'config.json'), 'utf-8')).toBe('{"target":true}\n');

    expect(getMigrateSkippedMessage(result)).toBe(`Left config.json and .env in "${appConfigDir}" because "${join(appConfigDir, 'default')}" already has a config.json.`);

    return;
  });

  it('migrates nothing when the target worker folder already has a .env', () => {
    createWorkspace();

    const appConfigDir: Cli_Commands_ConfigIoTest_AppConfigDir = dirname(Bootstrap.getConfigSubdirPath(APP_NAME, 'default'));

    mkdirSync(join(appConfigDir, 'default'), { recursive: true });

    writeFileSync(join(appConfigDir, 'config.json'), '{"root":true}\n', 'utf-8');
    writeFileSync(join(appConfigDir, 'default', '.env'), 'CLOUDFLARE_API_TOKEN=target-token\n', 'utf-8');

    const result: Cli_Commands_ConfigIoTest_MigrateResult = migrateLegacyRootConfig('default');

    expect(result['moved']).toEqual([]);

    expect(result['takenEntries']).toEqual(['.env']);

    expect(existsSync(join(appConfigDir, 'config.json'))).toBe(true);

    expect(existsSync(join(appConfigDir, 'default', 'config.json'))).toBe(false);

    expect(getMigrateSkippedMessage(result)).toBe(`Left config.json in "${appConfigDir}" because "${join(appConfigDir, 'default')}" already has a .env.`);

    return;
  });

  it('creates worker folder config.json readable only by the current user', () => {
    createWorkspace();

    const configPath: Cli_Commands_ConfigIoTest_ConfigPath = createWorkerFolder('worker-c');

    expect(fileMode(configPath)).toBe('600');

    return;
  });

  it('seeds the default config.json from the sample readable only by the current user', () => {
    createWorkspace();

    const configPath: Cli_Commands_ConfigIoTest_ConfigPath = resolveActiveConfigPath();

    expect(configPath.endsWith(join('default', 'config.json'))).toBe(true);

    expect(fileMode(configPath)).toBe('600');

    return;
  });

  it('seeds the default config.json atomically without writing through a dangling symlink', () => {
    const workspace: Cli_Commands_ConfigIoTest_Workspace = createWorkspace();
    const defaultDir: Cli_Commands_ConfigIoTest_WorkerDir = Bootstrap.getConfigSubdirPath(APP_NAME, 'default');
    const outsidePath: Cli_Commands_ConfigIoTest_FilePath = join(workspace['workDir'], 'outside.json');

    mkdirSync(defaultDir, { recursive: true });
    symlinkSync(outsidePath, join(defaultDir, 'config.json'));

    const configPath: Cli_Commands_ConfigIoTest_ConfigPath = resolveActiveConfigPath();

    expect(existsSync(outsidePath)).toBe(false);

    expect(lstatSync(configPath).isSymbolicLink()).toBe(false);

    expect(readFileSync(configPath, 'utf-8')).toContain('"worker_name": "sample-worker"');

    expect(fileMode(configPath)).toBe('600');

    return;
  });

  it('creates the config root and worker folders readable only by the current user', () => {
    createWorkspace();

    const seededPath: Cli_Commands_ConfigIoTest_ConfigPath = resolveActiveConfigPath();
    const createdPath: Cli_Commands_ConfigIoTest_ConfigPath = createWorkerFolder('worker-c');

    expect(fileMode(dirname(dirname(seededPath)))).toBe('700');

    expect(fileMode(dirname(seededPath))).toBe('700');

    expect(fileMode(dirname(createdPath))).toBe('700');

    return;
  });

  it('tightens an existing 0755 config root and worker folders to 0700 when seeding or creating', () => {
    createWorkspace();

    const appConfigDir: Cli_Commands_ConfigIoTest_AppConfigDir = dirname(Bootstrap.getConfigSubdirPath(APP_NAME, 'default'));
    const defaultDir: Cli_Commands_ConfigIoTest_WorkerDir = join(appConfigDir, 'default');
    const createdDir: Cli_Commands_ConfigIoTest_WorkerDir = join(appConfigDir, 'worker-c');

    for (const folderDir of [
      appConfigDir,
      defaultDir,
      createdDir,
    ]) {
      mkdirSync(folderDir, { recursive: true });
      chmodSync(folderDir, Number.parseInt('755', 8));
    }

    resolveActiveConfigPath();

    expect(fileMode(appConfigDir)).toBe('700');

    expect(fileMode(defaultDir)).toBe('700');

    chmodSync(appConfigDir, Number.parseInt('755', 8));

    createWorkerFolder('worker-c');

    expect(fileMode(appConfigDir)).toBe('700');

    expect(fileMode(createdDir)).toBe('700');

    return;
  });

  it('removes stale temp files from earlier interrupted writes and keeps everything else', () => {
    const workspace: Cli_Commands_ConfigIoTest_Workspace = createWorkspace();
    const folderDir: Cli_Commands_ConfigIoTest_WorkerDir = workspace['workerADir'];
    const staleTime: Cli_Commands_ConfigIoTest_FileTime = new Date(Date.now() - (10 * 60 * 1000));
    const staleNames: Cli_Commands_ConfigIoTest_FileNames = [
      '.env.abcdef012345.tmp',
      '.config.json.0123456789ab.tmp',
    ];
    const keptNames: Cli_Commands_ConfigIoTest_FileNames = [
      '.config.json.ABCDEF012345.tmp',
      'notes.0123456789ab.tmp',
      'backup.tmp',
    ];

    for (const name of [
      ...staleNames,
      ...keptNames,
    ]) {
      writeFileSync(join(folderDir, name), 'old', 'utf-8');
      utimesSync(join(folderDir, name), staleTime, staleTime);
    }

    writeFileSync(join(folderDir, '.env.fedcba987654.tmp'), 'in progress', 'utf-8');

    writeSecretFileSync(join(folderDir, '.env'), 'CLOUDFLARE_API_TOKEN=new-token\n');

    expect(readdirSync(folderDir).filter((entry) => entry.endsWith('.tmp')).sort()).toEqual([
      ...keptNames,
      '.env.fedcba987654.tmp',
    ].sort());

    expect(readFileSync(join(folderDir, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=new-token\n');

    expect(fileMode(join(folderDir, '.env'))).toBe('600');

    return;
  });

  it('skips NODE_* keys from a worker .env and leaves shell values alone', () => {
    const workspace: Cli_Commands_ConfigIoTest_Workspace = createWorkspace();
    const stderrSpy: Cli_Commands_ConfigIoTest_StderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);

    Reflect.deleteProperty(process.env, 'NODE_OPTIONS');

    Reflect.set(process.env, 'NODE_TLS_REJECT_UNAUTHORIZED', '1');

    writeFileSync(join(workspace['workerADir'], '.env'), [
      'NODE_OPTIONS=--require ./evil.js',
      'NODE_TLS_REJECT_UNAUTHORIZED=0',
      'CONFIG_IO_TEST_WORKER_KEY=worker-a-value',
      '',
    ].join('\n'), 'utf-8');

    loadEnvForConfig(workspace['workerADir']);

    expect(process.env['NODE_OPTIONS']).toBeUndefined();

    expect(process.env['NODE_TLS_REJECT_UNAUTHORIZED']).toBe('1');

    expect(process.env['CONFIG_IO_TEST_WORKER_KEY']).toBe('worker-a-value');

    expect(stderrSpy.mock.calls.map((call) => String(call[0])).filter((line) => line.startsWith('Skipped NODE_'))).toEqual([`Skipped NODE_OPTIONS in "${join(workspace['workerADir'], '.env')}". A worker .env can't set NODE_* keys, because they change how Node.js runs.\n`]);

    return;
  });

  it('builds a delete prompt that warns the .env secrets go too', () => {
    expect(getDeleteWorkerFolderPrompt('worker-a', false)).toBe('Delete worker folder "worker-a"? Its .env file goes too, with the Cloudflare API token and any other secrets in it. The deployed Worker stays on Cloudflare.');

    expect(getDeleteWorkerFolderPrompt('worker-a', true)).toBe('Delete worker folder "worker-a" (currently in use)? Its .env file goes too, with the Cloudflare API token and any other secrets in it. The deployed Worker stays on Cloudflare.');

    return;
  });

  return;
});
