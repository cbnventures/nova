import type { Shared_CargoManifestPlan } from '../../shared.d.ts';

/**
 * Tests - Lib - Cargo Manifest.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_TemporaryPrefix = string;

export type Tests_Lib_CargoManifest_SandboxRoot = string;

export type Tests_Lib_CargoManifest_ProjectDirectory = string;

export type Tests_Lib_CargoManifest_CoreManifest = string;

export type Tests_Lib_CargoManifest_SourceContent = string;

export type Tests_Lib_CargoManifest_Plan = Shared_CargoManifestPlan | undefined;

export type Tests_Lib_CargoManifest_UpdatedManifest = string;

export type Tests_Lib_CargoManifest_UpdatedLock = string;

export type Tests_Lib_CargoManifest_UpdatedCoreManifest = string;

export type Tests_Lib_CargoManifest_UpdatedSource = string;

export type Tests_Lib_CargoManifest_ManifestContent = string;

export type Tests_Lib_CargoManifest_LockContent = string;

export type Tests_Lib_CargoManifest_Variants = string[][];

export type Tests_Lib_CargoManifest_PrereleasePlan = Shared_CargoManifestPlan | undefined;

export type Tests_Lib_CargoManifest_CalendarPlan = Shared_CargoManifestPlan | undefined;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Checks A Path Crate That Cargo Adds To The Workspace Without Listing It.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_ChecksAPathCrateThatCargoAddsToTheWorkspaceWithoutListingIt_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Edits The Real Package Version And Not A Quoted Key That Spells Its Path.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_EditsTheRealPackageVersionAndNotAQuotedKeyThatSpellsItsPath_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Keeps CRLF Line Endings And The Trailing Comment On The Version Line.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_KeepsCRLFLineEndingsAndTheTrailingCommentOnTheVersionLine_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Moves A Single Crate To A Calendar Version.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_MovesASingleCrateToACalendarVersion_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Moves Only The Managed Lock Entry When An Excluded Path Crate Shares Its Name.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_MovesOnlyTheManagedLockEntryWhenAnExcludedPathCrateSharesItsName_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Moves Only The Real Version When A Multi Line Description Holds A Version Line.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_MovesOnlyTheRealVersionWhenAMultiLineDescriptionHoldsAVersionLine_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Moves The Workspace Version And The Local Lock Entries While Keeping Everything Else.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_MovesTheWorkspaceVersionAndTheLocalLockEntriesWhileKeepingEverythingElse_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Refuses A Local Path Dependency That Also Pins A Version.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RefusesALocalPathDependencyThatAlsoPinsAVersion_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Refuses A Move That Would Give A Lock Entry The Identity Of Another Entry.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RefusesAMoveThatWouldGiveALockEntryTheIdentityOfAnotherEntry_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Refuses A New Version That Is Not Valid Sem Ver And Accepts Pre Release And Cal Ver Versions.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RefusesANewVersionThatIsNotValidSemVerAndAcceptsPreReleaseAndCalVerVersions_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Refuses An Inherited Root Version Without A Workspace Version.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RefusesAnInheritedRootVersionWithoutAWorkspaceVersion_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Refuses A Release When The Cargo Version Does Not Match Package Json.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RefusesAReleaseWhenTheCargoVersionDoesNotMatchPackageJson_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Refuses A Stale Lock Entry That Another Local Crate Could Own.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RefusesAStaleLockEntryThatAnotherLocalCrateCouldOwn_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Refuses A Version Value It Cannot Verify.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RefusesAVersionValueItCannotVerify_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Refuses A Workspace Member That Sets Its Own Version.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RefusesAWorkspaceMemberThatSetsItsOwnVersion_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Refuses Glob Characters In A Workspace Exclude Entry.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RefusesGlobCharactersInAWorkspaceExcludeEntry_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Refuses Path And Version Written As Dotted Keys A Dependency Table Or Quoted Keys.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RefusesPathAndVersionWrittenAsDottedKeysADependencyTableOrQuotedKeys_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Refuses Stale Local Lock Entries It Cannot Tell Apart.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RefusesStaleLocalLockEntriesItCannotTellApart_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Refuses To Repair A Stale Lock Entry When Patched Crates Are Present.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RefusesToRepairAStaleLockEntryWhenPatchedCratesArePresent_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Refuses Two Local Lock Entries That Share A Name And Version.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RefusesTwoLocalLockEntriesThatShareANameAndVersion_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Repairs A Single Stale Local Lock Entry When The Manifest Already Matches.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_RepairsASingleStaleLocalLockEntryWhenTheManifestAlreadyMatches_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Returns Nothing To Write When The Version Already Matches.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_ReturnsNothingToWriteWhenTheVersionAlreadyMatches_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Returns Undefined For A Workspace Without A Cargo Toml File.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_ReturnsUndefinedForAWorkspaceWithoutACargoTomlFile_Returns = void;

/**
 * Tests - Lib - Cargo Manifest - Plan And Apply - Write Workspace.
 *
 * @since 0.60.0
 */
export type Tests_Lib_CargoManifest_PlanAndApply_WriteWorkspace_Directory = string;

export type Tests_Lib_CargoManifest_PlanAndApply_WriteWorkspace_Version = string;

export type Tests_Lib_CargoManifest_PlanAndApply_WriteWorkspace_Returns = Promise<void>;
