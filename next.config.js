/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', 
  images: {
    domains: ['fakestoreapi.com', 'via.placeholder.com', 'images.unsplash.com'],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  swcMinify: true,
  reactStrictMode: true,
    poweredByHeader: false,

}

module.exports = nextConfig