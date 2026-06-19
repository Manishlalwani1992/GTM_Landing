/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'placehold.co' },
      { protocol: 'https', hostname: 'media.graphassets.com' },
      { protocol: 'https', hostname: '*.graphassets.com' },
    ],
  },
};

module.exports = nextConfig;
