import type { NextConfig } from 'next';

const headers = [
  { key: 'Content-Security-Policy', value: [
    "default-src 'none'", "base-uri 'none'", "frame-ancestors 'none'", "form-action 'none'",
    "script-src 'self'", "style-src 'self'", "style-src-attr 'unsafe-inline'",
    "font-src 'self'", "img-src 'self' data: https://*.steamstatic.com", "connect-src 'self'",
    "media-src 'self'"
  ].join('; ') },
  { key: 'Referrer-Policy', value: 'no-referrer' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];
const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: '/', headers },
      { source: '/es/:path*', headers },
      { source: '/en/:path*', headers },
      { source: '/escenas/:path*', headers },
      // The scene images and fonts are reused on each visit, but filenames
      // are stable across releases. Keep the browser cache short.
      {
        source: '/escenas/a/:file(.*\\.(?:webp|jpe?g|svg|png|woff2|mp4))',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=600' }],
      },
    ];
  },
  async redirects() {
    return ['/escenas', '/escenas/index.html', '/index.html'].map(source => ({
      source, destination: '/', permanent: true,
    }));
  },
};
export default nextConfig;
