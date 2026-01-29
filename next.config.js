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
      // Proxy all /v2 requests (including nested paths) to external deployment, keeping /v2 in the URL
      {
        source: '/gsap-demos/kubo/:path*',
        destination: 'https://kubo-demo.vercel.app/:path*',
      },
    ]
  },
}

module.exports = nextConfig
