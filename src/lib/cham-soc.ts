import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

// Bài chăm sóc cơ thể (trụ Thân). Nội dung nằm trong content/cham-soc/*.json, Hanna duyệt 24/12/2026.
// Trong text, **chữ** là in đậm, [chữ](/duong-dan) là liên kết trong trang.

export type HinhChamSoc = { src: string; alt: string };

export type KhoiChamSoc =
  | { loai: "p" | "h" | "nhan"; text: string }
  | { loai: "y-chinh" | "ds" | "buoc"; y: string[] }
  | { loai: "bang"; cot: string[]; hang: string[][] }
  | { loai: "dong-tay"; dong: string[]; tay: string[]; tenDong?: string; tenTay?: string }
  | ({ loai: "bieu-do"; nguon: string; cao: number } & HinhChamSoc)
  | ({ loai: "anh" | "tom-tat" } & HinhChamSoc);

export type NguonChamSoc = { ten: string; url: string; loai: string };

export type BaiChamSoc = {
  slug: string;
  thuTu: number;
  ten: string;
  title: string;
  seoTitle: string;
  moTa: string;
  moDau: string;
  ngay: string;
  phut: number;
  anhBia: HinhChamSoc;
  anhThe: HinhChamSoc;
  khoi: KhoiChamSoc[];
  hoiDap: { hoi: string; dap: string }[];
  tenNguonDong?: string;
  nguonDong: NguonChamSoc[];
  nguonNay: NguonChamSoc[];
};

export const TAG_CHAM_SOC = { ten: "Chăm sóc cơ thể", mau: "#8A7346" };
export const duongDanChamSoc = (slug: string) => `/than/cham-soc/${slug}`;

export function getBaiChamSoc(): BaiChamSoc[] {
  const directory = path.join(process.cwd(), "content", "cham-soc");
  return readdirSync(directory)
    .filter((name) => name.endsWith(".json"))
    .map((name) => JSON.parse(readFileSync(path.join(directory, name), "utf8")) as BaiChamSoc)
    .sort((a, b) => a.thuTu - b.thuTu);
}

/** "Cách dùng gua sha mặt" thành "cach-dung-gua-sha-mat", dùng làm mỏ neo cho mục lục. */
export function neo(text: string): string {
  return text
    .toLowerCase()
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
