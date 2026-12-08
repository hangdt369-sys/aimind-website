import Script from "next/script";

// Microsoft Clarity: chỉ chạy khi có NEXT_PUBLIC_CLARITY_ID (lấy ở clarity.microsoft.com > Settings > Overview).
// Không có biến này thì không tải gì, nên môi trường dev và preview không bị đếm nhầm.
export default function Clarity() {
  const id = process.env.NEXT_PUBLIC_CLARITY_ID;
  if (!id || !/^[a-z0-9]{6,20}$/i.test(id)) return null;

  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(id)});`}
    </Script>
  );
}
