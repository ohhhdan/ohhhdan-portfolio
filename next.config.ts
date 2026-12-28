import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/work/okta-threatinsight',
        destination: '/work/simulations-inside-the-course',
        permanent: true,
      },
      {
        source: '/portfolio',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/portfolio/',
        destination: '/work',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/portfolio/:slug',
        destination: '/portfolio/:slug/index.html',
      },
      {
        source: '/portfolio/:slug/',
        destination: '/portfolio/:slug/index.html',
      },
    ];
  },
  async headers() {
    const noindex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }];
    const portfolioSample = [
      ...noindex,
      {
        key: 'Content-Security-Policy',
        value: [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline'",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "img-src 'self' data: blob:",
          "font-src 'self' data: https://fonts.gstatic.com",
          "connect-src 'self' https://plane-sight.daniel-c-winter.workers.dev",
          "frame-ancestors 'self'",
        ].join('; '),
      },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    ];
    return [
      { source: '/admin/:path*', headers: noindex },
      { source: '/api/:path*', headers: noindex },
      { source: '/learn/:path*', headers: noindex },
      { source: '/portfolio/:path*', headers: portfolioSample },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
