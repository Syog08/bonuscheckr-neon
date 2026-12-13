/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Removed 13 Dec 2026 (Sergey OK): off-topic predictions and World Cup pages.
      { source: '/predictions', destination: '/', permanent: true },
      { source: '/guides/the-gap-issue-:n', destination: '/guides', permanent: true },
      { source: '/guides/best-crypto-sportsbooks-world-cup-2026', destination: '/casinos/cloudbet-welcome-package', permanent: true },
      { source: '/guides/follow-the-crowd-or-beat-the-book', destination: '/casinos/cloudbet-welcome-package', permanent: true },
      {
        source: '/guides/ukgc-2026-bonus-rules',
        destination: '/guides/casino-bonus-wagering-requirements',
        permanent: true,
      },
      {
        // Old URL still reported as 404 in Search Console.
        source: '/guides/uk-10x-wagering-cap-2025',
        destination: '/guides/casino-bonus-wagering-requirements',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
