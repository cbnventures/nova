import {
  deepStrictEqual,
  rejects,
  strictEqual,
} from 'node:assert/strict';

import { GoogleAuth } from 'google-auth-library';
import {
  afterEach,
  beforeEach,
  describe,
  it,
  vi,
} from 'vitest';

import { Runner as ApiGooglePlayConsole } from '../../api/google-play-console.js';

import type {
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleGetTrack_ReadsOneEncodedTrackPath_FetchSpy,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleGetTrack_ReadsOneEncodedTrackPath_RequestUrl,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleGetTrack_ReadsOneEncodedTrackPath_Result,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleListTracks_ReturnsAnEmptyListWhenGooglePlayOmitsTracks_Result,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleListTracks_ReturnsEveryTrack_FetchSpy,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleListTracks_ReturnsEveryTrack_RequestUrl,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleListTracks_ReturnsEveryTrack_Result,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUpdateTrack_PutsASingleReleaseOnTheTrack_Body,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUpdateTrack_PutsASingleReleaseOnTheTrack_FetchCall,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUpdateTrack_PutsASingleReleaseOnTheTrack_FetchSpy,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_PostsTheBundleToTheMediaUploadEndpoint_FetchCall,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_PostsTheBundleToTheMediaUploadEndpoint_FetchSpy,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_PostsTheBundleToTheMediaUploadEndpoint_File,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_PostsTheBundleToTheMediaUploadEndpoint_Result,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_ReportsTheResponseTextWhenTheUploadFails_Client,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleValidateEdit_PostsToTheValidateEndpoint_FetchCall,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleValidateEdit_PostsToTheValidateEndpoint_FetchSpy,
  Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleValidateEdit_ReportsAFailedValidation_Client,
  Tests_Api_GooglePlayConsole_CreateClient_Returns,
  Tests_Api_GooglePlayConsole_JsonResponse_Data,
  Tests_Api_GooglePlayConsole_JsonResponse_Returns,
  Tests_Api_GooglePlayConsole_ReadFetchCall_FetchCall,
  Tests_Api_GooglePlayConsole_ReadFetchCall_FetchSpy,
  Tests_Api_GooglePlayConsole_ReadFetchCall_Index,
  Tests_Api_GooglePlayConsole_ReadFetchCall_Init,
  Tests_Api_GooglePlayConsole_ReadFetchCall_Returns,
} from '../../types/tests/api/google-play-console.test.d.ts';

/**
 * Tests - API - Google Play Console - Create Client.
 *
 * Builds a client for a fake package so requests can be inspected without any
 * real Google Application Default Credentials being located or read.
 *
 * @returns {Tests_Api_GooglePlayConsole_CreateClient_Returns}
 *
 * @since 0.59.0
 */
function createClient(): Tests_Api_GooglePlayConsole_CreateClient_Returns {
  return new ApiGooglePlayConsole('io.cbnventures.fixture');
}

/**
 * Tests - API - Google Play Console - JSON Response.
 *
 * Wraps fake Android Publisher data in a JSON response for the stubbed fetch.
 * Every test response is local; no request leaves the process.
 *
 * @param {Tests_Api_GooglePlayConsole_JsonResponse_Data} data - Data.
 *
 * @returns {Tests_Api_GooglePlayConsole_JsonResponse_Returns}
 *
 * @since 0.59.0
 */
function jsonResponse(data: Tests_Api_GooglePlayConsole_JsonResponse_Data): Tests_Api_GooglePlayConsole_JsonResponse_Returns {
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' },
    status: 200,
  });
}

/**
 * Tests - API - Google Play Console - Read Fetch Call.
 *
 * Normalizes one recorded fetch call into its URL, method, headers, and body so
 * assertions stay readable without reaching into optional request fields.
 *
 * @param {Tests_Api_GooglePlayConsole_ReadFetchCall_FetchSpy} fetchSpy - Fetch spy.
 * @param {Tests_Api_GooglePlayConsole_ReadFetchCall_Index}    index    - Index.
 *
 * @returns {Tests_Api_GooglePlayConsole_ReadFetchCall_Returns}
 *
 * @since 0.59.0
 */
function readFetchCall(fetchSpy: Tests_Api_GooglePlayConsole_ReadFetchCall_FetchSpy, index: Tests_Api_GooglePlayConsole_ReadFetchCall_Index): Tests_Api_GooglePlayConsole_ReadFetchCall_Returns {
  const fetchCall: Tests_Api_GooglePlayConsole_ReadFetchCall_FetchCall = fetchSpy.mock.calls[index];

  if (fetchCall === undefined) {
    throw new Error(`Expected fetch call ${index}.`);
  }

  const init: Tests_Api_GooglePlayConsole_ReadFetchCall_Init = fetchCall[1] ?? {};

  return {
    body: String(init.body),
    bodyBytes: (Buffer.isBuffer(init.body) === true) ? Buffer.from(init.body) : undefined,
    headers: new Headers(init.headers),
    method: String(init.method),
    url: String(fetchCall[0]),
  };
}

/**
 * Tests - API - Google Play Console - Upload Bundle.
 *
 * @since 0.59.0
 */
describe('ApiGooglePlayConsole.uploadBundle', () => {
  beforeEach(() => {
    vi.spyOn(GoogleAuth.prototype, 'getAccessToken').mockImplementation(async () => 'fake-token');

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('posts the bundle to the media upload endpoint', async () => {
    const fetchSpy: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_PostsTheBundleToTheMediaUploadEndpoint_FetchSpy = vi.spyOn(global, 'fetch').mockResolvedValue(jsonResponse({ versionCode: 45 }));
    const file: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_PostsTheBundleToTheMediaUploadEndpoint_File = Buffer.from([
      80,
      75,
      3,
      4,
      255,
      0,
      128,
    ]);
    const result: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_PostsTheBundleToTheMediaUploadEndpoint_Result = await createClient().uploadBundle('edit-1', file);
    const fetchCall: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_PostsTheBundleToTheMediaUploadEndpoint_FetchCall = readFetchCall(fetchSpy, 0);

    strictEqual(result, 45);
    strictEqual(fetchCall['url'], 'https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/io.cbnventures.fixture/edits/edit-1/bundles?uploadType=media');
    strictEqual(fetchCall['method'], 'POST');
    strictEqual(fetchCall['headers'].get('Authorization'), 'Bearer fake-token');
    strictEqual(fetchCall['headers'].get('Content-Type'), 'application/octet-stream');
    strictEqual(fetchCall['headers'].get('Content-Length'), '7');
    deepStrictEqual(fetchCall['bodyBytes'], file);

    return;
  });

  it('reports the response text when the upload fails', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValue(new Response('APK specifies a version code that has already been used.', { status: 403 }));

    const client: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_ReportsTheResponseTextWhenTheUploadFails_Client = createClient();

    await rejects(client.uploadBundle('edit-1', Buffer.from('PK')), (error) => String(error).includes('Google Play bundle upload failed (403): APK specifies a version code'));

    return;
  });

  return;
});

/**
 * Tests - API - Google Play Console - List Tracks.
 *
 * @since 0.59.0
 */
describe('ApiGooglePlayConsole.listTracks', () => {
  beforeEach(() => {
    vi.spyOn(GoogleAuth.prototype, 'getAccessToken').mockImplementation(async () => 'fake-token');

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('returns every track', async () => {
    const fetchSpy: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleListTracks_ReturnsEveryTrack_FetchSpy = vi.spyOn(global, 'fetch').mockResolvedValue(jsonResponse({
      tracks: [
        {
          releases: [],
          track: 'internal',
        },
        {
          releases: [{ versionCodes: ['44'] }],
          track: 'production',
        },
      ],
    }));
    const result: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleListTracks_ReturnsEveryTrack_Result = await createClient().listTracks('edit-1');
    const requestUrl: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleListTracks_ReturnsEveryTrack_RequestUrl = readFetchCall(fetchSpy, 0)['url'];

    strictEqual(requestUrl, 'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/io.cbnventures.fixture/edits/edit-1/tracks');
    deepStrictEqual(result.map((track) => track['track']), [
      'internal',
      'production',
    ]);

    return;
  });

  it('returns an empty list when Google Play omits tracks', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValue(jsonResponse({ kind: 'androidpublisher#tracksListResponse' }));

    const result: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleListTracks_ReturnsAnEmptyListWhenGooglePlayOmitsTracks_Result = await createClient().listTracks('edit-1');

    deepStrictEqual(result, []);

    return;
  });

  return;
});

/**
 * Tests - API - Google Play Console - Get Track.
 *
 * @since 0.59.0
 */
describe('ApiGooglePlayConsole.getTrack', () => {
  beforeEach(() => {
    vi.spyOn(GoogleAuth.prototype, 'getAccessToken').mockImplementation(async () => 'fake-token');

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('reads one encoded track path', async () => {
    const fetchSpy: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleGetTrack_ReadsOneEncodedTrackPath_FetchSpy = vi.spyOn(global, 'fetch').mockResolvedValue(jsonResponse({
      releases: [],
      track: 'beta',
    }));
    const result: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleGetTrack_ReadsOneEncodedTrackPath_Result = await createClient().getTrack('edit 1', 'beta');
    const requestUrl: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleGetTrack_ReadsOneEncodedTrackPath_RequestUrl = readFetchCall(fetchSpy, 0)['url'];

    strictEqual(requestUrl, 'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/io.cbnventures.fixture/edits/edit%201/tracks/beta');
    strictEqual(result['track'], 'beta');

    return;
  });

  return;
});

/**
 * Tests - API - Google Play Console - Update Track.
 *
 * @since 0.59.0
 */
describe('ApiGooglePlayConsole.updateTrack', () => {
  beforeEach(() => {
    vi.spyOn(GoogleAuth.prototype, 'getAccessToken').mockImplementation(async () => 'fake-token');

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('puts a single release on the track', async () => {
    const fetchSpy: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUpdateTrack_PutsASingleReleaseOnTheTrack_FetchSpy = vi.spyOn(global, 'fetch').mockResolvedValue(jsonResponse({ track: 'alpha' }));

    await createClient().updateTrack('edit-1', 'alpha', {
      name: 'v1.2.3 (45)',
      releaseNotes: [{
        language: 'en-US',
        text: 'Bug fixes.',
      }],
      status: 'completed',
      versionCodes: ['45'],
    });

    const fetchCall: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUpdateTrack_PutsASingleReleaseOnTheTrack_FetchCall = readFetchCall(fetchSpy, 0);
    const body: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUpdateTrack_PutsASingleReleaseOnTheTrack_Body = JSON.parse(fetchCall['body']);

    strictEqual(fetchCall['url'], 'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/io.cbnventures.fixture/edits/edit-1/tracks/alpha');
    strictEqual(fetchCall['method'], 'PUT');
    deepStrictEqual(body, {
      releases: [{
        name: 'v1.2.3 (45)',
        releaseNotes: [{
          language: 'en-US',
          text: 'Bug fixes.',
        }],
        status: 'completed',
        versionCodes: ['45'],
      }],
      track: 'alpha',
    });

    return;
  });

  return;
});

/**
 * Tests - API - Google Play Console - Validate Edit.
 *
 * @since 0.59.0
 */
describe('ApiGooglePlayConsole.validateEdit', () => {
  beforeEach(() => {
    vi.spyOn(GoogleAuth.prototype, 'getAccessToken').mockImplementation(async () => 'fake-token');

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('posts to the validate endpoint', async () => {
    const fetchSpy: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleValidateEdit_PostsToTheValidateEndpoint_FetchSpy = vi.spyOn(global, 'fetch').mockResolvedValue(jsonResponse({ id: 'edit-1' }));

    await createClient().validateEdit('edit-1');

    const fetchCall: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleValidateEdit_PostsToTheValidateEndpoint_FetchCall = readFetchCall(fetchSpy, 0);

    strictEqual(fetchCall['url'], 'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/io.cbnventures.fixture/edits/edit-1:validate');
    strictEqual(fetchCall['method'], 'POST');

    return;
  });

  it('reports a failed validation', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValue(new Response('Release notes too long.', { status: 400 }));

    const client: Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleValidateEdit_ReportsAFailedValidation_Client = createClient();

    await rejects(client.validateEdit('edit-1'), (error) => String(error).includes('Google Play request failed (400): Release notes too long.'));

    return;
  });

  return;
});
