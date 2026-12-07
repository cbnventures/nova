import type { Dirent } from 'node:fs';

import type {
  Shared_CargoExternalCrates,
  Shared_CargoLockRewrite,
  Shared_CargoManifestDependency,
  Shared_CargoManifestEdits,
  Shared_CargoManifestParsed,
  Shared_CargoManifestPlan,
  Shared_CargoManifestPlan_Write,
  Shared_CargoManifestPlan_Writes,
  Shared_CargoTomlCursor,
  Shared_CargoTomlEntries,
  Shared_CargoTomlEntry,
  Shared_CargoTomlToken,
  Shared_CargoWorkspaceCrates,
} from '../shared.d.ts';

/**
 * Lib - Cargo Manifest - Apply.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_Apply_Plan = Shared_CargoManifestPlan;

export type Lib_CargoManifest_Runner_Apply_Returns = Promise<void>;

export type Lib_CargoManifest_Runner_Apply_Write = Shared_CargoManifestPlan_Write;

/**
 * Lib - Cargo Manifest - Apply Edits.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_ApplyEdits_Content = string;

export type Lib_CargoManifest_Runner_ApplyEdits_Edits = Shared_CargoManifestEdits;

export type Lib_CargoManifest_Runner_ApplyEdits_Returns = string;

export type Lib_CargoManifest_Runner_ApplyEdits_SortedEdits = Shared_CargoManifestEdits;

export type Lib_CargoManifest_Runner_ApplyEdits_Result = string;

/**
 * Lib - Cargo Manifest - Check Dependencies.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_CheckDependencies_Manifest = Shared_CargoManifestParsed;

export type Lib_CargoManifest_Runner_CheckDependencies_DisplayPath = string;

export type Lib_CargoManifest_Runner_CheckDependencies_Returns = void;

export type Lib_CargoManifest_Runner_CheckDependencies_PathVersionKeys = string[];

/**
 * Lib - Cargo Manifest - Expect Line End.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_ExpectLineEnd_Cursor = Shared_CargoTomlCursor;

export type Lib_CargoManifest_Runner_ExpectLineEnd_Returns = void;

export type Lib_CargoManifest_Runner_ExpectLineEnd_Character = string;

export type Lib_CargoManifest_Runner_ExpectLineEnd_IsLineEnd = boolean;

/**
 * Lib - Cargo Manifest - Is Excluded.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_IsExcluded_Candidate = string;

export type Lib_CargoManifest_Runner_IsExcluded_ExcludedDirectories = string[];

export type Lib_CargoManifest_Runner_IsExcluded_LiteralMembers = string[];

export type Lib_CargoManifest_Runner_IsExcluded_Returns = boolean;

export type Lib_CargoManifest_Runner_IsExcluded_IsListed = boolean;

export type Lib_CargoManifest_Runner_IsExcluded_IsExplicit = boolean;

/**
 * Lib - Cargo Manifest - Is Implicit Member.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_IsImplicitMember_Candidate = string;

export type Lib_CargoManifest_Runner_IsImplicitMember_Directory = string;

export type Lib_CargoManifest_Runner_IsImplicitMember_ExcludedDirectories = string[];

export type Lib_CargoManifest_Runner_IsImplicitMember_LiteralMembers = string[];

export type Lib_CargoManifest_Runner_IsImplicitMember_Returns = boolean;

/**
 * Lib - Cargo Manifest - Is Path.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_IsPath_Path = string[];

export type Lib_CargoManifest_Runner_IsPath_Expected = string[];

export type Lib_CargoManifest_Runner_IsPath_Returns = boolean;

/**
 * Lib - Cargo Manifest - Parse Error.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_ParseError_Cursor = Shared_CargoTomlCursor;

export type Lib_CargoManifest_Runner_ParseError_Reason = string;

export type Lib_CargoManifest_Runner_ParseError_Returns = Error;

export type Lib_CargoManifest_Runner_ParseError_LineNumber = number;

/**
 * Lib - Cargo Manifest - Parse Manifest.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_ParseManifest_Content = string;

export type Lib_CargoManifest_Runner_ParseManifest_DisplayPath = string;

export type Lib_CargoManifest_Runner_ParseManifest_Returns = Shared_CargoManifestParsed;

export type Lib_CargoManifest_Runner_ParseManifest_Entries = Shared_CargoTomlEntries;

export type Lib_CargoManifest_Runner_ParseManifest_Manifest = Shared_CargoManifestParsed;

export type Lib_CargoManifest_Runner_ParseManifest_Dependencies = Map<string, Shared_CargoManifestDependency>;

export type Lib_CargoManifest_Runner_ParseManifest_EntryPath = string[];

export type Lib_CargoManifest_Runner_ParseManifest_FirstSegment = string;

export type Lib_CargoManifest_Runner_ParseManifest_JoinedPath = string;

export type Lib_CargoManifest_Runner_ParseManifest_IsPackageVersion = boolean;

export type Lib_CargoManifest_Runner_ParseManifest_IsWorkspaceVersion = boolean;

export type Lib_CargoManifest_Runner_ParseManifest_IsMembers = boolean;

export type Lib_CargoManifest_Runner_ParseManifest_IsExcludes = boolean;

export type Lib_CargoManifest_Runner_ParseManifest_ListKey = 'members' | 'excludes';

export type Lib_CargoManifest_Runner_ParseManifest_DependencyIndex = number;

export type Lib_CargoManifest_Runner_ParseManifest_DependencyTable = string;

export type Lib_CargoManifest_Runner_ParseManifest_DependencyKey = string;

export type Lib_CargoManifest_Runner_ParseManifest_DependencyId = string;

export type Lib_CargoManifest_Runner_ParseManifest_DependencyField = string | undefined;

export type Lib_CargoManifest_Runner_ParseManifest_Dependency = Shared_CargoManifestDependency;

/**
 * Lib - Cargo Manifest - Path Candidates.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_PathCandidates_CrateDirectory = string;

export type Lib_CargoManifest_Runner_PathCandidates_CrateManifest = Shared_CargoManifestParsed;

export type Lib_CargoManifest_Runner_PathCandidates_WorkspacePaths = Map<string, string>;

export type Lib_CargoManifest_Runner_PathCandidates_Returns = string[];

export type Lib_CargoManifest_Runner_PathCandidates_Candidates = string[];

export type Lib_CargoManifest_Runner_PathCandidates_WorkspacePath = string | undefined;

/**
 * Lib - Cargo Manifest - Plan.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_Plan_Directory = string;

export type Lib_CargoManifest_Runner_Plan_ExpectedVersion = string | undefined;

export type Lib_CargoManifest_Runner_Plan_NewVersion = string;

export type Lib_CargoManifest_Runner_Plan_Returns = Promise<Shared_CargoManifestPlan | undefined>;

export type Lib_CargoManifest_Runner_Plan_ManifestPath = string;

export type Lib_CargoManifest_Runner_Plan_ManifestContent = string;

export type Lib_CargoManifest_Runner_Plan_Manifest = Shared_CargoManifestParsed;

export type Lib_CargoManifest_Runner_Plan_CrateNames = Set<string>;

export type Lib_CargoManifest_Runner_Plan_VersionEntry = Shared_CargoTomlEntry | undefined;

export type Lib_CargoManifest_Runner_Plan_ManagedDirectories = string[];

export type Lib_CargoManifest_Runner_Plan_ExternalDirectories = string[];

export type Lib_CargoManifest_Runner_Plan_WorkspaceCrates = Shared_CargoWorkspaceCrates;

export type Lib_CargoManifest_Runner_Plan_CurrentVersion = string;

export type Lib_CargoManifest_Runner_Plan_Writes = Shared_CargoManifestPlan_Writes;

export type Lib_CargoManifest_Runner_Plan_ManifestUpdatedContent = string;

export type Lib_CargoManifest_Runner_Plan_LockPath = string;

export type Lib_CargoManifest_Runner_Plan_StaleLockEntries = string[];

export type Lib_CargoManifest_Runner_Plan_LockContent = string;

export type Lib_CargoManifest_Runner_Plan_ExternalCrates = Shared_CargoExternalCrates;

export type Lib_CargoManifest_Runner_Plan_LockRewrite = Shared_CargoLockRewrite;

/**
 * Lib - Cargo Manifest - Read External Crates.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_ReadExternalCrates_StartDirectories = string[];

export type Lib_CargoManifest_Runner_ReadExternalCrates_ManagedDirectories = string[];

export type Lib_CargoManifest_Runner_ReadExternalCrates_Returns = Promise<Shared_CargoExternalCrates>;

export type Lib_CargoManifest_Runner_ReadExternalCrates_ExternalCrates = Shared_CargoExternalCrates;

export type Lib_CargoManifest_Runner_ReadExternalCrates_Visited = Set<string>;

export type Lib_CargoManifest_Runner_ReadExternalCrates_Pending = string[];

export type Lib_CargoManifest_Runner_ReadExternalCrates_CrateDirectory = string;

export type Lib_CargoManifest_Runner_ReadExternalCrates_CrateManifestPath = string;

export type Lib_CargoManifest_Runner_ReadExternalCrates_CrateContent = string;

export type Lib_CargoManifest_Runner_ReadExternalCrates_CrateManifest = Shared_CargoManifestParsed;

export type Lib_CargoManifest_Runner_ReadExternalCrates_CrateVersion = string | undefined;

export type Lib_CargoManifest_Runner_ReadExternalCrates_KnownVersions = (string | undefined)[];

/**
 * Lib - Cargo Manifest - Resolve Crates.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_ResolveCrates_Directory = string;

export type Lib_CargoManifest_Runner_ResolveCrates_Manifest = Shared_CargoManifestParsed;

export type Lib_CargoManifest_Runner_ResolveCrates_ManifestPath = string;

export type Lib_CargoManifest_Runner_ResolveCrates_Returns = Promise<Shared_CargoWorkspaceCrates>;

export type Lib_CargoManifest_Runner_ResolveCrates_ExcludedDirectories = string[];

export type Lib_CargoManifest_Runner_ResolveCrates_LiteralMembers = string[];

export type Lib_CargoManifest_Runner_ResolveCrates_WorkspacePaths = Map<string, string>;

export type Lib_CargoManifest_Runner_ResolveCrates_Pending = string[];

export type Lib_CargoManifest_Runner_ResolveCrates_BaseDirectory = string;

export type Lib_CargoManifest_Runner_ResolveCrates_DirectoryEntries = Dirent[];

export type Lib_CargoManifest_Runner_ResolveCrates_MemberDirectory = string;

export type Lib_CargoManifest_Runner_ResolveCrates_ExternalDirectories = string[];

export type Lib_CargoManifest_Runner_ResolveCrates_Visited = Set<string>;

export type Lib_CargoManifest_Runner_ResolveCrates_CrateNames = string[];

export type Lib_CargoManifest_Runner_ResolveCrates_CrateDirectory = string;

export type Lib_CargoManifest_Runner_ResolveCrates_CrateManifestPath = string;

export type Lib_CargoManifest_Runner_ResolveCrates_CrateDisplayPath = string;

export type Lib_CargoManifest_Runner_ResolveCrates_CrateContent = string;

export type Lib_CargoManifest_Runner_ResolveCrates_CrateManifest = Shared_CargoManifestParsed;

/**
 * Lib - Cargo Manifest - Rewrite Lock.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_RewriteLock_Content = string;

export type Lib_CargoManifest_Runner_RewriteLock_CrateNames = Set<string>;

export type Lib_CargoManifest_Runner_RewriteLock_OldVersion = string;

export type Lib_CargoManifest_Runner_RewriteLock_NewVersion = string;

export type Lib_CargoManifest_Runner_RewriteLock_LockPath = string;

export type Lib_CargoManifest_Runner_RewriteLock_ExternalCrates = Shared_CargoExternalCrates;

export type Lib_CargoManifest_Runner_RewriteLock_Returns = Shared_CargoLockRewrite;

export type Lib_CargoManifest_Runner_RewriteLock_Entries = Shared_CargoTomlEntries;

export type Lib_CargoManifest_Runner_RewriteLock_Packages = Map<number, Lib_CargoManifest_Runner_RewriteLock_LockPackage>;

export type Lib_CargoManifest_Runner_RewriteLock_Field = string;

export type Lib_CargoManifest_Runner_RewriteLock_LockPackage_Name = string | undefined;

export type Lib_CargoManifest_Runner_RewriteLock_LockPackage_Version = Shared_CargoTomlEntry | undefined;

export type Lib_CargoManifest_Runner_RewriteLock_LockPackage_HasSource = boolean;

export type Lib_CargoManifest_Runner_RewriteLock_LockPackage_Dependencies = Shared_CargoTomlEntry | undefined;

export type Lib_CargoManifest_Runner_RewriteLock_LockPackage = {
  name: Lib_CargoManifest_Runner_RewriteLock_LockPackage_Name;
  version: Lib_CargoManifest_Runner_RewriteLock_LockPackage_Version;
  hasSource: Lib_CargoManifest_Runner_RewriteLock_LockPackage_HasSource;
  dependencies: Lib_CargoManifest_Runner_RewriteLock_LockPackage_Dependencies;
};

export type Lib_CargoManifest_Runner_RewriteLock_AllPackages = Lib_CargoManifest_Runner_RewriteLock_LockPackage[];

export type Lib_CargoManifest_Runner_RewriteLock_Edits = Shared_CargoManifestEdits;

export type Lib_CargoManifest_Runner_RewriteLock_StaleEntries = string[];

export type Lib_CargoManifest_Runner_RewriteLock_MovedReferences = Map<string, string>;

export type Lib_CargoManifest_Runner_RewriteLock_ExternalVersions = (string | undefined)[];

export type Lib_CargoManifest_Runner_RewriteLock_LocalPackages = Lib_CargoManifest_Runner_RewriteLock_LockPackage[];

export type Lib_CargoManifest_Runner_RewriteLock_CurrentPackages = Lib_CargoManifest_Runner_RewriteLock_LockPackage[];

export type Lib_CargoManifest_Runner_RewriteLock_TargetPackage = Lib_CargoManifest_Runner_RewriteLock_LockPackage | undefined;

export type Lib_CargoManifest_Runner_RewriteLock_TargetVersion = Shared_CargoTomlEntry | undefined;

export type Lib_CargoManifest_Runner_RewriteLock_FromVersion = string;

export type Lib_CargoManifest_Runner_RewriteLock_OtherPackages = Lib_CargoManifest_Runner_RewriteLock_LockPackage[];

export type Lib_CargoManifest_Runner_RewriteLock_ReferenceItems = Shared_CargoTomlToken[];

export type Lib_CargoManifest_Runner_RewriteLock_ReferenceMatch = RegExpMatchArray | null;

export type Lib_CargoManifest_Runner_RewriteLock_ReferenceName = string;

/**
 * Lib - Cargo Manifest - Scan Document.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_ScanDocument_Content = string;

export type Lib_CargoManifest_Runner_ScanDocument_DisplayPath = string;

export type Lib_CargoManifest_Runner_ScanDocument_Returns = Shared_CargoTomlEntries;

export type Lib_CargoManifest_Runner_ScanDocument_Cursor = Shared_CargoTomlCursor;

export type Lib_CargoManifest_Runner_ScanDocument_Entries = Shared_CargoTomlEntries;

export type Lib_CargoManifest_Runner_ScanDocument_TablePath = string[];

export type Lib_CargoManifest_Runner_ScanDocument_TableId = number;

export type Lib_CargoManifest_Runner_ScanDocument_HeaderStart = number;

export type Lib_CargoManifest_Runner_ScanDocument_IsArrayTable = boolean;

export type Lib_CargoManifest_Runner_ScanDocument_ClosingBrackets = string;

export type Lib_CargoManifest_Runner_ScanDocument_Key = string[];

/**
 * Lib - Cargo Manifest - Scan Key.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_ScanKey_Cursor = Shared_CargoTomlCursor;

export type Lib_CargoManifest_Runner_ScanKey_Returns = string[];

export type Lib_CargoManifest_Runner_ScanKey_Segments = string[];

export type Lib_CargoManifest_Runner_ScanKey_IsDotted = boolean;

export type Lib_CargoManifest_Runner_ScanKey_Character = string;

export type Lib_CargoManifest_Runner_ScanKey_Token = Shared_CargoTomlToken;

export type Lib_CargoManifest_Runner_ScanKey_BareStart = number;

/**
 * Lib - Cargo Manifest - Scan Scalar.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_ScanScalar_Cursor = Shared_CargoTomlCursor;

export type Lib_CargoManifest_Runner_ScanScalar_Returns = Shared_CargoTomlToken;

export type Lib_CargoManifest_Runner_ScanScalar_Start = number;

export type Lib_CargoManifest_Runner_ScanScalar_Terminators = string[];

export type Lib_CargoManifest_Runner_ScanScalar_Raw = string;

/**
 * Lib - Cargo Manifest - Scan String.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_ScanString_Cursor = Shared_CargoTomlCursor;

export type Lib_CargoManifest_Runner_ScanString_Returns = Shared_CargoTomlToken;

export type Lib_CargoManifest_Runner_ScanString_Start = number;

export type Lib_CargoManifest_Runner_ScanString_Quote = string;

export type Lib_CargoManifest_Runner_ScanString_Delimiter = string;

export type Lib_CargoManifest_Runner_ScanString_Closed = boolean;

export type Lib_CargoManifest_Runner_ScanString_ExtraQuotes = number;

export type Lib_CargoManifest_Runner_ScanString_HasEscape = boolean;

export type Lib_CargoManifest_Runner_ScanString_Character = string;

export type Lib_CargoManifest_Runner_ScanString_Body = string;

/**
 * Lib - Cargo Manifest - Scan Value.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_ScanValue_Cursor = Shared_CargoTomlCursor;

export type Lib_CargoManifest_Runner_ScanValue_Path = string[];

export type Lib_CargoManifest_Runner_ScanValue_TableId = number;

export type Lib_CargoManifest_Runner_ScanValue_Entries = Shared_CargoTomlEntries;

export type Lib_CargoManifest_Runner_ScanValue_Returns = void;

export type Lib_CargoManifest_Runner_ScanValue_Character = string;

export type Lib_CargoManifest_Runner_ScanValue_Start = number;

export type Lib_CargoManifest_Runner_ScanValue_StringToken = Shared_CargoTomlToken;

export type Lib_CargoManifest_Runner_ScanValue_Items = Shared_CargoTomlToken[];

export type Lib_CargoManifest_Runner_ScanValue_ItemCharacter = string;

export type Lib_CargoManifest_Runner_ScanValue_ItemStart = number;

export type Lib_CargoManifest_Runner_ScanValue_Key = string[];

export type Lib_CargoManifest_Runner_ScanValue_ScalarToken = Shared_CargoTomlToken;

/**
 * Lib - Cargo Manifest - Skip Trivia.
 *
 * @since 0.60.0
 */
export type Lib_CargoManifest_Runner_SkipTrivia_Cursor = Shared_CargoTomlCursor;

export type Lib_CargoManifest_Runner_SkipTrivia_AllowNewlines = boolean;

export type Lib_CargoManifest_Runner_SkipTrivia_Returns = void;

export type Lib_CargoManifest_Runner_SkipTrivia_IsTrivia = boolean;

export type Lib_CargoManifest_Runner_SkipTrivia_Character = string;

export type Lib_CargoManifest_Runner_SkipTrivia_IsNewline = boolean;
