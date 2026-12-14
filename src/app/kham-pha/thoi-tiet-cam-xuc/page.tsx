import type { Metadata } from "next";
import Quiz from "./Quiz";

// Lối vào: mảnh Hồ nước trong vũ trụ (/vu-tru). Chưa có trang danh mục /kham-pha.
export const metadata: Metadata = {
  title: "Thời tiết cảm xúc · 12 câu tự nhìn lại | AIMIND",
  description:
    "12 câu, 3 phút, không cần email: nhìn lại cách bạn nhận diện, đón nhận, dừng lại và điều chỉnh cảm xúc trong 4 tuần gần đây. Không chẩn đoán, không điểm số.",
  alternates: { canonical: "/kham-pha/thoi-tiet-cam-xuc" },
};

export default function Page() {
  return <Quiz />;
}
