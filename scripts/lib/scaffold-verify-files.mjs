import {
  existsSync,
  readFileSync,
} from 'node:fs';
import { join } from 'node:path';

import { PATTERN_APPLE_SCAFFOLD_SMOKE_CHANGELOG_RELEASE_HEADING } from './regex.mjs';
import {
  dockerignoreCategories,
  dockerignorePatterns,
  launchSequenceCopy,
  pfsensePackageExpectations,
  pfsensePackageRoot,
  rejectedAstroScaffold,
  workspaceEnvironmentBaseline,
} from './scaffold-plan.mjs';

/**
 * Lib - Scaffold Verify Files - Verify Workspace Registrations.
 *
 * Confirms that public scaffold commands preserve every workspace and use one
 * canonical identity in both nova.config.json and each workspace package.json.
 *
 * @param {string}                 projectDirectory   - Project directory.
 * @param {Record<string, string | {name: string, policy: string, role: string}>} expectedWorkspaces - Expected workspaces.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyWorkspaceRegistrations(projectDirectory, expectedWorkspaces) {
  const config = JSON.parse(readFileSync(join(projectDirectory, 'nova.config.json'), 'utf-8'));
  const configWorkspaces = config['workspaces'];
  const configEnvironment = config['environment'];

  if (typeof configEnvironment !== 'object' || configEnvironment === null) {
    throw new Error('The generated nova.config.json should register environment namespaces.');
  }

  const configEnvironmentWorkspaces = configEnvironment['workspaces'];

  if (typeof configEnvironmentWorkspaces !== 'object' || configEnvironmentWorkspaces === null) {
    throw new Error('The generated nova.config.json should register workspace environment namespaces.');
  }

  for (const expectedWorkspaceEntry of Object.entries(expectedWorkspaces)) {
    const workspacePath = expectedWorkspaceEntry[0];
    const expectedWorkspace = expectedWorkspaceEntry[1];
    const expectedName = (typeof expectedWorkspace === 'string') ? expectedWorkspace : expectedWorkspace['name'];
    const registeredWorkspace = configWorkspaces[workspacePath];

    if (registeredWorkspace === undefined || registeredWorkspace['name'] !== expectedName) {
      throw new Error(`Workspace "${workspacePath}" should be registered as "${expectedName}".`);
    }

    if (
      typeof expectedWorkspace !== 'string'
      && (
        registeredWorkspace['policy'] !== expectedWorkspace['policy']
        || registeredWorkspace['role'] !== expectedWorkspace['role']
      )
    ) {
      throw new Error(`Workspace "${workspacePath}" should use role "${expectedWorkspace['role']}" and policy "${expectedWorkspace['policy']}".`);
    }

    if (workspacePath !== './') {
      const packageDirectory = (workspacePath.startsWith('./') === true) ? workspacePath.slice(2) : workspacePath;
      const packageJson = JSON.parse(readFileSync(join(projectDirectory, packageDirectory, 'package.json'), 'utf-8'));

      if (packageJson['name'] !== expectedName) {
        throw new Error(`Workspace "${workspacePath}" package.json should be named "${expectedName}".`);
      }
    }

    verifyWorkspaceEnvironment(projectDirectory, workspacePath, configEnvironmentWorkspaces);
  }

  return;
}

/**
 * Lib - Scaffold Verify Files - Verify Workspace Environment.
 *
 * Confirms one generated workspace has a distinct environment namespace and
 * both Nova-managed dotenv files with the shared runtime and logging defaults.
 *
 * @param {string}                            projectDirectory      - Project directory.
 * @param {string}                            workspacePath         - Workspace path.
 * @param {Record<string, {prefix: string}>} environmentWorkspaces - Environment workspaces.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyWorkspaceEnvironment(projectDirectory, workspacePath, environmentWorkspaces) {
  const registeredEnvironmentWorkspace = environmentWorkspaces[workspacePath];

  if (
    registeredEnvironmentWorkspace === undefined
    || typeof registeredEnvironmentWorkspace['prefix'] !== 'string'
    || registeredEnvironmentWorkspace['prefix'] === ''
  ) {
    throw new Error(`Workspace "${workspacePath}" should have a non-empty environment prefix.`);
  }

  let packageDirectory = '';

  if (workspacePath !== './') {
    packageDirectory = (workspacePath.startsWith('./') === true) ? workspacePath.slice(2) : workspacePath;
  }

  const workspaceDirectory = join(projectDirectory, packageDirectory);

  for (const fileName of [
    '.env',
    '.env.sample',
  ]) {
    const filePath = join(workspaceDirectory, fileName);

    if (existsSync(filePath) === false) {
      throw new Error(`Workspace "${workspacePath}" should include "${fileName}".`);
    }

    const lines = readFileSync(filePath, 'utf-8').split('\n');

    for (const expectedLine of workspaceEnvironmentBaseline) {
      if (lines.includes(expectedLine) === false) {
        throw new Error(`Workspace "${workspacePath}" ${fileName} should include "${expectedLine}".`);
      }
    }
  }

  return;
}

/**
 * Lib - Scaffold Verify Files - Verify Workspace Environment Variables.
 *
 * Confirms scaffold-specific variables remain blank locally while their safe
 * defaults are documented in the generated sample file.
 *
 * @param {string}                 projectDirectory        - Project directory.
 * @param {string}                 workspacePath           - Workspace path.
 * @param {Record<string, string>} expectedSampleVariables - Expected sample variables.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyWorkspaceEnvironmentVariables(projectDirectory, workspacePath, expectedSampleVariables) {
  const packageDirectory = (workspacePath.startsWith('./') === true) ? workspacePath.slice(2) : workspacePath;
  const workspaceDirectory = join(projectDirectory, packageDirectory);
  const envLines = readFileSync(join(workspaceDirectory, '.env'), 'utf-8').split('\n');
  const sampleLines = readFileSync(join(workspaceDirectory, '.env.sample'), 'utf-8').split('\n');

  for (const expectedVariableEntry of Object.entries(expectedSampleVariables)) {
    const variableName = expectedVariableEntry[0];
    const sampleValue = expectedVariableEntry[1];

    if (envLines.includes(`${variableName}=""`) === false) {
      throw new Error(`Workspace "${workspacePath}" .env should include a blank "${variableName}" value.`);
    }

    if (sampleLines.includes(`${variableName}="${sampleValue}"`) === false) {
      throw new Error(`Workspace "${workspacePath}" .env.sample should include "${variableName}=\"${sampleValue}\"".`);
    }
  }

  return;
}

/**
 * Lib - Scaffold Verify Files - Verify Dockerfile Banners.
 *
 * Confirms that generated Dockerfile comment frames align with their title
 * lines across every Docker profile exercised by the scaffold matrix.
 *
 * @param {string[]} dockerfilePaths - Dockerfile paths.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyDockerfileBanners(dockerfilePaths) {
  for (const dockerfilePath of dockerfilePaths) {
    const dockerfileLines = readFileSync(dockerfilePath, 'utf-8').split('\n');

    for (const dockerfileLineEntry of dockerfileLines.entries()) {
      const lineIndex = dockerfileLineEntry[0];
      const dockerfileLine = dockerfileLineEntry[1];

      if (dockerfileLine.startsWith('#### ') === false || dockerfileLine.endsWith(' ####') === false) {
        continue;
      }

      const precedingBorder = dockerfileLines[lineIndex - 1];
      const followingBorder = dockerfileLines[lineIndex + 1];
      const hasAlignedBorders = precedingBorder !== undefined
        && followingBorder !== undefined
        && precedingBorder.replaceAll('#', '') === ''
        && followingBorder.replaceAll('#', '') === ''
        && precedingBorder.length === dockerfileLine.length
        && followingBorder.length === dockerfileLine.length;

      if (hasAlignedBorders === false) {
        throw new Error(`Dockerfile banner at "${dockerfilePath}:${String(lineIndex + 1)}" is not aligned.`);
      }
    }
  }

  return;
}

/**
 * Lib - Scaffold Verify Files - Verify Launch Sequence Copy.
 *
 * Confirms every generated launchpad presents one shared three-step sequence so
 * platform-specific starter implementations cannot drift into separate copy.
 *
 * @param {string[]} launchpadPaths - Launchpad paths.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyLaunchSequenceCopy(launchpadPaths) {
  for (const launchpadPath of launchpadPaths) {
    const launchpad = readFileSync(launchpadPath, 'utf-8');

    for (const expectedLine of launchSequenceCopy) {
      if (launchpad.includes(expectedLine) === false) {
        throw new Error(`Generated launchpad "${launchpadPath}" does not use the shared launch-sequence copy: "${expectedLine}".`);
      }
    }
  }

  return;
}

/**
 * Lib - Scaffold Verify Files - Verify Rejected Scaffold Output.
 *
 * Confirms the rejected Astro option combination left no partial workspace
 * behind in the smoke project.
 *
 * @param {string} projectDirectory - Project directory.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyRejectedScaffoldOutput(projectDirectory) {
  if (existsSync(join(projectDirectory, ...rejectedAstroScaffold['outputPath'])) === true) {
    throw new Error('The rejected Astro option combination should not write a workspace.');
  }

  return;
}

/**
 * Lib - Scaffold Verify Files - Verify Apple Release.
 *
 * Confirms the changelog release bumped the generated Apple app to package and
 * marketing version 0.0.2 with build 2, and consumed the pending entry.
 *
 * @param {string} projectDirectory - Project directory.
 * @param {string} entryPath        - Entry path.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyAppleRelease(projectDirectory, entryPath) {
  const applePackageJson = JSON.parse(readFileSync(join(projectDirectory, 'apps', 'apple', 'package.json'), 'utf-8'));
  const appleProjectYml = readFileSync(join(projectDirectory, 'apps', 'apple', 'project.yml'), 'utf-8');
  const appleChangelog = readFileSync(join(projectDirectory, 'apps', 'apple', 'CHANGELOG.md'), 'utf-8');

  if (
    applePackageJson['version'] !== '0.0.2'
    || appleProjectYml.includes('MARKETING_VERSION: "0.0.2"') === false
    || appleProjectYml.includes('CURRENT_PROJECT_VERSION: "2"') === false
    || new RegExp(PATTERN_APPLE_SCAFFOLD_SMOKE_CHANGELOG_RELEASE_HEADING.source, 'mu').test(appleChangelog) === false
    || existsSync(entryPath) === true
  ) {
    throw new Error('The generated Apple scaffold should release package version 0.0.2 with marketing version 0.0.2 and build 2.');
  }

  return;
}

/**
 * Lib - Scaffold Verify Files - Verify Regenerated Dockerignore.
 *
 * Confirms the ignore-files generator restored every category and secret or
 * build-output pattern in the root .dockerignore.
 *
 * @param {string} dockerignorePath - Dockerignore path.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyRegeneratedDockerignore(dockerignorePath) {
  const regeneratedDockerignore = readFileSync(dockerignorePath, 'utf-8');

  for (const expectedCategory of dockerignoreCategories) {
    if (regeneratedDockerignore.includes(expectedCategory) === false) {
      throw new Error(`The ignore-files generator should restore ${expectedCategory} in the root .dockerignore.`);
    }
  }

  for (const expectedPattern of dockerignorePatterns) {
    if (regeneratedDockerignore.includes(expectedPattern) === false) {
      throw new Error(`The ignore-files generator should restore ${expectedPattern} in the root .dockerignore.`);
    }
  }

  return;
}

/**
 * Lib - Scaffold Verify Files - Verify Action Manifest.
 *
 * Confirms the generated root action.yml points at the build output of the
 * selected GitHub Action package path.
 *
 * @param {string} projectDirectory - Project directory.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyActionManifest(projectDirectory) {
  const actionManifest = readFileSync(join(projectDirectory, 'action.yml'), 'utf-8');

  if (actionManifest.includes('main: "./tools/scaffold-action/build/index.js"') === false) {
    throw new Error('The generated action.yml should point at the selected package output path.');
  }

  return;
}

/**
 * Lib - Scaffold Verify Files - Verify Pfsense Workflow Registration.
 *
 * Confirms the pfSense scaffold joined the release-triggered publish-project
 * workflow instead of writing a standalone release workflow.
 *
 * @param {string} projectDirectory - Project directory.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyPfsenseWorkflowRegistration(projectDirectory) {
  const registeredPfSenseConfig = /** @type {{ workflows?: Array<{ deploy?: Array<{ path?: string, to?: string }>, name?: string, template?: string, triggers?: string[] }> }} */ (JSON.parse(readFileSync(join(projectDirectory, 'nova.config.json'), 'utf-8')));
  const registeredPfSenseWorkflows = registeredPfSenseConfig['workflows'];
  const registeredPublishWorkflow = (registeredPfSenseWorkflows === undefined) ? undefined : registeredPfSenseWorkflows.find((workflow) => workflow['template'] === 'publish' && workflow['name'] === 'project');
  const registeredPublishTriggers = (registeredPublishWorkflow === undefined) ? undefined : registeredPublishWorkflow['triggers'];
  const registeredPublishTargets = (registeredPublishWorkflow === undefined) ? undefined : registeredPublishWorkflow['deploy'];

  if (
    registeredPublishWorkflow === undefined
    || registeredPublishTriggers === undefined
    || registeredPublishTriggers.includes('release') === false
    || registeredPublishTargets === undefined
    || registeredPublishTargets.some((target) => target['to'] === 'pfsense' && target['path'] === './packages/my-package') === false
  ) {
    throw new Error('The pfSense scaffold should register its package in the publish-project workflow.');
  }

  if (existsSync(join(projectDirectory, '.github', 'workflows', 'pfsense-my-package.yml')) === true) {
    throw new Error('The pfSense scaffold should not create a standalone release workflow.');
  }

  return;
}

/**
 * Lib - Scaffold Verify Files - Verify Pfsense Package.
 *
 * Reads every expected pfSense file, then requires each one to match its plan
 * entry, so missing files fail before any content check.
 *
 * @param {string} projectDirectory - Project directory.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyPfsensePackage(projectDirectory) {
  const packageDirectory = join(projectDirectory, ...pfsensePackageRoot);
  const packageFiles = pfsensePackageExpectations.map((expectation) => {
    return {
      content: readFileSync(join(packageDirectory, ...expectation['path']), 'utf-8'),
      expectation,
    };
  });
  const aligned = packageFiles.every((packageFile) => {
    const content = packageFile['content'];
    const expectation = packageFile['expectation'];
    const expectedStart = expectation['startsWith'];

    if (expectation['includes'].some((text) => content.includes(text) === false) === true) {
      return false;
    }

    if (expectation['excludes'].some((text) => content.includes(text) === true) === true) {
      return false;
    }

    if (expectedStart !== undefined && content.startsWith(expectedStart) === false) {
      return false;
    }

    return expectation['placeholderFree'] === false || content.includes('[__') === false;
  });

  if (aligned === false) {
    throw new Error('The generated pfSense package should keep its identity, maintainer, About metadata, release signing trust list, and any-FreeBSD vital packaging aligned with nova.config.json.');
  }

  return;
}
