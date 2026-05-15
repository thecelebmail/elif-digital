/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  reactStrictMode: true,
  
  async redirects() {
    return [
      {
        source: '/index',
        destination: '/',
        permanent: true, // 301 redirect - tells Google this is moved permanently
      },
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
      // Optional: Also handle trailing slashes
      {
        source: '/:path+/',
        destination: '/:path+',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;