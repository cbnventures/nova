import type {
  Shared_ChangelogEntry_Bump,
  Shared_ChangelogEntry_Category,
  Shared_ItemPrettyNames,
  Shared_NovaConfigAgent,
  Shared_NovaConfigDockerHubRecipeName,
  Shared_NovaConfigDockerRecipeName,
  Shared_NovaConfigEntityRole,
  Shared_NovaConfigEnvironmentProfile,
  Shared_NovaConfigGithubActionRecipeName,
  Shared_NovaConfigGithubRecipeName,
  Shared_NovaConfigLicenseRecipeName,
  Shared_NovaConfigMiscellaneousRecipeName,
  Shared_NovaConfigNovaConfigRecipeName,
  Shared_NovaConfigOperatingSystemFileName,
  Shared_NovaConfigOperatingSystemFilePlatform,
  Shared_NovaConfigPfsenseRecipeName,
  Shared_NovaConfigReadMeRecipeName,
  Shared_NovaConfigTsconfigRecipeName,
  Shared_NovaConfigWorkspace_Policy,
  Shared_NovaConfigWorkspace_Role,
  Shared_NovaConfigWorkspaceRecipeName,
  Shared_NovaConfigXcodegenRecipeName,
} from '../shared.d.ts';

/**
 * Lib - Item - Allowed Policies By Role.
 *
 * @since 0.11.0
 */
export type Lib_Item_AllowedPoliciesByRole_Project = Extract<Shared_NovaConfigWorkspace_Policy, 'freezable'>[];

export type Lib_Item_AllowedPoliciesByRole_Config = Extract<Shared_NovaConfigWorkspace_Policy, 'freezable' | 'trackable'>[];

export type Lib_Item_AllowedPoliciesByRole_Docs = Extract<Shared_NovaConfigWorkspace_Policy, 'freezable' | 'trackable'>[];

export type Lib_Item_AllowedPoliciesByRole_App = Extract<Shared_NovaConfigWorkspace_Policy, 'trackable'>[];

export type Lib_Item_AllowedPoliciesByRole_Package = Extract<Shared_NovaConfigWorkspace_Policy, 'trackable' | 'distributable'>[];

export type Lib_Item_AllowedPoliciesByRole_Tool = Extract<Shared_NovaConfigWorkspace_Policy, 'freezable' | 'trackable' | 'distributable'>[];

export type Lib_Item_AllowedPoliciesByRole_Template = Extract<Shared_NovaConfigWorkspace_Policy, 'freezable' | 'trackable'>[];

export type Lib_Item_AllowedPoliciesByRole = {
  project: Lib_Item_AllowedPoliciesByRole_Project;
  config: Lib_Item_AllowedPoliciesByRole_Config;
  docs: Lib_Item_AllowedPoliciesByRole_Docs;
  app: Lib_Item_AllowedPoliciesByRole_App;
  package: Lib_Item_AllowedPoliciesByRole_Package;
  tool: Lib_Item_AllowedPoliciesByRole_Tool;
  template: Lib_Item_AllowedPoliciesByRole_Template;
};

/**
 * Lib - Item - Allowed Recipes.
 *
 * @since 0.11.0
 */
export type Lib_Item_AllowedRecipes = readonly Shared_NovaConfigWorkspaceRecipeName[];

/**
 * Lib - Item - Recipes By Category.
 *
 * @since 0.21.0
 */
export type Lib_Item_RecipesByCategory_Github = readonly Shared_NovaConfigGithubRecipeName[];

export type Lib_Item_RecipesByCategory_GithubAction = readonly Shared_NovaConfigGithubActionRecipeName[];

export type Lib_Item_RecipesByCategory_Docker = readonly Shared_NovaConfigDockerRecipeName[];

export type Lib_Item_RecipesByCategory_DockerHub = readonly Shared_NovaConfigDockerHubRecipeName[];

export type Lib_Item_RecipesByCategory_License = readonly Shared_NovaConfigLicenseRecipeName[];

export type Lib_Item_RecipesByCategory_Miscellaneous = readonly Shared_NovaConfigMiscellaneousRecipeName[];

export type Lib_Item_RecipesByCategory_NovaConfig = readonly Shared_NovaConfigNovaConfigRecipeName[];

export type Lib_Item_RecipesByCategory_Pfsense = readonly Shared_NovaConfigPfsenseRecipeName[];

export type Lib_Item_RecipesByCategory_ReadMe = readonly Shared_NovaConfigReadMeRecipeName[];

export type Lib_Item_RecipesByCategory_Tsconfig = readonly Shared_NovaConfigTsconfigRecipeName[];

export type Lib_Item_RecipesByCategory_Xcodegen = readonly Shared_NovaConfigXcodegenRecipeName[];

export type Lib_Item_RecipesByCategory_PackageJson = readonly Shared_NovaConfigWorkspaceRecipeName[];

export type Lib_Item_RecipesByCategory = {
  'docker': Lib_Item_RecipesByCategory_Docker;
  'docker-hub': Lib_Item_RecipesByCategory_DockerHub;
  'github': Lib_Item_RecipesByCategory_Github;
  'github-action': Lib_Item_RecipesByCategory_GithubAction;
  'license': Lib_Item_RecipesByCategory_License;
  'miscellaneous': Lib_Item_RecipesByCategory_Miscellaneous;
  'nova-config': Lib_Item_RecipesByCategory_NovaConfig;
  'pfsense': Lib_Item_RecipesByCategory_Pfsense;
  'read-me': Lib_Item_RecipesByCategory_ReadMe;
  'tsconfig': Lib_Item_RecipesByCategory_Tsconfig;
  'xcodegen': Lib_Item_RecipesByCategory_Xcodegen;
  'package-json': Lib_Item_RecipesByCategory_PackageJson;
};

/**
 * Lib - Item - Operating System Files By Platform.
 *
 * @since 0.32.0
 */
export type Lib_Item_OperatingSystemFilesByPlatform = {
  [K in Shared_NovaConfigOperatingSystemFilePlatform]: readonly Shared_NovaConfigOperatingSystemFileName[];
};

/**
 * Lib - Item - Operating System File Patterns.
 *
 * @since 0.32.0
 */
export type Lib_Item_OperatingSystemFilePatterns = {
  [K in Shared_NovaConfigOperatingSystemFileName]: string;
};

/**
 * Lib - Item - Allowed Roles.
 *
 * @since 0.11.0
 */
export type Lib_Item_AllowedRoles = readonly [
  'project',
  'docs',
  'config',
  'app',
  'package',
  'tool',
  'template',
];

/**
 * Lib - Item - Allowed Agents.
 *
 * @since 0.20.0
 */
export type Lib_Item_AllowedAgents = readonly Shared_NovaConfigAgent[];

/**
 * Lib - Item - Agent Tool Paths.
 *
 * @since 0.56.0
 */
export type Lib_Item_AgentToolPaths_AgentToolPath = string;

export type Lib_Item_AgentToolPaths = readonly Lib_Item_AgentToolPaths_AgentToolPath[];

/**
 * Lib - Item - Reserved Dotenv Keys.
 *
 * @since 0.20.0
 */
export type Lib_Item_ReservedDotenvKeys = readonly [
  'NODE_ENV',
  'LOG_LEVEL',
  'LOG_TIME',
];

/**
 * Lib - Item - Environment Profiles.
 *
 * @since 0.42.0
 */
export type Lib_Item_EnvironmentProfiles = readonly Shared_NovaConfigEnvironmentProfile[];

/**
 * Lib - Item - Environment Control Keys.
 *
 * @since 0.59.0
 */
export type Lib_Item_EnvironmentControlKeys = readonly [
  'NOVA_ENV_PROFILE',
  'DEPLOY_ENVIRONMENT',
  'CLOUDFLARE_ENV',
];

/**
 * Lib - Item - Environment Profile Dotenv Files.
 *
 * @since 0.42.0
 */
export type Lib_Item_EnvironmentProfileDotenvFiles = readonly [
  '.env.development',
  '.env.development.sample',
  '.env.staging',
  '.env.staging.sample',
  '.env.production',
  '.env.production.sample',
];

/**
 * Lib - Item - Changelog Adjectives.
 *
 * @since 0.11.0
 */
export type Lib_Item_ChangelogAdjectives = readonly [
  'afraid',
  'bold',
  'brave',
  'bright',
  'brown',
  'calm',
  'clean',
  'cold',
  'cool',
  'dark',
  'deep',
  'dry',
  'fair',
  'fast',
  'few',
  'flat',
  'free',
  'full',
  'glad',
  'gold',
  'good',
  'great',
  'green',
  'hard',
  'hot',
  'keen',
  'kind',
  'lazy',
  'lean',
  'light',
  'long',
  'loud',
  'mean',
  'mild',
  'neat',
  'new',
  'nice',
  'odd',
  'old',
  'pale',
  'pink',
  'pure',
  'rare',
  'raw',
  'real',
  'red',
  'rich',
  'safe',
  'shy',
  'slim',
];

/**
 * Lib - Item - Changelog Category Bump Map.
 *
 * @since 0.11.0
 */
export type Lib_Item_ChangelogCategoryBumpMap = Record<Shared_ChangelogEntry_Category, Shared_ChangelogEntry_Bump>;

/**
 * Lib - Item - Changelog Category Opening Words.
 *
 * @since 0.39.0
 */
export type Lib_Item_ChangelogCategoryOpeningWords = Record<Shared_ChangelogEntry_Category, readonly string[]>;

/**
 * Lib - Item - Changelog Nouns.
 *
 * @since 0.11.0
 */
export type Lib_Item_ChangelogNouns = readonly [
  'ants',
  'bags',
  'bats',
  'beds',
  'bees',
  'birds',
  'boats',
  'books',
  'bugs',
  'cats',
  'cups',
  'dogs',
  'dots',
  'ducks',
  'eggs',
  'eyes',
  'fans',
  'fish',
  'foxes',
  'frogs',
  'goats',
  'hats',
  'hens',
  'hills',
  'jars',
  'keys',
  'kids',
  'kits',
  'maps',
  'mice',
  'moons',
  'nets',
  'owls',
  'pans',
  'paws',
  'pens',
  'pigs',
  'pots',
  'rats',
  'rugs',
  'seals',
  'shoes',
  'slugs',
  'socks',
  'stars',
  'toys',
  'trees',
  'vans',
  'walls',
  'waves',
];

/**
 * Lib - Item - Changelog Ordered Categories.
 *
 * @since 0.11.0
 */
export type Lib_Item_ChangelogOrderedCategories = readonly Shared_ChangelogEntry_Category[];

/**
 * Lib - Item - Changelog Valid Bumps.
 *
 * @since 0.11.0
 */
export type Lib_Item_ChangelogValidBumps = readonly [
  'major',
  'minor',
  'patch',
];

/**
 * Lib - Item - Changelog Valid Categories.
 *
 * @since 0.11.0
 */
export type Lib_Item_ChangelogValidCategories = readonly [
  'added',
  'updated',
  'fixed',
  'removed',
];

/**
 * Lib - Item - Changelog Verbs.
 *
 * @since 0.11.0
 */
export type Lib_Item_ChangelogVerbs = readonly [
  'ask',
  'bake',
  'bite',
  'blow',
  'boil',
  'burn',
  'buzz',
  'camp',
  'clap',
  'cook',
  'cry',
  'cut',
  'dig',
  'draw',
  'drop',
  'eat',
  'fall',
  'find',
  'flow',
  'fly',
  'fold',
  'glow',
  'grab',
  'grip',
  'grow',
  'hear',
  'help',
  'hide',
  'hold',
  'hunt',
  'jump',
  'kick',
  'land',
  'lead',
  'lean',
  'lift',
  'look',
  'melt',
  'move',
  'nail',
  'nap',
  'pack',
  'pick',
  'play',
  'pour',
  'pull',
  'push',
  'read',
  'ride',
  'ring',
];

/**
 * Lib - Item - Generic Protocols.
 *
 * @since 0.11.0
 */
export type Lib_Item_GenericProtocols = readonly [
  'http:',
  'https:',
];

/**
 * Lib - Item - Sync Roles.
 *
 * @since 0.11.0
 */
export type Lib_Item_SyncRoles = readonly Shared_NovaConfigWorkspace_Role[];

/**
 * Lib - Item - Valid Entity Roles.
 *
 * @since 0.11.0
 */
export type Lib_Item_ValidEntityRoles = readonly Shared_NovaConfigEntityRole[];

/**
 * Lib - Item - Side Effects ESNext Roles.
 *
 * @since 0.11.0
 */
export type Lib_Item_SideEffectsEsnextRoles = readonly Shared_NovaConfigWorkspace_Role[];

/**
 * Lib - Item - Types Module Roles.
 *
 * @since 0.11.0
 */
export type Lib_Item_TypesModuleRoles = readonly Shared_NovaConfigWorkspace_Role[];

/**
 * Lib - Item - Email Fields.
 *
 * @since 0.11.0
 */
export type Lib_Item_EmailFields = readonly [
  'bugs',
];

/**
 * Lib - Item - URL Fields.
 *
 * @since 0.11.0
 */
export type Lib_Item_UrlFields = readonly [
  'homepage',
  'repository',
  'bugs',
  'license',
  'logo',
  'documentation',
  'npm',
  'docker',
  'privacyPolicy',
  'termsOfUse',
];

/**
 * Lib - Item - Bundler Keys.
 *
 * @since 0.11.0
 */
export type Lib_Item_BundlerKeys = readonly [
  'types',
  'module',
  'sideEffects',
  'esnext',
];

/**
 * Lib - Item - Corepack Keys.
 *
 * @since 0.11.0
 */
export type Lib_Item_CorepackKeys = readonly [
  'packageManager',
];

/**
 * Lib - Item - Ecosystem Keys.
 *
 * @since 0.18.0
 */
export type Lib_Item_EcosystemKeys = readonly [
  'displayName',
];

/**
 * Lib - Item - Node Js Keys.
 *
 * @since 0.11.0
 */
export type Lib_Item_NodeJsKeys = readonly [
  'name',
  'main',
  'type',
  'exports',
  'imports',
];

/**
 * Lib - Item - npm Keys.
 *
 * @since 0.11.0
 */
export type Lib_Item_NpmKeys = readonly [
  'name',
  'version',
  'description',
  'keywords',
  'license',
  'homepage',
  'bugs',
  'author',
  'contributors',
  'funding',
  'repository',
  'exports',
  'main',
  'browser',
  'files',
  'bin',
  'man',
  'directories',
  'private',
  'publishConfig',
  'scripts',
  'allowScripts',
  'gypfile',
  'config',
  'workspaces',
  'engines',
  'os',
  'cpu',
  'libc',
  'devEngines',
  'dependencies',
  'devDependencies',
  'peerDependencies',
  'peerDependenciesMeta',
  'bundleDependencies',
  'bundledDependencies',
  'optionalDependencies',
  'overrides',
];

/**
 * Lib - Item - Sort Order Keys.
 *
 * @since 0.11.0
 */
export type Lib_Item_SortOrderKeys = readonly [
  'name',
  'displayName',
  'version',
  'description',
  'keywords',
  'license',
  'homepage',
  'bugs',
  'author',
  'contributors',
  'funding',
  'repository',
  'exports',
  'main',
  'type',
  'browser',
  'imports',
  'files',
  'bin',
  'man',
  'directories',
  'private',
  'publishConfig',
  'scripts',
  'allowScripts',
  'gypfile',
  'config',
  'workspaces',
  'packageManager',
  'engines',
  'os',
  'cpu',
  'libc',
  'devEngines',
  'dependencies',
  'devDependencies',
  'peerDependencies',
  'peerDependenciesMeta',
  'bundleDependencies',
  'optionalDependencies',
  'overrides',
  'types',
  'module',
  'sideEffects',
  'esnext',
];

/**
 * Lib - Item - Pretty Names Abbreviation.
 *
 * @since 0.15.0
 */
export type Lib_Item_PrettyNamesAbbreviation = Shared_ItemPrettyNames;

/**
 * Lib - Item - Pretty Names Brand.
 *
 * @since 0.11.0
 */
export type Lib_Item_PrettyNamesBrand = Shared_ItemPrettyNames;

/**
 * Lib - Item - Pretty Names Category.
 *
 * @since 0.11.0
 */
export type Lib_Item_PrettyNamesCategory = Shared_ItemPrettyNames;

/**
 * Lib - Item - Pretty Names Column Title.
 *
 * @since 0.11.0
 */
export type Lib_Item_PrettyNamesColumnTitle = Shared_ItemPrettyNames;

/**
 * Lib - Item - Pretty Names Keyword.
 *
 * @since 0.15.0
 */
export type Lib_Item_PrettyNamesKeyword = Shared_ItemPrettyNames;

/**
 * Lib - Item - Pretty Names Type.
 *
 * @since 0.11.0
 */
export type Lib_Item_PrettyNamesType = Shared_ItemPrettyNames;

/**
 * Lib - Item - Repository Protocols.
 *
 * @since 0.11.0
 */
export type Lib_Item_RepositoryProtocols = readonly [
  'git:',
  'git+https:',
  'git+ssh:',
  'git+http:',
  'https:',
  'http:',
];

/**
 * Lib - Item - Skip Directories.
 *
 * @since 0.11.0
 */
export type Lib_Item_SkipDirectories = readonly [
  '.astro',
  '.build',
  '.cxx',
  '.docusaurus',
  '.externalNativeBuild',
  '.gradle',
  '.kotlin',
  '.next',
  '.nuxt',
  '.output',
  '.parcel-cache',
  '.serverless',
  '.svelte-kit',
  '.swiftpm',
  '.turbo',
  '.vercel',
  '.vite',
  '.wrangler',
  'DerivedData',
  'Pods',
  'build',
  'captures',
  'coverage',
  'dist',
  'node_modules',
  'out',
  'target',
  'vendor',
  'xcuserdata',
];
