import {
  mkdtempSync,
  readFileSync,
  rmSync,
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
  main,
  scaffoldVersions,
} from '../scaffold-versions.mjs';
import { writeFixtureFile } from './lib/fixtures/generated-project.mjs';

let repositoryRoot = '';
let catalogPath = '';
let requestedUrls = /** @type {string[]} */ ([]);

/**
 * Tests - Scaffold Versions - Catalog.
 *
 * A two-entry snapshot: one npm package audited against a stand-in registry
 * and one manual policy the audit never changes.
 *
 * @since 0.0.0
 */
const catalog = {
  schemaVersion: 1,
  entries: {
    react: {
      group: 'javascript',
      placeholder: '[__SCAFFOLD_VERSION_REACT__]',
      source: {
        package: 'react',
        strategy: 'same-major',
        type: 'npm',
      },
      value: '19.1.0',
    },
    xcode: {
      group: 'apple',
      placeholder: '[__SCAFFOLD_VERSION_XCODE__]',
      source: {
        reason: 'Pinned to the CI runner image.',
        type: 'manual',
      },
      value: '16.4',
    },
  },
};

/**
 * Tests - Scaffold Versions - Registry.
 *
 * Answers npm metadata requests with the given versions and records each
 * URL, so tests never reach the real registry.
 *
 * @param {string[]} versions - Versions.
 *
 * @returns {import('../lib/scaffold-versions.mjs').ScaffoldVersionFetch}
 *
 * @since 0.0.0
 */
function registry(versions) {
  return async (url) => {
    requestedUrls.push(url);

    return {
      json: async () => ({
        versions: Object.fromEntries(versions.map((version) => [
          version,
          {},
        ])),
      }),
      ok: true,
      status: 200,
      text: async () => '',
    };
  };
}

/**
 * Tests - Scaffold Versions - Written.
 *
 * Joins everything written to one mocked output stream.
 * The global setup replaces both streams with spies.
 *
 * @param {NodeJS.WriteStream} stream - Stream.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function written(stream) {
  return vi.mocked(stream.write).mock.calls.map((call) => String(call[0])).join('');
}

/**
 * Tests - Scaffold Versions - Scaffold Versions.
 *
 * Runs the catalog audit entry point against a fixture repository under the
 * system temporary directory and a stand-in npm registry.
 *
 * @since 0.0.0
 */
describe('Scaffold versions', () => {
  beforeEach(() => {
    repositoryRoot = mkdtempSync(join(tmpdir(), 'nova-scaffold-versions-'));
    catalogPath = join(repositoryRoot, 'packages', 'nova', 'scaffold-versions.json');
    requestedUrls = [];

    writeFixtureFile(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);

    return;
  });

  afterEach(() => {
    process.exitCode = undefined;

    rmSync(repositoryRoot, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('prints help without reading the catalog or the network', async () => {
    await scaffoldVersions(['--help'], {
      fetchImpl: registry([]),
      repositoryRoot: join(repositoryRoot, 'missing'),
    });

    expect(written(process.stdout)).toContain('Usage: npm run scaffold-versions -- [options]');

    expect(requestedUrls).toEqual([]);

    return;
  });

  it('refuses to check and write at the same time', async () => {
    await main([
      '--check',
      '--write',
    ], { repositoryRoot });

    expect(written(process.stderr)).toBe('Choose either --check or --write, not both.\n');

    expect(process.exitCode).toBe(1);

    return;
  });

  it('reports a current snapshot', async () => {
    await scaffoldVersions([], {
      fetchImpl: registry([
        '19.1.0',
        '20.0.0',
      ]),
      repositoryRoot,
    });

    const output = written(process.stdout);

    expect(output).toContain(`Scaffold version catalog: ${join('packages', 'nova', 'scaffold-versions.json')}\n`);

    expect(output).toContain('Unchanged: 1 · Updates: 0 · Manual policies: 1\n');

    expect(output).toContain('Scaffold version snapshot is current.\n');

    expect(requestedUrls).toEqual(['https://registry.npmjs.org/react']);

    return;
  });

  it('lists updates and manual policies, and fails in check mode', async () => {
    await scaffoldVersions([
      '--check',
      '--verbose',
    ], {
      fetchImpl: registry([
        '19.1.0',
        '19.2.3',
        '19.3.0-rc.1',
      ]),
      repositoryRoot,
    });

    const output = written(process.stdout);

    expect(output).toContain('Unchanged: 0 · Updates: 1 · Manual policies: 1\n');

    expect(output).toContain('UPDATE react (javascript): 19.1.0 -> 19.2.3\n');

    expect(output).toContain('MANUAL xcode (apple): 16.4\n');

    expect(process.exitCode).toBe(1);

    expect(JSON.parse(readFileSync(catalogPath, 'utf-8'))['entries']['react']['value']).toBe('19.1.0');

    return;
  });

  it('reports updates without failing or writing in the default mode', async () => {
    await scaffoldVersions([], {
      fetchImpl: registry(['19.2.3']),
      repositoryRoot,
    });

    expect(written(process.stdout)).not.toContain('MANUAL');

    expect(process.exitCode).toBeUndefined();

    expect(JSON.parse(readFileSync(catalogPath, 'utf-8'))['entries']['react']['value']).toBe('19.1.0');

    return;
  });

  it('writes stable candidates to the catalog in write mode', async () => {
    await scaffoldVersions(['--write'], {
      fetchImpl: registry(['19.2.3']),
      repositoryRoot,
    });

    const updatedCatalog = JSON.parse(readFileSync(catalogPath, 'utf-8'));

    expect(updatedCatalog['entries']['react']['value']).toBe('19.2.3');

    expect(updatedCatalog['entries']['xcode']).toEqual(catalog['entries']['xcode']);

    expect(written(process.stdout)).toContain('Updated 1 catalog value(s). Run the full scaffold check before merging.\n');

    return;
  });

  it('limits the audit to one group and rejects an unknown group', async () => {
    await scaffoldVersions([
      '--group',
      'apple',
    ], {
      fetchImpl: registry([]),
      repositoryRoot,
    });

    expect(requestedUrls).toEqual([]);

    await main([
      '--group',
      'missing',
    ], {
      fetchImpl: registry([]),
      repositoryRoot,
    });

    expect(written(process.stderr)).toBe('The scaffold version catalog does not contain group "missing".\n');

    expect(process.exitCode).toBe(1);

    return;
  });

  it('reports a non-Error failure as text', async () => {
    await main([], {
      fetchImpl: () => Promise.reject(String('registry offline')),
      repositoryRoot,
    });

    expect(written(process.stderr)).toBe('registry offline\n');

    expect(process.exitCode).toBe(1);

    return;
  });

  return;
});
