import type { ManhGhepId } from "@/data/manh-ghep";
import type { ResultModel } from "@/lib/kham-pha/models";

// Tóm tắt kết quả mỗi bài khám phá, lưu trên máy này để vũ trụ 3D mở đúng mảnh ghép (scene.js đọc khóa này).
// Chỉ lưu tên kết quả, % chính và link mở lại kết quả (mã ngắn), không lưu email hay tên người dùng.
export const MANH_GHEP_KEY = "aimind_manh_ghep_v1";

export type TomTatManh = { ket: string; phan: string | null; link: string; ngay: string };

export function luuManhGhep(model: ResultModel): ManhGhepId | null {
  if (!model.profile) return null;
  const tomTat: TomTatManh = {
    ket: model.profile.name,
    phan: model.heroPercent ? `${model.heroPercent.label} ${model.heroPercent.value}%` : null,
    link: `${model.path}/ket-qua?r=${model.code}`,
    ngay: new Date().toISOString(),
  };
  try {
    const cur = JSON.parse(localStorage.getItem(MANH_GHEP_KEY) || "null") as Record<string, unknown> | null;
    const next = { ...(cur && typeof cur === "object" ? cur : {}), [model.manh]: tomTat };
    localStorage.setItem(MANH_GHEP_KEY, JSON.stringify(next));
  } catch {
    // Trình duyệt chặn lưu trữ thì vũ trụ vẫn chạy, chỉ là mảnh ghép chưa mở.
  }
  return model.manh;
}

// Thời tiết cảm xúc (M02) có khuôn kết quả riêng, nên lưu tóm tắt cho mảnh ghép Cảm xúc (t4) bằng tên kết quả đã tính.
export function luuManhGhepM02(code: string, ket: string): void {
  const tomTat: TomTatManh = { ket, phan: null, link: `/kham-pha/thoi-tiet-cam-xuc/ket-qua?r=${code}`, ngay: new Date().toISOString() };
  try {
    const cur = JSON.parse(localStorage.getItem(MANH_GHEP_KEY) || "null") as Record<string, unknown> | null;
    localStorage.setItem(MANH_GHEP_KEY, JSON.stringify({ ...(cur && typeof cur === "object" ? cur : {}), t4: tomTat }));
  } catch {}
}
