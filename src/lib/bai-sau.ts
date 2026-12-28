import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { HinhChamSoc, KhoiChamSoc, NguonChamSoc } from "@/lib/cham-soc";

// Bài viết Thư viện bản sâu (từ 28/12/2026): nội dung nằm trong content/bai-viet/<slug>.json, cùng kiểu khối với bài phần Thân.
// Tiêu đề, tóm tắt, ngày đăng và bài liên quan vẫn ở src/lib/articles.ts. Bài chưa có tệp JSON thì dùng bố cục cũ.

export type BaiSau = {
  slug: string;
  moDau: string;
  phut: number;
  anhBia: HinhChamSoc;
  khoi: KhoiChamSoc[];
  hoiDap: { hoi: string; dap: string }[];
  nguonNhom: { ten: string; ds: NguonChamSoc[] }[];
  khamPha: { href: string; ten: string; text: string };
};

export function getBaiSau(slug: string): BaiSau | null {
  const tep = path.join(process.cwd(), "content", "bai-viet", `${slug}.json`);
  return existsSync(tep) ? (JSON.parse(readFileSync(tep, "utf8")) as BaiSau) : null;
}

/** Bản tiếng Anh của bài Thư viện, ở content/bai-viet-en. Thêm bài thì thêm cặp địa chỉ vào CAP_BAI (src/data/ngon-ngu.ts). */
export type BaiSauEn = BaiSau & {
  /** slug của bài tiếng Việt gốc. */
  goc: string;
  the: string;
  title: string;
  seoTitle: string;
  moTa: string;
  ngay: string;
};

export function getBaiSauEn(): BaiSauEn[] {
  const thuMuc = path.join(process.cwd(), "content", "bai-viet-en");
  return readdirSync(thuMuc)
    .filter((ten) => ten.endsWith(".json"))
    .map((ten) => JSON.parse(readFileSync(path.join(thuMuc, ten), "utf8")) as BaiSauEn)
    .sort((a, b) => a.the.localeCompare(b.the) || a.title.localeCompare(b.title));
}
