import { anhCuaBai } from "@/data/anh-bai-viet";
import { KE_SACH } from "@/data/ke-sach";
import { articles } from "@/lib/articles";
import { getBaiSauEn } from "@/lib/bai-sau";
import { TAG_CHAM_SOC, duongDanChamSoc, getBaiChamSoc } from "@/lib/cham-soc";
import type { BaiTim } from "@/lib/tim-bai";

const SO_BAI_MOI = 6;
const THU_TU = KE_SACH.flatMap((k) => k.ngan.flatMap((n) => n.bai));
const theoKe = (ds: BaiTim[]) => ds.sort((a, b) => THU_TU.indexOf(a.slug) - THU_TU.indexOf(b.slug));

/** Mọi bài trong Thư viện, theo đúng thứ tự trên kệ (src/data/ke-sach.ts). */
export function getTatCaBai(): BaiTim[] {
  return theoKe([
    ...getBaiChamSoc().map((b) => ({ slug: b.slug, href: duongDanChamSoc(b.slug), title: b.title, tag: TAG_CHAM_SOC.ten, doc: `${b.phut} phút`, tomTat: b.moTa, anh: `/anh/thu-vien/nho/${b.slug}.jpg` })),
    ...articles.map((a) => ({ slug: a.slug, href: `/kien-thuc/bai-viet/${a.slug}`, title: a.title, tag: a.tag, doc: a.readTime, tomTat: a.excerpt, anh: anhCuaBai(a.slug)?.nho })),
  ]);
}

/** slug của vài bài mới nhất. Cùng ngày đăng thì giữ thứ tự trong articles.ts. */
export function getBaiMoi(): string[] {
  return [...articles]
    .sort((a, b) => (b.datePublished ?? "").localeCompare(a.datePublished ?? ""))
    .slice(0, SO_BAI_MOI)
    .map((a) => a.slug);
}

/** Bài đã có bản tiếng Anh. slug là slug bài gốc, để tra cùng một kệ. */
export function getTatCaBaiEn(): BaiTim[] {
  return theoKe([
    ...getBaiChamSoc("en").map((b) => ({ slug: b.goc ?? b.slug, href: duongDanChamSoc(b.slug, "en"), title: b.title, tag: b.ten, doc: `${b.phut} min`, tomTat: b.moTa, anh: b.goc && `/anh/thu-vien/nho/${b.goc}.jpg` })),
    ...getBaiSauEn().map((b) => ({ slug: b.goc, href: duongDanChamSoc(b.slug, "en"), title: b.title, tag: b.the, doc: `${b.phut} min`, tomTat: b.moTa, anh: anhCuaBai(b.goc)?.nho })),
  ]);
}
