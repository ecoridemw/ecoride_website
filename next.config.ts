import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      {
        source: '/login-coming-soon',
        destination: 'https://app.ecoridemw.com/login',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;