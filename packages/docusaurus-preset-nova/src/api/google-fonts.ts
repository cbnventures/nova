import { hasWoff2Signature } from '../lib/woff2.js';

import type {
  Api_GoogleFonts_MaxFontFileBytes,
  Api_GoogleFonts_MaxStylesheetBytes,
  Api_GoogleFonts_RequestTimeout,
  Api_GoogleFonts_Runner_AssertAllowedUrl_Host,
  Api_GoogleFonts_Runner_AssertAllowedUrl_ParsedUrl,
  Api_GoogleFonts_Runner_AssertAllowedUrl_Returns,
  Api_GoogleFonts_Runner_AssertAllowedUrl_Url,
  Api_GoogleFonts_Runner_FetchFontFile_Bytes,
  Api_GoogleFonts_Runner_FetchFontFile_Response,
  Api_GoogleFonts_Runner_FetchFontFile_Returns,
  Api_GoogleFonts_Runner_FetchFontFile_Url,
  Api_GoogleFonts_Runner_FetchStylesheet_Bytes,
  Api_GoogleFonts_Runner_FetchStylesheet_Response,
  Api_GoogleFonts_Runner_FetchStylesheet_Returns,
  Api_GoogleFonts_Runner_FetchStylesheet_Url,
  Api_GoogleFonts_Runner_ReadLimitedBody_Bytes,
  Api_GoogleFonts_Runner_ReadLimitedBody_Chunks,
  Api_GoogleFonts_Runner_ReadLimitedBody_ContentLength,
  Api_GoogleFonts_Runner_ReadLimitedBody_LimitError,
  Api_GoogleFonts_Runner_ReadLimitedBody_MaxBytes,
  Api_GoogleFonts_Runner_ReadLimitedBody_Offset,
  Api_GoogleFonts_Runner_ReadLimitedBody_Response,
  Api_GoogleFonts_Runner_ReadLimitedBody_Returns,
  Api_GoogleFonts_Runner_ReadLimitedBody_TotalBytes,
  Api_GoogleFonts_Runner_ReadLimitedBody_Url,
  Api_GoogleFonts_UserAgent,
} from '../types/api/google-fonts.d.ts';

/**
 * API - Google Fonts - Max Font File Bytes.
 *
 * Largest font file the preset accepts (5 MB). Real WOFF2 subsets are far
 * smaller, so anything bigger is refused instead of filling the cache.
 *
 * @since 0.70.0
 */
const maxFontFileBytes: Api_GoogleFonts_MaxFontFileBytes = 5242880;

/**
 * API - Google Fonts - Max Stylesheet Bytes.
 *
 * Largest stylesheet the preset accepts (1 MB), well above what Google
 * returns even for fonts split into many subsets.
 *
 * @since 0.70.0
 */
const maxStylesheetBytes: Api_GoogleFonts_MaxStylesheetBytes = 1048576;

/**
 * API - Google Fonts - Request Timeout.
 *
 * Milliseconds each Google Fonts request may take before it is aborted,
 * so a stalled network fails the build instead of hanging it.
 *
 * @since 0.70.0
 */
const requestTimeout: Api_GoogleFonts_RequestTimeout = 30000;

/**
 * API - Google Fonts - User Agent.
 *
 * Browser user agent sent with stylesheet requests. Google Fonts picks the
 * file format from the user agent and only returns WOFF2 files to modern
 * browsers.
 *
 * @since 0.70.0
 */
const userAgent: Api_GoogleFonts_UserAgent = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

/**
 * API - Google Fonts.
 *
 * Holds every HTTP call the preset makes to Google Fonts. Only the build and
 * the dev server call it, to download font files the site then serves itself.
 *
 * @since 0.70.0
 */
export class Runner {
  /**
   * API - Google Fonts - Fetch Font File.
   *
   * Downloads one font file from fonts.gstatic.com and returns its bytes.
   * Throws when the request fails, redirects, exceeds the size limit, the
   * server answers with an error, or the bytes are not a WOFF2 file.
   *
   * @param {Api_GoogleFonts_Runner_FetchFontFile_Url} url - Url.
   *
   * @returns {Api_GoogleFonts_Runner_FetchFontFile_Returns}
   *
   * @since 0.70.0
   */
  public static async fetchFontFile(url: Api_GoogleFonts_Runner_FetchFontFile_Url): Api_GoogleFonts_Runner_FetchFontFile_Returns {
    Runner.assertAllowedUrl(url, 'fonts.gstatic.com');

    const response: Api_GoogleFonts_Runner_FetchFontFile_Response = await fetch(url, {
      redirect: 'error',
      signal: AbortSignal.timeout(requestTimeout),
    });

    if (response.ok === false) {
      throw new Error(`HTTP ${response.status} from "${url}".`);
    }

    const bytes: Api_GoogleFonts_Runner_FetchFontFile_Bytes = await Runner.readLimitedBody(response, maxFontFileBytes, url);

    // An error page must never be cached as a font.
    if (hasWoff2Signature(bytes) === false) {
      throw new Error(`Response from "${url}" is not a WOFF2 font file.`);
    }

    return bytes;
  }

  /**
   * API - Google Fonts - Fetch Stylesheet.
   *
   * Downloads a Google Fonts CSS API stylesheet and returns its text. Throws
   * when the request fails, redirects, exceeds the size limit, or the server
   * answers with an error, such as an unknown family name.
   *
   * @param {Api_GoogleFonts_Runner_FetchStylesheet_Url} url - Url.
   *
   * @returns {Api_GoogleFonts_Runner_FetchStylesheet_Returns}
   *
   * @since 0.70.0
   */
  public static async fetchStylesheet(url: Api_GoogleFonts_Runner_FetchStylesheet_Url): Api_GoogleFonts_Runner_FetchStylesheet_Returns {
    Runner.assertAllowedUrl(url, 'fonts.googleapis.com');

    const response: Api_GoogleFonts_Runner_FetchStylesheet_Response = await fetch(url, {
      headers: {
        'User-Agent': userAgent,
      },
      redirect: 'error',
      signal: AbortSignal.timeout(requestTimeout),
    });

    if (response.ok === false) {
      throw new Error(`HTTP ${response.status} from "${url}".`);
    }

    const bytes: Api_GoogleFonts_Runner_FetchStylesheet_Bytes = await Runner.readLimitedBody(response, maxStylesheetBytes, url);

    return new TextDecoder().decode(bytes);
  }

  /**
   * API - Google Fonts - Assert Allowed URL.
   *
   * Throws unless the URL uses HTTPS on the expected Google host, so the
   * preset never downloads from anywhere else.
   *
   * @param {Api_GoogleFonts_Runner_AssertAllowedUrl_Url}  url  - Url.
   * @param {Api_GoogleFonts_Runner_AssertAllowedUrl_Host} host - Host.
   *
   * @private
   *
   * @returns {Api_GoogleFonts_Runner_AssertAllowedUrl_Returns}
   *
   * @since 0.70.0
   */
  private static assertAllowedUrl(url: Api_GoogleFonts_Runner_AssertAllowedUrl_Url, host: Api_GoogleFonts_Runner_AssertAllowedUrl_Host): Api_GoogleFonts_Runner_AssertAllowedUrl_Returns {
    const parsedUrl: Api_GoogleFonts_Runner_AssertAllowedUrl_ParsedUrl = (URL.canParse(url) === true) ? new URL(url) : undefined;

    if (
      parsedUrl === undefined
      || parsedUrl.protocol !== 'https:'
      || parsedUrl.hostname !== host
    ) {
      throw new Error(`Refused to download "${url}": only https://${host} is allowed.`);
    }

    return;
  }

  /**
   * API - Google Fonts - Read Limited Body.
   *
   * Reads a response body and stops with an error once it passes the byte
   * limit, checking the declared length first and the bytes read after.
   *
   * @param {Api_GoogleFonts_Runner_ReadLimitedBody_Response} response - Response.
   * @param {Api_GoogleFonts_Runner_ReadLimitedBody_MaxBytes} maxBytes - Max bytes.
   * @param {Api_GoogleFonts_Runner_ReadLimitedBody_Url}      url      - Url.
   *
   * @private
   *
   * @returns {Api_GoogleFonts_Runner_ReadLimitedBody_Returns}
   *
   * @since 0.70.0
   */
  private static async readLimitedBody(response: Api_GoogleFonts_Runner_ReadLimitedBody_Response, maxBytes: Api_GoogleFonts_Runner_ReadLimitedBody_MaxBytes, url: Api_GoogleFonts_Runner_ReadLimitedBody_Url): Api_GoogleFonts_Runner_ReadLimitedBody_Returns {
    const limitError: Api_GoogleFonts_Runner_ReadLimitedBody_LimitError = new Error(`Response from "${url}" is larger than ${maxBytes / 1048576} MB.`);
    const contentLength: Api_GoogleFonts_Runner_ReadLimitedBody_ContentLength = Number(response.headers.get('content-length') ?? '0');

    if (contentLength > maxBytes) {
      throw limitError;
    }

    const chunks: Api_GoogleFonts_Runner_ReadLimitedBody_Chunks = [];
    let totalBytes: Api_GoogleFonts_Runner_ReadLimitedBody_TotalBytes = 0;

    if (response.body !== null) {
      for await (const chunk of response.body) {
        totalBytes += chunk.byteLength;

        // Leaving the loop early cancels the stream, so the rest is never downloaded.
        if (totalBytes > maxBytes) {
          throw limitError;
        }

        chunks.push(chunk);
      }
    }

    const bytes: Api_GoogleFonts_Runner_ReadLimitedBody_Bytes = new Uint8Array(totalBytes);
    let offset: Api_GoogleFonts_Runner_ReadLimitedBody_Offset = 0;

    for (const chunk of chunks) {
      bytes.set(chunk, offset);

      offset += chunk.byteLength;
    }

    return bytes;
  }
}
