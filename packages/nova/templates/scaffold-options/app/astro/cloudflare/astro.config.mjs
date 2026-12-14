import http from 'node:http';

import { defineConfig } from 'astro/config';

/**
 * Astro Configuration - API Development Proxy Plugin.
 *
 * Forwards /api/* from `astro dev` to the local Hono Worker running under
 * `wrangler dev` so HMR and the API share one origin during development.
 *
 * @param {number} workerPort - Worker port.
 *
 * @returns {NonNullable<NonNullable<import('astro').AstroUserConfig['vite']>['plugins']>[number]}
 *
 * @since 0.0.0
 */
function apiDevProxyPlugin(workerPort) {
  return {
    name: 'api-dev-proxy',
    enforce: 'post',

    /**
     * Astro Configuration - API Development Proxy Plugin - Configure Server.
     *
     * Registers a post-hook middleware ahead of Astro's router so /api/* requests
     * reach the local Worker without altering production builds.
     *
     * @param {{ middlewares: { stack: { unshift: (item: { route: string; handle: (request: import('node:http').IncomingMessage, response: import('node:http').ServerResponse, next: () => void) => void }) => number } } }} server - Vite dev server.
     *
     * @returns {() => void}
     *
     * @since 0.0.0
     */
    configureServer(server) {
      return () => {
        server.middlewares.stack.unshift({
          route: '',
          handle: (request, response, next) => {
            if (request.url === undefined) {
              next();

              return;
            }

            const queryIndex = request.url.indexOf('?');
            const pathname = (queryIndex === -1) ? request.url : request.url.slice(0, queryIndex);

            if (
              pathname !== '/api'
              && pathname.startsWith('/api/') === false
            ) {
              next();

              return;
            }

            const proxyRequest = http.request({
              host: '127.0.0.1',
              port: workerPort,
              method: request.method,
              path: request.url,
              headers: request.headers,
            }, (proxyResponse) => {
              response.writeHead(proxyResponse.statusCode ?? 502, proxyResponse.headers);

              proxyResponse.pipe(response);

              return;
            });

            proxyRequest.on('error', () => {
              if (response.headersSent === false) {
                response.writeHead(502);

                response.end('dev proxy error');
              }

              return;
            });

            request.pipe(proxyRequest);

            return;
          },
        });

        return;
      };
    },
  };
}

/**
 * Astro Configuration - Trailing Slash Redirect Plugin.
 *
 * Mirrors the production Worker's `auto-trailing-slash` asset handling in local
 * development by issuing 308 redirects for extensionless paths without a slash.
 *
 * @returns {NonNullable<NonNullable<import('astro').AstroUserConfig['vite']>['plugins']>[number]}
 *
 * @since 0.0.0
 */
function trailingSlashRedirectPlugin() {
  return {
    name: 'trailing-slash-redirect',
    enforce: 'post',

    /**
     * Astro Configuration - Trailing Slash Redirect Plugin - Configure Server.
     *
     * Runs ahead of Astro's router so bare page links redirect cleanly in dev
     * while leaving API routes and Vite internals untouched.
     *
     * @param {{ middlewares: { stack: { unshift: (item: { route: string; handle: (request: import('node:http').IncomingMessage, response: import('node:http').ServerResponse, next: () => void) => void }) => number } } }} server - Vite dev server.
     *
     * @returns {() => void}
     *
     * @since 0.0.0
     */
    configureServer(server) {
      return () => {
        server.middlewares.stack.unshift({
          route: '',
          handle: (request, response, next) => {
            if (
              request.url === undefined
              || (
                request.method !== 'GET'
                && request.method !== 'HEAD'
              )
            ) {
              next();

              return;
            }

            const queryIndex = request.url.indexOf('?');
            const pathname = (queryIndex === -1) ? request.url : request.url.slice(0, queryIndex);
            const query = (queryIndex === -1) ? '' : request.url.slice(queryIndex);
            const lastSegment = pathname.slice(pathname.lastIndexOf('/') + 1);

            if (
              pathname.startsWith('/') === false
              || pathname.startsWith('//') === true
              || pathname.includes('\\') === true
              || pathname.endsWith('/') === true
              || pathname === '/api'
              || pathname.startsWith('/api/') === true
              || pathname.startsWith('/@') === true
              || pathname.startsWith('/_') === true
              || pathname.startsWith('/src/') === true
              || pathname.startsWith('/node_modules/') === true
              || lastSegment.includes('.') === true
            ) {
              next();

              return;
            }

            response.writeHead(308, { Location: `${pathname}/${query}` });

            response.end();

            return;
          },
        });

        return;
      };
    },
  };
}

/**
 * Astro - Config.
 *
 * Builds static Astro output under ./build/site to be served behind the Hono
 * Cloudflare Worker, with dev-only Vite plugins mirroring production routing.
 *
 * @since 0.0.0
 */
const config = defineConfig({
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  outDir: './build/site',
  output: 'static',
  trailingSlash: 'always',
  vite: {
    plugins: [
      apiDevProxyPlugin(8787),
      trailingSlashRedirectPlugin(),
    ],
  },
});

export default config;
