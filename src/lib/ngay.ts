import type { NgonNgu } from "@/data/ngon-ngu";

const THANG_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Ngày cho người đọc tiếng Anh: "23 Jan 2027" (23/1/2027 dễ bị đọc nhầm ngày và tháng). */
export function ngayEn(nam: number, thang: number, ngay: number): string {
  return `${ngay} ${THANG_EN[thang - 1]} ${nam}`;
}

/** YYYY-MM-DD thành ngày dễ đọc; tiếng Việt giữ dạng dd/mm/yyyy. */
export function ngayIsoDeDoc(iso: string, lang: NgonNgu): string {
  const [y, m, d] = iso.split("-");
  return lang === "en" ? ngayEn(Number(y), Number(m), Number(d)) : `${d}/${m}/${y}`;
}
