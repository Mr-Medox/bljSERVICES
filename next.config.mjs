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
        // Explicitly match the root folder to force a trailing slash on the destination
        source: '/projects/:slug',
        destination: 'https://public.api.bljservices.com/storage/projects/:slug/',
      },
      {
        // Match explicit trailing slash just in case
        source: '/projects/:slug/',
        destination: 'https://public.api.bljservices.com/storage/projects/:slug/',
      },
      {
        // Match all other files (like css, js, images)
        source: '/projects/:slug/:path+',
        destination: 'https://public.api.bljservices.com/storage/projects/:slug/:path+',
      },
    ];
  },
};

export default nextConfig;