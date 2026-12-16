import type { Metadata } from "next";
import Compass from "./Compass";

export const metadata: Metadata = {
  title: "La bàn giá trị — điều gì quan trọng với bạn lúc này | AIMIND",
  description:
    "10 thẻ giá trị và 2 câu phản tư tùy chọn, khoảng 3–5 phút: tự xác định điều bạn coi trọng và ưu tiên trong giai đoạn này. Không điểm số, không xếp loại, không cần tài khoản.",
};

export default function Page() {
  return <Compass />;
}
