/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ['image/avif', 'image/webp'] },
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
