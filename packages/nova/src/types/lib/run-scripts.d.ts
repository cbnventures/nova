import type { ChildProcess, ChildProcessWithoutNullStreams } from 'node:child_process';

import type {
  Shared_CorepackSpawnInvocation,
  Shared_RunScriptsOptions_Buffer,
  Shared_RunScriptsOptions_DryRun,
  Shared_RunScriptsOptions_NodeEnv,
  Shared_RunScriptsOptions_Parallel,
  Shared_RunScriptsOptions_Pattern,
  Shared_RunScriptsOptions_Sequential,
} from '../shared.d.ts';

/**
 * Lib - Run Scripts - Get Script Environment.
 *
 * @since 0.28.0
 */
export type Lib_RunScripts_Runner_GetScriptEnvironment_NodeEnv = 'development' | 'production' | 'test' | undefined;

export type Lib_RunScripts_Runner_GetScriptEnvironment_Returns = NodeJS.ProcessEnv;

export type Lib_RunScripts_Runner_GetScriptEnvironment_CloudflareEnvironment = string | undefined;

export type Lib_RunScripts_Runner_GetScriptEnvironment_ProjectRoot = string | undefined;

export type Lib_RunScripts_Runner_GetScriptEnvironment_ConfigPath = string;

export type Lib_RunScripts_Runner_GetScriptEnvironment_RawConfig = Record<string, unknown>;

export type Lib_RunScripts_Runner_GetScriptEnvironment_RawEnvironmentValue = unknown;

export type Lib_RunScripts_Runner_GetScriptEnvironment_RawEnvironment = Record<string, unknown>;

export type Lib_RunScripts_Runner_GetScriptEnvironment_RawProfilesValue = unknown;

export type Lib_RunScripts_Runner_GetScriptEnvironment_RawProfiles = Record<string, unknown>;

/**
 * Lib - Run Scripts - Match Scripts.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_MatchScripts_Scripts = Record<string, string>;

export type Lib_RunScripts_Runner_MatchScripts_Pattern = string;

export type Lib_RunScripts_Runner_MatchScripts_Returns = string[];

export type Lib_RunScripts_Runner_MatchScripts_Prefix = string;

/**
 * Lib - Run Scripts - Read package.json.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_ReadPackageJson_Returns = Promise<Lib_RunScripts_Runner_ReadPackageJson_Parsed | undefined>;

export type Lib_RunScripts_Runner_ReadPackageJson_Parsed = Record<string, unknown>;

export type Lib_RunScripts_Runner_ReadPackageJson_PackageJsonPath = string;

export type Lib_RunScripts_Runner_ReadPackageJson_Raw = string;

/**
 * Lib - Run Scripts - Run.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_Run_Options_Pattern = Shared_RunScriptsOptions_Pattern | undefined;

export type Lib_RunScripts_Runner_Run_Options_Sequential = Shared_RunScriptsOptions_Sequential;

export type Lib_RunScripts_Runner_Run_Options_Parallel = Shared_RunScriptsOptions_Parallel;

export type Lib_RunScripts_Runner_Run_Options_Buffer = Shared_RunScriptsOptions_Buffer;

export type Lib_RunScripts_Runner_Run_Options_NodeEnv = Shared_RunScriptsOptions_NodeEnv;

export type Lib_RunScripts_Runner_Run_Options_DryRun = Shared_RunScriptsOptions_DryRun;

export type Lib_RunScripts_Runner_Run_Options_PrintError = (message: string) => void;

export type Lib_RunScripts_Runner_Run_Options_PrintInfo = (message: string) => void;

export type Lib_RunScripts_Runner_Run_Options_PrintWarn = (message: string) => void;

export type Lib_RunScripts_Runner_Run_Options_WriteStderr = (message: string) => void;

export type Lib_RunScripts_Runner_Run_Options_WriteStdout = (message: string) => void;

export type Lib_RunScripts_Runner_Run_Options = {
  pattern: Lib_RunScripts_Runner_Run_Options_Pattern;
  sequential: Lib_RunScripts_Runner_Run_Options_Sequential;
  parallel: Lib_RunScripts_Runner_Run_Options_Parallel;
  buffer: Lib_RunScripts_Runner_Run_Options_Buffer;
  nodeEnv: Lib_RunScripts_Runner_Run_Options_NodeEnv;
  dryRun: Lib_RunScripts_Runner_Run_Options_DryRun;
  printError: Lib_RunScripts_Runner_Run_Options_PrintError;
  printInfo: Lib_RunScripts_Runner_Run_Options_PrintInfo;
  printWarn: Lib_RunScripts_Runner_Run_Options_PrintWarn;
  writeStderr: Lib_RunScripts_Runner_Run_Options_WriteStderr;
  writeStdout: Lib_RunScripts_Runner_Run_Options_WriteStdout;
};

export type Lib_RunScripts_Runner_Run_Returns = Promise<0 | 1>;

export type Lib_RunScripts_Runner_Run_NodeEnvOption = string | undefined;

export type Lib_RunScripts_Runner_Run_Pattern = string;

export type Lib_RunScripts_Runner_Run_NodeEnv = 'development' | 'production' | 'test' | undefined;

export type Lib_RunScripts_Runner_Run_PackageJson = Record<string, unknown> | undefined;

export type Lib_RunScripts_Runner_Run_Scripts = Record<string, string> | undefined;

export type Lib_RunScripts_Runner_Run_MatchedScripts = string[];

export type Lib_RunScripts_Runner_Run_ExitCode = number;

export type Lib_RunScripts_Runner_Run_SpawnErrorMessage = string;

export type Lib_RunScripts_Runner_Run_BufferMs = number;

export type Lib_RunScripts_Runner_Run_ParallelResult = Lib_RunScripts_Runner_RunParallel_Result;

/**
 * Lib - Run Scripts - Run Parallel.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_RunParallel_MatchedScripts = string[];

export type Lib_RunScripts_Runner_RunParallel_BufferMs = number;

export type Lib_RunScripts_Runner_RunParallel_NodeEnv = 'development' | 'production' | 'test' | undefined;

export type Lib_RunScripts_Runner_RunParallel_WriteStderr = (message: string) => void;

export type Lib_RunScripts_Runner_RunParallel_WriteStdout = (message: string) => void;

export type Lib_RunScripts_Runner_RunParallel_Result = 'completed' | 'failed' | 'interrupted';

export type Lib_RunScripts_Runner_RunParallel_Returns = Promise<Lib_RunScripts_Runner_RunParallel_Result>;

export type Lib_RunScripts_Runner_RunParallel_ScriptEnvironment = NodeJS.ProcessEnv;

export type Lib_RunScripts_Runner_RunParallel_ColorFunctions = ((text: string) => string)[];

export type Lib_RunScripts_Runner_RunParallel_Prefixes = Map<string, string>;

export type Lib_RunScripts_Runner_RunParallel_ColorIndex = number;

export type Lib_RunScripts_Runner_RunParallel_Script = string;

export type Lib_RunScripts_Runner_RunParallel_ColorFunction = (text: string) => string;

export type Lib_RunScripts_Runner_RunParallel_ColoredScript = string;

export type Lib_RunScripts_Runner_RunParallel_Queue_Kind = 'output' | 'result';

export type Lib_RunScripts_Runner_RunParallel_Queue_Script = string;

export type Lib_RunScripts_Runner_RunParallel_Queue_Stream = 'stdout' | 'stderr';

export type Lib_RunScripts_Runner_RunParallel_Queue_Line = string;

export type Lib_RunScripts_Runner_RunParallel_Queue = {
  kind: Lib_RunScripts_Runner_RunParallel_Queue_Kind;
  script: Lib_RunScripts_Runner_RunParallel_Queue_Script;
  stream: Lib_RunScripts_Runner_RunParallel_Queue_Stream;
  line: Lib_RunScripts_Runner_RunParallel_Queue_Line;
}[];

export type Lib_RunScripts_Runner_RunParallel_PartialLines = Map<string, Lib_RunScripts_Runner_RunParallel_ScriptPartialLines>;

export type Lib_RunScripts_Runner_RunParallel_Children = ChildProcessWithoutNullStreams[];

export type Lib_RunScripts_Runner_RunParallel_ExitPromises = Promise<number>[];

export type Lib_RunScripts_Runner_RunParallel_FailureReasons = Map<string, string>;

export type Lib_RunScripts_Runner_RunParallel_SettledScripts = Set<string>;

export type Lib_RunScripts_Runner_RunParallel_ActiveScript = string;

export type Lib_RunScripts_Runner_RunParallel_InterruptionState_Requested = boolean;

export type Lib_RunScripts_Runner_RunParallel_InterruptionState = {
  requested: Lib_RunScripts_Runner_RunParallel_InterruptionState_Requested;
};

export type Lib_RunScripts_Runner_RunParallel_FlushQueue = () => Lib_RunScripts_Runner_RunParallel_FlushQueue_Returns;

export type Lib_RunScripts_Runner_RunParallel_SpawnInvocation = Shared_CorepackSpawnInvocation;

export type Lib_RunScripts_Runner_RunParallel_Child = ChildProcessWithoutNullStreams;

export type Lib_RunScripts_Runner_RunParallel_ScriptPartialLines = Map<'stdout' | 'stderr', string>;

export type Lib_RunScripts_Runner_RunParallel_HandleData = (data: Buffer, stream: 'stdout' | 'stderr') => Lib_RunScripts_Runner_RunParallel_HandleData_Returns;

export type Lib_RunScripts_Runner_RunParallel_ExitPromise = Promise<number>;

export type Lib_RunScripts_Runner_RunParallel_FlushInterval = ReturnType<typeof setInterval>;

export type Lib_RunScripts_Runner_RunParallel_ForwardSignal = (signal: NodeJS.Signals) => void;

export type Lib_RunScripts_Runner_RunParallel_SIGINT_Returns = void;

export type Lib_RunScripts_Runner_RunParallel_HandleSigint = () => void;

export type Lib_RunScripts_Runner_RunParallel_SIGTERM_Returns = void;

export type Lib_RunScripts_Runner_RunParallel_HandleSigterm = () => void;

export type Lib_RunScripts_Runner_RunParallel_ExitResults = PromiseSettledResult<number>[];

export type Lib_RunScripts_Runner_RunParallel_Failed = boolean;

export type Lib_RunScripts_Runner_RunParallel_FailedScript = string;

export type Lib_RunScripts_Runner_RunParallel_FailureReason = string;

export type Lib_RunScripts_Runner_RunParallel_FailureSummaryLine = string;

/**
 * Lib - Run Scripts - Run Parallel - Close.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_RunParallel_Close_PartialLineStreams = Map<'stdout' | 'stderr', string>;

export type Lib_RunScripts_Runner_RunParallel_Close_StdoutPartial = string;

export type Lib_RunScripts_Runner_RunParallel_Close_StderrPartial = string;

export type Lib_RunScripts_Runner_RunParallel_Close_ExitCode = number;

/**
 * Lib - Run Scripts - Run Parallel - Data.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_RunParallel_Data_Returns = void;

/**
 * Lib - Run Scripts - Run Parallel - Error.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_RunParallel_Error_Returns = void;

/**
 * Lib - Run Scripts - Run Parallel - Flush Queue.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_RunParallel_FlushQueue_Returns = void;

export type Lib_RunScripts_Runner_RunParallel_FlushQueue_ActiveScriptLabel = string;

export type Lib_RunScripts_Runner_RunParallel_FlushQueue_ScriptLabel = string;

export type Lib_RunScripts_Runner_RunParallel_FlushQueue_FormattedResult = string;

export type Lib_RunScripts_Runner_RunParallel_FlushQueue_FormattedLine = string;

/**
 * Lib - Run Scripts - Run Parallel - Forward Signal.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_RunParallel_ForwardSignal_Returns = void;

/**
 * Lib - Run Scripts - Run Parallel - Handle Data.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_RunParallel_HandleData_Returns = void;

export type Lib_RunScripts_Runner_RunParallel_HandleData_PartialLineStreams = Map<'stdout' | 'stderr', string>;

export type Lib_RunScripts_Runner_RunParallel_HandleData_Text = string;

export type Lib_RunScripts_Runner_RunParallel_HandleData_Lines = string[];

export type Lib_RunScripts_Runner_RunParallel_HandleData_Partial = string;

/**
 * Lib - Run Scripts - Run Parallel - Handle SIGINT.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_RunParallel_HandleSigint_Returns = void;

export type Lib_RunScripts_Runner_RunParallel_HandleSigint_ActiveScriptLabel = string;

/**
 * Lib - Run Scripts - Run Parallel - Handle SIGTERM.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_RunParallel_HandleSigterm_Returns = void;

/**
 * Lib - Run Scripts - Spawn Script.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_SpawnScript_Script = string;

export type Lib_RunScripts_Runner_SpawnScript_NodeEnv = 'development' | 'production' | 'test' | undefined;

export type Lib_RunScripts_Runner_SpawnScript_Returns = Promise<number>;

export type Lib_RunScripts_Runner_SpawnScript_SpawnInvocation = Shared_CorepackSpawnInvocation;

export type Lib_RunScripts_Runner_SpawnScript_Child = ChildProcess;

/**
 * Lib - Run Scripts - Spawn Script - Close.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_SpawnScript_Close_ExitCode = number;

/**
 * Lib - Run Scripts - Spawn Script - Error.
 *
 * @since 0.26.0
 */
export type Lib_RunScripts_Runner_SpawnScript_Error_Returns = void;
