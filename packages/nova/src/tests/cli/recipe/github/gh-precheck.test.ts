import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { ghPrecheck } from '../../../../cli/recipe/github/gh-precheck.js';
import { Runner as LibNovaConfig } from '../../../../lib/nova-config.js';
import * as utility from '../../../../lib/utility.js';
import { Logger } from '../../../../toolkit/index.js';

/**
 * Tests - CLI - Recipe - GitHub - Gh Precheck - Gh Precheck.
 *
 * @since 0.70.1
 */
describe('ghPrecheck', () => {
  beforeEach(() => {
    process.exitCode = undefined;

    vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(true);

    vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      github: {
        owner: 'cbnventures',
        repo: 'nova',
      },
      recipes: {
        github: {
          'sync-labels': { enabled: true },
        },
      },
    });

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();

    process.exitCode = undefined;

    return;
  });

  it('skips a disabled recipe before the dry run notice', async () => {
    vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      github: {
        owner: 'cbnventures',
        repo: 'nova',
      },
      recipes: {
        github: {
          'sync-labels': { enabled: false },
        },
      },
    });

    vi.spyOn(Logger, 'customize');

    vi.spyOn(utility, 'isCommandExists');

    await expect(ghPrecheck('sync-labels', { dryRun: true })).resolves.toBeUndefined();

    expect(Logger['customize']).not.toHaveBeenCalled();

    expect(utility['isCommandExists']).not.toHaveBeenCalled();

    expect(process.exitCode).toBeUndefined();

    return;
  });

  it('shows the dry run notice for an enabled recipe', async () => {
    vi.spyOn(Logger, 'customize');

    vi.spyOn(Logger, 'error').mockImplementation(vi.fn());

    vi.spyOn(utility, 'isCommandExists').mockResolvedValue(false);

    await expect(ghPrecheck('sync-labels', { dryRun: true })).resolves.toBeUndefined();

    expect(Logger['customize']).toHaveBeenCalledWith({
      name: 'Runner.run',
      purpose: 'options',
    });

    expect(Logger['error']).toHaveBeenCalledWith('Skipping sync-labels. The "gh" CLI is not installed.');

    return;
  });

  return;
});
