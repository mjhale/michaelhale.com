// @ts-check

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  turbopack: {
    // `import.meta.glob(..., { query: '?raw' })` loads these files as strings.
    rules: {
      './content/technologies/*.yml': {
        condition: { query: '?raw' },
        type: 'text',
      },
      './content/work/**/*.mdx': {
        condition: { query: '?raw' },
        type: 'text',
      },
    },
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // Optimized images are regenerated on demand, so keep them for 31 days
    // instead of the 4-hour default.
    minimumCacheTTL: 2678400,
  },
  async headers() {
    // Generated public assets keep their file names between builds, so they
    // are cached for a day and revalidated in the background, not forever.
    const cacheControl = {
      key: 'Cache-Control',
      value: 'public, max-age=86400, stale-while-revalidate=604800',
    };

    return [
      {
        source: '/work/:file(.+\\.(?:avif|gif|jpe?g|png|svg|webp))',
        headers: [cacheControl],
      },
      { source: '/images/:file+', headers: [cacheControl] },
      { source: '/technologies/:file+', headers: [cacheControl] },
    ];
  },
};

export default nextConfig;
