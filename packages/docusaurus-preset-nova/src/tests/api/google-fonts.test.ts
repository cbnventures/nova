import { deepStrictEqual, rejects, strictEqual } from 'node:assert/strict';

import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { Runner as GoogleFontsApi } from '../../api/google-fonts.js';

import type {
  Tests_Api_GoogleFonts_FetchFontFile_RefusesUrlsOnOtherHosts_FetchMock,
  Tests_Api_GoogleFonts_FetchFontFile_RejectsAResponseThatIsNotAWoff2File_FetchMock,
  Tests_Api_GoogleFonts_FetchFontFile_RejectsAResponseThatIsNotAWoff2File_Url,
  Tests_Api_GoogleFonts_FetchFontFile_RequestsTheUrlWithItsQueryStringUnchanged_FetchMock,
  Tests_Api_GoogleFonts_FetchFontFile_RequestsTheUrlWithItsQueryStringUnchanged_Url,
  Tests_Api_GoogleFonts_FetchFontFile_ReturnsTheFileBytes_FetchMock,
  Tests_Api_GoogleFonts_FetchFontFile_StopsReadingAFontFileLargerThanFiveMegabytes_Body,
  Tests_Api_GoogleFonts_FetchFontFile_StopsReadingAFontFileLargerThanFiveMegabytes_Start_Controller,
  Tests_Api_GoogleFonts_FetchFontFile_StopsReadingAFontFileLargerThanFiveMegabytes_Start_Returns,
  Tests_Api_GoogleFonts_FetchFontFile_StopsReadingAFontFileLargerThanFiveMegabytes_Url,
  Tests_Api_GoogleFonts_FetchFontFile_ThrowsOnAnErrorResponse_Url,
  Tests_Api_GoogleFonts_FetchStylesheet_RefusesUrlsOnOtherHosts_FetchMock,
  Tests_Api_GoogleFonts_FetchStylesheet_RejectsAStylesheetWhoseContentLengthIsOverOneMegabyte_Url,
  Tests_Api_GoogleFonts_FetchStylesheet_SendsABrowserUserAgentAndReturnsTheCss_FetchMock,
  Tests_Api_GoogleFonts_FetchStylesheet_ThrowsOnAnErrorResponse_Url,
} from '../../types/tests/api/google-fonts.test.d.ts';

afterEach(() => {
  vi.unstubAllGlobals();

  return;
});

/**
 * Tests - API - Google Fonts - Fetch Stylesheet.
 *
 * @since 0.70.0
 */
describe('fetchStylesheet', async () => {
  it('sends a browser user agent and returns the css', async () => {
    const fetchMock: Tests_Api_GoogleFonts_FetchStylesheet_SendsABrowserUserAgentAndReturnsTheCss_FetchMock = vi.fn().mockResolvedValue(new Response('/* latin */', { status: 200 }));

    vi.stubGlobal('fetch', fetchMock);

    strictEqual(await GoogleFontsApi.fetchStylesheet('https://fonts.googleapis.com/css2?family=Inter:wght@400&display=block'), '/* latin */');

    expect(fetchMock).toHaveBeenCalledWith('https://fonts.googleapis.com/css2?family=Inter:wght@400&display=block', expect.objectContaining({
      headers: {
        'User-Agent': expect.stringContaining('Chrome/'),
      },
      redirect: 'error',
    }));

    return;
  });

  it('throws on an error response', async () => {
    const url: Tests_Api_GoogleFonts_FetchStylesheet_ThrowsOnAnErrorResponse_Url = 'https://fonts.googleapis.com/css2?family=Nope:wght@400&display=block';

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('Missing font family', { status: 400 })));

    await rejects(GoogleFontsApi.fetchStylesheet(url), {
      message: `HTTP 400 from "${url}".`,
    });

    return;
  });

  it('refuses urls on other hosts', async () => {
    const fetchMock: Tests_Api_GoogleFonts_FetchStylesheet_RefusesUrlsOnOtherHosts_FetchMock = vi.fn();

    vi.stubGlobal('fetch', fetchMock);

    await rejects(GoogleFontsApi.fetchStylesheet('https://example.com/css2?family=Inter'), {
      message: 'Refused to download "https://example.com/css2?family=Inter": only https://fonts.googleapis.com is allowed.',
    });

    strictEqual(fetchMock.mock.calls.length, 0);

    return;
  });

  it('rejects a stylesheet whose content length is over one megabyte', async () => {
    const url: Tests_Api_GoogleFonts_FetchStylesheet_RejectsAStylesheetWhoseContentLengthIsOverOneMegabyte_Url = 'https://fonts.googleapis.com/css2?family=Inter:wght@400&display=block';

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('/* latin */', {
      status: 200,
      headers: {
        'Content-Length': '1048577',
      },
    })));

    await rejects(GoogleFontsApi.fetchStylesheet(url), {
      message: `Response from "${url}" is larger than 1 MB.`,
    });

    return;
  });

  return;
});

/**
 * Tests - API - Google Fonts - Fetch Font File.
 *
 * @since 0.70.0
 */
describe('fetchFontFile', async () => {
  it('returns the file bytes', async () => {
    const fetchMock: Tests_Api_GoogleFonts_FetchFontFile_ReturnsTheFileBytes_FetchMock = vi.fn().mockResolvedValue(new Response(new Uint8Array([
      119,
      79,
      70,
      50,
    ]), { status: 200 }));

    vi.stubGlobal('fetch', fetchMock);

    deepStrictEqual(await GoogleFontsApi.fetchFontFile('https://fonts.gstatic.com/s/inter/v21/latin.woff2'), new Uint8Array([
      119,
      79,
      70,
      50,
    ]));

    return;
  });

  it('requests the url with its query string unchanged', async () => {
    const url: Tests_Api_GoogleFonts_FetchFontFile_RequestsTheUrlWithItsQueryStringUnchanged_Url = 'https://fonts.gstatic.com/l/font?kit=wlpagwvFAVdoq2_F94zlCfv0bz1WCzsWnrtPi3oyu0w1g5yhOXq_NYKpq1HZ&skey=77476a9438b362c8&v=v26';
    const fetchMock: Tests_Api_GoogleFonts_FetchFontFile_RequestsTheUrlWithItsQueryStringUnchanged_FetchMock = vi.fn().mockResolvedValue(new Response(new Uint8Array([
      119,
      79,
      70,
      50,
    ]), { status: 200 }));

    vi.stubGlobal('fetch', fetchMock);

    await GoogleFontsApi.fetchFontFile(url);

    expect(fetchMock).toHaveBeenCalledWith(url, expect.objectContaining({
      redirect: 'error',
    }));

    return;
  });

  it('rejects a response that is not a woff2 file', async () => {
    const url: Tests_Api_GoogleFonts_FetchFontFile_RejectsAResponseThatIsNotAWoff2File_Url = 'https://fonts.gstatic.com/s/inter/v21/latin.woff2';
    const fetchMock: Tests_Api_GoogleFonts_FetchFontFile_RejectsAResponseThatIsNotAWoff2File_FetchMock = vi.fn().mockResolvedValue(new Response('<html>Service unavailable</html>', { status: 200 }));

    vi.stubGlobal('fetch', fetchMock);

    await rejects(GoogleFontsApi.fetchFontFile(url), {
      message: `Response from "${url}" is not a WOFF2 font file.`,
    });

    return;
  });

  it('throws on an error response', async () => {
    const url: Tests_Api_GoogleFonts_FetchFontFile_ThrowsOnAnErrorResponse_Url = 'https://fonts.gstatic.com/s/inter/v21/missing.woff2';

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 404 })));

    await rejects(GoogleFontsApi.fetchFontFile(url), {
      message: `HTTP 404 from "${url}".`,
    });

    return;
  });

  it('refuses urls on other hosts', async () => {
    const fetchMock: Tests_Api_GoogleFonts_FetchFontFile_RefusesUrlsOnOtherHosts_FetchMock = vi.fn();

    vi.stubGlobal('fetch', fetchMock);

    await rejects(GoogleFontsApi.fetchFontFile('http://fonts.gstatic.com/s/inter/v21/latin.woff2'), {
      message: 'Refused to download "http://fonts.gstatic.com/s/inter/v21/latin.woff2": only https://fonts.gstatic.com is allowed.',
    });

    strictEqual(fetchMock.mock.calls.length, 0);

    return;
  });

  it('stops reading a font file larger than five megabytes', async () => {
    const url: Tests_Api_GoogleFonts_FetchFontFile_StopsReadingAFontFileLargerThanFiveMegabytes_Url = 'https://fonts.gstatic.com/s/inter/v21/huge.woff2';
    const body: Tests_Api_GoogleFonts_FetchFontFile_StopsReadingAFontFileLargerThanFiveMegabytes_Body = new ReadableStream({
      start(controller: Tests_Api_GoogleFonts_FetchFontFile_StopsReadingAFontFileLargerThanFiveMegabytes_Start_Controller): Tests_Api_GoogleFonts_FetchFontFile_StopsReadingAFontFileLargerThanFiveMegabytes_Start_Returns {
        controller.enqueue(new Uint8Array(3145728));
        controller.enqueue(new Uint8Array(3145728));

        controller.close();

        return;
      },
    });

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(body, { status: 200 })));

    await rejects(GoogleFontsApi.fetchFontFile(url), {
      message: `Response from "${url}" is larger than 5 MB.`,
    });

    return;
  });

  return;
});
