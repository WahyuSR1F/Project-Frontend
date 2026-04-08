/** @type {import('next').NextConfig} */
const nextConfig = {
  // Wajib untuk Docker — generate file server.js standalone
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

export default nextConfig