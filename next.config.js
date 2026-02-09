/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/resume',
        destination: '/resume.pdf',
      },
      // Proxy all /v2 requests (including nested paths) to external deployment, keeping /v2 in the URL
      {
        source: '/v2/:path*',
        destination: 'https://moe-mak-potfolio.vercel.app/:path*',
      },
      // Proxy all /kobo requests (including nested paths) to external deployment, keeping /kobo in the URL
      {
        source: '/kobo/:path*',
        destination: 'https://kubo-demo.vercel.app/:path*',
      },
      // Proxy all /iris requests (including nested paths) to external deployment, keeping /iris in the URL
      {
        source: '/iris/:path*',
        destination: 'https://iris-alpha-ivory.vercel.app/:path*',
      },
    ]
  },
}

module.exports = nextConfig
