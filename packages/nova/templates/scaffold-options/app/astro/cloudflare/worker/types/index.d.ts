import type { Hono } from 'hono';

/**
 * Index.
 *
 * @since 0.0.0
 */
export type Index_Bindings_Assets = Fetcher;

export type Index_Bindings = {
  ASSETS: Index_Bindings_Assets;
};

export type Index_Env = {
  Bindings: Index_Bindings;
};

export type Index_App = Hono<Index_Env>;
