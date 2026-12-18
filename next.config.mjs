/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // The dev badge would sit on top of the round display.
  devIndicators: false,
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
