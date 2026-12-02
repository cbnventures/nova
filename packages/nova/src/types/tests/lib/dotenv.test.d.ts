import type { vi } from 'vitest';

import type { Shared_NovaConfigEnvironmentWorkspace_Variables } from '../../shared.d.ts';

/**
 * Tests - Lib - Dotenv - FindEnvQuoteViolations - FlagsBareEmptyValues.
 *
 * @since 0.20.0
 */
export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsBareEmptyValues_Result_Violation_Key = string;

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsBareEmptyValues_Result_Violation_Reason = string;

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsBareEmptyValues_Result_Violation = {
  key: Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsBareEmptyValues_Result_Violation_Key;
  reason: Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsBareEmptyValues_Result_Violation_Reason;
};

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsBareEmptyValues_Result = Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsBareEmptyValues_Result_Violation[];

/**
 * Tests - Lib - Dotenv - FindEnvQuoteViolations - FlagsSingleQuotedValues.
 *
 * @since 0.20.0
 */
export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsSingleQuotedValues_Result_Violation_Key = string;

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsSingleQuotedValues_Result_Violation_Reason = string;

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsSingleQuotedValues_Result_Violation = {
  key: Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsSingleQuotedValues_Result_Violation_Key;
  reason: Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsSingleQuotedValues_Result_Violation_Reason;
};

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsSingleQuotedValues_Result = Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsSingleQuotedValues_Result_Violation[];

/**
 * Tests - Lib - Dotenv - FindEnvQuoteViolations - FlagsUnquotedValues.
 *
 * @since 0.20.0
 */
export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnquotedValues_Result_Violation_Key = string;

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnquotedValues_Result_Violation_Reason = string;

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnquotedValues_Result_Violation = {
  key: Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnquotedValues_Result_Violation_Key;
  reason: Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnquotedValues_Result_Violation_Reason;
};

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnquotedValues_Result = Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnquotedValues_Result_Violation[];

/**
 * Tests - Lib - Dotenv - FindEnvQuoteViolations - FlagsUnterminatedDoubleQuotes.
 *
 * @since 0.20.0
 */
export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnterminatedDoubleQuotes_Result_Violation_Key = string;

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnterminatedDoubleQuotes_Result_Violation_Reason = string;

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnterminatedDoubleQuotes_Result_Violation = {
  key: Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnterminatedDoubleQuotes_Result_Violation_Key;
  reason: Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnterminatedDoubleQuotes_Result_Violation_Reason;
};

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnterminatedDoubleQuotes_Result = Tests_Lib_Dotenv_FindEnvQuoteViolations_FlagsUnterminatedDoubleQuotes_Result_Violation[];

/**
 * Tests - Lib - Dotenv - FindEnvQuoteViolations - HandlesCRLFLineEndings.
 *
 * @since 0.20.0
 */
export type Tests_Lib_Dotenv_FindEnvQuoteViolations_HandlesCRLFLineEndings_Subject = string;

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_HandlesCRLFLineEndings_Result_Violation_Key = string;

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_HandlesCRLFLineEndings_Result_Violation_Reason = string;

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_HandlesCRLFLineEndings_Result_Violation = {
  key: Tests_Lib_Dotenv_FindEnvQuoteViolations_HandlesCRLFLineEndings_Result_Violation_Key;
  reason: Tests_Lib_Dotenv_FindEnvQuoteViolations_HandlesCRLFLineEndings_Result_Violation_Reason;
};

export type Tests_Lib_Dotenv_FindEnvQuoteViolations_HandlesCRLFLineEndings_Result = Tests_Lib_Dotenv_FindEnvQuoteViolations_HandlesCRLFLineEndings_Result_Violation[];

/**
 * Tests - Lib - Dotenv - FindEnvQuoteViolations - PassesCorrectlyDoubleQuotedValuesIncludingEmptyAndMultiLine.
 *
 * @since 0.20.0
 */
export type Tests_Lib_Dotenv_FindEnvQuoteViolations_PassesCorrectlyDoubleQuotedValuesIncludingEmptyAndMultiLine_Content = string;

/**
 * Tests - Lib - Dotenv - FindEnvQuoteViolations - ReportsOneViolationPerOffendingKeyAndIgnoresCommentsBlanks.
 *
 * @since 0.20.0
 */
export type Tests_Lib_Dotenv_FindEnvQuoteViolations_ReportsOneViolationPerOffendingKeyAndIgnoresCommentsBlanks_Content = string;

/**
 * Tests - Lib - Dotenv - Write Dotenv Files.
 *
 * @since 0.53.0
 */
export type Tests_Lib_Dotenv_WriteDotenvFiles_SandboxRoot = string;

/**
 * Tests - Lib - Dotenv - Write Dotenv Files - Reports Missing And Undeclared Keys Without Writing During A Dry Run.
 *
 * @since 0.58.0
 */
export type Tests_Lib_Dotenv_WriteDotenvFiles_ReportsMissingAndUndeclaredKeysWithoutWritingDuringADryRun_TargetDirectory = string;

export type Tests_Lib_Dotenv_WriteDotenvFiles_ReportsMissingAndUndeclaredKeysWithoutWritingDuringADryRun_EnvPath = string;

export type Tests_Lib_Dotenv_WriteDotenvFiles_ReportsMissingAndUndeclaredKeysWithoutWritingDuringADryRun_Variables = Shared_NovaConfigEnvironmentWorkspace_Variables;

export type Tests_Lib_Dotenv_WriteDotenvFiles_ReportsMissingAndUndeclaredKeysWithoutWritingDuringADryRun_OriginalEnv = string;

export type Tests_Lib_Dotenv_WriteDotenvFiles_ReportsMissingAndUndeclaredKeysWithoutWritingDuringADryRun_CapturedOutput = string[];

export type Tests_Lib_Dotenv_WriteDotenvFiles_ReportsMissingAndUndeclaredKeysWithoutWritingDuringADryRun_StdoutSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_Dotenv_WriteDotenvFiles_ReportsMissingAndUndeclaredKeysWithoutWritingDuringADryRun_StderrSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_Dotenv_WriteDotenvFiles_ReportsMissingAndUndeclaredKeysWithoutWritingDuringADryRun_Output = string;

export type Tests_Lib_Dotenv_WriteDotenvFiles_ReportsMissingAndUndeclaredKeysWithoutWritingDuringADryRun_EnvContents = string;

export type Tests_Lib_Dotenv_WriteDotenvFiles_ReportsMissingAndUndeclaredKeysWithoutWritingDuringADryRun_Entries = string[];

/**
 * Tests - Lib - Dotenv - Write Dotenv Files - Uses The Development Sample Value For The Plain Sample File.
 *
 * @since 0.53.0
 */
export type Tests_Lib_Dotenv_WriteDotenvFiles_UsesTheDevelopmentSampleValueForThePlainSampleFile_TargetDirectory = string;

export type Tests_Lib_Dotenv_WriteDotenvFiles_UsesTheDevelopmentSampleValueForThePlainSampleFile_Variables = Shared_NovaConfigEnvironmentWorkspace_Variables;

export type Tests_Lib_Dotenv_WriteDotenvFiles_UsesTheDevelopmentSampleValueForThePlainSampleFile_SampleContents = string;

export type Tests_Lib_Dotenv_WriteDotenvFiles_UsesTheDevelopmentSampleValueForThePlainSampleFile_EnvContents = string;

/**
 * Tests - Lib - Dotenv - Write Dotenv Files - Writes Per Profile Sample Values And Leaves The Real Env Files Blank.
 *
 * @since 0.53.0
 */
export type Tests_Lib_Dotenv_WriteDotenvFiles_WritesPerProfileSampleValuesAndLeavesTheRealEnvFilesBlank_TargetDirectory = string;

export type Tests_Lib_Dotenv_WriteDotenvFiles_WritesPerProfileSampleValuesAndLeavesTheRealEnvFilesBlank_Variables = Shared_NovaConfigEnvironmentWorkspace_Variables;

export type Tests_Lib_Dotenv_WriteDotenvFiles_WritesPerProfileSampleValuesAndLeavesTheRealEnvFilesBlank_DevelopmentSample = string;

export type Tests_Lib_Dotenv_WriteDotenvFiles_WritesPerProfileSampleValuesAndLeavesTheRealEnvFilesBlank_StagingSample = string;

export type Tests_Lib_Dotenv_WriteDotenvFiles_WritesPerProfileSampleValuesAndLeavesTheRealEnvFilesBlank_ProductionSample = string;

export type Tests_Lib_Dotenv_WriteDotenvFiles_WritesPerProfileSampleValuesAndLeavesTheRealEnvFilesBlank_EnvContents = string[];
