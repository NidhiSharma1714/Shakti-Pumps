/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old static URLs keep working.
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page(products|resources|people|contact).html', destination: '/:page', permanent: true },
    ];
  },
};

export default nextConfig;
