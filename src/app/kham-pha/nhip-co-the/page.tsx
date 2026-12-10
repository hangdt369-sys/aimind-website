import type { Metadata } from "next";
import Quiz from "./Quiz";

export const metadata: Metadata = {
  title: "Nhịp cơ thể — 12 câu lắng nghe cơ thể | AIMIND",
  description:
    "12 câu, khoảng 3–5 phút: tự quan sát giấc nghỉ, sức lực và cách bạn lắng nghe, đáp ứng nhu cầu cơ thể trong 7 ngày qua. Không chẩn đoán, không điểm sức khỏe, không cần tài khoản.",
};

export default function Page() {
  return <Quiz />;
}
