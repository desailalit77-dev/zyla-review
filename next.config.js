const security = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
];
module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true }, // we do not use next/image; keeps the image optimizer endpoint off
  experimental: { serverActions: { bodySizeLimit: '3mb' } },
  async headers() { return [{ source: '/:path*', headers: security }]; },
};
