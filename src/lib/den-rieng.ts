// Đèn của khách trên máy này. Cùng ngăn lưu với vũ trụ (DEN_KEY trong scene.js),
// nên đèn thả ở trang chủ cũng bay quanh tiểu hành tinh của khách.

const NGAN = "vu_tru_den_v1";
const TOI_DA = 60;
/** "Tâm sự" trong danh sách loại đèn của vũ trụ. */
export const LOAI_TAM_SU = 1;

export type KhoaDen = { id: string; khoa: string };
export type DenRieng = { id: string; type: number; text: string; t: number; srv?: KhoaDen; vis?: "shared" | "review" };

type Kho = Pick<Storage, "getItem" | "setItem">;

function doc(kho: Kho): DenRieng[] {
  try {
    const a = JSON.parse(kho.getItem(NGAN) ?? "[]");
    return Array.isArray(a) ? a : [];
  } catch {
    return [];
  }
}

/** Trả về mã đèn, hoặc null khi trình duyệt không cho lưu. */
export function themDen(kho: Kho, text: string, t: number): string | null {
  const ds = doc(kho);
  const so = ds.reduce((n, d) => Math.max(n, parseInt(String(d?.id).replace(/\D/g, ""), 10) || 0), 0) + 1;
  const id = `m${so}`;
  try {
    kho.setItem(NGAN, JSON.stringify([...ds, { id, type: LOAI_TAM_SU, text, t }].slice(-TOI_DA)));
    return id;
  } catch {
    return null;
  }
}

export function ganKhoa(kho: Kho, id: string, srv: KhoaDen, vis: "shared" | "review"): void {
  try {
    kho.setItem(NGAN, JSON.stringify(doc(kho).map((d) => (d.id === id ? { ...d, srv, vis } : d))));
  } catch {
    // Đèn vẫn còn trên máy ở dạng riêng tư.
  }
}

export function xoaDen(kho: Kho, id: string): void {
  try {
    kho.setItem(NGAN, JSON.stringify(doc(kho).filter((d) => d.id !== id)));
  } catch {
    // Không ghi được thì không còn gì để xóa.
  }
}
