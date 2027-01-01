import { anhCuaBai } from "@/data/anh-bai-viet";
import { articles } from "@/lib/articles";
import { TAG_CHAM_SOC, duongDanChamSoc, getBaiChamSoc } from "@/lib/cham-soc";
import { CHU_DE, type BaiTim } from "@/lib/tim-bai";

const SO_BAI_MOI = 5;

/** Mọi bài trong Thư viện: vài bài mới nhất đứng đầu, còn lại xếp xen kẽ sáu chủ đề để khách thấy đủ loại chuyện. */
export function getTatCaBai(): BaiTim[] {
  const bai: BaiTim[] = [
    ...getBaiChamSoc().map((b) => ({ href: duongDanChamSoc(b.slug), title: b.title, tag: TAG_CHAM_SOC.ten, doc: `${b.phut} phút`, tomTat: b.moTa, anh: `/anh/thu-vien/nho/${b.slug}.jpg` })),
    ...articles.map((a) => ({ href: `/kien-thuc/bai-viet/${a.slug}`, title: a.title, tag: a.tag, doc: a.readTime, tomTat: a.excerpt, anh: anhCuaBai(a.slug)?.nho })),
  ];
  // Cùng ngày đăng thì giữ thứ tự trong articles.ts.
  const moi = [...articles]
    .sort((a, b) => (b.datePublished ?? "").localeCompare(a.datePublished ?? ""))
    .slice(0, SO_BAI_MOI)
    .flatMap((a) => bai.filter((b) => b.href.endsWith(`/${a.slug}`)));
  const nhom = CHU_DE.map((c) => bai.filter((b) => c.tag.includes(b.tag) && !moi.includes(b)));
  const dai = Math.max(...nhom.map((n) => n.length));
  return [...moi, ...Array.from({ length: dai }, (_, i) => nhom.flatMap((n) => n.slice(i, i + 1))).flat()];
}
