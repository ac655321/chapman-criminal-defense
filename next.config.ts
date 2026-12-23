import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/news",
        destination: "/guides",
        permanent: true,
      },
      {
        source: "/news/:slug*",
        destination: "/guides",
        permanent: true,
      },
      {
        source: "/criminal-defense/theft-or-burglary",
        destination: "/criminal-defense/theft-burglary",
        permanent: true,
      },
      {
        source: "/criminal-defense/theft-or-burglary-charges",
        destination: "/criminal-defense/theft-burglary",
        permanent: true,
      },
      {
        source: "/criminal-defense/driving-while-intoxicated-dwi",
        destination: "/criminal-defense/dwi",
        permanent: true,
      },
      {
        source:
          "/deferred-adjudication/can-i-have-a-gun-if-i-plea-to-my-assault-family-member-case",
        destination: "/guides/deferred-adjudication-gun-rights-texas",
        permanent: true,
      },
      {
        source: "/category/deferred-adjudication",
        destination: "/research/deferred-adjudication-harris-county",
        permanent: true,
      },
      {
        source: "/tag/deferred-adjudication",
        destination: "/research/deferred-adjudication-harris-county",
        permanent: true,
      },
      {
        source: "/tag/firearm",
        destination: "/guides/deferred-adjudication-gun-rights-texas",
        permanent: true,
      },
      {
        source: "/tag/gun",
        destination: "/guides/deferred-adjudication-gun-rights-texas",
        permanent: true,
      },
      {
        source: "/category/news",
        destination: "/guides",
        permanent: true,
      },
      {
        source: "/sitemap",
        destination: "/criminal-defense",
        permanent: true,
      },
      {
        source: "/sitemap_index.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: "/login",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/research/texas-criminal-law-changes-2025",
        destination: "/guides/texas-criminal-law-changes-2025",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
