import type { NextConfig } from 'next';

const apiBaseUrl = process.env.PHARMA_API_BASE_URL ?? 'http://localhost:4000';
const devDistDir =
  process.env.PHARMA_NEXT_DIST_DIR ?? `.next-web-dev-${process.pid}`;
const distDir =
  process.env.PHARMA_NEXT_DIST_DIR ??
  (process.env.NODE_ENV === 'development' ? devDistDir : '.next-prod');

const nextConfig: NextConfig = {
  distDir,
  cleanDistDir: false,
  experimental: {
    cpus: 1,
    mcpServer: false,
    workerThreads: true,
    webpackBuildWorker: false,
  },
  async rewrites() {
    return [
      {
        source: '/backend-api/:path*',
        destination: `${apiBaseUrl}/api/:path*`,
      },
      {
        source: '/backend-health/:path*',
        destination: `${apiBaseUrl}/health/:path*`,
      },
    ];
  },
};

export default nextConfig;
