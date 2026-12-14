import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static HTML export for GitHub Pages
  output: "export",
  // GitHub Pages does not support on-the-fly image optimization
  images: {
    unoptimized: true,
  },
  // Optional but helps with relative asset paths on some setups
  trailingSlash: true,
  // The app has two root layouts (photography and restaurant services), so the
  // site-wide 404 comes from src/app/global-not-found.tsx.
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
