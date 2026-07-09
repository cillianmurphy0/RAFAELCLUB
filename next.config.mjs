/** @type {import('next').NextConfig} */
const nextConfig = {
  // Use webpack instead of Turbopack for Tailwind v4 PostCSS compatibility
  turbopack: undefined,
  output: 'export',
  trailingSlash: true,
  experimental: {},
};

export default nextConfig;
