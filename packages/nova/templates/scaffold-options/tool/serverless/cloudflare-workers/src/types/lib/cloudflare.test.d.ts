import type { MockInstance } from 'vitest';

import type { Lib_Cloudflare_Account, Lib_Cloudflare_ZoneInfo } from './cloudflare.d.ts';

/**
 * Cloudflare Test.
 *
 * @since 0.0.0
 */
export type Lib_CloudflareTest_AccountId_Index = number;

export type Lib_CloudflareTest_AccountId_Returns = string;

/**
 * Cloudflare Test.
 *
 * @since 0.0.0
 */
export type Lib_CloudflareTest_FullPage_Offset = number;

export type Lib_CloudflareTest_FullPage_Returns = Lib_Cloudflare_Account[];

/**
 * Cloudflare Test.
 *
 * @since 0.0.0
 */
export type Lib_CloudflareTest_RequestedUrls = string[];

export type Lib_CloudflareTest_Url = string;

export type Lib_CloudflareTest_Accounts = Lib_Cloudflare_Account[];

export type Lib_CloudflareTest_FetchSpy = MockInstance;

export type Lib_CloudflareTest_Subdomain = string | undefined;

export type Lib_CloudflareTest_Verified = boolean;

export type Lib_CloudflareTest_Zone = Lib_Cloudflare_ZoneInfo | undefined;
