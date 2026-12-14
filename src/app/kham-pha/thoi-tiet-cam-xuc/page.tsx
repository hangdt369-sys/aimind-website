import type { Metadata } from "next";
import Quiz from "./Quiz";

// Chưa mở lối vào cho khách (PR 2 mở mảnh Hồ nước): tạm không cho công cụ tìm kiếm lập chỉ mục.
export const metadata: Metadata = {
  title: "Thời tiết cảm xúc · 12 câu tự nhìn lại | AIMIND",
  description:
    "12 câu, 3 phút, không cần email: nhìn lại cách bạn nhận diện, đón nhận, dừng lại và điều chỉnh cảm xúc trong 4 tuần gần đây. Không chẩn đoán, không điểm số.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Quiz />;
}
