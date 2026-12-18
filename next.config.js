const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  reactStrictMode: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // 移除 standalone 输出模式
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ["@mui/icons-material", "@mui/material"],
  },
  webpack: (config) => {
    config.resolve.fallback = { fs: false, path: false };
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": path.resolve(__dirname, "src"),
    };

    // 禁用缓存
    config.cache = false;
    // 优化元数据处理
    config.optimization = {
      ...config.optimization,
      minimize: true,
      splitChunks: {
        chunks: "all",
        maxInitialRequests: 25,
        minSize: 20000,
        maxSize: 24000000,
      },
    };

    return config;
  },
};

module.exports = nextConfig;
