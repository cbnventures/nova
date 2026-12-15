/**
 * Lib - Analytics Trackers - Call Tracker.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsTrackers_CallTracker_Browser = Window;

export type Lib_AnalyticsTrackers_CallTracker_Name = 'gtag' | 'fbq' | 'clarity';

export type Lib_AnalyticsTrackers_CallTracker_Args = unknown[];

export type Lib_AnalyticsTrackers_CallTracker_Returns = boolean;

export type Lib_AnalyticsTrackers_CallTracker_Handler = unknown;

/**
 * Lib - Analytics Trackers - Clear Tracker Cookies.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsTrackers_ClearTrackerCookies_Browser = Window;

export type Lib_AnalyticsTrackers_ClearTrackerCookies_Names = string[];

export type Lib_AnalyticsTrackers_ClearTrackerCookies_Returns = undefined;

export type Lib_AnalyticsTrackers_ClearTrackerCookies_Labels = string[];

export type Lib_AnalyticsTrackers_ClearTrackerCookies_Domains = string[];

/**
 * Lib - Analytics Trackers - Load Tracker Script.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsTrackers_LoadTrackerScript_Browser = Window;

export type Lib_AnalyticsTrackers_LoadTrackerScript_Source = string;

export type Lib_AnalyticsTrackers_LoadTrackerScript_Returns = Promise<boolean>;

export type Lib_AnalyticsTrackers_LoadTrackerScript_ExecutorResolve = (loaded: boolean) => void;

export type Lib_AnalyticsTrackers_LoadTrackerScript_Executor = (resolve: Lib_AnalyticsTrackers_LoadTrackerScript_ExecutorResolve) => undefined;

/**
 * Lib - Analytics Trackers - Load Tracker Script - Executor.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsTrackers_LoadTrackerScript_Executor_Script = HTMLScriptElement;

/**
 * Lib - Analytics Trackers - Load Tracker Script - Executor - Error.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsTrackers_LoadTrackerScript_Executor_Error_Returns = undefined;

/**
 * Lib - Analytics Trackers - Load Tracker Script - Executor - Load.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsTrackers_LoadTrackerScript_Executor_Load_Returns = undefined;

/**
 * Lib - Analytics Trackers - Run Tracker Bootstrap.
 *
 * @since 0.65.0
 */
export type Lib_AnalyticsTrackers_RunTrackerBootstrap_Browser = Window;

export type Lib_AnalyticsTrackers_RunTrackerBootstrap_Text = string;

export type Lib_AnalyticsTrackers_RunTrackerBootstrap_Returns = undefined;

export type Lib_AnalyticsTrackers_RunTrackerBootstrap_Script = HTMLScriptElement;
