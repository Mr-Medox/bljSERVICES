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
  async redirects() {
    return [
      {
        source: '/projects/:slug/index.html',
        destination: '/projects/:slug/',
        permanent: true,
      },
    ];
  },
  // Proxy project files from Laravel storage
  async rewrites() {
    return [
      {
        source: '/projects/:slug/:path*',
        destination: 'https://public.api.bljservices.com/storage/projects/:slug/:path*',
      },
    ];
  },
};

export default nextConfig;