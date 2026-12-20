import type { NextConfig } from 'next';

const isDev = process.argv.indexOf('dev') !== -1;
if (!process.env.VELITE_STARTED && isDev) {
  process.env.VELITE_STARTED = '1';
  import('velite').then((m) => m.build({ watch: isDev, clean: !isDev }));
}

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    root: __dirname
  }
};

export default nextConfig;
