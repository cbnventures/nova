import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  writeFileSync,
} from 'node:fs';
import {
  dirname,
  join,
  resolve,
  sep,
} from 'node:path';

/**
 * Tests - Lib - Fixtures - Fake Docker - Container.
 *
 * One container known to the fake engine, with the network it joined and
 * any ORAS arguments it will run when started.
 *
 * @typedef {{
 *   copiedDirectory: string | undefined,
 *   image: string,
 *   network: string | undefined,
 *   pendingArguments: string[],
 *   running: boolean,
 * }} TestsLibFixturesFakeDockerContainer
 *
 * @since 0.0.0
 */

/**
 * Tests - Lib - Fixtures - Fake Docker - Options.
 *
 * Behaviors a test can change on the fake engine to model a failing build,
 * a slow registry, a tampered registry, or an unhealthy appliance.
 *
 * @typedef {{
 *   childMediaType?: string,
 *   exec?: Partial<Record<'pidOne' | 'pidOneIdentity' | 'serviceIdentity' | 'timezone', string>>,
 *   exitCode?: string,
 *   failWhen?: (args: string[]) => string | undefined,
 *   healthSequence?: string[],
 *   index?: (index: Record<string, unknown>) => unknown,
 *   logs?: string,
 *   metadata?: (metadata: Record<string, unknown>) => Record<string, unknown>,
 *   registryReadyAfter?: number,
 *   resolve?: (reference: string, digest: string | undefined) => string | undefined,
 *   skipLayoutBlob?: boolean,
 * }} TestsLibFixturesFakeDockerOptions
 *
 * @since 0.0.0
 */

/**
 * Tests - Lib - Fixtures - Fake Docker - Fake Docker.
 *
 * The fake engine's runner plus what tests inspect afterward: anything left
 * running, the registry tags, and the projects the fake scaffold wrote.
 *
 * @typedef {{
 *   leftovers: () => Record<string, string[]>,
 *   registry: Map<string, string>,
 *   runner: import('../../../lib/scaffold-commands.mjs').LibScaffoldCommandsRunner,
 *   scaffolds: string[],
 * }} TestsLibFixturesFakeDocker
 *
 * @since 0.0.0
 */

/**
 * Tests - Lib - Fixtures - Fake Docker - Option Value.
 *
 * Reads the value after a flag in one Docker argument list.
 * Returns undefined when the flag is absent.
 *
 * @param {string[]} args - Args.
 * @param {string}   flag - Flag.
 *
 * @returns {string | undefined}
 *
 * @since 0.0.0
 */
function optionValue(args, flag) {
  const index = args.indexOf(flag);

  return (index === -1) ? undefined : args[index + 1];
}

/**
 * Tests - Lib - Fixtures - Fake Docker - Digest Of.
 *
 * Derives a stable sha256 digest from a label so the fake builder and
 * registry agree on content addresses.
 *
 * @param {string} label - Label.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function digestOf(label) {
  return `sha256:${createHash('sha256').update(label).digest('hex')}`;
}

/**
 * Tests - Lib - Fixtures - Fake Docker - Create Fake Docker.
 *
 * Builds a command runner that models Docker, Buildx, a registry, and ORAS
 * in memory, plus a report of anything a check failed to clean up.
 *
 * @param {TestsLibFixturesFakeDockerOptions} [options] - Options.
 *
 * @returns {TestsLibFixturesFakeDocker}
 *
 * @since 0.0.0
 */
export function createFakeDocker(options = {}) {
  const builders = new Set();
  const networks = new Set();
  const images = new Set();
  const containers = /** @type {Map<string, TestsLibFixturesFakeDockerContainer>} */ (new Map());
  const registry = /** @type {Map<string, string>} */ (new Map());
  const layouts = /** @type {Map<string, string[]>} */ (new Map());
  const children = /** @type {Map<string, string>} */ (new Map());
  const scaffolds = /** @type {string[]} */ ([]);
  const healthSequence = [...(options['healthSequence'] ?? ['healthy'])];
  const exec = {
    pidOne: '/package/admin/s6/command/s6-svscan -d4 -- /run/service',
    pidOneIdentity: '0:0',
    serviceIdentity: '1234:1234',
    timezone: 'America/New_York',
    ...options['exec'],
  };
  let registryProbes = 0;

  /**
   * Tests - Lib - Fixtures - Fake Docker - Create Fake Docker - Registry Running.
   *
   * Reports whether a registry container is running, which every ORAS
   * registry call needs.
   *
   * @returns {boolean}
   *
   * @since 0.0.0
   */
  const registryRunning = () => [...containers.values()].some((container) => container['image'].startsWith('registry:') === true && container['running'] === true);

  /**
   * Tests - Lib - Fixtures - Fake Docker - Create Fake Docker - Run Oras.
   *
   * Executes one ORAS command against the in-memory registry and returns
   * its standard output.
   *
   * @param {string[]}           orasArgs        - Oras args.
   * @param {string | undefined} copiedDirectory - Copied directory.
   *
   * @returns {string}
   *
   * @since 0.0.0
   */
  const runOras = (orasArgs, copiedDirectory) => {
    const subcommand = orasArgs[0];

    if (registryRunning() === false) {
      throw new Error('oras: registry unreachable');
    }

    if (subcommand === 'repo') {
      registryProbes += 1;

      if (registryProbes < (options['registryReadyAfter'] ?? 1)) {
        throw new Error('oras: connection refused');
      }

      return '';
    }

    if (subcommand === 'resolve') {
      const reference = orasArgs.at(-1) ?? '';
      const digest = registry.get(reference);
      const resolved = (options['resolve'] === undefined) ? digest : options.resolve(reference, digest);

      if (resolved === undefined) {
        throw new Error(`oras: ${reference} not found`);
      }

      return `${resolved}\n`;
    }

    if (subcommand === 'tag') {
      const source = orasArgs[2] ?? '';
      const coordinate = source.slice(0, source.indexOf('@'));
      const digest = source.slice(source.indexOf('@') + 1);

      for (const tag of orasArgs.slice(3)) {
        registry.set(`${coordinate}:${tag}`, digest);
      }

      return '';
    }

    if (subcommand === 'cp') {
      const source = orasArgs[3] ?? '';
      const digest = source.slice(source.indexOf('@') + 1);
      const target = orasArgs[4] ?? '';

      if (copiedDirectory === undefined || existsSync(join(copiedDirectory, 'layout', 'blobs', 'sha256', digest.slice('sha256:'.length))) === false) {
        throw new Error(`oras: ${source} is not in the copied layout`);
      }

      registry.set(target, digest);

      return '';
    }

    if (subcommand === 'manifest') {
      const reference = orasArgs.at(-1) ?? '';
      const digest = reference.slice(reference.indexOf('@') + 1);
      const platforms = layouts.get(digest);

      if (platforms !== undefined) {
        const index = {
          mediaType: 'application/vnd.oci.image.index.v1+json',
          manifests: platforms.map((platform) => {
            const childDigest = digestOf(`${digest}/${platform}`);
            const platformParts = platform.split('/');

            children.set(childDigest, platform);

            return {
              digest: childDigest,
              platform: {
                architecture: platformParts[1],
                os: platformParts[0],
              },
            };
          }),
        };

        return JSON.stringify((options['index'] === undefined) ? index : options.index(index));
      }

      if (children.has(digest) === true) {
        return JSON.stringify({ mediaType: options['childMediaType'] ?? 'application/vnd.oci.image.manifest.v1+json' });
      }

      throw new Error(`oras: ${reference} not found`);
    }

    throw new Error(`oras: unknown command ${orasArgs.join(' ')}`);
  };

  /**
   * Tests - Lib - Fixtures - Fake Docker - Create Fake Docker - Docker.
   *
   * Applies one Docker command to the fake engine state and returns its
   * standard output, throwing the way a failed command would.
   *
   * @param {string[]} args - Args.
   * @param {string}   cwd  - Cwd.
   *
   * @returns {string}
   *
   * @since 0.0.0
   */
  const docker = (args, cwd) => {
    const failure = (options['failWhen'] === undefined) ? undefined : options.failWhen(args);

    if (failure !== undefined) {
      throw new Error(failure);
    }

    const command = args.slice(0, 2).join(' ');

    if (command === 'buildx create') {
      builders.add(optionValue(args, '--name'));

      return '';
    }

    if (command === 'buildx inspect' || command === 'buildx build') {
      const builder = (command === 'buildx inspect') ? args.at(-1) : optionValue(args, '--builder');

      if (builders.has(builder) === false) {
        throw new Error(`ERROR: no builder "${String(builder)}" found`);
      }

      if (command === 'buildx inspect') {
        return '';
      }

      const platforms = (optionValue(args, '--platform') ?? '').split(',');
      const output = optionValue(args, '--output') ?? '';
      const layoutDirectory = resolve(cwd, output.slice(output.indexOf('dest=') + 'dest='.length, output.indexOf(',tar=')));
      const metadataPath = resolve(cwd, optionValue(args, '--metadata-file') ?? '');
      const digest = digestOf(platforms.join(','));
      const metadata = { 'containerimage.digest': digest };

      mkdirSync(join(layoutDirectory, 'blobs', 'sha256'), { recursive: true });

      if (options['skipLayoutBlob'] !== true) {
        writeFileSync(join(layoutDirectory, 'blobs', 'sha256', digest.slice('sha256:'.length)), '{}', 'utf-8');
      }

      writeFileSync(join(layoutDirectory, 'index.json'), '{}', 'utf-8');
      writeFileSync(join(layoutDirectory, 'oci-layout'), '{}', 'utf-8');
      mkdirSync(dirname(metadataPath), { recursive: true });
      writeFileSync(metadataPath, JSON.stringify((options['metadata'] === undefined) ? metadata : options.metadata(metadata)), 'utf-8');

      if (platforms.length > 1) {
        layouts.set(digest, platforms);
      }

      return '';
    }

    if (command === 'buildx rm') {
      builders.delete(args.at(-1));

      return '';
    }

    if (command === 'network create') {
      networks.add(args.at(-1));

      return '';
    }

    if (command === 'network rm') {
      const network = args.at(-1);

      if ([...containers.values()].some((container) => container['network'] === network) === true) {
        throw new Error(`Error response from daemon: network ${String(network)} has active endpoints`);
      }

      networks.delete(network);

      return '';
    }

    if (args[0] === 'run' || args[0] === 'create') {
      const name = optionValue(args, '--name') ?? '';
      const network = optionValue(args, '--network');
      const image = (network === undefined) ? args.at(-1) ?? '' : args[args.indexOf(network) + 1] ?? '';

      if (containers.has(name) === true) {
        throw new Error(`docker: Error response from daemon: Conflict. The container name "/${name}" is already in use.`);
      }

      if (network !== undefined && networks.has(network) === false) {
        throw new Error(`docker: Error response from daemon: network ${network} not found.`);
      }

      if (image.startsWith('nova-scaffold-runtime-') === true && images.has(image) === false) {
        throw new Error(`Unable to find image '${image}' locally`);
      }

      const orasArgs = args.slice(args.indexOf(image) + 1);

      if (args[0] === 'create') {
        containers.set(name, {
          copiedDirectory: undefined,
          image,
          network,
          pendingArguments: orasArgs,
          running: false,
        });

        return '';
      }

      if (args.includes('--rm') === true) {
        return runOras(orasArgs, undefined);
      }

      containers.set(name, {
        copiedDirectory: undefined,
        image,
        network,
        pendingArguments: [],
        running: true,
      });

      return '';
    }

    if (args[0] === 'cp') {
      const target = args[2] ?? '';
      const container = containers.get(target.slice(0, target.indexOf(':')));
      const source = args[1] ?? '';

      if (container === undefined) {
        throw new Error(`Error: No such container: ${target}`);
      }

      Reflect.set(container, 'copiedDirectory', source.slice(0, source.length - `${sep}.`.length));

      return '';
    }

    if (args[0] === 'start') {
      const container = containers.get(args.at(-1) ?? '');

      if (container === undefined) {
        throw new Error('Error: No such container');
      }

      return runOras(container['pendingArguments'], container['copiedDirectory']);
    }

    if (command === 'container rm') {
      containers.delete(args.at(-1) ?? '');

      return '';
    }

    if (args[0] === 'build') {
      if (existsSync(join(cwd, 'Dockerfile')) === false) {
        throw new Error('ERROR: failed to read dockerfile: open Dockerfile: no such file or directory');
      }

      images.add(optionValue(args, '--tag'));

      return '';
    }

    if (command === 'image rm') {
      images.delete(args.at(-1));

      return '';
    }

    if (args[0] === 'inspect') {
      if (containers.has(args.at(-1) ?? '') === false) {
        throw new Error('Error: No such object');
      }

      if (optionValue(args, '--format') === '{{.State.ExitCode}}') {
        return `${options['exitCode'] ?? '0'}\n`;
      }

      const healthStatus = (healthSequence.length > 1) ? healthSequence.shift() : healthSequence[0];

      return `${healthStatus}\n`;
    }

    if (args[0] === 'exec') {
      const script = args.at(-1) ?? '';

      if (script.includes('/proc/1/cmdline') === true) {
        return exec['pidOne'];
      }

      if (script.includes('/proc/1/status') === true) {
        return `${exec['pidOneIdentity']}\n`;
      }

      if (script.includes('pidof node') === true) {
        return `${exec['serviceIdentity']}\n`;
      }

      return exec['timezone'];
    }

    if (args[0] === 'logs') {
      return options['logs'] ?? 's6-rc: info: service api successfully started\n';
    }

    if (args[0] === 'stop') {
      const container = containers.get(args.at(-1) ?? '');

      if (container !== undefined) {
        Reflect.set(container, 'running', false);
      }

      return '';
    }

    throw new Error(`Unexpected docker command: ${args.join(' ')}`);
  };

  /**
   * Tests - Lib - Fixtures - Fake Docker - Create Fake Docker - Scaffold.
   *
   * Stands in for the Nova CLI's expressjs scaffold by writing the two
   * package.json files the Docker runtime check edits.
   *
   * @param {string[]} args - Args.
   * @param {string}   cwd  - Cwd.
   *
   * @returns {void}
   *
   * @since 0.0.0
   */
  const scaffold = (args, cwd) => {
    const projectName = optionValue(args, '--name') ?? '';
    const projectDirectory = join(cwd, optionValue(args, '--output') ?? '');

    scaffolds.push(projectName);

    mkdirSync(join(projectDirectory, 'apps', 'api', 'src'), { recursive: true });
    writeFileSync(join(projectDirectory, 'package.json'), JSON.stringify({
      name: `${projectName}-project`,
      packageManager: 'npm@11.0.0',
    }), 'utf-8');
    writeFileSync(join(projectDirectory, 'apps', 'api', 'package.json'), JSON.stringify({
      name: `${projectName}-app-api`,
      scripts: {
        build: 'tsc',
      },
    }), 'utf-8');

    return;
  };

  return {
    leftovers: () => {
      return {
        builders: [...builders].map(String),
        containers: [...containers.keys()],
        images: [...images].map(String),
        networks: [...networks].map(String),
      };
    },
    registry,
    runner: {
      attempt: (_command, args, cwd) => {
        try {
          return {
            error: undefined,
            status: 0,
            stderr: '',
            stdout: docker(args, cwd),
          };
        } catch (error) {
          return {
            error: undefined,
            status: 1,
            stderr: (error instanceof Error) ? error.message : String(error),
            stdout: '',
          };
        }
      },
      discard: (_command, args) => {
        try {
          docker(args, '');
        } catch {
          // A discarded cleanup command may fail; the engine state shows the outcome.
        }

        return;
      },
      read: (_command, args, cwd) => docker(args, cwd),
      run: (command, args, cwd) => {
        if (command === process.execPath) {
          scaffold(args, cwd);

          return;
        }

        docker(args, cwd);

        return;
      },
    },
    scaffolds,
  };
}
