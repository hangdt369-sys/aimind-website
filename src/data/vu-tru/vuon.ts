// Vườn giữa của tiểu hành tinh (nút "Trang trí tiểu hành tinh", tên chị Hằng chốt 11/12) (bản B++ chị Hằng duyệt ngày 11/12/2026).
// Chữ hiển thị cho người xem nằm ở đây để sau này dịch được. Lựa chọn của người xem chỉ lưu trên máy họ.

export type MauDat = { id: string; ten: string; hex: string };
export type MonVuon = { id: string; ten: string };

export const MAU_DAT: MauDat[] = [
  { id: "reu", ten: "Rêu", hex: "#8FBF74" },
  { id: "cat", ten: "Cát", hex: "#E9CF8F" },
  { id: "hong-dat", ten: "Hồng đất", hex: "#E2B3B0" },
  { id: "oai-huong", ten: "Oải hương", hex: "#C3B2E6" },
  { id: "da", ten: "Đá", hex: "#C9C6D6" },
  { id: "bien", ten: "Biển", hex: "#9CC9DE" },
];

export const MON_VUON: MonVuon[] = [
  { id: "hoa", ten: "Cây hoa hồng" },
  { id: "cay", ten: "Cây xanh" },
  { id: "luong", ten: "Luống rau" },
  { id: "ghe", ten: "Ghế đọc sách" },
  { id: "nha", ten: "Nhà nhỏ" },
  { id: "kinh", ten: "Kính viễn vọng" },
];

// Lữ khách: một người nhỏ đứng trong vườn, quay lưng ngắm trời. Không gắn nhãn nam hay nữ,
// không phải 5 nhân vật trong truyện. Chọn "Chỉ một chiếc đèn lồng" nếu không muốn có người (chị Hằng duyệt 11/12/2026).
export type LuKhach = { id: string; ten: string; toc: "ngan" | "dai" | "xoan" | "bui" | "bob"; mauToc: string; ao: string; quan: string; vay?: string; deo?: "balo" | "khan"; aoDai?: boolean; mu?: boolean };

// Màu và dáng lấy theo bản vẽ ý tưởng lu-khach_y-tuong_16x9_v1 (Canva).
export const LU_KHACH: LuKhach[] = [
  { id: "lk1", ten: "Tóc ngắn, áo mũ xanh đêm", toc: "ngan", mauToc: "#2A2321", ao: "#2F4A70", quan: "#EADCC0", mu: true },
  { id: "lk2", ten: "Tóc dài, áo len oải hương", toc: "dai", mauToc: "#2E211C", ao: "#B9A2DA", quan: "#7E9478" },
  { id: "lk3", ten: "Tóc xoăn, áo gạch, ba lô", toc: "xoan", mauToc: "#5A3626", ao: "#C8643A", quan: "#6E6B44", deo: "balo" },
  { id: "lk4", ten: "Búi tóc, áo len xanh lá, khăn", toc: "bui", mauToc: "#4A3226", ao: "#8FA27E", quan: "#EADCC0", deo: "khan" },
  { id: "lk5", ten: "Tóc ngang vai, áo mưa vàng", toc: "bob", mauToc: "#A0482A", ao: "#E3AE3A", quan: "#5E7898", aoDai: true, mu: true },
  { id: "lk6", ten: "Tóc bạc, áo len xanh, váy dài", toc: "bob", mauToc: "#B5AFA6", ao: "#5A7396", quan: "#F1E8D6", vay: "#F1E8D6" },
];

export const LU_KHACH_KHONG = "den";

export const VUON_TOI_DA = 3;

export const VUON_MAC_DINH = { mau: "reu", mon: ["hoa", "luong", "ghe"], nguoi: LU_KHACH_KHONG };

export const VUON_CHU = {
  nut: "Trang trí tiểu hành tinh",
  tieuDe: "Trang trí tiểu hành tinh",
  moTa: "Chọn màu đất và vài món để chăm nơi này. Khu vườn quanh ngọn đèn giữa là của bạn, ba vùng Thân, Tâm, Trí giữ nguyên.",
  mauDat: "Màu đất",
  chonMon: "Chọn tối đa 3 món",
  daChon: "đã chọn",
  thuTu: "Món chọn đầu tiên đứng phía sau, làm điểm nhấn.",
  ghiChu: "Chỉ lưu trên máy này. Miễn phí hết, không có món nào phải mở khóa.",
  nguoi: "Người ở đây",
  nguoiMoTa: "Một người nhỏ đứng trong vườn, ngắm trời. Bạn đổi lúc nào cũng được.",
  chiDen: "Chỉ một chiếc đèn lồng",
  xong: "Xong",
  datLai: "Về như ban đầu",
};

export const VUON = { mau: MAU_DAT, mon: MON_VUON, nguoi: LU_KHACH, khongNguoi: LU_KHACH_KHONG, toiDa: VUON_TOI_DA, macDinh: VUON_MAC_DINH, chu: VUON_CHU };
