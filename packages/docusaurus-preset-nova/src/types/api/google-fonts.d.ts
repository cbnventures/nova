/**
 * API - Google Fonts - Max Font File Bytes.
 *
 * @since 0.70.0
 */
export type Api_GoogleFonts_MaxFontFileBytes = number;

/**
 * API - Google Fonts - Max Stylesheet Bytes.
 *
 * @since 0.70.0
 */
export type Api_GoogleFonts_MaxStylesheetBytes = number;

/**
 * API - Google Fonts - Request Timeout.
 *
 * @since 0.70.0
 */
export type Api_GoogleFonts_RequestTimeout = number;

/**
 * API - Google Fonts - Assert Allowed URL.
 *
 * @since 0.70.0
 */
export type Api_GoogleFonts_Runner_AssertAllowedUrl_Url = string;

export type Api_GoogleFonts_Runner_AssertAllowedUrl_Host = string;

export type Api_GoogleFonts_Runner_AssertAllowedUrl_Returns = void;

export type Api_GoogleFonts_Runner_AssertAllowedUrl_ParsedUrl = URL | undefined;

/**
 * API - Google Fonts - Fetch Font File.
 *
 * @since 0.70.0
 */
export type Api_GoogleFonts_Runner_FetchFontFile_Url = string;

export type Api_GoogleFonts_Runner_FetchFontFile_Returns = Promise<Uint8Array>;

export type Api_GoogleFonts_Runner_FetchFontFile_Response = Response;

export type Api_GoogleFonts_Runner_FetchFontFile_Bytes = Uint8Array;

/**
 * API - Google Fonts - Fetch Stylesheet.
 *
 * @since 0.70.0
 */
export type Api_GoogleFonts_Runner_FetchStylesheet_Url = string;

export type Api_GoogleFonts_Runner_FetchStylesheet_Returns = Promise<string>;

export type Api_GoogleFonts_Runner_FetchStylesheet_Response = Response;

export type Api_GoogleFonts_Runner_FetchStylesheet_Bytes = Uint8Array;

/**
 * API - Google Fonts - Read Limited Body.
 *
 * @since 0.70.0
 */
export type Api_GoogleFonts_Runner_ReadLimitedBody_Response = Response;

export type Api_GoogleFonts_Runner_ReadLimitedBody_MaxBytes = number;

export type Api_GoogleFonts_Runner_ReadLimitedBody_Url = string;

export type Api_GoogleFonts_Runner_ReadLimitedBody_Returns = Promise<Uint8Array>;

export type Api_GoogleFonts_Runner_ReadLimitedBody_LimitError = Error;

export type Api_GoogleFonts_Runner_ReadLimitedBody_ContentLength = number;

export type Api_GoogleFonts_Runner_ReadLimitedBody_Chunks = Uint8Array[];

export type Api_GoogleFonts_Runner_ReadLimitedBody_TotalBytes = number;

export type Api_GoogleFonts_Runner_ReadLimitedBody_Bytes = Uint8Array;

export type Api_GoogleFonts_Runner_ReadLimitedBody_Offset = number;

/**
 * API - Google Fonts - User Agent.
 *
 * @since 0.70.0
 */
export type Api_GoogleFonts_UserAgent = string;
