import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

/** Một khối trong bài: đoạn văn, lời thoại, ngắt cảnh, câu nhấn, hình. */
export type KhoiBai =
  | { loai: "p"; text: string }
  | { loai: "loi"; text: string }
  | { loai: "nhan"; text: string }
  | { loai: "ngat" }
  | { loai: "anh"; src: string; alt: string; chu?: string; tacGiaAnh?: string };

export interface HinhBai {
  src: string;
  alt: string;
  chu?: string;
  /** Tác giả ảnh, ví dụ "FOX / Pexels". */
  tacGiaAnh?: string;
}

export interface BaiLienQuan {
  href: string;
  ten: string;
  vi: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  summary: string;
  paragraphs: string[];
  /** Tùy chọn: nếu có thì trang bài dùng các khối này thay cho paragraphs. */
  blocks?: KhoiBai[];
  anhBia?: HinhBai;
  /** Tên tác giả hiển thị. Bỏ trống thì là Hanna Dang. */
  tacGia?: string;
  the?: string[];
  lienQuan?: BaiLienQuan[];
}

export function getBlogPosts(): BlogPost[] {
  const directory = path.join(process.cwd(), "content", "blog");
  return readdirSync(directory)
    .filter((name) => name.endsWith(".json"))
    .map((name) => {
      const post = JSON.parse(readFileSync(path.join(directory, name), "utf8"));
      return { ...post, slug: name.slice(0, -5) } as BlogPost;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Các khối để hiển thị: bài cũ chỉ có paragraphs thì mỗi đoạn là một khối. */
export function khoiCua(post: BlogPost): KhoiBai[] {
  if (post.blocks?.length) return post.blocks;
  return post.paragraphs.map((text) => ({ loai: "p" as const, text }));
}

/** Số phút đọc, tính 220 chữ mỗi phút (tiếng Việt đọc chậm hơn tiếng Anh một chút). */
export function phutDoc(post: BlogPost): number {
  const chu = khoiCua(post).reduce((n, k) => n + ("text" in k ? k.text.split(/\s+/).length : 0), 0);
  return Math.max(1, Math.round(chu / 220));
}

/** "2026-12-23" → "23 tháng 12, 2026". */
export function ngayViet(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return y && m && d ? `${d} tháng ${m}, ${y}` : iso;
}

/** Tác giả của bài; bài không ghi tác giả là của Hanna Dang. */
export function tacGiaCua(post: BlogPost): string {
  return post.tacGia?.trim() || "Hanna Dang";
}
