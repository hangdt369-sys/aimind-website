import type { Metadata } from "next";
import ThanTamTri from "@/components/trang/ThanTamTri";

export const metadata: Metadata = {
  title: "TRÍ — Tư duy phản biện & Khoa học con người | AIMIND",
  description:
    "Tư duy phản biện, thiên kiến nhận thức, não bộ, hormone, neuroscience — TRÍ giúp bạn không bị chính mình lừa và hiểu con người dựa trên nghiên cứu khoa học.",
  keywords: ["tư duy phản biện", "thiên kiến nhận thức", "não bộ", "neuroscience", "critical thinking", "cognitive bias", "AIMIND"],
};

export default function TriPage() {
  return <ThanTamTri dao="tri" />;
}
