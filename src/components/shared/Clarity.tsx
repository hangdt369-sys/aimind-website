import Script from "next/script";

// Microsoft Clarity. ID dự án không phải bí mật (nó hiện trong mã nguồn trang), nên đặt mặc định ở đây;
// có thể ghi đè bằng NEXT_PUBLIC_CLARITY_ID. Chỉ chạy ở bản Production trên Vercel,
// nên máy dev và bản preview không bị đếm nhầm vào số liệu thật.
const DEFAULT_CLARITY_ID = "zprmyp4sua";

export default function Clarity() {
  if (process.env.VERCEL_ENV !== "production") return null;
  const id = process.env.NEXT_PUBLIC_CLARITY_ID || DEFAULT_CLARITY_ID;
  if (!/^[a-z0-9]{6,20}$/i.test(id)) return null;

  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(id)});`}
    </Script>
  );
}
