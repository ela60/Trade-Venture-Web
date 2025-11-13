/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/server/:path*", // Catch all requests starting with /server
        destination: "http://localhost:9999/api/v1/:path*", // Proxy requests to an external API
      },
    ];
  },
  images: {
    domains: ["i.ibb.co"],
  },
};

export default nextConfig;
