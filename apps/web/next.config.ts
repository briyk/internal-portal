import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { configuredBackendUrl } from "./src/lib/api/origin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const backendUrl = configuredBackendUrl();

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return {
      beforeFiles: backendUrl
        ? [
            {
              source: "/api/v1/:path*",
              destination: `${backendUrl}/api/v1/:path*`,
            },
          ]
        : [],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default withNextIntl(nextConfig);
