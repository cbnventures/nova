import {
  dxCodeStyle,
  dxIgnore,
  fwAstro,
  langJavascript,
  langTypescript,
  novaRules,
  runtimeBrowser,
  runtimeCloudflareWorkers,
} from '@cbnventures/nova/presets/eslint';

/**
 * ESLint Configuration.
 *
 * Composes Nova's browser, TypeScript, Astro, and Cloudflare Workers contracts
 * while keeping Worker runtime globals scoped strictly to the worker directory.
 *
 * @since 0.0.0
 */
export default [
  ...dxIgnore,
  ...dxCodeStyle,
  ...langJavascript,
  ...langTypescript,
  ...fwAstro,
  ...runtimeBrowser.map((config) => ({
    ...config,
    ignores: [
      ...(config['ignores'] ?? []),
      'worker/**',
    ],
  })),
  ...runtimeCloudflareWorkers.map((config) => ({
    ...config,
    files: ['worker/**/*'],
  })),
  {
    name: 'custom-tsconfig',
    files: [
      '**/*.cts',
      '**/*.mts',
      '**/*.ts',
      '**/*.tsx',
    ],
    languageOptions: {
      parserOptions: {
        project: [
          './tsconfig.app.json',
          './tsconfig.config.json',
          './tsconfig.tests.json',
          './tsconfig.worker.json',
        ],
      },
    },
  },
  ...novaRules,
  {
    name: 'custom-nova-rules',
    files: [
      '**/*.cjs',
      '**/*.cts',
      '**/*.js',
      '**/*.jsx',
      '**/*.mjs',
      '**/*.mts',
      '**/*.ts',
      '**/*.tsx',
    ],
    rules: {
      '@cbnventures/nova/no-inline-type-annotation': [
        'error',
        {
          ignoreFiles: ['./astro.config.mjs'],
        },
      ],
      '@cbnventures/nova/require-jsdoc-hierarchy': [
        'error',
        {
          anchorDirectories: [
            'src',
            'worker',
          ],
          ignoreFiles: [
            './astro.config.mjs',
            './eslint.config.mts',
            './vitest.config.mts',
          ],
          knownNames: {},
          stripDirectories: ['types'],
        },
      ],
      '@cbnventures/nova/require-kebab-case-filename': [
        'error',
        {
          extraExtensions: [],
          ignoreFiles: [
            './astro.config.mjs',
            './eslint.config.mts',
            './vitest.config.mts',
          ],
        },
      ],
    },
  },
];
