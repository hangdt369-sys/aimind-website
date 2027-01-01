import type { Metadata } from "next";
import ThanTamTri from "@/components/trang/ThanTamTri";

export const metadata: Metadata = {
  title: "THÂN — Hiểu cơ thể để hiểu chính mình | AIMIND",
  description:
    "Khám phá hệ thần kinh, stress, giấc ngủ, vận động và các thực hành chăm sóc cơ thể khoa học. Hiểu THÂN là bước đầu tiên để hiểu mình.",
  keywords: ["hệ thần kinh", "stress", "giấc ngủ", "vận động", "chăm sóc cơ thể", "mobility", "AIMIND"],
};

export default function ThanPage() {
  return <ThanTamTri dao="than" />;
}
