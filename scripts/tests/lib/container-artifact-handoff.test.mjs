import {
  mkdtempSync,
  readFileSync,
  rmSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest';

import { verifyContainerArtifactHandoff } from '../../lib/container-artifact-handoff.mjs';
import { createFakeDocker } from './fixtures/fake-docker.mjs';

let temporaryDirectory = '';

/**
 * Tests - Lib - Container Artifact Handoff - Fast Options.
 *
 * Fixed resource names and a short registry poll so the tests are quick
 * and can predict container and network names.
 *
 * @since 0.0.0
 */
const fastOptions = {
  registryAttempts: 5,
  registryPollInterval: 1,
  resourceSuffix: 'test',
};

/**
 * Tests - Lib - Container Artifact Handoff - Nothing Left.
 *
 * The fake engine state after a run that cleaned up every builder,
 * network, and container it created.
 *
 * @since 0.0.0
 */
const nothingLeft = {
  builders: [],
  containers: [],
  images: [],
  networks: [],
};

/**
 * Tests - Lib - Container Artifact Handoff - Container Artifact Handoff.
 *
 * Runs the OCI handoff check against an in-memory Docker, Buildx, registry,
 * and ORAS, and checks the published tags and the cleanup outcome.
 *
 * @since 0.0.0
 */
describe('Container artifact handoff', () => {
  beforeEach(() => {
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'nova-container-artifact-handoff-'));

    return;
  });

  afterEach(() => {
    rmSync(temporaryDirectory, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('publishes both layouts to both registries under every tag and cleans up', async () => {
    const fake = createFakeDocker();

    await verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions);

    const tags = [...fake.registry.keys()].sort();

    expect(tags).toHaveLength(16);

    for (const label of [
      'single-platform',
      'multi-platform',
    ]) {
      for (const registryName of [
        'docker-hub',
        'ghcr',
      ]) {
        for (const tag of [
          'sha-fixture',
          'release-fixture',
          'channel-fixture',
          'latest',
        ]) {
          expect(tags).toContain(`nova-oci-registry-test:5000/${registryName}-${label}/appliance:${tag}`);
        }
      }

      const recordedDigest = readFileSync(join(temporaryDirectory, 'container-artifact-handoff', label, 'container-image.digest'), 'utf-8');

      expect(fake.registry.get(`nova-oci-registry-test:5000/ghcr-${label}/appliance:latest`)).toBe(recordedDigest);
    }

    expect(fake.leftovers()).toEqual(nothingLeft);

    return;
  });

  it('writes the build context with a scratch Dockerfile and payload', async () => {
    const fake = createFakeDocker();

    await verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions);

    const contextDirectory = join(temporaryDirectory, 'container-artifact-handoff', 'context');

    expect(readFileSync(join(contextDirectory, 'Dockerfile'), 'utf-8')).toBe([
      'FROM scratch',
      '',
      'COPY payload.txt /payload.txt',
      '',
    ].join('\n'));

    expect(readFileSync(join(contextDirectory, 'payload.txt'), 'utf-8')).toBe('Nova OCI handoff fixture.\n');

    return;
  });

  it('waits for a slow registry before exporting', async () => {
    const fake = createFakeDocker({ registryReadyAfter: 3 });

    await expect(verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions)).resolves.toBeUndefined();

    expect(fake.leftovers()).toEqual(nothingLeft);

    return;
  });

  it('gives up on a registry that never answers and still cleans up', async () => {
    const fake = createFakeDocker({ registryReadyAfter: 99 });

    await expect(verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions)).rejects.toThrow([
      'The disposable OCI registry at "nova-oci-registry-test:5000" did not become ready.',
      'oras: connection refused',
    ].join('\n'));

    expect(fake.leftovers()).toEqual(nothingLeft);

    return;
  });

  it('removes the builder when the network cannot be created', async () => {
    const fake = createFakeDocker({
      failWhen: (args) => (args[0] === 'network' && args[1] === 'create') ? 'network create failed' : undefined,
    });

    await expect(verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions)).rejects.toThrow('network create failed');

    expect(fake.leftovers()).toEqual(nothingLeft);

    return;
  });

  it('removes the registry, network, and builder when a build fails', async () => {
    const fake = createFakeDocker({
      failWhen: (args) => (args[1] === 'build' && args.includes('linux/amd64,linux/arm64') === true) ? 'buildx build failed' : undefined,
    });

    await expect(verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions)).rejects.toThrow('buildx build failed');

    expect(fake.leftovers()).toEqual(nothingLeft);

    return;
  });

  it('removes the ORAS container when a layout copy fails mid-publication', async () => {
    const fake = createFakeDocker({
      failWhen: (args) => (args[0] === 'start') ? 'oras cp failed' : undefined,
    });

    await expect(verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions)).rejects.toThrow('oras cp failed');

    expect(fake.leftovers()).toEqual(nothingLeft);

    return;
  });

  it('rejects a registry tag that resolves to another digest', async () => {
    const fake = createFakeDocker({
      resolve: (reference, digest) => (reference.endsWith(':latest') === true) ? 'sha256:tampered' : digest,
    });

    await expect(verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions)).rejects.toThrow('Published digest mismatch for "nova-oci-registry-test:5000/docker-hub-single-platform/appliance:latest": got sha256:tampered, expected sha256:');

    expect(fake.leftovers()).toEqual(nothingLeft);

    return;
  });

  it('rejects Buildx metadata without a sha256 image digest', async () => {
    for (const digest of [
      undefined,
      'md5:abc',
      'sha256:short',
    ]) {
      const fake = createFakeDocker({
        metadata: () => ({ 'containerimage.digest': digest }),
      });

      await expect(verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions)).rejects.toThrow('Buildx metadata should contain a sha256 container image digest.');

      expect(fake.leftovers()).toEqual(nothingLeft);
    }

    return;
  });

  it('rejects a metadata digest that is not in the exported layout', async () => {
    const fake = createFakeDocker({ skipLayoutBlob: true });

    await expect(verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions)).rejects.toThrow('" should address the exported OCI layout.');

    return;
  });

  it('requires the multi-platform digest to name an OCI image index', async () => {
    const fake = createFakeDocker({
      index: (index) => ({
        ...index,
        mediaType: 'application/vnd.oci.image.manifest.v1+json',
      }),
    });

    await expect(verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions)).rejects.toThrow('" should identify a multi-platform OCI image index.');

    expect(fake.leftovers()).toEqual(nothingLeft);

    return;
  });

  it('requires every expected platform in the published index', async () => {
    const fake = createFakeDocker({
      index: (index) => ({
        ...index,
        manifests: /** @type {unknown[]} */ (index['manifests']).slice(0, 1),
      }),
    });

    await expect(verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions)).rejects.toThrow('" is missing platform "linux/arm64".');

    return;
  });

  it('rejects malformed index descriptors', async () => {
    const descriptors = [
      {
        descriptor: null,
        message: 'The published OCI index should contain object descriptors.',
      },
      {
        descriptor: { digest: 'sha256:child' },
        message: 'The published OCI index should contain digest-addressed platform descriptors.',
      },
      {
        descriptor: {
          digest: 'sha256:child',
          platform: { os: 'linux' },
        },
        message: 'The published OCI index platform descriptors should identify an operating system and architecture.',
      },
    ];

    for (const testCase of descriptors) {
      const fake = createFakeDocker({
        index: (index) => ({
          ...index,
          manifests: [testCase['descriptor']],
        }),
      });

      await expect(verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions)).rejects.toThrow(testCase['message']);

      expect(fake.leftovers()).toEqual(nothingLeft);
    }

    return;
  });

  it('requires each child digest to name an OCI image manifest', async () => {
    const fake = createFakeDocker({ childMediaType: 'application/vnd.docker.distribution.manifest.v2+json' });

    await expect(verifyContainerArtifactHandoff(fake.runner, temporaryDirectory, fastOptions)).rejects.toThrow('" should identify an OCI image manifest.');

    return;
  });

  return;
});
