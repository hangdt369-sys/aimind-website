import type { Metadata } from "next";
import ThanTamTri from "@/components/trang/ThanTamTri";

export const metadata: Metadata = {
  title: "TÂM — Hiểu tâm lý để hiểu hành vi | AIMIND",
  description:
    "Vô thức, niềm tin cốt lõi, schema, attachment, cảm xúc — hiểu tâm lý dựa trên nghiên cứu để nhìn rõ hơn những mô thức cũ của mình.",
  keywords: ["vô thức", "niềm tin cốt lõi", "schema therapy", "attachment", "cảm xúc", "hành vi", "tâm lý học", "AIMIND"],
};

export default function TamPage() {
  return <ThanTamTri dao="tam" />;
}
