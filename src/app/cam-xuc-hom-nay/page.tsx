import type { Metadata } from "next";
import EmotionCheckin from "@/components/shared/EmotionCheckin";

// "Cảm xúc hôm nay": ghi nhận nhanh, dùng riêng được, không cần làm bài nào trước.
// Trang kết quả Thời tiết cảm xúc dẫn tới đây ở phần "Một việc nhỏ hôm nay".
export const metadata: Metadata = {
  title: "Cảm xúc hôm nay | AIMIND",
  description: "Dừng 30 giây để ghi nhận bạn đang thấy thế nào. Không chấm điểm, không gửi đi đâu.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div style={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#FAF9F6", padding: "2.5rem 1.25rem 4rem" }}>
      <div style={{ maxWidth: "560px", margin: "0 auto" }}>
        <EmotionCheckin />
      </div>
    </div>
  );
}
