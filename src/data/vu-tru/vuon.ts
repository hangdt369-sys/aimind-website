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

export const VUON_TOI_DA = 3;

export const VUON_MAC_DINH = { mau: "reu", mon: ["hoa", "luong", "ghe"] };

export const VUON_CHU = {
  nut: "Trang trí tiểu hành tinh",
  tieuDe: "Trang trí tiểu hành tinh",
  moTa: "Chọn màu đất và vài món để chăm nơi này. Khu vườn quanh ngọn đèn giữa là của bạn, ba vùng Thân, Tâm, Trí giữ nguyên.",
  mauDat: "Màu đất",
  chonMon: "Chọn tối đa 3 món",
  daChon: "đã chọn",
  thuTu: "Món chọn đầu tiên đứng phía sau, làm điểm nhấn.",
  ghiChu: "Chỉ lưu trên máy này. Miễn phí hết, không có món nào phải mở khóa.",
  xong: "Xong",
  datLai: "Về như ban đầu",
};

export const VUON = { mau: MAU_DAT, mon: MON_VUON, toiDa: VUON_TOI_DA, macDinh: VUON_MAC_DINH, chu: VUON_CHU };
