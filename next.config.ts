/** @type {import('next').NextConfig} */
const nextConfig = {
  // AI chat is disabled: send /chat visitors to the portfolio.
  // Delete this block to turn the chat page back on.
  async redirects() {
    return [{ source: '/chat', destination: '/', permanent: false }];
  },
  images: {
    domains: ['images.unsplash.com', 'assets.aceternity.com'],
  },
  eslint: {
    // Ne bloque PAS le build en cas d'erreurs eslint
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
