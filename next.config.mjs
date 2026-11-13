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
  },
};

export default nextConfig;
