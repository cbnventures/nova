import type { NovaPresetCookieGateDemoDesign, NovaPresetCookieGateDemoPosition } from '../../../nova-config.d.ts';

/**
 * Lib - Cookie Gate Demo Module - Generate Cookie Gate Demo Client Module.
 *
 * @since 0.65.0
 */
export type Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_OptionsEntityName = string;

export type Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_OptionsRuntimePath = string;

export type Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_OptionsDesign = NovaPresetCookieGateDemoDesign | undefined;

export type Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_OptionsPosition = NovaPresetCookieGateDemoPosition | undefined;

export type Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_Options = {
  entityName: Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_OptionsEntityName;
  runtimePath: Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_OptionsRuntimePath;
  design?: Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_OptionsDesign;
  position?: Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_OptionsPosition;
};

export type Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_Returns = string;

export type Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_RunnerOptionsEntityName = string;

export type Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_RunnerOptionsDesign = NovaPresetCookieGateDemoDesign;

export type Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_RunnerOptionsPosition = NovaPresetCookieGateDemoPosition;

export type Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_RunnerOptions = {
  entityName: Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_RunnerOptionsEntityName;
  design?: Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_RunnerOptionsDesign;
  position?: Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_RunnerOptionsPosition;
};

export type Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_SerializedOptions = string;

export type Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_SerializedRuntimePath = string;

export type Lib_CookieGateDemoModule_GenerateCookieGateDemoClientModule_Lines = string[];
