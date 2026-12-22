import { availableParallelism } from 'node:os';
import { join } from 'node:path';

import { verifyContainerArtifactHandoff } from './lib/container-artifact-handoff.mjs';
import {
  ensureDockerEngine,
  stopDockerEngine,
} from './lib/docker-engine.mjs';
import { verifyGeneratedDockerRuntime } from './lib/generated-docker-runtime.mjs';
import { isMainModule } from './lib/is-main-module.mjs';
import {
  createCommandRunner,
  expectCommandFailure,
  findTarball,
  runNpm,
} from './lib/scaffold-commands.mjs';
import {
  appScaffoldArguments,
  baseStarterArguments,
  baseStarterWorkspaces,
  buildArguments,
  bundlerLoads,
  changelogReleaseArguments,
  dockerBuildExclusions,
  dockerlessBuildExclusions,
  ignoreFilesArguments,
  launchpadPaths,
  matrixWorkspaces,
  packageOverrideCommands,
  pfsenseScaffoldArguments,
  rejectedAstroScaffold,
  scaffoldConcurrency,
  smokeRepositoryUrl,
  starterScaffoldArguments,
  starterWorkspaces,
  toolScaffoldArguments,
  workspaceSampleVariables,
} from './lib/scaffold-plan.mjs';
import {
  applyPfsenseConfig,
  disableGradleDaemon,
  restoreUrls,
  setRepositoryUrl,
  writeAppleReleaseEntry,
  writeStaleDockerignore,
} from './lib/scaffold-project-setup.mjs';
import { registerScaffoldTeardown } from './lib/scaffold-teardown.mjs';
import {
  createScaffoldTemporaryDirectory,
  removeScaffoldTemporaryDirectory,
} from './lib/scaffold-temporary-directory.mjs';
import {
  verifyActionManifest,
  verifyAppleRelease,
  verifyDockerfileBanners,
  verifyLaunchSequenceCopy,
  verifyPfsensePackage,
  verifyPfsenseWorkflowRegistration,
  verifyRegeneratedDockerignore,
  verifyRejectedScaffoldOutput,
  verifyWorkspaceEnvironmentVariables,
  verifyWorkspaceRegistrations,
} from './lib/scaffold-verify-files.mjs';
import {
  verifyCloudflareCliRuntime,
  verifyCloudflareWorkerRuntime,
  verifyGithubActionRuntime,
  verifyHomebridgeUtilityRuntime,
  verifyInstalledNovaHelp,
  verifyInstalledThemeNovaHelp,
  verifyInstallScriptDecisions,
  verifyNodeCliRuntime,
  verifyVercelFunctionRuntime,
} from './lib/scaffold-verify-runtimes.mjs';
import { verifyBundlerLoad } from './lib/verify-scaffold-install.mjs';

/**
 * Check Scaffolds - Options.
 *
 * Replaceable process boundaries for one scaffold check run. Every default is
 * the real implementation; tests pass doubles that record what happened.
 *
 * @typedef {{
 *   createTemporaryDirectory?: () => string,
 *   ensureDockerEngine?: () => import('./lib/docker-engine.mjs').LibDockerEngineState,
 *   removeTemporaryDirectory?: (directory: string) => void,
 *   repositoryDirectory?: string,
 *   runner?: import('./lib/scaffold-commands.mjs').LibScaffoldCommandsRunner,
 *   stopDockerEngine?: (startedEngine: import('./lib/docker-engine.mjs').LibDockerEngineStartedEngine | undefined) => void,
 * }} CheckScaffoldsOptions
 *
 * @since 0.0.0
 */

/**
 * Check Scaffolds - Check Scaffolds.
 *
 * Builds and packs the current Nova workspaces, generates every supported
 * scaffold into one clean monorepo, installs it, and exercises each applicable
 * check, lint, test, and production build command.
 *
 * @param {CheckScaffoldsOptions} [options] - Options.
 *
 * @returns {Promise<void>}
 *
 * @since 0.0.0
 */
export async function checkScaffolds(options = {}) {
  const runner = options['runner'] ?? createCommandRunner();
  const ensureEngine = options['ensureDockerEngine'] ?? ensureDockerEngine;
  const stopEngine = options['stopDockerEngine'] ?? stopDockerEngine;
  const createTemporaryDirectory = options['createTemporaryDirectory'] ?? createScaffoldTemporaryDirectory;
  const removeTemporaryDirectory = options['removeTemporaryDirectory'] ?? removeScaffoldTemporaryDirectory;

  disableGradleDaemon();

  const repositoryDirectory = options['repositoryDirectory'] ?? process.cwd();
  const concurrency = scaffoldConcurrency(process.platform, availableParallelism());
  const temporaryDirectory = createTemporaryDirectory();
  const projectDirectory = join(temporaryDirectory, 'project');
  const baseProjectDirectory = join(temporaryDirectory, 'base-project');
  const novaCliPath = join(repositoryDirectory, 'packages', 'nova', 'bin', 'nova.mjs');
  const configPath = join(projectDirectory, 'nova.config.json');
  let dockerEngine = /** @type {import('./lib/docker-engine.mjs').LibDockerEngineState | undefined} */ (undefined);
  let primaryError = undefined;
  const teardown = registerScaffoldTeardown({
    removeTemporaryDirectory: () => {
      removeTemporaryDirectory(temporaryDirectory);

      return;
    },
    stopOwnedDockerEngine: () => {
      if (dockerEngine !== undefined) {
        stopEngine(dockerEngine['startedEngine']);
      }

      return;
    },
  });

  try {
    dockerEngine = ensureEngine();

    const dockerAvailable = dockerEngine['available'];

    runner.run(process.execPath, [
      './scripts/nova-run-workspaces.mjs',
      'build',
      '--workspace',
      '@cbnventures/nova',
      '--workspace',
      '@cbnventures/docusaurus-preset-nova',
    ], repositoryDirectory);

    runNpm(runner, [
      'pack',
      '--loglevel=error',
      '--workspace',
      '@cbnventures/nova',
      '--workspace',
      '@cbnventures/docusaurus-preset-nova',
      '--pack-destination',
      temporaryDirectory,
    ], repositoryDirectory);

    const novaTarballPath = findTarball(temporaryDirectory, 'cbnventures-nova-');
    const docusaurusPresetTarballPath = findTarball(temporaryDirectory, 'cbnventures-docusaurus-preset-nova-');

    // Prove that starter base is optional while making the resulting project
    // the one fully installed, checked, and built by this smoke matrix.
    runner.run(process.execPath, [
      novaCliPath,
      ...starterScaffoldArguments,
    ], temporaryDirectory);

    verifyWorkspaceRegistrations(projectDirectory, starterWorkspaces);

    expectCommandFailure(runner, process.execPath, [
      novaCliPath,
      ...rejectedAstroScaffold['args'],
    ], projectDirectory, rejectedAstroScaffold['expectedMessage']);

    verifyRejectedScaffoldOutput(projectDirectory);

    for (const scaffoldArguments of appScaffoldArguments) {
      runner.run(process.execPath, [
        novaCliPath,
        ...scaffoldArguments,
      ], projectDirectory);
    }

    setRepositoryUrl(configPath, smokeRepositoryUrl);

    for (const scaffoldArguments of toolScaffoldArguments) {
      runner.run(process.execPath, [
        novaCliPath,
        ...scaffoldArguments,
      ], projectDirectory);
    }

    const originalUrls = applyPfsenseConfig(configPath);

    runner.run(process.execPath, [
      novaCliPath,
      ...pfsenseScaffoldArguments,
    ], projectDirectory);

    restoreUrls(configPath, originalUrls);

    verifyWorkspaceRegistrations(projectDirectory, matrixWorkspaces);

    const appleReleaseEntryPath = writeAppleReleaseEntry(projectDirectory);

    runner.run(process.execPath, [
      novaCliPath,
      ...changelogReleaseArguments,
    ], projectDirectory);

    verifyAppleRelease(projectDirectory, appleReleaseEntryPath);

    for (const workspaceSample of workspaceSampleVariables) {
      verifyWorkspaceEnvironmentVariables(projectDirectory, workspaceSample['workspacePath'], workspaceSample['variables']);
    }

    const dockerignorePath = writeStaleDockerignore(projectDirectory);

    runner.run(process.execPath, [
      novaCliPath,
      ...ignoreFilesArguments,
    ], projectDirectory);

    verifyRegeneratedDockerignore(dockerignorePath);

    verifyDockerfileBanners([join(projectDirectory, 'Dockerfile')]);

    verifyLaunchSequenceCopy(launchpadPaths.map((launchpadPath) => join(projectDirectory, ...launchpadPath)));

    verifyActionManifest(projectDirectory);

    verifyPfsenseWorkflowRegistration(projectDirectory);

    verifyPfsensePackage(projectDirectory);

    // The smoke matrix should report every generated workspace failure in one
    // pass. This changes only the temporary fixture's Nova failure strategy.
    for (const overrideArguments of packageOverrideCommands(novaTarballPath, docusaurusPresetTarballPath, concurrency)) {
      runNpm(runner, overrideArguments, projectDirectory);
    }

    runNpm(runner, [
      'install',
      '--no-audit',
      '--no-fund',
    ], projectDirectory);

    verifyInstallScriptDecisions(runner, projectDirectory);

    const installedNovaCliPath = join(projectDirectory, 'node_modules', '@cbnventures', 'nova', 'bin', 'nova.mjs');

    // Exercise the explicit starter through the packed, installed CLI. Its
    // shared root template is already covered by the fully checked project, so
    // a second dependency tree and duplicate check/build pass add no coverage.
    runner.run(process.execPath, [
      installedNovaCliPath,
      ...baseStarterArguments,
    ], temporaryDirectory);

    verifyWorkspaceRegistrations(baseProjectDirectory, baseStarterWorkspaces);

    verifyCloudflareWorkerRuntime(runner, projectDirectory);

    for (const bundlerLoad of bundlerLoads) {
      verifyBundlerLoad(projectDirectory, bundlerLoad['workspacePath'], bundlerLoad['toolName']);
    }

    verifyInstalledNovaHelp(runner, projectDirectory, repositoryDirectory);

    verifyInstalledThemeNovaHelp(runner, projectDirectory, repositoryDirectory);

    runNpm(runner, [
      'run',
      'check',
    ], projectDirectory);

    if (dockerAvailable === true) {
      runNpm(runner, buildArguments(dockerBuildExclusions), projectDirectory);

      // The installed smoke fixture points Nova dependencies at tarballs kept
      // outside the generated project, so its assembly workspace cannot install
      // them from inside a Docker build context. Lint the complete multi-workspace
      // Dockerfile here; the isolated runtime check below performs the full image
      // build without those test-only external file dependencies.
      runner.run('docker', [
        'build',
        '--check',
        '.',
      ], projectDirectory);

      await verifyContainerArtifactHandoff(runner, temporaryDirectory);

      await verifyGeneratedDockerRuntime(runner, novaCliPath, temporaryDirectory);
    } else {
      process.stdout.write('Docker is not installed; building every generated workspace except those with Docker packaging.\n');

      runNpm(runner, buildArguments(dockerlessBuildExclusions), projectDirectory);
    }

    await verifyVercelFunctionRuntime(projectDirectory);

    verifyCloudflareCliRuntime(runner, projectDirectory, 'cloudflare-tool');
    verifyNodeCliRuntime(runner, projectDirectory, 'vercel-tool', 'scaffold-smoke-tool-vercel-tool');
    verifyHomebridgeUtilityRuntime(runner, projectDirectory);
    verifyGithubActionRuntime(runner, projectDirectory);
  } catch (error) {
    primaryError = error;

    throw error;
  } finally {
    teardown.dispose();

    const cleanupErrors = teardown.runCleanupOnce();

    if (cleanupErrors.length > 0) {
      if (primaryError === undefined) {
        throw cleanupErrors[0];
      }

      for (const cleanupError of cleanupErrors) {
        const cleanupMessage = (cleanupError instanceof Error) ? cleanupError.message : String(cleanupError);

        process.stderr.write(`Scaffold cleanup also failed without replacing the primary error: ${cleanupMessage}\n`);
      }
    }
  }

  process.stdout.write('All generated scaffold consumers passed.\n');

  return;
}

if (isMainModule(import.meta.url) === true) {
  await checkScaffolds();
}
