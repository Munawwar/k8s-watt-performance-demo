import fastify from 'fastify';
import fastifyStatic from '@fastify/static';
import fastifyCompress from '@fastify/compress';
import middie from '@fastify/middie';
import routes, { type RouteDefinition } from './routes/routes.ts';
import {
  publicURLPath,
  clientBuildDirectory,
  serverDefaultPort
} from './paths.ts';

const port = Number(process.env.PORT || serverDefaultPort);
const isProduction = process.env.NODE_ENV === 'production';

process.title = 'preact-mpa-template';

const app = fastify();

// Initialize Vite dev server in development mode
let viteDevServer = null;
if (!isProduction) {
  const { createDevServer } = await import('./vite-dev-server.ts');
  viteDevServer = await createDevServer();

  // Register middie to use Connect/Express middleware with Fastify
  await app.register(middie);

  // Use Vite's middleware for dev assets
  app.use(viteDevServer.middlewares);
}

// Serve static files (production build or public assets)
await app.register(fastifyCompress);
if (isProduction) {
  await app.register(fastifyStatic, {
    root: clientBuildDirectory,
    prefix: publicURLPath,
    immutable: true,
    maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
  });
}

// Declare routes
await Promise.all(routes.map(async ({
  method,
  pattern,
  middlewares = [],
  handler
}: RouteDefinition) => {
  app.route({
    method,
    url: pattern,
    preHandler: middlewares,
    handler: async (request, reply) => {
      try {
        const routeHandler = (await import(`./routes/${handler}`)).default;
        return routeHandler(request, reply);
      } catch (err) {
        console.error('Could not find handler file:', handler);
        throw err;
      }
    }
  });
}));

// Global error handler
app.setErrorHandler((error, request, reply) => {
  console.error(error);
  reply.status(500).send('Unexpected error');
});

try {
  await app.listen({ port, host: '0.0.0.0' });
  console.log(`Server running at http://localhost:${port}`);
  if (!isProduction) {
    console.log(`Vite HMR ready`);
  }
} catch (err) {
  console.error(err);
  process.exit(1);
}
