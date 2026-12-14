import type { Metadata } from "next";
import Quiz from "./Quiz";

export const metadata: Metadata = {
  title: "Chân dung tính cách — 20 phát biểu tự mô tả | AIMIND",
  description:
    "20 phát biểu (Mini-IPIP), khoảng 4–6 phút: tự mô tả xu hướng của bạn trên 5 chiều độc lập. Không gán kiểu, không xếp loại, không cần tài khoản.",
};

export default function Page() {
  return <Quiz />;
}
