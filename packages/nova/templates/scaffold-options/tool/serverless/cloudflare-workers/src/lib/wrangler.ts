import { spawnSync } from 'node:child_process';
import { dirname } from 'node:path';

import { getWranglerCliPath } from './package-runtime.js';

import type {
  Lib_Wrangler_Runner_Deploy_AccountId,
  Lib_Wrangler_Runner_Deploy_Result,
  Lib_Wrangler_Runner_Deploy_Returns,
  Lib_Wrangler_Runner_Deploy_Token,
  Lib_Wrangler_Runner_Deploy_TomlPath,
} from '../types/lib/wrangler.d.ts';

/**
 * Wrangler.
 *
 * Project-owned adapter around the packaged Wrangler CLI. Keeps subprocess
 * execution isolated behind one module so deploy logic stays easy to test.
 *
 * @since 0.0.0
 */
export class Runner {
  /**
   * Wrangler - Deploy.
   *
   * Runs "wrangler deploy --config <tomlPath>" using the packaged Wrangler CLI
   * in the wrangler.toml folder and returns whether it exited with status code 0.
   * The API token and account ID go only to the Wrangler subprocess, never into process.env.
   *
   * @param {Lib_Wrangler_Runner_Deploy_TomlPath}  tomlPath    - Toml path.
   * @param {Lib_Wrangler_Runner_Deploy_Token}     token       - Token.
   * @param {Lib_Wrangler_Runner_Deploy_AccountId} [accountId] - Account id.
   *
   * @returns {Lib_Wrangler_Runner_Deploy_Returns}
   *
   * @since 0.0.0
   */
  public static deploy(
    tomlPath: Lib_Wrangler_Runner_Deploy_TomlPath,
    token: Lib_Wrangler_Runner_Deploy_Token,
    accountId?: Lib_Wrangler_Runner_Deploy_AccountId,
  ): Lib_Wrangler_Runner_Deploy_Returns {
    const result: Lib_Wrangler_Runner_Deploy_Result = spawnSync(process.execPath, [
      getWranglerCliPath(),
      'deploy',
      '--config',
      tomlPath,
    ], {
      encoding: 'utf-8',
      stdio: 'inherit',

      // Wrangler reads .env and .env.local from its working folder, so run it in the worker folder, never the user's.
      cwd: dirname(tomlPath),
      env: {
        ...process.env,
        CLOUDFLARE_API_TOKEN: token,
        ...((accountId !== undefined) ? { CLOUDFLARE_ACCOUNT_ID: accountId } : {}),
      },
    });

    return result['status'] === 0;
  }
}
