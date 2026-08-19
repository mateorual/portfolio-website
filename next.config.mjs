/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  trailingSlash: true,
  outputFileTracing: false,
  reactStrictMode: false,
  poweredByHeader: false,
  compress: true,
}

export default nextConfig;
