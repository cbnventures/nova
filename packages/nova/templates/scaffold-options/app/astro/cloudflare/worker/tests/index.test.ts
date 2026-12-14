import {
  deepStrictEqual,
  strictEqual,
} from 'node:assert/strict';

import {
  describe,
  it,
} from 'vitest';

import app from '../index.ts';

import type {
  Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_AssetCalls,
  Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_AssetsFetcher,
  Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_AssetsUnknown,
  Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_Body,
  Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_Env,
  Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_FetchInput,
  Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_Request,
  Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_Response,
  Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_Url,
  Tests_Index_Worker_ReturnsHealthCheckResponse_AssetsFetcher,
  Tests_Index_Worker_ReturnsHealthCheckResponse_AssetsUnknown,
  Tests_Index_Worker_ReturnsHealthCheckResponse_Body,
  Tests_Index_Worker_ReturnsHealthCheckResponse_Env,
  Tests_Index_Worker_ReturnsHealthCheckResponse_Response,
} from '../types/tests/index.test.d.ts';

/**
 * Tests - Worker.
 *
 * Verifies the Hono Worker health endpoint and static ASSETS pass-through
 * behavior without requiring live Cloudflare bindings.
 *
 * @since 0.0.0
 */
describe('worker', () => {
  it('returns health check response', async () => {
    const env: Tests_Index_Worker_ReturnsHealthCheckResponse_Env = {
      ASSETS: {
        fetch: async () => new Response('not-called', { status: 500 }),
      } as Tests_Index_Worker_ReturnsHealthCheckResponse_AssetsUnknown as Tests_Index_Worker_ReturnsHealthCheckResponse_AssetsFetcher,
    };
    const response: Tests_Index_Worker_ReturnsHealthCheckResponse_Response = await app.request('/api/health', undefined, env);
    const body: Tests_Index_Worker_ReturnsHealthCheckResponse_Body = await response.json();

    strictEqual(response.status, 200);
    deepStrictEqual(body, { ok: true });

    return;
  });

  it('falls through to ASSETS for non-API routes', async () => {
    const assetCalls: Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_AssetCalls = [];
    const env: Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_Env = {
      ASSETS: {
        fetch: async (input: Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_FetchInput) => {
          let url: Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_Url = '';

          if (typeof input === 'string') {
            url = input;
          } else if (input instanceof URL) {
            url = input.href;
          } else {
            url = input.url;
          }

          assetCalls.push(url);

          return new Response('<html>ok</html>', {
            headers: {
              'content-type': 'text/html; charset=utf-8',
            },
            status: 200,
          });
        },
      } as Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_AssetsUnknown as Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_AssetsFetcher,
    };
    const request: Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_Request = new Request('https://example.com/about/');
    const response: Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_Response = await app.fetch(request, env);
    const body: Tests_Index_Worker_FallsThroughToAssetsForNonApiRoutes_Body = await response.text();

    strictEqual(response.status, 200);
    strictEqual(body, '<html>ok</html>');
    deepStrictEqual(assetCalls, ['https://example.com/about/']);

    return;
  });

  return;
});
