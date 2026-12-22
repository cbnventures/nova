import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import {
  join,
  sep,
} from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

/**
 * Lib - Container Artifact Handoff - Verify Container Artifact Handoff.
 *
 * Builds immutable single- and multi-platform OCI layouts, then publishes each
 * layout twice through ORAS to two coordinates in one isolated local registry.
 *
 * @param {import('./scaffold-commands.mjs').LibScaffoldCommandsRunner} runner                         - Runner.
 * @param {string}                                                      temporaryDirectory             - Temporary directory.
 * @param {object}                                                      [options]                      - Options.
 * @param {number}                                                      [options.registryAttempts]     - Registry attempts.
 * @param {number}                                                      [options.registryPollInterval] - Registry poll interval.
 * @param {string}                                                      [options.resourceSuffix]       - Resource suffix.
 *
 * @returns {Promise<void>}
 *
 * @since 0.0.0
 */
export async function verifyContainerArtifactHandoff(runner, temporaryDirectory, options = {}) {
  const registryAttempts = options['registryAttempts'] ?? 60;
  const registryPollInterval = options['registryPollInterval'] ?? 250;
  const handoffDirectory = join(temporaryDirectory, 'container-artifact-handoff');
  const contextDirectory = join(handoffDirectory, 'context');
  const dockerfilePath = join(contextDirectory, 'Dockerfile');
  const payloadPath = join(contextDirectory, 'payload.txt');
  const resourceSuffix = options['resourceSuffix'] ?? `${String(process.pid)}-${String(Date.now())}`;
  const builderName = `nova-oci-builder-${resourceSuffix}`;
  const networkName = `nova-oci-network-${resourceSuffix}`;
  const orasContainerName = `nova-oci-oras-${resourceSuffix}`;
  const registryName = `nova-oci-registry-${resourceSuffix}`;
  const registryAddress = `${registryName}:5000`;
  const registryImage = 'registry:2.8.3';
  const orasImage = 'ghcr.io/oras-project/oras:v1.3.3';

  mkdirSync(contextDirectory, { recursive: true });
  writeFileSync(dockerfilePath, [
    'FROM scratch',
    '',
    'COPY payload.txt /payload.txt',
    '',
  ].join('\n'), 'utf-8');
  writeFileSync(payloadPath, 'Nova OCI handoff fixture.\n', 'utf-8');

  /**
   * Lib - Container Artifact Handoff - Verify Container Artifact Handoff - Run Oras.
   *
   * Runs the pinned ORAS client inside the isolated registry network. An
   * optional Docker-managed copy exposes the producer handoff without relying
   * on the daemon sharing the host's temporary-directory path.
   *
   * @param {string[]}           args              - Args.
   * @param {string | undefined} [exportDirectory] - Export directory.
   *
   * @returns {string}
   *
   * @since 0.0.0
   */
  const runOras = (args, exportDirectory = undefined) => {
    const dockerArguments = [
      'run',
      '--rm',
      '--name',
      orasContainerName,
      '--network',
      networkName,
    ];

    if (exportDirectory === undefined) {
      dockerArguments.push(
        orasImage,
        ...args,
      );

      return runner.read('docker', dockerArguments, handoffDirectory).trim();
    }

    runner.run('docker', [
      'create',
      '--name',
      orasContainerName,
      '--network',
      networkName,
      orasImage,
      ...args,
    ], handoffDirectory);

    try {
      runner.run('docker', [
        'cp',
        `${exportDirectory}${sep}.`,
        `${orasContainerName}:/workspace`,
      ], handoffDirectory);

      return runner.read('docker', [
        'start',
        '--attach',
        orasContainerName,
      ], handoffDirectory).trim();
    } finally {
      runner.discard('docker', [
        'container',
        'rm',
        '--force',
        orasContainerName,
      ]);
    }
  };

  /**
   * Lib - Container Artifact Handoff - Verify Container Artifact Handoff - Verify Resolved Tags.
   *
   * Resolves every registry tag and requires all coordinates to retain the
   * producer digest before and after an idempotent publication retry.
   *
   * @param {string}   repositoryCoordinate - Repository coordinate.
   * @param {string}   expectedDigest       - Expected digest.
   * @param {string[]} tags                 - Tags.
   *
   * @returns {void}
   *
   * @since 0.0.0
   */
  const verifyResolvedTags = (repositoryCoordinate, expectedDigest, tags) => {
    for (const tag of tags) {
      const publishedDigest = runOras([
        'resolve',
        '--plain-http',
        `${repositoryCoordinate}:${tag}`,
      ]);

      if (publishedDigest !== expectedDigest) {
        throw new Error(`Published digest mismatch for "${repositoryCoordinate}:${tag}": got ${publishedDigest}, expected ${expectedDigest}.`);
      }
    }

    return;
  };

  /**
   * Lib - Container Artifact Handoff - Verify Container Artifact Handoff - Verify Published Index.
   *
   * Reads the copied multi-platform index by producer digest and proves both
   * expected child platforms and their recursively copied manifests exist.
   *
   * @param {string}   repositoryCoordinate - Repository coordinate.
   * @param {string}   expectedDigest       - Expected digest.
   * @param {string[]} expectedPlatforms    - Expected platforms.
   *
   * @returns {void}
   *
   * @since 0.0.0
   */
  const verifyPublishedIndex = (repositoryCoordinate, expectedDigest, expectedPlatforms) => {
    const indexRaw = runOras([
      'manifest',
      'fetch',
      '--plain-http',
      `${repositoryCoordinate}@${expectedDigest}`,
    ]);
    const index = JSON.parse(indexRaw);
    const indexMediaType = index['mediaType'];
    const manifestDescriptors = index['manifests'];

    if (
      indexMediaType !== 'application/vnd.oci.image.index.v1+json'
      || Array.isArray(manifestDescriptors) === false
    ) {
      throw new Error(`Published digest "${expectedDigest}" should identify a multi-platform OCI image index.`);
    }

    const publishedPlatforms = new Set();
    const childDigests = [];

    for (const manifestDescriptor of manifestDescriptors) {
      if (typeof manifestDescriptor !== 'object' || manifestDescriptor === null) {
        throw new TypeError('The published OCI index should contain object descriptors.');
      }

      const manifestDescriptorDigest = manifestDescriptor['digest'];
      const manifestDescriptorPlatform = manifestDescriptor['platform'];

      if (
        typeof manifestDescriptorDigest !== 'string'
        || typeof manifestDescriptorPlatform !== 'object'
        || manifestDescriptorPlatform === null
      ) {
        throw new TypeError('The published OCI index should contain digest-addressed platform descriptors.');
      }

      const manifestDescriptorOperatingSystem = manifestDescriptorPlatform['os'];
      const manifestDescriptorArchitecture = manifestDescriptorPlatform['architecture'];

      if (
        typeof manifestDescriptorOperatingSystem !== 'string'
        || typeof manifestDescriptorArchitecture !== 'string'
      ) {
        throw new TypeError('The published OCI index platform descriptors should identify an operating system and architecture.');
      }

      publishedPlatforms.add(`${manifestDescriptorOperatingSystem}/${manifestDescriptorArchitecture}`);

      childDigests.push(manifestDescriptorDigest);
    }

    for (const expectedPlatform of expectedPlatforms) {
      if (publishedPlatforms.has(expectedPlatform) === false) {
        throw new Error(`Published OCI index "${expectedDigest}" is missing platform "${expectedPlatform}".`);
      }
    }

    for (const childDigest of childDigests) {
      const childManifestRaw = runOras([
        'manifest',
        'fetch',
        '--plain-http',
        `${repositoryCoordinate}@${childDigest}`,
      ]);
      const childManifest = JSON.parse(childManifestRaw);

      if (childManifest['mediaType'] !== 'application/vnd.oci.image.manifest.v1+json') {
        throw new Error(`Published child digest "${childDigest}" should identify an OCI image manifest.`);
      }
    }

    return;
  };

  /**
   * Lib - Container Artifact Handoff - Verify Container Artifact Handoff - Publish Layout.
   *
   * Copies one read-only producer layout into a registry coordinate, applies
   * digest-based tags, and repeats the same publication to prove retry safety.
   *
   * @param {string}   exportDirectory      - Export directory.
   * @param {string}   repositoryCoordinate - Repository coordinate.
   * @param {string}   expectedDigest       - Expected digest.
   * @param {string[]} [expectedPlatforms]  - Expected platforms.
   *
   * @returns {void}
   *
   * @since 0.0.0
   */
  const publishLayout = (exportDirectory, repositoryCoordinate, expectedDigest, expectedPlatforms = []) => {
    const sourceReference = `/workspace/layout@${expectedDigest}`;
    const shaTag = 'sha-fixture';
    const additionalTags = [
      'release-fixture',
      'channel-fixture',
      'latest',
    ];
    const publishedTags = [
      shaTag,
      ...additionalTags,
    ];

    runOras([
      'cp',
      '--from-oci-layout',
      '--to-plain-http',
      sourceReference,
      `${repositoryCoordinate}:${shaTag}`,
    ], exportDirectory);

    runOras([
      'tag',
      '--plain-http',
      `${repositoryCoordinate}@${expectedDigest}`,
      ...additionalTags,
    ]);

    verifyResolvedTags(repositoryCoordinate, expectedDigest, publishedTags);

    runOras([
      'cp',
      '--from-oci-layout',
      '--to-plain-http',
      sourceReference,
      `${repositoryCoordinate}:${shaTag}`,
    ], exportDirectory);

    runOras([
      'tag',
      '--plain-http',
      `${repositoryCoordinate}@${expectedDigest}`,
      ...additionalTags,
    ]);

    verifyResolvedTags(repositoryCoordinate, expectedDigest, publishedTags);

    if (expectedPlatforms.length > 0) {
      verifyPublishedIndex(repositoryCoordinate, expectedDigest, expectedPlatforms);
    }

    return;
  };

  /**
   * Lib - Container Artifact Handoff - Verify Container Artifact Handoff - Verify Container Export.
   *
   * Exports one platform selection through the dedicated Buildx builder and
   * proves its recorded metadata digest addresses the resulting OCI layout.
   *
   * @param {string}   label             - Label.
   * @param {string[]} platforms         - Platforms.
   * @param {string[]} expectedPlatforms - Expected platforms.
   *
   * @returns {void}
   *
   * @since 0.0.0
   */
  const verifyContainerExport = (label, platforms, expectedPlatforms) => {
    const exportDirectory = join(handoffDirectory, label);
    const layoutDirectory = join(exportDirectory, 'layout');
    const digestPath = join(exportDirectory, 'container-image.digest');
    const metadataPath = join(exportDirectory, 'metadata.json');
    const relativeLayoutDirectory = `./${label}/layout`;
    const relativeMetadataPath = `./${label}/metadata.json`;

    mkdirSync(exportDirectory, { recursive: true });

    runner.run('docker', [
      'buildx',
      'build',
      '--builder',
      builderName,
      '--file',
      './context/Dockerfile',
      '--metadata-file',
      relativeMetadataPath,
      '--output',
      `type=oci,dest=${relativeLayoutDirectory},tar=false`,
      '--platform',
      platforms.join(','),
      '--progress',
      'plain',
      '--provenance=false',
      '--tag',
      'nova.local/container:nova-oci',
      './context',
    ], handoffDirectory);

    const metadata = JSON.parse(readFileSync(metadataPath, 'utf-8'));
    const metadataDigest = metadata['containerimage.digest'];

    if (
      typeof metadataDigest !== 'string'
      || metadataDigest.startsWith('sha256:') === false
      || metadataDigest.length !== 71
    ) {
      throw new Error('Buildx metadata should contain a sha256 container image digest.');
    }

    const digestHex = metadataDigest.slice('sha256:'.length);
    const digestBlobPath = join(layoutDirectory, 'blobs', 'sha256', digestHex);
    const layoutIndexPath = join(layoutDirectory, 'index.json');
    const layoutMetadataPath = join(layoutDirectory, 'oci-layout');

    if (
      existsSync(digestBlobPath) === false
      || existsSync(layoutIndexPath) === false
      || existsSync(layoutMetadataPath) === false
    ) {
      throw new Error(`Buildx metadata digest "${metadataDigest}" should address the exported OCI layout.`);
    }

    writeFileSync(digestPath, metadataDigest, 'utf-8');

    const recordedDigest = readFileSync(digestPath, 'utf-8').trim();
    const repositoryCoordinates = [
      `${registryAddress}/docker-hub-${label}/appliance`,
      `${registryAddress}/ghcr-${label}/appliance`,
    ];

    for (const repositoryCoordinate of repositoryCoordinates) {
      publishLayout(exportDirectory, repositoryCoordinate, recordedDigest, expectedPlatforms);
    }

    return;
  };

  /**
   * Lib - Container Artifact Handoff - Verify Container Artifact Handoff - Wait For Registry.
   *
   * Polls the local registry through the pinned ORAS container until the empty
   * catalog endpoint responds, with a bounded failure diagnostic for startup.
   *
   * @param {number} attemptsRemaining - Attempts remaining.
   *
   * @returns {Promise<void>}
   *
   * @since 0.0.0
   */
  const waitForRegistry = async (attemptsRemaining) => {
    const result = runner.attempt('docker', [
      'run',
      '--rm',
      '--name',
      orasContainerName,
      '--network',
      networkName,
      orasImage,
      'repo',
      'ls',
      '--plain-http',
      registryAddress,
    ], handoffDirectory);

    if (result.error !== undefined) {
      throw result.error;
    }

    if (result.status === 0) {
      return;
    }

    if (attemptsRemaining <= 1) {
      throw new Error([
        `The disposable OCI registry at "${registryAddress}" did not become ready.`,
        result.stdout,
        result.stderr,
      ].filter((line) => line !== '').join('\n'));
    }

    await wait(registryPollInterval);

    return waitForRegistry(attemptsRemaining - 1);
  };

  try {
    runner.run('docker', [
      'buildx',
      'create',
      '--driver',
      'docker-container',
      '--name',
      builderName,
    ], handoffDirectory);

    runner.run('docker', [
      'buildx',
      'inspect',
      '--bootstrap',
      builderName,
    ], handoffDirectory);

    runner.run('docker', [
      'network',
      'create',
      '--internal',
      networkName,
    ], handoffDirectory);

    runner.run('docker', [
      'run',
      '--detach',
      '--name',
      registryName,
      '--network',
      networkName,
      registryImage,
    ], handoffDirectory);

    await waitForRegistry(registryAttempts);

    verifyContainerExport('single-platform', ['linux/amd64'], []);

    verifyContainerExport('multi-platform', [
      'linux/amd64',
      'linux/arm64',
    ], [
      'linux/amd64',
      'linux/arm64',
    ]);
  } finally {
    runner.discard('docker', [
      'container',
      'rm',
      '--force',
      orasContainerName,
    ]);

    runner.discard('docker', [
      'container',
      'rm',
      '--force',
      registryName,
    ]);

    runner.discard('docker', [
      'network',
      'rm',
      networkName,
    ]);

    runner.discard('docker', [
      'buildx',
      'rm',
      '--force',
      builderName,
    ]);
  }

  process.stdout.write('Container OCI artifact handoff passed.\n');

  return;
}
