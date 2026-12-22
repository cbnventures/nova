import type { vi } from 'vitest';

/**
 * Tests - API - Google Fonts - Fetch Font File - Refuses Urls On Other Hosts.
 *
 * @since 0.70.0
 */
export type Tests_Api_GoogleFonts_FetchFontFile_RefusesUrlsOnOtherHosts_FetchMock = ReturnType<typeof vi['fn']>;

/**
 * Tests - API - Google Fonts - Fetch Font File - Rejects A Response That Is Not A Woff2 File.
 *
 * @since 0.70.0
 */
export type Tests_Api_GoogleFonts_FetchFontFile_RejectsAResponseThatIsNotAWoff2File_Url = string;

export type Tests_Api_GoogleFonts_FetchFontFile_RejectsAResponseThatIsNotAWoff2File_FetchMock = ReturnType<typeof vi['fn']>;

/**
 * Tests - API - Google Fonts - Fetch Font File - Requests The Url With Its Query String Unchanged.
 *
 * @since 0.70.0
 */
export type Tests_Api_GoogleFonts_FetchFontFile_RequestsTheUrlWithItsQueryStringUnchanged_Url = string;

export type Tests_Api_GoogleFonts_FetchFontFile_RequestsTheUrlWithItsQueryStringUnchanged_FetchMock = ReturnType<typeof vi['fn']>;

/**
 * Tests - API - Google Fonts - Fetch Font File - Returns The File Bytes.
 *
 * @since 0.70.0
 */
export type Tests_Api_GoogleFonts_FetchFontFile_ReturnsTheFileBytes_FetchMock = ReturnType<typeof vi['fn']>;

/**
 * Tests - API - Google Fonts - Fetch Font File - Stops Reading A Font File Larger Than Five Megabytes.
 *
 * @since 0.70.0
 */
export type Tests_Api_GoogleFonts_FetchFontFile_StopsReadingAFontFileLargerThanFiveMegabytes_Url = string;

export type Tests_Api_GoogleFonts_FetchFontFile_StopsReadingAFontFileLargerThanFiveMegabytes_Body = ReadableStream<Uint8Array>;

/**
 * Tests - API - Google Fonts - Fetch Font File - Stops Reading A Font File Larger Than Five Megabytes - Start.
 *
 * @since 0.70.0
 */
export type Tests_Api_GoogleFonts_FetchFontFile_StopsReadingAFontFileLargerThanFiveMegabytes_Start_Controller = ReadableStreamDefaultController<Uint8Array>;

export type Tests_Api_GoogleFonts_FetchFontFile_StopsReadingAFontFileLargerThanFiveMegabytes_Start_Returns = void;

/**
 * Tests - API - Google Fonts - Fetch Font File - Throws On An Error Response.
 *
 * @since 0.70.0
 */
export type Tests_Api_GoogleFonts_FetchFontFile_ThrowsOnAnErrorResponse_Url = string;

/**
 * Tests - API - Google Fonts - Fetch Stylesheet - Refuses Urls On Other Hosts.
 *
 * @since 0.70.0
 */
export type Tests_Api_GoogleFonts_FetchStylesheet_RefusesUrlsOnOtherHosts_FetchMock = ReturnType<typeof vi['fn']>;

/**
 * Tests - API - Google Fonts - Fetch Stylesheet - Rejects A Stylesheet Whose Content Length Is Over One Megabyte.
 *
 * @since 0.70.0
 */
export type Tests_Api_GoogleFonts_FetchStylesheet_RejectsAStylesheetWhoseContentLengthIsOverOneMegabyte_Url = string;

/**
 * Tests - API - Google Fonts - Fetch Stylesheet - Sends A Browser User Agent And Returns The Css.
 *
 * @since 0.70.0
 */
export type Tests_Api_GoogleFonts_FetchStylesheet_SendsABrowserUserAgentAndReturnsTheCss_FetchMock = ReturnType<typeof vi['fn']>;

/**
 * Tests - API - Google Fonts - Fetch Stylesheet - Throws On An Error Response.
 *
 * @since 0.70.0
 */
export type Tests_Api_GoogleFonts_FetchStylesheet_ThrowsOnAnErrorResponse_Url = string;
