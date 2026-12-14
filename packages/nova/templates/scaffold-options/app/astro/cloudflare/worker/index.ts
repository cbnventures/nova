import { Hono } from 'hono';

import type {
  Index_App,
  Index_Env,
} from './types/index.d.ts';

/**
 * Index - App.
 *
 * Handles Worker API routes and falls through to the Cloudflare ASSETS binding
 * for static Astro output built under ./build/site.
 *
 * @since 0.0.0
 */
const app: Index_App = new Hono<Index_Env>();

app.get('/api/health', (context) => context.json({ ok: true }));

app.all('*', (context) => context.env['ASSETS'].fetch(context.req.raw));

export default app;
