import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // This array tells Next.js which external domains are safe to load images from.
    // The Wix image converter uses this domain.
    domains: ['static.wixstatic.com', 'files.wixstatic.com'], 
  },
  /* config options here */
};

export default nextConfig;
