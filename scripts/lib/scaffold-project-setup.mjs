import {
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';

import {
  appleReleaseEntry,
  pfsenseConfigOverrides,
  staleDockerignoreContents,
} from './scaffold-plan.mjs';

/**
 * Lib - Scaffold Project Setup - Read Config.
 *
 * Parses a generated nova.config.json so setup steps can adjust project
 * metadata between scaffold commands.
 *
 * @param {string} configPath - Config path.
 *
 * @returns {Record<string, unknown>}
 *
 * @since 0.0.0
 */
function readConfig(configPath) {
  return JSON.parse(readFileSync(configPath, 'utf-8'));
}

/**
 * Lib - Scaffold Project Setup - Write Config.
 *
 * Writes nova.config.json back with two-space indentation and a trailing
 * newline, matching the generator's own output.
 *
 * @param {string}                  configPath - Config path.
 * @param {Record<string, unknown>} config     - Config.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
function writeConfig(configPath, config) {
  writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`, 'utf-8');

  return;
}

/**
 * Lib - Scaffold Project Setup - Disable Gradle Daemon.
 *
 * Appends the Gradle no-daemon JVM option to GRADLE_OPTS for this smoke
 * process so Android scaffold checks do not leave a background daemon behind.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function disableGradleDaemon() {
  const gradleNoDaemonOption = '-Dorg.gradle.daemon=false';
  const existingGradleOpts = (typeof process.env['GRADLE_OPTS'] === 'string') ? process.env['GRADLE_OPTS'].trim() : '';

  if (existingGradleOpts === '') {
    Reflect.set(process.env, 'GRADLE_OPTS', gradleNoDaemonOption);

    return;
  }

  if (existingGradleOpts.split(' ').includes(gradleNoDaemonOption) === false) {
    Reflect.set(process.env, 'GRADLE_OPTS', `${existingGradleOpts} ${gradleNoDaemonOption}`);
  }

  return;
}

/**
 * Lib - Scaffold Project Setup - Set Repository URL.
 *
 * Records the project repository URL while keeping any other configured URLs,
 * so serverless templates render real project links.
 *
 * @param {string} configPath    - Config path.
 * @param {string} repositoryUrl - Repository url.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function setRepositoryUrl(configPath, repositoryUrl) {
  const config = readConfig(configPath);
  const urls = config['urls'] ?? {};

  Reflect.set(urls, 'repository', repositoryUrl);
  Reflect.set(config, 'urls', urls);

  writeConfig(configPath, config);

  return;
}

/**
 * Lib - Scaffold Project Setup - Apply Pfsense Config.
 *
 * Writes the maintainer, description, and URLs the pfSense scaffold reads,
 * returning the previous URLs so they can be restored afterward.
 *
 * @param {string} configPath - Config path.
 *
 * @returns {unknown}
 *
 * @since 0.0.0
 */
export function applyPfsenseConfig(configPath) {
  const config = readConfig(configPath);
  const originalUrls = config['urls'];

  Reflect.set(config, 'entities', pfsenseConfigOverrides['entities']);
  Reflect.set(config, 'project', {
    ...(/** @type {Record<string, unknown>} */ (config['project'])),
    description: pfsenseConfigOverrides['description'],
  });
  Reflect.set(config, 'urls', pfsenseConfigOverrides['urls']);

  writeConfig(configPath, config);

  return originalUrls;
}

/**
 * Lib - Scaffold Project Setup - Restore URLs.
 *
 * Puts the project URLs back after the pfSense scaffold, leaving the
 * maintainer and description it needed in place.
 *
 * @param {string}  configPath - Config path.
 * @param {unknown} urls       - Urls.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function restoreUrls(configPath, urls) {
  const config = readConfig(configPath);

  Reflect.set(config, 'urls', urls);

  writeConfig(configPath, config);

  return;
}

/**
 * Lib - Scaffold Project Setup - Write Apple Release Entry.
 *
 * Adds the pending changelog entry that drives the generated Apple release
 * flow and returns its path so the release can be checked to consume it.
 *
 * @param {string} projectDirectory - Project directory.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function writeAppleReleaseEntry(projectDirectory) {
  const changelogDirectory = join(projectDirectory, '.changelog');
  const entryPath = join(changelogDirectory, appleReleaseEntry['fileName']);

  mkdirSync(changelogDirectory, { recursive: true });
  writeFileSync(entryPath, appleReleaseEntry['lines'].join('\n'), 'utf-8');

  return entryPath;
}

/**
 * Lib - Scaffold Project Setup - Write Stale Dockerignore.
 *
 * Replaces the root .dockerignore with placeholder text so the ignore-files
 * generator must restore it, and returns its path.
 *
 * @param {string} projectDirectory - Project directory.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function writeStaleDockerignore(projectDirectory) {
  const dockerignorePath = join(projectDirectory, '.dockerignore');

  writeFileSync(dockerignorePath, staleDockerignoreContents, 'utf-8');

  return dockerignorePath;
}
