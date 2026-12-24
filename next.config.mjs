/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [{ source: "/khoang-troi-chung", destination: "/khoang-troi-chung.html" }];
  },
  async redirects() {
    return [
      { source: "/kien-thuc/bai-viet", destination: "/thu-vien", permanent: true },
      { source: "/than/cham-soc", destination: "/than#cham-soc-co-the", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/khoang-troi-chung(.html)?",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
