import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';

// During `npm run dev`, serve the files in /api the same way Vercel does in production,
// so you don't need the Vercel CLI to work locally.
function localApi() {
  return {
    name: 'local-vercel-api',
    configureServer(server) {
      server.middlewares.use('/api', async (req, res, next) => {
        const name = req.url.split('?')[0].replace(/^\/+|\/+$/g, '');
        if (!/^[\w-]+$/.test(name) || !existsSync(resolve('api', `${name}.js`))) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'application/json');
          return res.end(JSON.stringify({ error: 'Not found' }));
        }

        try {
          const { default: handler } = await server.ssrLoadModule(`/api/${name}.js`);
          const request = new Request(`http://${req.headers.host}${req.originalUrl}`, {
            method: req.method,
            headers: req.headers,
          });
          const response = await handler.fetch(request);
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (error) {
          console.error(error);
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'Local API error' }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Load every variable from .env (not just VITE_ ones) for the local API only.
  // These are never bundled into the browser code.
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));

  return {
    plugins: [localApi()],
  };
});
