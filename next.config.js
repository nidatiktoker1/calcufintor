/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'calcufintor.vercel.app' }],
        destination: 'https://calcufintor.com/:path*',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
