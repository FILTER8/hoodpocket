import path from "node:path";

const nextConfig = {
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        os: false,
        readline: false,
        child_process: false,
      };

      config.module.rules.push({
        test: /\.js$/,
        include: path.resolve("node_modules/fengari"),
        enforce: "pre",
        use: path.resolve("loaders/fengari-worker.cjs"),
      });
    }

    return config;
  },
};

export default nextConfig;
