import type { Metadata } from "next";
import Lens from "./Lens";

export const metadata: Metadata = {
  title: "Lăng kính tư duy — 8 tình huống đời thường | AIMIND",
  description:
    "8 tình huống hai bước để thực hành tách dữ kiện, nhìn nhiều góc, kiểm chứng và cập nhật nhận định. Không đo IQ, không điểm, không cần tài khoản.",
};

export default function Page() {
  return <Lens />;
}
