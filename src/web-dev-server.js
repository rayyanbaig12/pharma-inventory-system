import http from 'node:http';

process.env.NODE_ENV = process.env.NODE_ENV ?? 'development';
process.env.PHARMA_NEXT_DIST_DIR =
  process.env.PHARMA_NEXT_DIST_DIR ?? `.next-web-dev-${process.pid}`;
delete process.env.TURBOPACK;

const { default: next } = await import('next');

const port = Number.parseInt(process.env.PORT ?? '3000', 10);
const hostname = 'localhost';

const app = next({
  dev: true,
  webpack: true,
  dir: process.cwd(),
  hostname,
  port,
});

const handle = app.getRequestHandler();
let server;

async function shutdown(signal) {
  if (!server) {
    return;
  }

  console.log(`${signal} received, shutting down web dev server`);

  await app.close();

  await new Promise((resolve) => {
    server.close(() => resolve());
  });

  process.exit(0);
}

async function start() {
  await app.prepare();

  server = http.createServer((req, res) => {
    void handle(req, res);
  });

  server.listen(port, hostname, () => {
    console.log(`Pharma web dev server listening on http://${hostname}:${port}`);
  });
}

process.on('SIGINT', () => {
  void shutdown('SIGINT');
});

process.on('SIGTERM', () => {
  void shutdown('SIGTERM');
});

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
