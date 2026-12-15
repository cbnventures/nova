import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { Runner as CloudflareClient } from './cloudflare.js';

import type {
  Lib_CloudflareTest_AccountId_Index,
  Lib_CloudflareTest_AccountId_Returns,
  Lib_CloudflareTest_Accounts,
  Lib_CloudflareTest_FetchSpy,
  Lib_CloudflareTest_FullPage_Offset,
  Lib_CloudflareTest_FullPage_Returns,
  Lib_CloudflareTest_RequestedUrls,
  Lib_CloudflareTest_Subdomain,
  Lib_CloudflareTest_Url,
  Lib_CloudflareTest_Verified,
  Lib_CloudflareTest_Zone,
} from '../types/lib/cloudflare.test.d.ts';

/**
 * Cloudflare - Account ID.
 *
 * Builds a valid 32-character hexadecimal Cloudflare account ID from a number
 * so each fake account in a page has its own ID.
 *
 * @param {Lib_CloudflareTest_AccountId_Index} index - Index.
 *
 * @returns {Lib_CloudflareTest_AccountId_Returns}
 *
 * @since 0.0.0
 */
function accountId(index: Lib_CloudflareTest_AccountId_Index): Lib_CloudflareTest_AccountId_Returns {
  return String(index).padStart(32, '0');
}

/**
 * Cloudflare - Full Page.
 *
 * Returns one full page (50 entries) of fake accounts starting after the
 * given offset, the size that tells listAccounts another page may follow.
 *
 * @param {Lib_CloudflareTest_FullPage_Offset} offset - Offset.
 *
 * @returns {Lib_CloudflareTest_FullPage_Returns}
 *
 * @since 0.0.0
 */
function fullPage(offset: Lib_CloudflareTest_FullPage_Offset): Lib_CloudflareTest_FullPage_Returns {
  return Array.from({ length: 50 }, (_unused, index) => ({
    id: accountId(offset + index + 1),
    name: `Account ${String(offset + index + 1)}`,
  }));
}

describe('Cloudflare adapter', () => {
  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('accepts a user API token without checking accounts', async () => {
    const requestedUrls: Lib_CloudflareTest_RequestedUrls = [];

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      requestedUrls.push(String(input));

      return Response.json({
        success: true,
        errors: [],
        result: { status: 'active' },
      });
    });

    const verified: Lib_CloudflareTest_Verified = await CloudflareClient.verifyToken('cf-token');

    expect(verified).toBe(true);

    expect(requestedUrls).toEqual(['https://api.cloudflare.com/client/v4/user/tokens/verify']);

    return;
  });

  it('accepts an account API token when the user check fails', async () => {
    const requestedUrls: Lib_CloudflareTest_RequestedUrls = [];

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url: Lib_CloudflareTest_Url = String(input);

      requestedUrls.push(url);

      if (url.includes('/accounts?') === true) {
        return Response.json({
          success: true,
          errors: [],
          result: [
            {
              id: accountId(1),
              name: 'Account 1',
            },
            {
              id: accountId(2),
              name: 'Account 2',
            },
            {
              id: accountId(3),
              name: 'Account 3',
            },
          ],
        });
      }

      if (url.endsWith(`/accounts/${accountId(2)}/tokens/verify`) === true || url.endsWith(`/accounts/${accountId(3)}/tokens/verify`) === true) {
        return Response.json({
          success: true,
          errors: [],
          result: { status: 'active' },
        });
      }

      return new Response(JSON.stringify({
        success: false,
        errors: [{
          code: 1000,
          message: 'Invalid API Token',
        }],
      }), { status: 401 });
    });

    const verified: Lib_CloudflareTest_Verified = await CloudflareClient.verifyToken('cf-token');

    expect(verified).toBe(true);

    expect(requestedUrls).toEqual([
      'https://api.cloudflare.com/client/v4/user/tokens/verify',
      'https://api.cloudflare.com/client/v4/accounts?page=1&per_page=50',
      `https://api.cloudflare.com/client/v4/accounts/${accountId(1)}/tokens/verify`,
      `https://api.cloudflare.com/client/v4/accounts/${accountId(2)}/tokens/verify`,
    ]);

    return;
  });

  it('rejects a token that fails the user check and every account check', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      if (String(input).includes('/accounts?') === true) {
        return Response.json({
          success: true,
          errors: [],
          result: [{
            id: accountId(1),
            name: 'Account 1',
          }],
        });
      }

      return Response.json({
        success: false,
        errors: [{
          code: 1000,
          message: 'Invalid API Token',
        }],
      });
    });

    expect(await CloudflareClient.verifyToken('cf-token')).toBe(false);

    return;
  });

  it('rejects a token that fails the user check and reaches no accounts', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      if (String(input).includes('/accounts?') === true) {
        return Response.json({
          success: true,
          errors: [],
          result: [],
        });
      }

      return new Response(JSON.stringify({
        success: false,
        errors: [{
          code: 1000,
          message: 'Invalid API Token',
        }],
      }), { status: 401 });
    });

    expect(await CloudflareClient.verifyToken('cf-token')).toBe(false);

    return;
  });

  it('rejects a token when both the user check and the account list are refused', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response(JSON.stringify({
      success: false,
      errors: [{
        code: 1000,
        message: 'Invalid API Token',
      }],
    }), { status: 401 }));

    expect(await CloudflareClient.verifyToken('cf-token')).toBe(false);

    return;
  });

  it('fails instead of rejecting the token when the account list hits a network error', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      if (String(input).includes('/accounts?') === true) {
        throw new TypeError('fetch failed');
      }

      return new Response(JSON.stringify({
        success: false,
        errors: [{
          code: 1000,
          message: 'Invalid API Token',
        }],
      }), { status: 401 });
    });

    await expect(CloudflareClient.verifyToken('cf-token')).rejects.toThrow('fetch failed');

    return;
  });

  it('fails instead of rejecting the token when the account list returns a non-JSON server error', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      if (String(input).includes('/accounts?') === true) {
        return new Response('<html>Bad Gateway</html>', { status: 502 });
      }

      return new Response(JSON.stringify({
        success: false,
        errors: [{
          code: 1000,
          message: 'Invalid API Token',
        }],
      }), { status: 401 });
    });

    await expect(CloudflareClient.verifyToken('cf-token')).rejects.toThrow(SyntaxError);

    return;
  });

  it('rejects a user API token that Cloudflare reports as not active', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      if (String(input).endsWith('/user/tokens/verify') === true) {
        return Response.json({
          success: true,
          errors: [],
          result: { status: 'disabled' },
        });
      }

      return new Response(JSON.stringify({
        success: false,
        errors: [{
          code: 1000,
          message: 'Invalid API Token',
        }],
      }), { status: 401 });
    });

    expect(await CloudflareClient.verifyToken('cf-token')).toBe(false);

    return;
  });

  it('rejects a token whose verify response has no status', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      if (String(input).endsWith('/user/tokens/verify') === true) {
        return Response.json({
          success: true,
          errors: [],
          result: {},
        });
      }

      return new Response(JSON.stringify({
        success: false,
        errors: [{
          code: 1000,
          message: 'Invalid API Token',
        }],
      }), { status: 401 });
    });

    expect(await CloudflareClient.verifyToken('cf-token')).toBe(false);

    return;
  });

  it('rejects an account API token that Cloudflare reports as not active', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url: Lib_CloudflareTest_Url = String(input);

      if (url.includes('/accounts?') === true) {
        return Response.json({
          success: true,
          errors: [],
          result: [{
            id: accountId(1),
            name: 'Account 1',
          }],
        });
      }

      if (url.endsWith(`/accounts/${accountId(1)}/tokens/verify`) === true) {
        return Response.json({
          success: true,
          errors: [],
          result: { status: 'expired' },
        });
      }

      return new Response(JSON.stringify({
        success: false,
        errors: [{
          code: 1000,
          message: 'Invalid API Token',
        }],
      }), { status: 401 });
    });

    expect(await CloudflareClient.verifyToken('cf-token')).toBe(false);

    return;
  });

  it('lists every account the token can reach across pages', async () => {
    const requestedUrls: Lib_CloudflareTest_RequestedUrls = [];

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url: Lib_CloudflareTest_Url = String(input);

      requestedUrls.push(url);

      if (url.endsWith('/accounts?page=1&per_page=50') === true) {
        return Response.json({
          success: true,
          errors: [],
          result: fullPage(0),
        });
      }

      return Response.json({
        success: true,
        errors: [],
        result: [{
          id: accountId(51),
          name: 'Account 51',
        }],
      });
    });

    const accounts: Lib_CloudflareTest_Accounts = await CloudflareClient.listAccounts('cf-token');

    expect(accounts).toHaveLength(51);

    expect(accounts[0]).toEqual({
      id: accountId(1),
      name: 'Account 1',
    });

    expect(accounts[50]).toEqual({
      id: accountId(51),
      name: 'Account 51',
    });

    expect(requestedUrls).toEqual([
      'https://api.cloudflare.com/client/v4/accounts?page=1&per_page=50',
      'https://api.cloudflare.com/client/v4/accounts?page=2&per_page=50',
    ]);

    return;
  });

  it('stops at the last page Cloudflare reports even when that page is full', async () => {
    const fetchSpy: Lib_CloudflareTest_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => Response.json({
      success: true,
      errors: [],
      result: fullPage(0),
      result_info: {
        page: 1,
        total_pages: 1,
      },
    }));

    const accounts: Lib_CloudflareTest_Accounts = await CloudflareClient.listAccounts('cf-token');

    expect(accounts).toHaveLength(50);

    expect(fetchSpy).toHaveBeenCalledTimes(1);

    return;
  });

  it('stops after 100 pages when every page is full and no last page is reported', async () => {
    const fetchSpy: Lib_CloudflareTest_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => Response.json({
      success: true,
      errors: [],
      result: fullPage(0),
    }));

    await expect(CloudflareClient.listAccounts('cf-token')).rejects.toThrow('Stopped listing Cloudflare accounts after 100 pages because the list did not end.');

    expect(fetchSpy).toHaveBeenCalledTimes(100);

    return;
  });

  it('fails when Cloudflare returns an account ID that is not 32 hexadecimal characters', async () => {
    for (const badAccountId of [
      '..',
      `${accountId(1)}/x`,
      `x/${accountId(1)}`,
      accountId(1).slice(1),
      `${accountId(1)}0`,
      'g'.repeat(32),
      `..${accountId(1).slice(2)}`,
      `${accountId(1)}\n`,
      '',
      [
        '\r',
        accountId(1).slice(2),
      ].join('\n'),
    ]) {
      vi.spyOn(globalThis, 'fetch').mockImplementationOnce(async () => Response.json({
        success: true,
        errors: [],
        result: [{
          id: badAccountId,
          name: 'Odd account',
        }],
      }));

      await expect(CloudflareClient.listAccounts('cf-token'), badAccountId).rejects.toThrow('Cloudflare API GET /accounts?page=1&per_page=50 returned an account list that could not be read.');
    }

    return;
  });

  it('fails with the Cloudflare error when the account list is refused', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response(JSON.stringify({
      success: false,
      errors: [{
        code: 10000,
        message: 'Authentication error',
      }],
    }), { status: 403 }));

    await expect(CloudflareClient.listAccounts('cf-token')).rejects.toThrow('Cloudflare API GET /accounts?page=1&per_page=50 failed: Authentication error');

    return;
  });

  it('reads the account workers.dev subdomain', async () => {
    const requestedUrls: Lib_CloudflareTest_RequestedUrls = [];

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      requestedUrls.push(String(input));

      return Response.json({
        success: true,
        errors: [],
        result: { subdomain: 'acme-01' },
      });
    });

    const subdomain: Lib_CloudflareTest_Subdomain = await CloudflareClient.getWorkersSubdomain('cf-token', 'account 1');

    expect(subdomain).toBe('acme-01');

    expect(requestedUrls).toEqual(['https://api.cloudflare.com/client/v4/accounts/account%201/workers/subdomain']);

    return;
  });

  it('fails when the workers.dev subdomain is not a valid DNS label', async () => {
    for (const badSubdomain of [
      'evil.example.com/x',
      '-leading-dash',
      'trailing-dash-',
      'a'.repeat(64),
    ]) {
      vi.spyOn(globalThis, 'fetch').mockImplementationOnce(async () => Response.json({
        success: true,
        errors: [],
        result: { subdomain: badSubdomain },
      }));

      await expect(CloudflareClient.getWorkersSubdomain('cf-token', accountId(1)), badSubdomain).rejects.toThrow(`Cloudflare API GET /accounts/${accountId(1)}/workers/subdomain returned a workers.dev subdomain that could not be read.`);
    }

    return;
  });

  it('returns undefined when the account has no workers.dev subdomain', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response(JSON.stringify({
      success: false,
      errors: [{
        code: 10007,
        message: 'This account does not have a workers.dev subdomain.',
      }],
    }), { status: 404 }));

    expect(await CloudflareClient.getWorkersSubdomain('cf-token', accountId(1))).toBeUndefined();

    return;
  });

  it('treats a 404 as no workers.dev subdomain even when the error code differs', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response(JSON.stringify({
      success: false,
      errors: [{
        code: 10000,
        message: 'Not found',
      }],
    }), { status: 404 }));

    expect(await CloudflareClient.getWorkersSubdomain('cf-token', accountId(1))).toBeUndefined();

    return;
  });

  it('treats error code 10007 as no workers.dev subdomain even when the status is not 404', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response(JSON.stringify({
      success: false,
      errors: [{
        code: 10007,
        message: 'This account does not have a workers.dev subdomain.',
      }],
    }), { status: 400 }));

    expect(await CloudflareClient.getWorkersSubdomain('cf-token', accountId(1))).toBeUndefined();

    return;
  });

  it('fails when the workers.dev subdomain lookup is refused', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response(JSON.stringify({
      success: false,
      errors: [{
        code: 10000,
        message: 'Authentication error',
      }],
    }), { status: 403 }));

    await expect(CloudflareClient.getWorkersSubdomain('cf-token', accountId(1))).rejects.toThrow('Authentication error');

    return;
  });

  it('removes terminal escape codes from Cloudflare error messages', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response(JSON.stringify({
      success: false,
      errors: [{
        code: 10000,
        message: 'Authentication \u001b[2Jerror\u0000\u0007\u007f',
      }],
    }), { status: 403 }));

    await expect(CloudflareClient.listAccounts('cf-token')).rejects.toMatchObject({ message: 'Cloudflare API GET /accounts?page=1&per_page=50 failed: Authentication [2Jerror' });

    await expect(CloudflareClient.getWorkersSubdomain('cf-token', accountId(1))).rejects.toMatchObject({ message: `Cloudflare API GET /accounts/${accountId(1)}/workers/subdomain failed: Authentication [2Jerror` });

    return;
  });

  it('turns line breaks in Cloudflare error messages into single spaces', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response(JSON.stringify({
      success: false,
      errors: [{
        code: 10000,
        message: [
          'Invalid token',
          'Check permissions\r',
          '',
        ].join('\n'),
      }],
    }), { status: 403 }));

    await expect(CloudflareClient.listAccounts('cf-token')).rejects.toMatchObject({ message: 'Cloudflare API GET /accounts?page=1&per_page=50 failed: Invalid token Check permissions' });

    return;
  });

  it('turns every separate tab, line feed, and carriage return run in Cloudflare error messages into a space', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response(JSON.stringify({
      success: false,
      errors: [
        {
          code: 10000,
          message: [
            'a',
            'b',
            'c',
          ].join('\n'),
        },
        {
          code: 10000,
          message: 'a\tb',
        },
        {
          code: 10000,
          message: 'a\rb',
        },
      ],
    }), { status: 403 }));

    await expect(CloudflareClient.listAccounts('cf-token')).rejects.toMatchObject({ message: 'Cloudflare API GET /accounts?page=1&per_page=50 failed: a b c; a b; a b' });

    return;
  });

  it('removes invisible text direction characters from Cloudflare error messages', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response(JSON.stringify({
      success: false,
      errors: [{
        code: 10000,
        message: '\u200eAuth\u200fentication \u202aer\u202eror\u2066\u2069\u061c',
      }],
    }), { status: 403 }));

    await expect(CloudflareClient.listAccounts('cf-token')).rejects.toMatchObject({ message: 'Cloudflare API GET /accounts?page=1&per_page=50 failed: Authentication error' });

    return;
  });

  it('finds a zone whose zone and account IDs are 32 hexadecimal characters', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => Response.json({
      success: true,
      errors: [],
      result: [{
        id: accountId(9),
        name: 'example.com',
        account: { id: accountId(1) },
      }],
    }));

    const zone: Lib_CloudflareTest_Zone = await CloudflareClient.findZone('cf-token', 'example.com');

    expect(zone).toEqual({
      zoneId: accountId(9),
      accountId: accountId(1),
      zoneName: 'example.com',
    });

    return;
  });

  it('fails when a zone or its account has an ID that is not 32 hexadecimal characters', async () => {
    for (const ids of [
      {
        zoneId: '..',
        zoneAccountId: accountId(1),
      },
      {
        zoneId: `${accountId(9)}/x`,
        zoneAccountId: accountId(1),
      },
      {
        zoneId: `x/${accountId(9)}`,
        zoneAccountId: accountId(1),
      },
      {
        zoneId: accountId(9).slice(1),
        zoneAccountId: accountId(1),
      },
      {
        zoneId: `${accountId(9)}0`,
        zoneAccountId: accountId(1),
      },
      {
        zoneId: 'g'.repeat(32),
        zoneAccountId: accountId(1),
      },
      {
        zoneId: `..${accountId(9).slice(2)}`,
        zoneAccountId: accountId(1),
      },
      {
        zoneId: `${accountId(9)}\n`,
        zoneAccountId: accountId(1),
      },
      {
        zoneId: '',
        zoneAccountId: accountId(1),
      },
      {
        zoneId: [
          '\r',
          accountId(9).slice(2),
        ].join('\n'),
        zoneAccountId: accountId(1),
      },
      {
        zoneId: accountId(9),
        zoneAccountId: '..',
      },
      {
        zoneId: accountId(9),
        zoneAccountId: `${accountId(1)}/x`,
      },
      {
        zoneId: accountId(9),
        zoneAccountId: `x/${accountId(1)}`,
      },
      {
        zoneId: accountId(9),
        zoneAccountId: accountId(1).slice(1),
      },
      {
        zoneId: accountId(9),
        zoneAccountId: `${accountId(1)}0`,
      },
      {
        zoneId: accountId(9),
        zoneAccountId: 'g'.repeat(32),
      },
      {
        zoneId: accountId(9),
        zoneAccountId: `..${accountId(1).slice(2)}`,
      },
      {
        zoneId: accountId(9),
        zoneAccountId: `${accountId(1)}\n`,
      },
      {
        zoneId: accountId(9),
        zoneAccountId: '',
      },
      {
        zoneId: accountId(9),
        zoneAccountId: [
          '\r',
          accountId(1).slice(2),
        ].join('\n'),
      },
    ]) {
      vi.spyOn(globalThis, 'fetch').mockImplementationOnce(async () => Response.json({
        success: true,
        errors: [],
        result: [{
          id: ids['zoneId'],
          name: 'example.com',
          account: { id: ids['zoneAccountId'] },
        }],
      }));

      await expect(CloudflareClient.findZone('cf-token', 'example.com'), `${ids['zoneId']} / ${ids['zoneAccountId']}`).rejects.toMatchObject({ message: 'Cloudflare API GET /zones?name=example.com returned a zone list that could not be read.' });
    }

    return;
  });

  return;
});
