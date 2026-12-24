import { useEffect, useRef } from "react";

// Nút "Tiếp theo" nằm cuối trang. Sang câu hoặc bước mới thì đưa màn hình về dòng tiến độ ngay trên câu hỏi
// (phần tử có data-dau-cau), nếu không câu hỏi mới nằm khuất phía trên.
// cau: null khi chưa vào phần câu hỏi. Lần đầu có câu thì không cuộn: veDauTrang() ở nút "Bắt đầu" đã lo.
export function useVeDauCau(cau: string | null) {
  const truoc = useRef<string | null>(null);
  useEffect(() => {
    const cu = truoc.current;
    truoc.current = cau;
    if (cu === null || cau === null || cu === cau) return;
    const dau = document.querySelector("[data-dau-cau]");
    if (!dau) return;
    // 64px là menu dính phía trên, thêm 16px cho thoáng.
    const y = dau.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
  }, [cau]);
}
