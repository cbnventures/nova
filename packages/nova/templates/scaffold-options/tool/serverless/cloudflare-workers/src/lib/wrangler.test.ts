import { spawnSync } from 'node:child_process';

import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { Runner as WranglerAdapter } from './wrangler.js';

import type {
  Lib_WranglerTest_Deployed,
  Lib_WranglerTest_OriginalAccountId,
  Lib_WranglerTest_OriginalToken,
  Lib_WranglerTest_SpawnArguments,
  Lib_WranglerTest_SpawnOptions,
  Lib_WranglerTest_SpawnResult,
  Lib_WranglerTest_SpawnStatus,
  Lib_WranglerTest_SpawnSyncMock,
} from '../types/lib/wrangler.test.d.ts';

vi.mock('node:child_process', () => {
  const mockedSpawnSync: Lib_WranglerTest_SpawnSyncMock = vi.fn();

  return {
    spawnSync: mockedSpawnSync,
  };
});

vi.mock('./package-runtime.js', () => {
  return {
    getWranglerCliPath: () => '/packaged/wrangler/bin/wrangler.js',
  };
});

/**
 * Wrangler - Spawn Result.
 *
 * Builds a finished Wrangler subprocess result with the given exit status so
 * each test controls whether the mocked deploy succeeds or fails.
 *
 * @param {Lib_WranglerTest_SpawnStatus} status - Status.
 *
 * @returns {Lib_WranglerTest_SpawnResult}
 *
 * @since 0.0.0
 */
function spawnResult(status: Lib_WranglerTest_SpawnStatus): Lib_WranglerTest_SpawnResult {
  return {
    pid: 1,
    output: [],
    stdout: '',
    stderr: '',
    status,
    signal: null,
  };
}

describe('Wrangler adapter', () => {
  const originalToken: Lib_WranglerTest_OriginalToken = process.env['CLOUDFLARE_API_TOKEN'];
  const originalAccountId: Lib_WranglerTest_OriginalAccountId = process.env['CLOUDFLARE_ACCOUNT_ID'];

  afterEach(() => {
    vi.mocked(spawnSync).mockReset();

    if (originalToken === undefined) {
      Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
    } else {
      Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', originalToken);
    }

    if (originalAccountId === undefined) {
      Reflect.deleteProperty(process.env, 'CLOUDFLARE_ACCOUNT_ID');
    } else {
      Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', originalAccountId);
    }

    return;
  });

  it('passes the token to the Wrangler subprocess without changing process.env', () => {
    Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', 'shell-token');

    vi.mocked(spawnSync).mockReturnValueOnce(spawnResult(0));

    const deployed: Lib_WranglerTest_Deployed = WranglerAdapter.deploy('/workers/worker-a/wrangler.toml', 'worker-a-token');

    expect(deployed).toBe(true);

    expect(spawnSync).toHaveBeenCalledTimes(1);

    const spawnArguments: Lib_WranglerTest_SpawnArguments = vi.mocked(spawnSync).mock.calls[0] ?? [];
    const spawnOptions: Lib_WranglerTest_SpawnOptions = (spawnArguments[2] ?? {}) as Lib_WranglerTest_SpawnOptions;

    expect(spawnArguments[1]).toEqual([
      '/packaged/wrangler/bin/wrangler.js',
      'deploy',
      '--config',
      '/workers/worker-a/wrangler.toml',
    ]);

    expect(spawnOptions['env']).toEqual(expect.objectContaining({
      CLOUDFLARE_API_TOKEN: 'worker-a-token',
      PATH: process.env['PATH'],
    }));

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('shell-token');

    return;
  });

  it('runs Wrangler in the wrangler.toml folder so it never reads a .env from the working folder', () => {
    vi.mocked(spawnSync).mockReturnValueOnce(spawnResult(0));

    WranglerAdapter.deploy('/workers/worker-a/wrangler.toml', 'worker-a-token');

    const spawnArguments: Lib_WranglerTest_SpawnArguments = vi.mocked(spawnSync).mock.calls[0] ?? [];
    const spawnOptions: Lib_WranglerTest_SpawnOptions = (spawnArguments[2] ?? {}) as Lib_WranglerTest_SpawnOptions;

    expect(spawnOptions['cwd']).toBe('/workers/worker-a');

    return;
  });

  it('passes the account ID to the Wrangler subprocess only', () => {
    Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', 'shell-account');

    vi.mocked(spawnSync).mockReturnValueOnce(spawnResult(0));

    WranglerAdapter.deploy('/workers/worker-a/wrangler.toml', 'worker-a-token', 'account-123');

    const spawnArguments: Lib_WranglerTest_SpawnArguments = vi.mocked(spawnSync).mock.calls[0] ?? [];
    const spawnOptions: Lib_WranglerTest_SpawnOptions = (spawnArguments[2] ?? {}) as Lib_WranglerTest_SpawnOptions;

    expect(spawnOptions['env']).toEqual(expect.objectContaining({
      CLOUDFLARE_ACCOUNT_ID: 'account-123',
      CLOUDFLARE_API_TOKEN: 'worker-a-token',
    }));

    expect(process.env['CLOUDFLARE_ACCOUNT_ID']).toBe('shell-account');

    return;
  });

  it('reports a failed Wrangler exit status', () => {
    vi.mocked(spawnSync).mockReturnValueOnce(spawnResult(1));

    expect(WranglerAdapter.deploy('/workers/worker-a/wrangler.toml', 'worker-a-token')).toBe(false);

    return;
  });

  return;
});
