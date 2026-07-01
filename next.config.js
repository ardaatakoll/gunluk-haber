/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Haber görselleri farklı kaynak sitelerden geldiği için hepsine izin veriyoruz.
    remotePatterns: [{ protocol: "https", hostname: "**" }]
  }
};

module.exports = nextConfig;
