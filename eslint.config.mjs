import nextVitals from "eslint-config-next/core-web-vitals";

const config = [
  ...nextVitals,
  {
    // Next.js 16 / ESLint 9 thêm vài luật mới. Mã hiện có cố ý dùng các mẫu này
    // (đọc localStorage trong useEffect; link <a> tới /vu-tru để tải lại cảnh 3D sạch),
    // nên tạm để mức cảnh báo, không đổi hành vi khi nâng phiên bản.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "@next/next/no-html-link-for-pages": "warn",
    },
  },
  { ignores: [".next/**", "node_modules/**", "public/**", "next-env.d.ts"] },
];

export default config;
