import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

// Bài chăm sóc cơ thể (trụ Thân). Nội dung nằm trong content/cham-soc/*.json, Hanna duyệt 24/12/2026.
// Trong text, **chữ** là in đậm.

export type HinhChamSoc = { src: string; alt: string };

export type KhoiChamSoc =
  | { loai: "p" | "h" | "nhan"; text: string }
  | { loai: "y-chinh" | "ds" | "buoc"; y: string[] }
  | { loai: "bang"; cot: string[]; hang: string[][] }
  | { loai: "dong-tay"; dong: string[]; tay: string[] }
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

type Phan = { ten: string; khoi: KhoiChamSoc[] };

/** Chia bài thành từng phần theo tiêu đề; phần mở đầu trước tiêu đề đầu tiên không tính. */
function chiaPhan(bai: BaiChamSoc): Phan[] {
  const phan: Phan[] = [];
  for (const k of bai.khoi) {
    if (k.loai === "h") phan.push({ ten: k.text, khoi: [] });
    else phan.at(-1)?.khoi.push(k);
  }
  return phan;
}

/** Các phần có danh sách bước, cho mục "Hướng dẫn sử dụng" ở trang sản phẩm. Bỏ các đoạn "Chưa có…?" vì khách đang xem món đó. */
export function phanCachDung(bai: BaiChamSoc): Phan[] {
  return chiaPhan(bai)
    .filter((p) => p.khoi.some((k) => k.loai === "buoc"))
    .map((p) => ({ ten: p.ten, khoi: p.khoi.filter((k) => k.loai === "buoc" || (k.loai === "p" && !k.text.startsWith("**Chưa có"))) }));
}

/** Phần "Khi nào nên để … nghỉ?", cho mục "Lưu ý an toàn" ở trang sản phẩm. */
export function phanAnToan(bai: BaiChamSoc): KhoiChamSoc[] {
  return chiaPhan(bai).find((p) => p.ten.startsWith("Khi nào nên để"))?.khoi ?? [];
}
