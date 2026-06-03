import { createApp } from './app.js';
import { prisma } from './lib/prisma.js';

const port = Number.parseInt(process.env.PORT ?? '4000', 10);
const app = createApp();

const server = app.listen(port, () => {
  console.log(`Pharma API listening on http://localhost:${port}`);
});

let shuttingDown = false;

async function shutdown(signal) {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  console.log(`${signal} received, shutting down`);

  // Stop acc
  server.close(async () => {
    try {
      await prisma.$disconnect();
    } finally {
      process.exit(0);
    }
  });
}

process.on('SIGINT', () => {
  void shutdown('SIGINT');
});

process.on('SIGTERM', () => {
  void shutdown('SIGTERM');
});

process.on('SIGETERM', () => {
  void shutdown()
})