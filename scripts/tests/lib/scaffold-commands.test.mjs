import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  createColorlessEnvironment,
  createCommandRunner,
  expectCommandFailure,
  expectNpmCommandFailure,
  findTarball,
  readCombinedOutput,
  readNpmOutput,
  resolveCorepackInvocation,
  runNpm,
} from '../../lib/scaffold-commands.mjs';

let temporaryDirectory = '';

/**
 * Tests - Lib - Scaffold Commands - Recording.
 *
 * Pairs a recording runner with the launches it captured, in call order,
 * so tests can check how npm helpers reach the runner.
 *
 * @typedef {{
 *   calls: Array<{ args: string[], command: string, cwd: string | undefined, kind: string }>,
 *   runner: import('../../lib/scaffold-commands.mjs').LibScaffoldCommandsRunner,
 * }} TestsLibScaffoldCommandsRecording
 *
 * @since 0.0.0
 */

/**
 * Tests - Lib - Scaffold Commands - Node Arguments.
 *
 * Builds an inline Node.js program invocation so runner tests launch only the
 * active Node.js executable and never depend on platform shell commands.
 *
 * @param {string} program - Program.
 *
 * @returns {string[]}
 *
 * @since 0.0.0
 */
function nodeArguments(program) {
  return [
    '--eval',
    program,
  ];
}

/**
 * Tests - Lib - Scaffold Commands - Thrown Message.
 *
 * Runs a callback that must fail and returns its error message so assertions
 * can inspect multi-line diagnostics without regular expression literals.
 *
 * @param {() => unknown} callback - Callback.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function thrownMessage(callback) {
  try {
    callback();
  } catch (error) {
    return (error instanceof Error) ? error.message : String(error);
  }

  throw new Error('Expected the callback to throw.');
}

/**
 * Tests - Lib - Scaffold Commands - Recording Runner.
 *
 * Captures each launch so npm helpers can be checked for routing through the
 * repository-pinned Corepack entry point without starting a real npm.
 *
 * @param {Partial<import('../../lib/scaffold-commands.mjs').LibScaffoldCommandsAttempt>} [attemptResult] - Attempt result.
 *
 * @returns {TestsLibScaffoldCommandsRecording}
 *
 * @since 0.0.0
 */
function recordingRunner(attemptResult = {}) {
  const calls = /** @type {Array<{ args: string[], command: string, cwd: string | undefined, kind: string }>} */ ([]);

  return {
    calls,
    runner: {
      attempt: (command, args, cwd) => {
        calls.push({
          args,
          command,
          cwd,
          kind: 'attempt',
        });

        return {
          error: undefined,
          status: 0,
          stderr: '',
          stdout: '',
          ...attemptResult,
        };
      },
      discard: (command, args) => {
        calls.push({
          args,
          command,
          cwd: undefined,
          kind: 'discard',
        });

        return;
      },
      read: (command, args, cwd) => {
        calls.push({
          args,
          command,
          cwd,
          kind: 'read',
        });

        return 'npm output';
      },
      run: (command, args, cwd) => {
        calls.push({
          args,
          command,
          cwd,
          kind: 'run',
        });

        return;
      },
    },
  };
}

/**
 * Tests - Lib - Scaffold Commands - Scaffold Commands.
 *
 * Exercises the real child-process runner against short Node.js programs and
 * the shared npm, failure, and archive helpers built on top of it.
 *
 * @since 0.0.0
 */
describe('Scaffold commands', () => {
  beforeEach(() => {
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'nova-scaffold-commands-'));

    return;
  });

  afterEach(() => {
    vi.unstubAllEnvs();

    rmSync(temporaryDirectory, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('builds a colorless environment without FORCE_COLOR', () => {
    vi.stubEnv('FORCE_COLOR', '1');

    const environment = createColorlessEnvironment();

    expect(environment['NO_COLOR']).toBe('1');

    expect('FORCE_COLOR' in environment).toBe(false);

    expect(process.env['FORCE_COLOR']).toBe('1');

    return;
  });

  it('reads stdout from the working directory with color disabled', () => {
    vi.stubEnv('FORCE_COLOR', '1');

    const runner = createCommandRunner();
    const output = runner.read(process.execPath, nodeArguments([
      'process.stdout.write(JSON.stringify({',
      '  cwd: process.cwd(),',
      '  forceColor: process.env.FORCE_COLOR ?? null,',
      '  noColor: process.env.NO_COLOR ?? null,',
      '}));',
    ].join('\n')), temporaryDirectory);
    const parsed = JSON.parse(output);

    expect(parsed['forceColor']).toBeNull();

    expect(parsed['noColor']).toBe('1');

    expect(existsSync(parsed['cwd'])).toBe(true);

    expect(parsed['cwd'].endsWith(temporaryDirectory.split('/').at(-1) ?? '')).toBe(true);

    return;
  });

  it('reads stdout with an explicit environment unchanged', () => {
    const runner = createCommandRunner();
    const output = runner.read(process.execPath, nodeArguments('process.stdout.write(process.env.SMOKE_VALUE + ":" + (process.env.NO_COLOR ?? "unset"))'), temporaryDirectory, {
      PATH: process.env['PATH'] ?? '',
      SMOKE_VALUE: 'explicit',
    });

    expect(output).toBe('explicit:unset');

    return;
  });

  it('runs a command and throws when it exits with a failure', () => {
    const runner = createCommandRunner();
    const markerPath = join(temporaryDirectory, 'marker.txt');

    runner.run(process.execPath, nodeArguments(`require('node:fs').writeFileSync(${JSON.stringify(markerPath)}, 'ran')`), temporaryDirectory);

    expect(existsSync(markerPath)).toBe(true);

    expect(() => runner.run(process.execPath, nodeArguments('process.exit(3)'), temporaryDirectory)).toThrow();

    return;
  });

  it('attempts a command and reports its status and both streams', () => {
    const runner = createCommandRunner();
    const result = runner.attempt(process.execPath, nodeArguments('process.stdout.write("out"); process.stderr.write("err"); process.exit(4)'), temporaryDirectory);

    expect(result.error).toBeUndefined();

    expect(result.status).toBe(4);

    expect(result.stdout).toBe('out');

    expect(result.stderr).toBe('err');

    return;
  });

  it('reports a launch error instead of throwing when a command is missing', () => {
    const runner = createCommandRunner();
    const result = runner.attempt(join(temporaryDirectory, 'missing-command'), [], temporaryDirectory);

    expect(result.error).toBeInstanceOf(Error);

    expect(result.stdout).toBe('');

    expect(result.stderr).toBe('');

    return;
  });

  it('discards failing and missing commands without throwing', () => {
    const runner = createCommandRunner();

    expect(() => runner.discard(process.execPath, nodeArguments('process.exit(9)'))).not.toThrow();

    expect(() => runner.discard(join(temporaryDirectory, 'missing-command'), [])).not.toThrow();

    return;
  });

  it('combines stdout and stderr from a successful command', () => {
    const output = readCombinedOutput(createCommandRunner(), process.execPath, nodeArguments('process.stdout.write("one "); process.stderr.write("two")'), temporaryDirectory);

    expect(output).toBe('one two');

    return;
  });

  it('includes the exit code and both streams when a combined read fails', () => {
    const message = thrownMessage(() => readCombinedOutput(createCommandRunner(), process.execPath, nodeArguments('process.stdout.write("partial"); process.stderr.write("broken"); process.exit(2)'), temporaryDirectory));

    expect(message.split('\n').slice(1)).toEqual([
      'partial',
      'broken',
    ]);

    expect(message.startsWith('Command failed with exit code 2: ')).toBe(true);

    return;
  });

  it('rethrows the launch error from a combined read', () => {
    expect(thrownMessage(() => readCombinedOutput(createCommandRunner(), join(temporaryDirectory, 'missing-command'), [], temporaryDirectory))).toContain('ENOENT');

    return;
  });

  it('accepts a failing command that prints the expected diagnostic', () => {
    expect(() => expectCommandFailure(createCommandRunner(), process.execPath, nodeArguments('process.stderr.write("ERROR Unknown command"); process.exit(1)'), temporaryDirectory, 'Unknown command')).not.toThrow();

    return;
  });

  it('rejects a command that succeeds when a failure is expected', () => {
    expect(() => expectCommandFailure(createCommandRunner(), process.execPath, nodeArguments('process.stdout.write("Unknown command")'), temporaryDirectory, 'Unknown command')).toThrow('Expected command failure containing "Unknown command".');

    return;
  });

  it('rejects a failing command that omits the expected diagnostic', () => {
    expect(thrownMessage(() => expectCommandFailure(createCommandRunner(), process.execPath, nodeArguments('process.stderr.write("something else"); process.exit(1)'), temporaryDirectory, 'Unknown command'))).toContain('something else');

    return;
  });

  it('launches Corepack through the active Node.js executable', () => {
    const invocation = resolveCorepackInvocation([
      'npm',
      'install',
    ]);

    expect(invocation['command']).toBe(process.execPath);

    expect(invocation['commandArguments'].slice(1)).toEqual([
      'npm',
      'install',
    ]);

    const corepackScript = invocation['commandArguments'][0] ?? '';

    expect(existsSync(corepackScript)).toBe(true);

    expect(corepackScript.endsWith('corepack.js')).toBe(true);

    return;
  });

  it('routes npm runs, reads, and expected failures through Corepack', () => {
    const recording = recordingRunner({
      status: 1,
      stderr: 'npm ERR! missing script',
    });
    const corepackScript = resolveCorepackInvocation([])['commandArguments'][0];

    runNpm(recording.runner, ['install'], temporaryDirectory);

    const output = readNpmOutput(recording.runner, ['--version'], temporaryDirectory);

    expectNpmCommandFailure(recording.runner, [
      'run',
      'missing',
    ], temporaryDirectory, 'missing script');

    expect(output).toBe('npm output');

    expect(recording.calls.map((call) => [
      call.kind,
      call.command,
      call.cwd,
      ...call.args,
    ])).toEqual([
      [
        'run',
        process.execPath,
        temporaryDirectory,
        corepackScript,
        'npm',
        'install',
      ],
      [
        'read',
        process.execPath,
        temporaryDirectory,
        corepackScript,
        'npm',
        '--version',
      ],
      [
        'attempt',
        process.execPath,
        temporaryDirectory,
        corepackScript,
        'npm',
        'run',
        'missing',
      ],
    ]);

    return;
  });

  it('finds the packed archive for a package stem', () => {
    mkdirSync(join(temporaryDirectory, 'cbnventures-nova-0.0.1.tgz.d'));
    writeFileSync(join(temporaryDirectory, 'cbnventures-docusaurus-preset-nova-0.0.1.tgz'), '', 'utf-8');
    writeFileSync(join(temporaryDirectory, 'cbnventures-nova-0.0.1.tgz'), '', 'utf-8');

    expect(findTarball(temporaryDirectory, 'cbnventures-nova-')).toBe(join(temporaryDirectory, 'cbnventures-nova-0.0.1.tgz'));

    expect(findTarball(temporaryDirectory, 'cbnventures-docusaurus-preset-nova-')).toBe(join(temporaryDirectory, 'cbnventures-docusaurus-preset-nova-0.0.1.tgz'));

    return;
  });

  it('reports a missing packed archive with its directory', () => {
    writeFileSync(join(temporaryDirectory, 'cbnventures-nova-0.0.1.txt'), '', 'utf-8');

    expect(() => findTarball(temporaryDirectory, 'cbnventures-nova-')).toThrow(`Unable to find the packed archive for "cbnventures-nova-" in "${temporaryDirectory}".`);

    return;
  });

  return;
});
