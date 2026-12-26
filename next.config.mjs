/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    const pages = [
      "about-us",
      "biometric-screening",
      "corporates",
      "brokers",
      "freetoolkit",
      "clients",
      "our-work",
      "contact",
    ];
    return [
      { source: "/index.html", destination: "/", permanent: true },
      ...pages.map((page) => ({
        source: `/${page}.html`,
        destination: `/${page}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
