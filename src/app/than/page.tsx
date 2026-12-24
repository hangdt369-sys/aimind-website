import type { Metadata } from "next";
import TheBai from "@/components/cham-soc/TheBai";
import cs from "@/components/cham-soc/cham-soc.module.css";
import ThanTamTri from "@/components/trang/ThanTamTri";
import t from "@/components/trang/than-tam-tri.module.css";
import { getBaiChamSoc } from "@/lib/cham-soc";

export const metadata: Metadata = {
  title: "THÂN — Hiểu cơ thể để hiểu chính mình | AIMIND",
  description:
    "Khám phá hệ thần kinh, stress, giấc ngủ, vận động và các thực hành chăm sóc cơ thể khoa học. Hiểu THÂN là bước đầu tiên để hiểu mình.",
  keywords: ["hệ thần kinh", "stress", "giấc ngủ", "vận động", "chăm sóc cơ thể", "mobility", "AIMIND"],
};

export default function ThanPage() {
  return (
    <ThanTamTri dao="than">
      <section id="cham-soc-co-the" className={`${cs.trang} ${t.chamSoc}`}>
        <div className="container-main">
          <h2 className={t.h2}>Chăm sóc cơ thể tại nhà</h2>
          <p className={t.phu}>
            Bốn món nhỏ, bốn nếp chăm mình. Từ cung đình và y thư phương Đông đến nghiên cứu ngày nay, kèm cách làm nhẹ nhàng tại nhà.
          </p>
          <TheBai bai={getBaiChamSoc()} />
        </div>
      </section>
    </ThanTamTri>
  );
}
