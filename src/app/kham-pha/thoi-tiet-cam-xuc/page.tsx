import type { Metadata } from "next";
import Quiz from "./Quiz";

// Lối vào: mảnh Hồ nước trong vũ trụ (/vu-tru). Chưa có trang danh mục /kham-pha.
export const metadata: Metadata = {
  title: "Thời tiết cảm xúc · 15 câu tự nhìn lại | AIMIND",
  description:
    "15 câu, 4 phút, không cần email: nhìn lại cách bạn nhận diện, đón nhận, dừng lại và điều chỉnh cảm xúc trong 7 ngày gần đây. Không chẩn đoán.",
  alternates: { canonical: "/kham-pha/thoi-tiet-cam-xuc" },
};

export default function Page() {
  return <Quiz />;
}
