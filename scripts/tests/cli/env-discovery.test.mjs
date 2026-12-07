import { spawnSync } from 'node:child_process';
import {
  access,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import {
  join,
  resolve,
} from 'node:path';

import {
  afterAll,
  describe,
  expect,
  it,
} from 'vitest';

const repositoryDirectory = process.cwd();
const novaCliPath = resolve(repositoryDirectory, 'packages', 'nova', 'bin', 'nova.mjs');
const temporaryDirectory = await mkdtemp(join(tmpdir(), 'nova-cli-env-discovery-'));
const profilesEnabledConfig = {
  environment: {
    profiles: {
      enabled: true,
    },
  },
};

/**
 * Tests - CLI - Env Discovery - Collect Output.
 *
 * Combines both child streams so assertions remain independent of whether
 * a message is reported through Commander or Nova's Logger.
 *
 * @param {import('node:child_process').SpawnSyncReturns<string>} result - Result.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function collectOutput(result) {
  return `${result.stdout}${result.stderr}`;
}

/**
 * Tests - CLI - Env Discovery - Create Project.
 *
 * Creates a project with a Nova config and a package script that records the
 * fake key it received, so a test can see which dotenv file the CLI loaded.
 *
 * @param {string} directory - Directory.
 * @param {object} config    - Config.
 *
 * @returns {Promise<void>}
 *
 * @since 0.0.0
 */
async function createProject(directory, config) {
  await mkdir(directory, { recursive: true });

  const packageJsonContents = JSON.stringify({
    name: 'env-discovery-project',
    private: true,
    scripts: {
      'integration:marker': 'node -e "require(\'node:fs\').writeFileSync(\'marker.txt\', process.env.NOVA_FAKE_DISCOVERY_KEY ?? \'unset\')"',
    },
  }, null, 2);
  const configContents = JSON.stringify(config, null, 2);

  await writeFile(join(directory, 'package.json'), `${packageJsonContents}\n`, 'utf-8');

  await writeFile(join(directory, 'nova.config.json'), `${configContents}\n`, 'utf-8');

  return;
}

/**
 * Tests - CLI - Env Discovery - Path Exists.
 *
 * Reports whether a path exists without reading it.
 *
 * @param {string} filePath - File path.
 *
 * @returns {Promise<boolean>}
 *
 * @since 0.0.0
 */
async function pathExists(filePath) {
  try {
    await access(filePath);

    return true;
  } catch {
    return false;
  }
}

/**
 * Tests - CLI - Env Discovery - Run Nova.
 *
 * Starts the compiled public executable with fake keys and profile selectors cleared,
 * and points user config homes into the temporary fixture directory for isolation.
 *
 * @param {string}            currentDirectory - Current directory.
 * @param {string[]}          commandArguments - Command arguments.
 * @param {NodeJS.ProcessEnv} [environment]    - Environment.
 *
 * @returns {import('node:child_process').SpawnSyncReturns<string>}
 *
 * @since 0.0.0
 */
function runNova(currentDirectory, commandArguments, environment = {}) {
  const childEnvironment = {
    ...process.env,
    ...environment,
    APPDATA: join(temporaryDirectory, 'app-data'),
    NO_COLOR: '1',
    XDG_CONFIG_HOME: join(temporaryDirectory, 'xdg-config'),
  };

  for (const key of [
    'NOVA_FAKE_DISCOVERY_KEY',
    'NODE_ENV',
  ]) {
    Reflect.deleteProperty(childEnvironment, key);
  }

  if (environment['NOVA_ENV_PROFILE'] === undefined) {
    Reflect.deleteProperty(childEnvironment, 'NOVA_ENV_PROFILE');
  }

  return spawnSync(process.execPath, [
    novaCliPath,
    ...commandArguments,
  ], {
    cwd: currentDirectory,
    encoding: 'utf-8',
    env: childEnvironment,
  });
}

/**
 * Tests - CLI - Env Discovery - Run Marker.
 *
 * Runs the marker package script through the compiled CLI.
 *
 * @param {string}            currentDirectory - Current directory.
 * @param {NodeJS.ProcessEnv} [environment]    - Environment.
 *
 * @returns {import('node:child_process').SpawnSyncReturns<string>}
 *
 * @since 0.0.0
 */
function runMarker(currentDirectory, environment = {}) {
  return runNova(currentDirectory, [
    'utility',
    'run-scripts',
    'integration:*',
    '--sequential',
  ], environment);
}

/**
 * Tests - CLI - Env Discovery - Compiled Nova CLI Env Discovery.
 *
 * Checks dotenv discovery, the strict profile-mode file rule, and the dotenv
 * generator bypass through the compiled executable, using fake values only.
 *
 * @since 0.0.0
 */
describe('Compiled Nova CLI env discovery', () => {
  afterAll(async () => {
    await rm(temporaryDirectory, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('loads the selected profile file from a nested workspace inside the config boundary', async () => {
    const projectDirectory = join(temporaryDirectory, 'nested-profile');
    const workspaceDirectory = join(projectDirectory, 'apps', 'site');

    await createProject(projectDirectory, profilesEnabledConfig);

    await createProject(workspaceDirectory, profilesEnabledConfig);

    await rm(join(workspaceDirectory, 'nova.config.json'));

    await writeFile(join(projectDirectory, '.env.staging'), 'NOVA_FAKE_DISCOVERY_KEY="fake-root-staging"\n', 'utf-8');

    await writeFile(join(workspaceDirectory, '.env.staging'), 'NOVA_FAKE_DISCOVERY_KEY="fake-site-staging"\n', 'utf-8');

    await writeFile(join(workspaceDirectory, '.env.production'), 'NOVA_FAKE_DISCOVERY_KEY="fake-site-production"\n', 'utf-8');

    const result = runMarker(workspaceDirectory, {
      NOVA_ENV_PROFILE: 'staging',
    });

    expect(result.status, collectOutput(result)).toBe(0);

    expect(await readFile(join(workspaceDirectory, 'marker.txt'), 'utf-8')).toBe('fake-site-staging');

    return;
  });

  it('refuses to start when a plain .env sits inside a profiles-enabled project', async () => {
    const projectDirectory = join(temporaryDirectory, 'plain-with-profiles');
    const workspaceDirectory = join(projectDirectory, 'apps', 'site');

    await createProject(projectDirectory, profilesEnabledConfig);

    await createProject(workspaceDirectory, profilesEnabledConfig);

    await rm(join(workspaceDirectory, 'nova.config.json'));

    await writeFile(join(projectDirectory, '.env'), 'NOVA_FAKE_DISCOVERY_KEY="fake-plain-secret"\n', 'utf-8');

    await writeFile(join(workspaceDirectory, '.env.development'), 'NOVA_FAKE_DISCOVERY_KEY="fake-development"\n', 'utf-8');

    const result = runMarker(workspaceDirectory);
    const output = collectOutput(result);

    expect(result.status).toBe(1);

    expect(output).toContain(join(projectDirectory, '.env'));

    expect(output).not.toContain('fake-plain-secret');

    expect(await pathExists(join(workspaceDirectory, 'marker.txt'))).toBe(false);

    return;
  });

  it('refuses to start when profile files exist while profiles are disabled', async () => {
    const projectDirectory = join(temporaryDirectory, 'profiles-disabled');

    await createProject(projectDirectory, {});

    await writeFile(join(projectDirectory, '.env'), 'NOVA_FAKE_DISCOVERY_KEY="fake-plain"\n', 'utf-8');

    await writeFile(join(projectDirectory, '.env.production'), 'NOVA_FAKE_DISCOVERY_KEY="fake-production-secret"\n', 'utf-8');

    const result = runMarker(projectDirectory);
    const output = collectOutput(result);

    expect(result.status).toBe(1);

    expect(output).toContain(join(projectDirectory, '.env.production'));

    expect(output).not.toContain('fake-production-secret');

    expect(await pathExists(join(projectDirectory, 'marker.txt'))).toBe(false);

    return;
  });

  it('starts without any dotenv files in either mode', async () => {
    const enabledDirectory = join(temporaryDirectory, 'empty-enabled');
    const disabledDirectory = join(temporaryDirectory, 'empty-disabled');

    await createProject(enabledDirectory, profilesEnabledConfig);

    await createProject(disabledDirectory, {});

    const enabledResult = runMarker(enabledDirectory);
    const disabledResult = runMarker(disabledDirectory);

    expect(enabledResult.status, collectOutput(enabledResult)).toBe(0);

    expect(disabledResult.status, collectOutput(disabledResult)).toBe(0);

    expect(await readFile(join(enabledDirectory, 'marker.txt'), 'utf-8')).toBe('unset');

    expect(await readFile(join(disabledDirectory, 'marker.txt'), 'utf-8')).toBe('unset');

    return;
  });

  it('uses the nearest nova.config.json as the dotenv boundary', async () => {
    const parentDirectory = join(temporaryDirectory, 'boundary-parent');
    const childDirectory = join(parentDirectory, 'tools', 'child');

    await createProject(parentDirectory, profilesEnabledConfig);

    await createProject(childDirectory, {});

    await writeFile(join(parentDirectory, '.env'), 'NOVA_FAKE_DISCOVERY_KEY="fake-parent"\n', 'utf-8');

    await writeFile(join(childDirectory, '.env'), 'NOVA_FAKE_DISCOVERY_KEY="fake-child"\n', 'utf-8');

    const result = runMarker(childDirectory);

    expect(result.status, collectOutput(result)).toBe(0);

    expect(await readFile(join(childDirectory, 'marker.txt'), 'utf-8')).toBe('fake-child');

    return;
  });

  it('still runs the dotenv generator and its aliases when dotenv files mismatch', async () => {
    const projectDirectory = join(temporaryDirectory, 'dotenv-bypass');
    const plainFilePath = join(projectDirectory, '.env');

    await createProject(projectDirectory, profilesEnabledConfig);

    await writeFile(plainFilePath, 'NOVA_FAKE_DISCOVERY_KEY="fake-plain-secret"\n', 'utf-8');

    for (const commandArguments of [
      [
        'generate',
        'must-haves',
        'dotenv',
        '--dry-run',
      ],
      [
        'gen',
        'must',
        'env',
        '--dry-run',
      ],
    ]) {
      const result = runNova(projectDirectory, commandArguments);
      const output = collectOutput(result);

      expect(result.status, output).toBe(0);

      expect(output).toContain(plainFilePath);

      expect(output).not.toContain('fake-plain-secret');
    }

    expect(await pathExists(plainFilePath)).toBe(true);

    return;
  });

  return;
});
