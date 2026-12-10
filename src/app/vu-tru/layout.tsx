// Font chữ nghiêng cho lồng đèn và các dòng ấm áp trong vũ trụ.
// Cormorant Garamond có bộ chữ tiếng Việt; bản chuyển sang Next.js trước đây quên nạp font này,
// nên máy rơi về Georgia và tách dấu (ví dụ "điều").
export default function VuTruLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&subset=vietnamese&display=swap"
      />
      {children}
    </>
  );
}
