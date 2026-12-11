// Values copied from Vercel's "Sensitive" variables arrive as the literal text
// "[SENSITIVE]". Treat those (and malformed public URLs) as unset so the build
// and server don't crash on `new URL(...)`; the code already handles missing
// values by switching those features off until a real value is set.
for (const [key, value] of Object.entries(process.env)) {
  if (typeof value !== 'string') continue;
  const v = value.trim();
  if (v === '[SENSITIVE]') {
    delete process.env[key];
    continue;
  }
  if (key.startsWith('NEXT_PUBLIC_') && key.endsWith('_URL') && v) {
    try {
      new URL(v);
    } catch {
      delete process.env[key];
    }
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    remotePatterns: [],
    domains: ['thedivinetarot.com', 'www.thedivinetarot.com'],
    formats: ['image/avif', 'image/webp'],
    // Keep optimized remote images in Next's image cache for one week.
    // This reduces repeat origin fetches; version image URLs when replacing assets.
    minimumCacheTTL: 60 * 60 * 24 * 7,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    forceSwcTransforms: true,
    // Headless Chromium for the tarot report PDFs must not be bundled.
    serverComponentsExternalPackages: ['@sparticuz/chromium', 'puppeteer-core'],
    outputFileTracingIncludes: {
      '/api/tarot-report/**': ['./node_modules/@sparticuz/chromium/bin/**'],
    },
  },
  env: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  },
  async redirects() {
    // The reading tool now lives on its own subdomain. Send anyone hitting
    // the old in-app path (old links, bookmarks, search results) straight
    // there. Query params (e.g. ?upgrade=1) are passed through automatically.
    return [
      {
        source: '/reading',
        destination: 'https://reading.thedivinetarotonline.com/',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Public tarot card artwork is not content-hashed, so use a bounded
        // browser cache. Change filenames when replacing an image.
        source: '/card_img/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=604800, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'accelerometer=(), camera=(), geolocation=(), gyroscope=(), microphone=(), payment=(), usb=()',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'off',
          },
        ],
      },
    ];
  },
};

const { withSentryConfig } = require('@sentry/nextjs');

module.exports = withSentryConfig(nextConfig, {
  org: process.env.SENTRY_ORG || 'sitelytc-digital-media',
  project: process.env.SENTRY_PROJECT || 'sentry-bisque-branch',

  silent: !process.env.CI,

  widenClientFileUpload: true,
  widenHttpClientTimeout: true,

  webpack: {
    automaticVercelMonitors: true,
    treeshake: {
      removeDebugLogging: true,
    },
  },
});
