import type { Metadata } from "next";
import VuTru from "@/components/vu-tru/VuTru";

// GĐ1a: trang mới chạy song song với /khoang-troi-chung, chưa mở cho tìm kiếm.
export const metadata: Metadata = {
  title: "Vũ trụ AIMIND",
  robots: { index: false, follow: false },
};

export default function VuTruPage() {
  return <VuTru />;
}
