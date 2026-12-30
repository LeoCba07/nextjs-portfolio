import type { NextConfig } from 'next';

const headers = [
  { key: 'Content-Security-Policy', value: [
    "default-src 'none'", "base-uri 'none'", "frame-ancestors 'none'", "form-action 'none'",
    "script-src 'self'", "style-src 'self'", "style-src-attr 'unsafe-inline'",
    "font-src 'self'", "img-src 'self' data: https://*.steamstatic.com", "connect-src 'self'"
  ].join('; ') },
  { key: 'Referrer-Policy', value: 'no-referrer' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];
const nextConfig: NextConfig = {
  async headers() {
    return [{ source: '/', headers }, { source: '/escenas/:path*', headers }];
  },
  async redirects() {
    return ['/escenas', '/escenas/index.html', '/index.html'].map(source => ({
      source, destination: '/', permanent: true,
    }));
  },
};
export default nextConfig;
