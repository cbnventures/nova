import type {
  Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_Lines,
  Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_Options,
  Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_Returns,
  Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_RunnerOptions,
  Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_SerializedOptions,
  Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_SerializedRuntimePath,
} from '../types/lib/cookie-gate-demo-module.d.ts';

/**
 * Lib - Cookie Gate Demo Module - Generate Cookie Gate Demo Client Module.
 *
 * Builds the client module that mounts the demo banner in the browser. The site
 * title becomes the banner's organization name (a real banner's `entity_name`),
 * and the optional design and position pick the banner layout.
 *
 * @param {Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_Options} options - Options.
 *
 * @returns {Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_Returns}
 *
 * @since 0.65.0
 */
export function generateCookieGateDemoClientModule(options: Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_Options): Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_Returns {
  // Design and position are written only when set, so a plain `demo: true` module stays the same.
  const runnerOptions: Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_RunnerOptions = {
    entityName: options['entityName'],
    ...(options['design'] !== undefined) ? { design: options['design'] } : {},
    ...(options['position'] !== undefined) ? { position: options['position'] } : {},
  };
  const serializedOptions: Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_SerializedOptions = JSON.stringify(runnerOptions).replaceAll('<', '\\u003c');
  const serializedRuntimePath: Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_SerializedRuntimePath = JSON.stringify(options['runtimePath']);
  const lines: Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_Lines = [
    `import { Runner as LibCookieGateDemo } from ${serializedRuntimePath};`,
    '',
    'if (typeof window !== \'undefined\') {',
    `  new LibCookieGateDemo(window, ${serializedOptions}).mount();`,
    '}',
    '',
  ];

  return lines.join('\n');
}
