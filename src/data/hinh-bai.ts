// Hình minh họa đầu trang giới thiệu của từng bài (Hằng duyệt 14/12).
// Chỉ dùng ảnh trong bộ đã chốt; khung 3:2 như Thời tiết cảm xúc (HT-04).
import type { BaiId } from "@/data/nghien-cuu";

export const HINH_BAI: Partial<Record<BaiId, { src: string; alt: string }>> = {
  M01: {
    src: "/anh/bai/ht-01_bai_3x2_v1.jpg",
    alt: "An và bà Hòa ngồi cạnh nhau trên toa tàu, chung một bàn trà; bà chỉ ra cánh đồng ngoài cửa sổ. Hình minh họa.",
  },
  M03: {
    src: "/anh/bai/th-03_bai_3x2_v1.jpg",
    alt: "Khải đứng trên đỉnh núi lúc bình minh, nhắm mắt vươn vai, phía sau là những dãy núi phủ sương. Hình minh họa.",
  },
  M04: {
    src: "/anh/bai/nv-00_bai_3x2_v1.jpg",
    alt: "Năm người bạn đứng cạnh nhau: Minh, An, Lan, Khải và bà Hòa, mỗi người một dáng vẻ riêng. Hình minh họa.",
  },
  M05: {
    src: "/anh/bai/ht-03_bai_3x2_v1.jpg",
    alt: "Minh và Khải ngồi trên mỏm đá cạnh ngọn hải đăng, ánh đèn hải đăng quét qua bầu trời đêm. Hình minh họa.",
  },
  M06: {
    src: "/anh/bai/tr-03_bai_3x2_v1.jpg",
    alt: "Minh quỳ trên sân thượng, nhìn qua ống nhòm về phía thị trấn lên đèn. Hình minh họa.",
  },
};
