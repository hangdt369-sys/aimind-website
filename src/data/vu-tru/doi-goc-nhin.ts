// "Đổi góc nhìn: Ai đang quay quanh ai?" (Hằng duyệt 11/12/2026: chỉ Trái Đất và Mặt Trăng,
// không có "Ghi lại một dòng"). Khoa học giữ giản dị và không tuyệt đối. Bước cuối chỉ để một câu hỏi mở,
// không dùng vật lý để "chứng minh" điều gì về con người.
// nhan: "su-that" = sự thật có nguồn; "mo-phong" = hình mô phỏng, tỉ lệ đã đổi.

export type ChangDoiGocNhin = {
  id: string;
  ten: string;
  nhan: string;
  chu: string;
  so?: string;
  nguon?: { ten: string; url: string };
};

const FACT_TRAI_DAT = { ten: "NASA: Earth Fact Sheet", url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html" };

export const DOI_GOC_NHIN = {
  nut: "Đổi góc nhìn →",
  nutPhu: "Ai đang quay quanh ai?",
  chang: [
    {
      id: "mat-dat",
      ten: "Đứng trên Trái Đất",
      nhan: "Mô phỏng · bạn đang đứng ở Việt Nam",
      chu: "Từ chỗ bạn đứng, Mặt Trời mọc rồi lặn, như thể mọi thứ đang quay quanh bạn.",
      so: "Kéo ngang để cho thời gian chạy nhanh hay chậm.",
    },
    {
      id: "tren-cao",
      ten: "Nhìn từ trên cao",
      nhan: "Mô phỏng · thời gian đã tăng tốc",
      chu: "Bật qua lại giữa hai cách nhìn. Nhìn từ trên cao, Mặt Trời gần như đứng yên. Chính Trái Đất đang tự quay, mang theo chỗ bạn đứng.",
      so: "Trái Đất tự quay một vòng so với Mặt Trời mất khoảng 24 giờ.",
      nguon: FACT_TRAI_DAT,
    },
    {
      id: "tam-chung",
      ten: "Mặt Trăng và Trái Đất",
      nhan: "Mô phỏng · khoảng cách đã thu nhỏ",
      chu: "Mặt Trăng không quay quanh đúng tâm Trái Đất. Cả hai cùng quay quanh một điểm chung, gọi là tâm khối lượng chung (chấm vàng).",
      so: "Điểm này nằm bên trong Trái Đất, cách tâm khoảng 4.700 km.",
      nguon: { ten: "Britannica: barycenter", url: "https://www.britannica.com/science/barycenter" },
    },
    {
      id: "quanh-mat-troi",
      ten: "Cả cặp đi quanh Mặt Trời",
      nhan: "Mô phỏng · kích thước và khoảng cách đã đổi",
      chu: "Trong lúc đó, Trái Đất và Mặt Trăng cùng nhau đi quanh Mặt Trời.",
      so: "Tốc độ trung bình khoảng 30 km mỗi giây.",
      nguon: FACT_TRAI_DAT,
    },
    {
      id: "nhin-ve-minh",
      ten: "Từ vũ trụ, nhìn về mình",
      nhan: "Một liên tưởng mang tính biểu tượng, không phải khoa học",
      chu: "Có điều gì bạn đã nhìn quá lâu từ cùng một chỗ đứng?",
    },
  ] as ChangDoiGocNhin[],
  congTac: { matDat: "Từ mặt đất", trenCao: "Từ trên cao" },
  ban: "Bạn",
  tamChung: "Tâm chung",
  nutTiep: "Tiếp →",
  nutBoQua: "Dừng ở đây",
  nutLui: "Lùi ra xa →",
  nutVe: "Về tiểu hành tinh của tôi",
  nutTuDo: "Tự khám phá",
  nutQuayLai: "‹ Về Trái Đất",
};

export const DOI_GOC_NHIN_BAT = process.env.NEXT_PUBLIC_VU_TRU_DOI_GOC_NHIN !== "tat";
