import type { vi } from 'vitest';

import type { Runner as ApiGooglePlayConsole } from '../../../api/google-play-console.js';

import type {
  Shared_GooglePlayConsoleResource,
  Shared_GooglePlayConsoleTestFetchCall,
} from '../../shared.d.ts';

/**
 * Tests - API - Google Play Console - API Google Play Console Get Track - Reads One Encoded Track Path.
 *
 * @since 0.59.0
 */
export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleGetTrack_ReadsOneEncodedTrackPath_FetchSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleGetTrack_ReadsOneEncodedTrackPath_Result = Shared_GooglePlayConsoleResource;

export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleGetTrack_ReadsOneEncodedTrackPath_RequestUrl = string;

/**
 * Tests - API - Google Play Console - API Google Play Console List Tracks - Returns An Empty List When Google Play Omits Tracks.
 *
 * @since 0.59.0
 */
export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleListTracks_ReturnsAnEmptyListWhenGooglePlayOmitsTracks_Result = Shared_GooglePlayConsoleResource[];

/**
 * Tests - API - Google Play Console - API Google Play Console List Tracks - Returns Every Track.
 *
 * @since 0.59.0
 */
export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleListTracks_ReturnsEveryTrack_FetchSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleListTracks_ReturnsEveryTrack_Result = Shared_GooglePlayConsoleResource[];

export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleListTracks_ReturnsEveryTrack_RequestUrl = string;

/**
 * Tests - API - Google Play Console - API Google Play Console Update Track - Puts A Single Release On The Track.
 *
 * @since 0.59.0
 */
export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUpdateTrack_PutsASingleReleaseOnTheTrack_FetchSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUpdateTrack_PutsASingleReleaseOnTheTrack_FetchCall = Shared_GooglePlayConsoleTestFetchCall;

export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUpdateTrack_PutsASingleReleaseOnTheTrack_Body = unknown;

/**
 * Tests - API - Google Play Console - API Google Play Console Upload Bundle - Posts The Bundle To The Media Upload Endpoint.
 *
 * @since 0.59.0
 */
export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_PostsTheBundleToTheMediaUploadEndpoint_FetchSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_PostsTheBundleToTheMediaUploadEndpoint_File = Buffer;

export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_PostsTheBundleToTheMediaUploadEndpoint_Result = number;

export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_PostsTheBundleToTheMediaUploadEndpoint_FetchCall = Shared_GooglePlayConsoleTestFetchCall;

/**
 * Tests - API - Google Play Console - API Google Play Console Upload Bundle - Reports The Response Text When The Upload Fails.
 *
 * @since 0.59.0
 */
export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleUploadBundle_ReportsTheResponseTextWhenTheUploadFails_Client = ApiGooglePlayConsole;

/**
 * Tests - API - Google Play Console - API Google Play Console Validate Edit - Posts To The Validate Endpoint.
 *
 * @since 0.59.0
 */
export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleValidateEdit_PostsToTheValidateEndpoint_FetchSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleValidateEdit_PostsToTheValidateEndpoint_FetchCall = Shared_GooglePlayConsoleTestFetchCall;

/**
 * Tests - API - Google Play Console - API Google Play Console Validate Edit - Reports A Failed Validation.
 *
 * @since 0.59.0
 */
export type Tests_Api_GooglePlayConsole_ApiGooglePlayConsoleValidateEdit_ReportsAFailedValidation_Client = ApiGooglePlayConsole;

/**
 * Tests - API - Google Play Console - Create Client.
 *
 * @since 0.59.0
 */
export type Tests_Api_GooglePlayConsole_CreateClient_Returns = ApiGooglePlayConsole;

/**
 * Tests - API - Google Play Console - JSON Response.
 *
 * @since 0.59.0
 */
export type Tests_Api_GooglePlayConsole_JsonResponse_Data = Record<string, unknown>;

export type Tests_Api_GooglePlayConsole_JsonResponse_Returns = Response;

/**
 * Tests - API - Google Play Console - Read Fetch Call.
 *
 * @since 0.59.0
 */
export type Tests_Api_GooglePlayConsole_ReadFetchCall_FetchSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Api_GooglePlayConsole_ReadFetchCall_Index = number;

export type Tests_Api_GooglePlayConsole_ReadFetchCall_Returns = Shared_GooglePlayConsoleTestFetchCall;

export type Tests_Api_GooglePlayConsole_ReadFetchCall_FetchCall = Parameters<typeof fetch> | undefined;

export type Tests_Api_GooglePlayConsole_ReadFetchCall_Init = RequestInit;
