import type { NextConfig } from "next";
import { sanityDataset, sanityProjectId } from "./sanity/blog-config";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: `/images/${sanityProjectId}/${sanityDataset}/**`,
        search: "",
      },
    ],
  },
};

export default nextConfig;
