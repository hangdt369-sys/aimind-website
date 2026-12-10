// Ba thiên thể đầu tiên của Vũ trụ AIMIND (GĐ1b).
// Dùng chung cho cảnh 3D (/vu-tru) và trang chữ (/vu-tru/<id>), để hai nơi luôn khớp mã và nội dung.
//
// CHỮ LÀ BẢN NHÁP, chờ chị Hằng duyệt trước khi mở cho người xem.
// "suThat" chỉ ghi điều có trong nguồn NASA kèm theo. Phần "anDu" là hình ảnh để tự soi,
// không phải khoa học, và luôn được ghi rõ như vậy trên giao diện.

export type ThienThe = {
  id: "mat-troi" | "trai-dat" | "mat-trang";
  ten: string;
  /** Câu hỏi gợi tò mò, hiện như tiêu đề tấm thẻ. */
  cauHoi: string;
  /** Một điều thật, ngắn, có nguồn. */
  suThat: string;
  nguon: { ten: string; url: string };
  /** Hình ảnh để tự soi (ẩn dụ). */
  anDu: string;
  /** Câu hỏi để người xem tự quan sát mình. */
  tuSoi: string;
  baiDoc: { slug: string; tieuDe: string };
};

export const THIEN_THE: ThienThe[] = [
  {
    id: "mat-troi",
    ten: "Mặt Trời",
    cauHoi: "Tia nắng đang chạm vào bạn đã rời Mặt Trời từ bao giờ?",
    suThat:
      "Khoảng 8 phút trước. Mặt Trời cách Trái Đất trung bình khoảng 150 triệu km, nên ánh sáng phải đi chừng 8 phút mới tới được chỗ bạn.",
    nguon: { ten: "NASA, Earth: Facts", url: "https://science.nasa.gov/earth/facts/" },
    anDu:
      "Có những nguồn ấm đến với ta từ rất xa và đã đi một quãng dài mới tới: một người thương, một thói quen nhỏ, một điều mình tin.",
    tuSoi: "Điều gì đang là nguồn sáng giữ bạn ấm lên mỗi ngày?",
    baiDoc: {
      slug: "hanh-phuc-that-su-den-tu-dau",
      tieuDe: "Hạnh phúc đến từ đâu? Điều nghiên cứu nói về quan hệ và dự đoán sai",
    },
  },
  {
    id: "trai-dat",
    ten: "Trái Đất",
    cauHoi: "Trong cả Hệ Mặt Trời, ta biết bao nhiêu nơi có sự sống?",
    suThat:
      "Chỉ một: Trái Đất. Theo NASA, đây là nơi duy nhất ta biết có sinh vật sống, và là hành tinh duy nhất trong Hệ Mặt Trời có nước lỏng trên bề mặt.",
    nguon: { ten: "NASA, Earth: Facts", url: "https://science.nasa.gov/earth/facts/" },
    anDu: "Cơ thể cũng là một Trái Đất nhỏ mà bạn đang sống trên đó mỗi ngày.",
    tuSoi: "Hôm nay cơ thể bạn đang cần điều gì?",
    baiDoc: {
      slug: "ngon-ngu-co-the-khi-tam-tri-tu-choi",
      tieuDe: "Cơ thể báo gì khi bạn nói mình ổn? Lắng nghe cảm giác cơ thể",
    },
  },
  {
    id: "mat-trang",
    ten: "Mặt Trăng",
    cauHoi: "Vì sao ta luôn chỉ thấy một mặt của Mặt Trăng?",
    suThat:
      "Vì Mặt Trăng tự quay một vòng mất đúng bằng thời gian nó đi một vòng quanh Trái Đất. Nhờ vậy, từ Trái Đất ta luôn thấy cùng một mặt, còn mặt kia luôn khuất.",
    nguon: { ten: "NASA, Tidal Locking", url: "https://science.nasa.gov/moon/tidal-locking/" },
    anDu: "Ai cũng có một mặt ít khi để người khác thấy. Mặt ấy không xấu, chỉ là chưa được nhìn tới.",
    tuSoi: "Mặt ít người thấy của bạn là gì?",
    baiDoc: {
      slug: "cam-xuc-bi-kim-nen-di-dau",
      tieuDe: "Kìm nén cảm xúc: nghiên cứu nói gì và bạn có thể thử gì",
    },
  },
];

/** Lời chào khi bước vào tiểu hành tinh, theo lời chị Hằng. */
export const LOI_CHAO = {
  tieuDe: "Bạn đã tới đây",
  than: "Đây là tiểu hành tinh của bạn, nơi là con người bạn và cách bạn nhìn thế giới.",
  goiY: "Ngẩng lên nhé: Mặt Trời, Trái Đất và Mặt Trăng đang ở trên bầu trời. Chạm vào để ghé thăm.",
};

/** Công tắc tắt nhanh: đặt NEXT_PUBLIC_VU_TRU_HE_MAT_TROI=tat trên Vercel rồi dựng lại là ẩn cả ba thiên thể. */
export const HE_MAT_TROI_BAT = process.env.NEXT_PUBLIC_VU_TRU_HE_MAT_TROI !== "tat";
