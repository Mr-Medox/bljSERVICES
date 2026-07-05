/** @type {import('next').NextConfig} */
const nextConfig = {
  // turbopack: {
  //   root: process.cwd(),
  // },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8000',
        pathname: '/storage/**',
      },
      {
        protocol: 'https',
        hostname: 'public.api.bljservices.com',
        port: '',
        pathname: '/storage/**',
      },
    ],
  },
};

export default nextConfig;