import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  appleReleaseEntry,
  pfsenseConfigOverrides,
  staleDockerignoreContents,
} from '../../lib/scaffold-plan.mjs';
import {
  applyPfsenseConfig,
  disableGradleDaemon,
  restoreUrls,
  setRepositoryUrl,
  writeAppleReleaseEntry,
  writeStaleDockerignore,
} from '../../lib/scaffold-project-setup.mjs';

let projectDirectory = '';
let configPath = '';

/**
 * Tests - Lib - Scaffold Project Setup - Read Config.
 *
 * Reads the fixture nova.config.json after a setup step has rewritten it.
 * Assertions compare the parsed object only.
 *
 * @returns {Record<string, any>}
 *
 * @since 0.0.0
 */
function readConfig() {
  return JSON.parse(readFileSync(configPath, 'utf-8'));
}

/**
 * Tests - Lib - Scaffold Project Setup - Scaffold Project Setup.
 *
 * Exercises the steps that adjust the smoke project between scaffold
 * commands, against a fixture under the system temporary directory.
 *
 * @since 0.0.0
 */
describe('Scaffold project setup', () => {
  beforeEach(() => {
    projectDirectory = mkdtempSync(join(tmpdir(), 'nova-scaffold-project-setup-'));
    configPath = join(projectDirectory, 'nova.config.json');

    writeFileSync(configPath, JSON.stringify({
      project: {
        name: {
          slug: 'scaffold-smoke',
        },
      },
      urls: {
        homepage: 'https://scaffold.example',
      },
    }), 'utf-8');

    return;
  });

  afterEach(() => {
    vi.unstubAllEnvs();

    rmSync(projectDirectory, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('turns off the Gradle daemon when GRADLE_OPTS is empty', () => {
    vi.stubEnv('GRADLE_OPTS', '  ');

    disableGradleDaemon();

    expect(process.env['GRADLE_OPTS']).toBe('-Dorg.gradle.daemon=false');

    return;
  });

  it('appends the no-daemon option once to existing GRADLE_OPTS', () => {
    vi.stubEnv('GRADLE_OPTS', '-Xmx2g');

    disableGradleDaemon();
    disableGradleDaemon();

    expect(process.env['GRADLE_OPTS']).toBe('-Xmx2g -Dorg.gradle.daemon=false');

    return;
  });

  it('sets the repository URL while keeping other URLs', () => {
    setRepositoryUrl(configPath, 'https://github.com/example/scaffold-smoke');

    expect(readConfig()['urls']).toEqual({
      homepage: 'https://scaffold.example',
      repository: 'https://github.com/example/scaffold-smoke',
    });

    expect(readFileSync(configPath, 'utf-8').endsWith('}\n')).toBe(true);

    return;
  });

  it('creates the URLs object when the config has none', () => {
    writeFileSync(configPath, '{}', 'utf-8');

    setRepositoryUrl(configPath, 'https://github.com/example/scaffold-smoke');

    expect(readConfig()['urls']).toEqual({
      repository: 'https://github.com/example/scaffold-smoke',
    });

    return;
  });

  it('restores only the URLs after the pfSense scaffold', () => {
    const originalUrls = applyPfsenseConfig(configPath);
    const appliedConfig = readConfig();

    expect(originalUrls).toEqual({
      homepage: 'https://scaffold.example',
    });

    expect(appliedConfig['entities']).toEqual(pfsenseConfigOverrides['entities']);

    expect(appliedConfig['project']).toEqual({
      description: pfsenseConfigOverrides['description'],
      name: {
        slug: 'scaffold-smoke',
      },
    });

    expect(appliedConfig['urls']).toEqual(pfsenseConfigOverrides['urls']);

    restoreUrls(configPath, originalUrls);

    const restoredConfig = readConfig();

    expect(restoredConfig['urls']).toEqual(originalUrls);

    expect(restoredConfig['entities']).toEqual(pfsenseConfigOverrides['entities']);

    expect(restoredConfig['project']['description']).toEqual(pfsenseConfigOverrides['description']);

    return;
  });

  it('writes the pending Apple release entry into .changelog', () => {
    const entryPath = writeAppleReleaseEntry(projectDirectory);

    expect(entryPath).toBe(join(projectDirectory, '.changelog', appleReleaseEntry['fileName']));

    expect(readFileSync(entryPath, 'utf-8')).toBe(appleReleaseEntry['lines'].join('\n'));

    expect(readFileSync(entryPath, 'utf-8')).toContain('package: "scaffold-smoke-app-apple"');

    return;
  });

  it('replaces the root dockerignore with placeholder text', () => {
    const dockerignorePath = writeStaleDockerignore(projectDirectory);

    expect(existsSync(dockerignorePath)).toBe(true);

    expect(readFileSync(dockerignorePath, 'utf-8')).toBe(staleDockerignoreContents);

    return;
  });

  return;
});
