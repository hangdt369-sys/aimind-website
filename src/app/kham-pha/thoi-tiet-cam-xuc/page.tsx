import type { Metadata } from "next";
import Quiz from "./Quiz";

export const metadata: Metadata = {
  title: "Thời tiết cảm xúc — 12 câu tự quan sát | AIMIND",
  description:
    "12 câu, khoảng 3–5 phút: tự quan sát cách bạn nhận diện, chấp nhận, phản ứng và điều chỉnh cảm xúc trong 4 tuần gần đây. Không cần tài khoản, không chẩn đoán, không điểm số.",
};

export default function Page() {
  return <Quiz />;
}
