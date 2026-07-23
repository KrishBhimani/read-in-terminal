import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // A stray lockfile in a parent folder can make Next.js infer the wrong
  // workspace root; pin it to this project explicitly.
  turbopack: { root: path.join(__dirname) },
};

export default nextConfig;
