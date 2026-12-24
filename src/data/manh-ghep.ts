// 6 mảnh ghép của Bản đồ nội tâm: một tên duy nhất dùng chung cho bài test, email và vũ trụ 3D.
// Tên theo đề xuất 14/12 (chị Hằng duyệt hướng "Mảnh ghép"; bảng tên đang chờ chị chốt).
// id là mã công trình trong vũ trụ 3D (scene.js), không đổi.

export type ManhGhepId = "t1" | "t4" | "t2" | "t3" | "t5" | "th";

export type ManhGhep = {
  id: ManhGhepId;
  /** Tên ngắn, ví dụ "Gắn bó". Tên đầy đủ: `Mảnh ghép ${ten}`. */
  ten: string;
  /** Tên bài người dùng làm để mở mảnh ghép này. */
  bai: string;
  /** Đường dẫn bài. */
  duongDan: string;
  /** Công trình trên tiểu hành tinh. */
  congTrinh: string;
  /** Đảo chứa công trình. */
  dao: "Tâm" | "Trí" | "Thân";
  /** Hình chụp mảnh ghép từ vũ trụ 3D, dùng trong email (tỉ lệ 2:1). */
  hinhEmail: string;
};

export const MANH_GHEP: Record<ManhGhepId, ManhGhep> = {
  t1: { id: "t1", ten: "Gắn bó", bai: "Bản đồ nội tâm", duongDan: "/kham-pha/ban-do-noi-tam", congTrinh: "Cây cầu", dao: "Tâm", hinhEmail: "/anh/email/manh-ghep-gan-bo_email_2x1_v1.jpg" },
  t4: { id: "t4", ten: "Cảm xúc", bai: "Thời tiết cảm xúc", duongDan: "/kham-pha/thoi-tiet-cam-xuc", congTrinh: "Hồ nước", dao: "Tâm", hinhEmail: "/anh/email/manh-ghep-cam-xuc_email_2x1_v1.jpg" },
  t2: { id: "t2", ten: "Tính cách", bai: "Chân dung tính cách", duongDan: "/kham-pha/chan-dung-tinh-cach", congTrinh: "Tinh thể", dao: "Trí", hinhEmail: "/anh/email/manh-ghep-tinh-cach_email_2x1_v1.jpg" },
  t3: { id: "t3", ten: "Giá trị", bai: "La bàn giá trị", duongDan: "/kham-pha/la-ban-gia-tri", congTrinh: "Hải đăng", dao: "Trí", hinhEmail: "/anh/email/manh-ghep-gia-tri_email_2x1_v1.jpg" },
  t5: { id: "t5", ten: "Tư duy", bai: "Lăng kính tư duy", duongDan: "/kham-pha/lang-kinh-tu-duy", congTrinh: "Đài quan sát", dao: "Trí", hinhEmail: "/anh/email/manh-ghep-tu-duy_email_2x1_v1.jpg" },
  th: { id: "th", ten: "Cơ thể", bai: "Nhịp cơ thể", duongDan: "/kham-pha/nhip-co-the", congTrinh: "Dãy núi", dao: "Thân", hinhEmail: "/anh/email/manh-ghep-co-the_email_2x1_v1.jpg" },
};

export const LOGO_EMAIL = "/anh/email/logo-aimind_email_v1.png";

export function tenManhGhep(id: ManhGhepId): string {
  return `Mảnh ghép ${MANH_GHEP[id].ten}`;
}

/** Tên tiếng Anh của mảnh ghép, dùng trong email (đề xuất 24/12/2026, chờ Hanna duyệt). */
export const MANH_GHEP_EN: Record<ManhGhepId, { ten: string; congTrinh: string; dao: string }> = {
  t1: { ten: "Attachment piece", congTrinh: "The bridge", dao: "Heart Island" },
  t4: { ten: "Emotions piece", congTrinh: "The lake", dao: "Heart Island" },
  t2: { ten: "Personality piece", congTrinh: "The crystal", dao: "Mind Island" },
  t3: { ten: "Values piece", congTrinh: "The lighthouse", dao: "Mind Island" },
  t5: { ten: "Thinking piece", congTrinh: "The observatory", dao: "Mind Island" },
  th: { ten: "Body piece", congTrinh: "The mountains", dao: "Body Island" },
};
