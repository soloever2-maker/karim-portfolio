/** @type {import('next').NextConfig} */
const nextConfig = {
  // Widths capped at 2048: nothing on the site is shown wider than ~1070px, so 2x covers every screen.
  images: { formats: ['image/avif', 'image/webp'], deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048] },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'karim-portfolio-five-kappa.vercel.app' }],
        destination: 'https://madebykareem.com/:path*',
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
