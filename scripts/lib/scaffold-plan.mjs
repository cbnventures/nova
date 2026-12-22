/**
 * Lib - Scaffold Plan - Workspace Expectation.
 *
 * Describes the canonical identity one scaffolded workspace must register in
 * nova.config.json and its own package.json.
 *
 * @typedef {{
 *   name: string,
 *   policy: string,
 *   role: string,
 * }} LibScaffoldPlanWorkspaceExpectation
 *
 * @since 0.0.0
 */

/**
 * Lib - Scaffold Plan - File Expectation.
 *
 * Describes the text one generated file must contain, must avoid, or must
 * start with, plus whether unresolved template placeholders are forbidden.
 *
 * @typedef {{
 *   excludes: string[],
 *   includes: string[],
 *   path: string[],
 *   placeholderFree: boolean,
 *   startsWith: string | undefined,
 * }} LibScaffoldPlanFileExpectation
 *
 * @since 0.0.0
 */

/**
 * Lib - Scaffold Plan - Smoke Repository URL.
 *
 * Repository URL written into the smoke project so serverless and pfSense
 * templates render real project links instead of placeholders.
 *
 * @since 0.0.0
 */
export const smokeRepositoryUrl = 'https://github.com/example/scaffold-smoke';

/**
 * Lib - Scaffold Plan - Starter Scaffold Arguments.
 *
 * Creates the smoke project from a Vite app without starter base, proving the
 * starter is optional while yielding the project the matrix installs.
 *
 * @since 0.0.0
 */
export const starterScaffoldArguments = [
  'scaffold',
  'app',
  'vite',
  '--non-interactive',
  '--no-install',
  '--name',
  'scaffold-smoke',
  '--workspace-name',
  'web',
  '--output',
  './project',
];

/**
 * Lib - Scaffold Plan - Starter Workspaces.
 *
 * Workspaces the first Vite scaffold must register before any other
 * scaffold joins the smoke project.
 *
 * @since 0.0.0
 */
export const starterWorkspaces = {
  './': {
    name: 'scaffold-smoke-project',
    policy: 'freezable',
    role: 'project',
  },
  './apps/web': {
    name: 'scaffold-smoke-app-web',
    policy: 'trackable',
    role: 'app',
  },
};

/**
 * Lib - Scaffold Plan - Rejected Astro Scaffold.
 *
 * An Astro option combination the CLI must refuse with a diagnostic and
 * without writing the requested workspace directory.
 *
 * @since 0.0.0
 */
export const rejectedAstroScaffold = {
  args: [
    'scaffold',
    'app',
    'astro',
    '--adapter',
    'cloudflare',
    '--docker-image',
    '--non-interactive',
    '--no-install',
    '--rendering',
    'server',
    '--workspace-name',
    'invalid-astro',
    '--output',
    './apps/invalid-astro',
  ],
  expectedMessage: 'Cloudflare owns the Astro server runtime',
  outputPath: [
    'apps',
    'invalid-astro',
  ],
};

/**
 * Lib - Scaffold Plan - App Scaffold Arguments.
 *
 * Every app and docs scaffold added to the smoke project, in run order,
 * before the serverless repository URL is configured.
 *
 * @since 0.0.0
 */
export const appScaffoldArguments = [
  [
    'scaffold',
    'app',
    'android',
    '--application-id',
    'io.cbnventures.scaffoldsmoke',
    '--non-interactive',
    '--no-install',
    '--workspace-name',
    'android',
    '--output',
    './apps/android',
  ],
  [
    'scaffold',
    'app',
    'apple',
    '--bundle-id',
    'io.cbnventures.scaffold-smoke',
    '--non-interactive',
    '--no-install',
    '--workspace-name',
    'apple',
    '--output',
    './apps/apple',
  ],
  [
    'scaffold',
    'app',
    'astro',
    '--adapter',
    'node',
    '--docker-image',
    '--non-interactive',
    '--no-install',
    '--rendering',
    'server',
    '--workspace-name',
    'astro',
    '--output',
    './apps/astro',
  ],
  [
    'scaffold',
    'app',
    'astro',
    '--adapter',
    'cloudflare',
    '--non-interactive',
    '--no-install',
    '--rendering',
    'server',
    '--workspace-name',
    'astro-cloudflare',
    '--output',
    './apps/astro-cloudflare',
  ],
  [
    'scaffold',
    'app',
    'discord-bot',
    '--docker-image',
    '--non-interactive',
    '--no-install',
    '--workspace-name',
    'bot',
    '--output',
    './apps/bot',
  ],
  [
    'scaffold',
    'app',
    'expressjs',
    '--docker-image',
    '--non-interactive',
    '--no-install',
    '--workspace-name',
    'express',
    '--output',
    './apps/express',
  ],
  [
    'scaffold',
    'app',
    'nextjs',
    '--docker-image',
    '--non-interactive',
    '--no-install',
    '--workspace-name',
    'nextjs',
    '--output',
    './apps/nextjs',
  ],
  [
    'scaffold',
    'app',
    'vite',
    '--docker-image',
    '--framework',
    'react',
    '--non-interactive',
    '--no-install',
    '--pwa',
    '--workspace-name',
    'vite',
    '--output',
    './apps/vite',
  ],
  [
    'scaffold',
    'app',
    'vite',
    '--framework',
    'vue',
    '--non-interactive',
    '--no-install',
    '--workspace-name',
    'vite-vue',
    '--output',
    './apps/vite-vue',
  ],
  [
    'scaffold',
    'app',
    'vite',
    '--framework',
    'svelte',
    '--non-interactive',
    '--no-install',
    '--workspace-name',
    'vite-svelte',
    '--output',
    './apps/vite-svelte',
  ],
  [
    'scaffold',
    'docs',
    'docusaurus',
    '--content',
    'docs-blog',
    '--docker-image',
    '--non-interactive',
    '--no-install',
    '--workspace-name',
    'docs',
    '--output',
    './apps/docs',
    '--preset',
    'foundry',
  ],
];

/**
 * Lib - Scaffold Plan - Tool Scaffold Arguments.
 *
 * Serverless tools and packages scaffolded after the repository URL is set
 * and before the pfSense package is generated, in run order.
 *
 * @since 0.0.0
 */
export const toolScaffoldArguments = [
  [
    'scaffold',
    'tool',
    'serverless',
    '--non-interactive',
    '--no-install',
    '--target',
    'cloudflare-workers',
    '--workspace-name',
    'cloudflare-tool',
    '--output',
    './packages/cloudflare-tool',
  ],
  [
    'scaffold',
    'tool',
    'serverless',
    '--non-interactive',
    '--no-install',
    '--target',
    'vercel-functions',
    '--workspace-name',
    'vercel-tool',
    '--output',
    './packages/vercel-tool',
  ],
  [
    'scaffold',
    'package',
    'github-action',
    '--non-interactive',
    '--no-install',
    '--workspace-name',
    'scaffold-action',
    '--output',
    './tools/scaffold-action',
  ],
  [
    'scaffold',
    'package',
    'homebridge',
    '--custom-ui',
    '--non-interactive',
    '--no-install',
    '--workspace-name',
    'scaffold',
    '--output',
    './packages/scaffold',
  ],
];

/**
 * Lib - Scaffold Plan - Pfsense Config Overrides.
 *
 * Project metadata the pfSense scaffold reads from nova.config.json. Only the
 * URLs are restored afterward; entities and description stay in place.
 *
 * @since 0.0.0
 */
export const pfsenseConfigOverrides = {
  description: {
    short: 'A generated pfSense package',
    long: 'A generated pfSense package used by the scaffold smoke check.',
  },
  entities: [{
    name: 'Scaffold Author',
    email: 'author@example.com',
    roles: ['author'],
  }],
  urls: {
    homepage: 'https://example.com',
    documentation: 'https://example.com/docs',
    repository: 'https://github.com/example/scaffold-smoke',
    bugs: 'https://github.com/example/scaffold-smoke/issues',
    license: 'https://github.com/example/scaffold-smoke/blob/main/LICENSE',
    fundSources: ['https://github.com/sponsors/example'],
  },
};

/**
 * Lib - Scaffold Plan - Pfsense Scaffold Arguments.
 *
 * Generates the pfSense package workspace while the pfSense-specific
 * project metadata is in place.
 *
 * @since 0.0.0
 */
export const pfsenseScaffoldArguments = [
  'scaffold',
  'package',
  'pfsense',
  '--non-interactive',
  '--no-install',
  '--workspace-name',
  'my-package',
  '--output',
  './packages/my-package',
];

/**
 * Lib - Scaffold Plan - Matrix Workspaces.
 *
 * Every workspace the finished smoke project must register, with the role
 * and policy each public scaffold command assigns.
 *
 * @since 0.0.0
 */
export const matrixWorkspaces = {
  './': {
    name: 'scaffold-smoke-project',
    policy: 'freezable',
    role: 'project',
  },
  './apps/android': {
    name: 'scaffold-smoke-app-android',
    policy: 'trackable',
    role: 'app',
  },
  './apps/apple': {
    name: 'scaffold-smoke-app-apple',
    policy: 'trackable',
    role: 'app',
  },
  './apps/astro': {
    name: 'scaffold-smoke-app-astro',
    policy: 'trackable',
    role: 'app',
  },
  './apps/astro-cloudflare': {
    name: 'scaffold-smoke-app-astro-cloudflare',
    policy: 'trackable',
    role: 'app',
  },
  './apps/bot': {
    name: 'scaffold-smoke-app-bot',
    policy: 'trackable',
    role: 'app',
  },
  './apps/express': {
    name: 'scaffold-smoke-app-express',
    policy: 'trackable',
    role: 'app',
  },
  './apps/nextjs': {
    name: 'scaffold-smoke-app-nextjs',
    policy: 'trackable',
    role: 'app',
  },
  './apps/vite': {
    name: 'scaffold-smoke-app-vite',
    policy: 'trackable',
    role: 'app',
  },
  './apps/vite-svelte': {
    name: 'scaffold-smoke-app-vite-svelte',
    policy: 'trackable',
    role: 'app',
  },
  './apps/vite-vue': {
    name: 'scaffold-smoke-app-vite-vue',
    policy: 'trackable',
    role: 'app',
  },
  './apps/web': {
    name: 'scaffold-smoke-app-web',
    policy: 'trackable',
    role: 'app',
  },
  './apps/docs': {
    name: 'scaffold-smoke-docs',
    policy: 'freezable',
    role: 'docs',
  },
  './packages/cloudflare-tool': {
    name: 'scaffold-smoke-tool-cloudflare-tool',
    policy: 'trackable',
    role: 'tool',
  },
  './packages/vercel-tool': {
    name: 'scaffold-smoke-tool-vercel-tool',
    policy: 'trackable',
    role: 'tool',
  },
  './tools/scaffold-action': {
    name: 'scaffold-action',
    policy: 'trackable',
    role: 'package',
  },
  './packages/scaffold': {
    name: 'homebridge-scaffold',
    policy: 'distributable',
    role: 'package',
  },
  './packages/my-package': {
    name: 'pfsense-pkg-my-package',
    policy: 'trackable',
    role: 'package',
  },
};

/**
 * Lib - Scaffold Plan - Apple Release Entry.
 *
 * Pending changelog entry that drives the generated Apple release flow to
 * package version 0.0.2 and native build 2.
 *
 * @since 0.0.0
 */
export const appleReleaseEntry = {
  fileName: 'apple-scaffold-release.md',
  lines: [
    '---',
    'package: "scaffold-smoke-app-apple"',
    'category: fixed',
    'bump: patch',
    '---',
    '',
    'Verified the generated Apple release flow.',
    '',
  ],
};

/**
 * Lib - Scaffold Plan - Changelog Release Arguments.
 *
 * Releases the pending changelog entries through the Nova CLI in the
 * generated project.
 *
 * @since 0.0.0
 */
export const changelogReleaseArguments = [
  'utility',
  'changelog',
  '--release',
];

/**
 * Lib - Scaffold Plan - Workspace Sample Variables.
 *
 * Scaffold-specific variables that stay blank in each workspace .env while
 * their safe defaults are documented in .env.sample.
 *
 * @since 0.0.0
 */
export const workspaceSampleVariables = [
  {
    variables: {
      DISCORD_TOKEN: '',
    },
    workspacePath: './apps/bot',
  },
  {
    variables: {
      PORT: '3000',
    },
    workspacePath: './apps/express',
  },
  {
    variables: {
      INPUT_NAME: 'Nova',
    },
    workspacePath: './tools/scaffold-action',
  },
];

/**
 * Lib - Scaffold Plan - Stale Dockerignore Contents.
 *
 * Placeholder written over the root .dockerignore so the ignore-files
 * generator must restore the full file.
 *
 * @since 0.0.0
 */
export const staleDockerignoreContents = 'stale Docker ignore file\n';

/**
 * Lib - Scaffold Plan - Ignore Files Arguments.
 *
 * Regenerates the project's ignore files through the Nova CLI, replacing
 * any existing copy.
 *
 * @since 0.0.0
 */
export const ignoreFilesArguments = [
  'generate',
  'must-haves',
  'ignore-files',
  '--replace-file',
];

/**
 * Lib - Scaffold Plan - Dockerignore Categories.
 *
 * Section headings the regenerated root .dockerignore must contain.
 * Each heading marks one category of ignored files.
 *
 * @since 0.0.0
 */
export const dockerignoreCategories = [
  '#### Shared ####',
  '#### Version Control - Git / GitHub ####',
  '#### Language - Node.js ####',
  '#### Tooling - Nova ####',
  '#### Project Excludes ####',
];

/**
 * Lib - Scaffold Plan - Dockerignore Patterns.
 *
 * Patterns the regenerated root .dockerignore must contain so secrets and
 * build output stay out of every Docker build context.
 *
 * @since 0.0.0
 */
export const dockerignorePatterns = [
  '**/.env',
  '**/.env.*',
  '!**/.env.sample',
  '!**/.env.example',
  '**/.secrets',
  '**/build',
  '**/dist',
  '**/node_modules',
];

/**
 * Lib - Scaffold Plan - Launchpad Paths.
 *
 * Generated starter files, relative to the project, that must all present
 * the shared three-step launch sequence copy.
 *
 * @since 0.0.0
 */
export const launchpadPaths = [
  [
    'apps',
    'web',
    'src',
    'main.ts',
  ],
  [
    'apps',
    'android',
    'app',
    'src',
    'main',
    'res',
    'values',
    'strings.xml',
  ],
  [
    'apps',
    'apple',
    'Sources',
    'Localizable.xcstrings',
  ],
  [
    'apps',
    'astro',
    'src',
    'i18n',
    'en.json',
  ],
  [
    'apps',
    'nextjs',
    'src',
    'app',
    '[lang]',
    'dictionaries',
    'en.json',
  ],
  [
    'apps',
    'vite',
    'src',
    'app.tsx',
  ],
  [
    'apps',
    'vite-svelte',
    'src',
    'app.svelte',
  ],
  [
    'apps',
    'vite-vue',
    'src',
    'app.vue',
  ],
];

/**
 * Lib - Scaffold Plan - Launch Sequence Copy.
 *
 * The shared three-step sequence every generated launchpad must present so
 * platform starters cannot drift into separate copy.
 *
 * @since 0.0.0
 */
export const launchSequenceCopy = [
  'Replace this starter with your first real product experience.',
  'Run the workspace checks while the project takes shape.',
  'Build the same production artifact Nova already validates.',
];

/**
 * Lib - Scaffold Plan - Workspace Environment Baseline.
 *
 * Runtime and logging defaults every generated workspace must carry in both
 * Nova-managed dotenv files.
 *
 * @since 0.0.0
 */
export const workspaceEnvironmentBaseline = [
  'NODE_ENV="development"',
  'LOG_LEVEL="auto"',
  'LOG_TIME="false"',
];

/**
 * Lib - Scaffold Plan - Pfsense Package Root.
 *
 * Location of the generated pfSense package inside the smoke project.
 * Every pfSense file expectation is relative to it.
 *
 * @since 0.0.0
 */
export const pfsensePackageRoot = [
  'packages',
  'my-package',
];

/**
 * Lib - Scaffold Plan - Pfsense Package Expectations.
 *
 * Text each generated pfSense file must keep so identity, maintainer, About
 * metadata, signing keys, and any-FreeBSD packaging match nova.config.json.
 *
 * @type {LibScaffoldPlanFileExpectation[]}
 *
 * @since 0.0.0
 */
export const pfsensePackageExpectations = [
  {
    excludes: [],
    includes: [
      '<name>mypackage</name>',
      '<addedit_string>My Package: saved settings</addedit_string>',
      '<fieldname>task_frequency</fieldname>',
      '<fieldname>update_check_frequency</fieldname>',
      '<default_value>weekly</default_value>',
      '<fieldname>update_remote_notifications</fieldname>',
      '<option><name>Every minute</name><value>minute</value></option>',
    ],
    path: [
      'port',
      'files',
      'usr',
      'local',
      'pkg',
      'my-package.xml',
    ],
    placeholderFree: true,
    startsWith: undefined,
  },
  {
    excludes: [],
    includes: [
      'installedpackages/mypackage/config/0',
      '\'minute\' => [\'*\', \'*\', \'*\', \'*\', \'*\']',
      'UpdateManager::stableCronSchedule($storedSchedule)',
      'PackagePaths::UPDATE_CHECK_COMMAND',
    ],
    path: [
      'port',
      'files',
      'usr',
      'local',
      'pkg',
      'my-package.inc',
    ],
    placeholderFree: true,
    startsWith: undefined,
  },
  {
    excludes: [],
    includes: ['installedpackages/mypackage/update_schedule'],
    path: [
      'port',
      'files',
      'usr',
      'local',
      'pkg',
      'my-package',
      'PackagePaths.php',
    ],
    placeholderFree: true,
    startsWith: undefined,
  },
  {
    excludes: [],
    includes: [
      'RELEASES_API = \'https://api.github.com/repos/example/scaffold-smoke/releases/latest\'',
      'DOWNLOAD_PREFIX = \'https://github.com/example/scaffold-smoke/releases/download/\'',
      'PACKAGE_NAME = \'pfSense-pkg-MyPackage\'',
      'SSH_KEYGEN_COMMAND = \'/usr/bin/ssh-keygen\'',
      'private const PKG_COMMAND = \'/usr/local/sbin/pkg\'',
    ],
    path: [
      'port',
      'files',
      'usr',
      'local',
      'pkg',
      'my-package',
      'UpdateManager.php',
    ],
    placeholderFree: true,
    startsWith: undefined,
  },
  {
    excludes: [],
    includes: [
      'syslog(LOG_NOTICE,',
      'case \'--check-updates\'',
      'case \'--self-update\'',
      '\'NOVA_PFSENSE_UPDATE_RELEASES_API\'',
      '\'NOVA_PFSENSE_UPDATE_DOWNLOAD_PREFIX\'',
    ],
    path: [
      'port',
      'files',
      'usr',
      'local',
      'sbin',
      'my-package',
    ],
    placeholderFree: true,
    startsWith: undefined,
  },
  {
    excludes: [],
    includes: [
      '<internal_name>MyPackage</internal_name>',
      '<descr><![CDATA[A generated pfSense package.]]></descr>',
    ],
    path: [
      'port',
      'files',
      'usr',
      'local',
      'share',
      'pfSense-pkg-MyPackage',
      'info.xml',
    ],
    placeholderFree: false,
    startsWith: undefined,
  },
  {
    excludes: [],
    includes: ['<title>nova-logo-bg</title>'],
    path: [
      'port',
      'files',
      'usr',
      'local',
      'share',
      'pfSense-pkg-MyPackage',
      'logo.svg',
    ],
    placeholderFree: false,
    startsWith: undefined,
  },
  {
    excludes: [],
    includes: [],
    path: [
      'port',
      'files',
      'usr',
      'local',
      'share',
      'pfSense-pkg-MyPackage',
      'release-signing.pub',
    ],
    placeholderFree: false,
    startsWith: '# Release signing keys for pfSense-pkg-MyPackage.\n',
  },
  {
    excludes: [
      'fa fa-github',
      'fa fa-paypal',
      'fa fa-circle-o',
      'i.fa',
      'Project Links',
      'simplexml_',
      'prefix change, and removal',
    ],
    includes: [
      '$projectRepository = \'https://github.com/example/scaffold-smoke\'',
      'rtrim($projectRepository, \'/\') . \'/releases\'',
      '\'https://github.com/sponsors/example\'',
      '// List each pfSense release here after testing the package on it.',
      'class="pkg-about-hero"',
      'class="table table-striped table-hover pkg-about-table"',
      'class="fab fa-github"',
      'class="far fa-circle"',
      'fab fa-paypal',
      '.pkg-about .btn i {',
      '.pkg-about-table i {',
      'data:image/svg+xml;base64,',
      'gettext(\'Support the Project\')',
      '%1$s is free and open source under the %2$s. If it saves you time, you can support its development.',
      '$supportMessageTemplateEscaped = $escape($supportMessageTemplate)',
      '$supportMessage = sprintf(',
      '$installedPackageVersion = UpdateManager::installedVersion()',
      'UpdateManager::queueSelfUpdate($queuedVersion)',
      'mwexec_bg(PackagePaths::SELF_UPDATE_COMMAND)',
      'gettext(\'Check Now\')',
      'gettext(\'Update to %1$s\')',
      'Each tested release passed install, upgrade, a representative package operation, and removal.',
      'gettext(\'Unknown\')',
      '$escape($packageVersion)',
      'target="_blank" rel="noopener noreferrer"',
    ],
    path: [
      'port',
      'files',
      'usr',
      'local',
      'www',
      'my-package-about.php',
    ],
    placeholderFree: true,
    startsWith: undefined,
  },
  {
    excludes: ['maintainer@example.invalid'],
    includes: [
      'MAINTAINER?=\tauthor@example.com',
      'WWW=\thttps://example.com',
      `${'$'}{FILESDIR}${'$'}{DATADIR}/logo.svg`,
      `${'$'}{FILESDIR}${'$'}{DATADIR}/release-signing.pub`,
      `${'$'}{PREFIX}/pkg/my-package/UpdateManager.php`,
      'COMMENT=\tA generated pfSense package',
    ],
    path: [
      'port',
      'Makefile.template',
    ],
    placeholderFree: true,
    startsWith: undefined,
  },
  {
    excludes: [],
    includes: [
      'www/my-package-about.php',
      '%%DATADIR%%/logo.svg',
      '%%DATADIR%%/release-signing.pub',
      'pkg/my-package/FileLock.php',
      'pkg/my-package/PackagePaths.php',
      'pkg/my-package/UpdateManager.php',
    ],
    path: [
      'port',
      'pkg-plist',
    ],
    placeholderFree: true,
    startsWith: undefined,
  },
  {
    excludes: [],
    includes: [
      `mktemp -d "${'$'}{PORT_DESTINATION}/work/any-freebsd.XXXXXX"`,
      'root/+COMPACT_MANIFEST',
      '"vital": true',
      '\\1FreeBSD:*\\2',
      '\\1freebsd:*\\2',
      `pkg query -F "${'$'}{artifact}" '%q'`,
      `pkg query -F "${'$'}{artifact}" '%V'`,
      `if [ "${'$'}{artifact_abi}" != 'FreeBSD:*' ]; then`,
      `if [ "${'$'}{artifact_vital}" != '1' ]; then`,
    ],
    path: [
      'scripts',
      'build-package.sh',
    ],
    placeholderFree: false,
    startsWith: undefined,
  },
  {
    excludes: [],
    includes: [
      '\'port/files/usr/local/share/pfSense-pkg-MyPackage/logo.svg\'',
      '\'port/files/usr/local/share/pfSense-pkg-MyPackage/release-signing.pub\'',
      '\'tests/updates.php\'',
      'releaseSigningKeyPattern.test(releaseSigningKeyLine)',
      'makefileTemplateLine.startsWith(\'WWW=\')',
    ],
    path: [
      'scripts',
      'check-package.mjs',
    ],
    placeholderFree: true,
    startsWith: undefined,
  },
  {
    excludes: [],
    includes: [
      'UpdateManager::stableCronSchedule([], $randomInteger)',
      '->verifyReleaseSignature(',
    ],
    path: [
      'tests',
      'updates.php',
    ],
    placeholderFree: true,
    startsWith: undefined,
  },
];

/**
 * Lib - Scaffold Plan - Base Starter Arguments.
 *
 * Exercises the explicit starter through the packed, installed CLI without a
 * second dependency tree or duplicate check and build pass.
 *
 * @since 0.0.0
 */
export const baseStarterArguments = [
  'scaffold',
  'starter',
  'base',
  '--non-interactive',
  '--no-install',
  '--name',
  'base-smoke',
  '--output',
  './base-project',
];

/**
 * Lib - Scaffold Plan - Base Starter Workspaces.
 *
 * The only workspace the explicit base starter registers.
 * Its root template matches the fully checked project.
 *
 * @since 0.0.0
 */
export const baseStarterWorkspaces = {
  './': {
    name: 'base-smoke-project',
    policy: 'freezable',
    role: 'project',
  },
};

/**
 * Lib - Scaffold Plan - Bundler Loads.
 *
 * Workspaces whose installed Vite or Vitest must load Rollup, surfacing npm's
 * non-fatal optional download failures before the checks run.
 *
 * @since 0.0.0
 */
export const bundlerLoads = [
  {
    toolName: 'vitest',
    workspacePath: 'apps/docs',
  },
  {
    toolName: 'vite',
    workspacePath: 'apps/vite',
  },
  {
    toolName: 'vite',
    workspacePath: 'apps/vite-svelte',
  },
  {
    toolName: 'vite',
    workspacePath: 'apps/vite-vue',
  },
  {
    toolName: 'vite',
    workspacePath: 'apps/web',
  },
];

/**
 * Lib - Scaffold Plan - Docker Build Exclusions.
 *
 * Workspaces left out of the production build with Docker available. The
 * assembly workspace cannot install tarball dependencies inside its context.
 *
 * @since 0.0.0
 */
export const dockerBuildExclusions = ['scaffold-smoke-tool-docker'];

/**
 * Lib - Scaffold Plan - Dockerless Build Exclusions.
 *
 * Workspaces with Docker packaging, left out of the production build when
 * no Docker engine is available.
 *
 * @since 0.0.0
 */
export const dockerlessBuildExclusions = [
  'scaffold-smoke-app-astro',
  'scaffold-smoke-app-bot',
  'scaffold-smoke-app-express',
  'scaffold-smoke-app-nextjs',
  'scaffold-smoke-app-vite',
  'scaffold-smoke-docs',
];

/**
 * Lib - Scaffold Plan - Docker Runtime Package Managers.
 *
 * Package managers the generated Docker appliance is built with, serially,
 * each paired with the label used in its fixture and image names.
 *
 * @since 0.0.0
 */
export const dockerRuntimePackageManagers = [
  {
    label: 'npm',
    packageManager: 'npm@11.18.0',
  },
  {
    label: 'pnpm',
    packageManager: 'pnpm@10.17.1',
  },
  {
    label: 'yarn-classic',
    packageManager: 'yarn@1.22.22',
  },
  {
    label: 'yarn-berry',
    packageManager: 'yarn@4.9.4',
  },
];

/**
 * Lib - Scaffold Plan - Package Override Commands.
 *
 * Points the smoke project at the packed Nova archives and makes its check and
 * build report every workspace failure in one pass.
 *
 * @param {string} novaTarballPath             - Nova tarball path.
 * @param {string} docusaurusPresetTarballPath - Docusaurus preset tarball path.
 * @param {number} concurrency                 - Concurrency.
 *
 * @returns {string[][]}
 *
 * @since 0.0.0
 */
export function packageOverrideCommands(novaTarballPath, docusaurusPresetTarballPath, concurrency) {
  return [
    [
      'pkg',
      'set',
      `dependencies.@cbnventures/nova=file:${novaTarballPath}`,
    ],
    [
      'pkg',
      'set',
      `dependencies.@cbnventures/docusaurus-preset-nova=file:${docusaurusPresetTarballPath}`,
      `dependencies.@cbnventures/nova=file:${novaTarballPath}`,
      '--workspace',
      './apps/docs',
    ],
    [
      'pkg',
      'set',
      `scripts.check=nova utility run-workspaces --concurrency=${concurrency} --continue-on-error check`,
      `scripts.build=nova utility run-workspaces --concurrency=${concurrency} --continue-on-error --node-env production build`,
    ],
  ];
}

/**
 * Lib - Scaffold Plan - Build Arguments.
 *
 * Runs the smoke project's production build through npm while excluding
 * the given workspaces.
 *
 * @param {string[]} excludedWorkspaces - Excluded workspaces.
 *
 * @returns {string[]}
 *
 * @since 0.0.0
 */
export function buildArguments(excludedWorkspaces) {
  return [
    'run',
    'build',
    '--',
    '--exclude-workspace',
    ...excludedWorkspaces,
  ];
}

/**
 * Lib - Scaffold Plan - Scaffold Concurrency.
 *
 * Limits parallel workspace checks to two on Windows and to at most four
 * elsewhere, never above the available parallelism.
 *
 * @param {NodeJS.Platform} platform            - Platform.
 * @param {number}          availableProcessors - Available processors.
 *
 * @returns {number}
 *
 * @since 0.0.0
 */
export function scaffoldConcurrency(platform, availableProcessors) {
  return (platform === 'win32') ? 2 : Math.min(4, availableProcessors);
}
