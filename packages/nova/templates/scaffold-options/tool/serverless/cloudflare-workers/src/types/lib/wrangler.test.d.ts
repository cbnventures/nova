import type { SpawnSyncReturns } from 'node:child_process';

import type { Mock } from 'vitest';

/**
 * Wrangler Test.
 *
 * @since 0.0.0
 */
export type Lib_WranglerTest_SpawnSyncMock = Mock;

export type Lib_WranglerTest_SpawnResult = SpawnSyncReturns<string>;

export type Lib_WranglerTest_SpawnStatus = number | null;

export type Lib_WranglerTest_OriginalToken = string | undefined;

export type Lib_WranglerTest_OriginalAccountId = string | undefined;

export type Lib_WranglerTest_Deployed = boolean;

export type Lib_WranglerTest_SpawnArguments = unknown[];

export type Lib_WranglerTest_SpawnOptionsEnv = Record<string, string | undefined>;

export type Lib_WranglerTest_SpawnOptions = {
  cwd?: string;
  env?: Lib_WranglerTest_SpawnOptionsEnv;
};
