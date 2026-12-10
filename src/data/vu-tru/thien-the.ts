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
  /** (Không còn hiện trên thẻ: lớp 1 dùng suThat theo ý chị Hằng 10/12.) */
  nhanh: string;
  /** Lớp 1, Khám phá: điều thật kèm nguồn, hiện ngay khi mở thẻ. */
  suThat: string;
  nguon: { ten: string; url: string };
  /** Lớp 2: câu mở đầu (nếu khác lớp 1), rồi vài đoạn ngắn về khoa học và hiện tượng liên quan. */
  suThatSau?: string;
  hieuSau: string[];
  nguonSau: { ten: string; url: string };
  /** Lớp 3, Chiêm nghiệm. Hình ảnh để tự soi (ẩn dụ). */
  anDu: string;
  /** Câu hỏi để người xem tự quan sát mình. */
  tuSoi: string;
  baiDoc: { slug: string; tieuDe: string };
  /** Một dòng ấm áp, mang tính biểu tượng, hiện ở cuối thẻ. */
  loiAm: string;
};

export const THIEN_THE: ThienThe[] = [
  {
    id: "mat-troi",
    ten: "Mặt Trời",
    cauHoi: "Ánh nắng bạn đang thấy đã phải đi bao lâu mới tới được chỗ bạn?",
    nhanh: "Khoảng 8 phút. Ánh nắng đang chạm vào bạn đã rời Mặt Trời từ chừng 8 phút trước.",
    suThat:
      "Khoảng 8 phút. Mặt Trời ở rất xa, trung bình khoảng 150 triệu km, nên dù ánh sáng đi cực nhanh vẫn mất chừng 8 phút mới tới Trái Đất. Nghĩa là Mặt Trời bạn đang thấy là Mặt Trời của 8 phút trước.",
    nguon: { ten: "NASA, Earth: Facts", url: "https://science.nasa.gov/earth/facts/" },
    hieuSau: [
      "Mặt Trời là một quả cầu khí rất nóng, chủ yếu là hydro và heli. Ở lõi, hydro liên tục kết hợp thành heli và tỏa ra năng lượng. Đó là nguồn của ánh nắng.",
      "Bề mặt Mặt Trời luôn sôi động như một nồi khí đang cuộn. Những vùng tối bạn thấy gọi là vết đen Mặt Trời: chúng mát hơn xung quanh một chút nên trông tối hơn.",
    ],
    nguonSau: { ten: "NASA, Sun: Facts", url: "https://science.nasa.gov/sun/facts/" },
    anDu:
      "Có những nguồn ấm đến với ta từ rất xa và đã đi một quãng dài mới tới: một người thương, một thói quen nhỏ, một điều mình tin.",
    tuSoi: "Điều gì đang là nguồn sáng giữ bạn ấm lên mỗi ngày?",
    baiDoc: {
      slug: "hanh-phuc-that-su-den-tu-dau",
      tieuDe: "Hạnh phúc đến từ đâu? Điều nghiên cứu nói về quan hệ và dự đoán sai",
    },
    loiAm: "Bạn không cần lúc nào cũng rực rỡ. Có những ngày, còn giữ được chút ấm cho mình đã là đủ.",
  },
  {
    id: "trai-dat",
    ten: "Trái Đất",
    cauHoi: "Trong cả Hệ Mặt Trời, ta biết bao nhiêu nơi có sự sống?",
    nhanh: "Trái Đất là nơi duy nhất trong Hệ Mặt Trời mà chúng ta biết có sự sống.",
    suThat:
      "Chỉ một: Trái Đất. Theo NASA, đây là nơi duy nhất ta biết có sinh vật sống, và là hành tinh duy nhất trong Hệ Mặt Trời có nước lỏng trên bề mặt.",
    suThatSau:
      "Theo NASA, Trái Đất là nơi duy nhất mà chúng ta biết có sinh vật sống, và là hành tinh duy nhất trong Hệ Mặt Trời có nước lỏng trên bề mặt.",
    nguon: { ten: "NASA, Earth: Facts", url: "https://science.nasa.gov/earth/facts/" },
    hieuSau: [
      "Khoảng 71% bề mặt Trái Đất là nước. Bầu khí quyển, chủ yếu là nitơ và oxy, giữ ấm và che chắn sự sống khỏi phần lớn bức xạ có hại từ Mặt Trời.",
      "Trái Đất tự quay một vòng mất khoảng 24 giờ, nên mới có ngày và đêm. Trong vũ trụ này, bạn cũng thấy một nửa Trái Đất được nắng chiếu, nửa kia chìm trong đêm.",
    ],
    nguonSau: { ten: "NASA, Earth: Facts", url: "https://science.nasa.gov/earth/facts/" },
    anDu: "Cơ thể cũng là một Trái Đất nhỏ mà bạn đang sống trên đó mỗi ngày.",
    tuSoi: "Hôm nay cơ thể bạn đang cần điều gì?",
    baiDoc: {
      slug: "ngon-ngu-co-the-khi-tam-tri-tu-choi",
      tieuDe: "Cơ thể báo gì khi bạn nói mình ổn? Lắng nghe cảm giác cơ thể",
    },
    loiAm:
      "Giữa một khoảng không rộng lớn, sự sống đã tìm được cách tồn tại trên hành tinh này. Bạn cũng là một phần của sự sống ấy. Trước cả những điều bạn đã làm được hay chưa làm được, bạn đã có mặt ở đây.",
  },
  {
    id: "mat-trang",
    ten: "Mặt Trăng",
    cauHoi: "Vì sao ta luôn chỉ thấy một mặt của Mặt Trăng?",
    nhanh: "Vì Mặt Trăng tự quay một vòng mất đúng bằng thời gian nó đi một vòng quanh Trái Đất.",
    suThat:
      "Vì Mặt Trăng tự quay một vòng mất đúng bằng thời gian nó đi một vòng quanh Trái Đất. Nhờ vậy, từ Trái Đất ta luôn thấy cùng một mặt, còn mặt kia luôn khuất.",
    nguon: { ten: "NASA, Tidal Locking", url: "https://science.nasa.gov/moon/tidal-locking/" },
    hieuSau: [
      "Mặt Trăng mất khoảng 27 ngày để đi một vòng quanh Trái Đất, và cũng mất chừng ấy để tự quay một vòng. Hai nhịp trùng nhau nên nó luôn hướng một mặt về phía ta. Hiện tượng này gọi là khóa thủy triều.",
      "Mặt bên kia không phải lúc nào cũng tối. Nó vẫn nhận nắng như mặt ta thấy, chỉ là từ Trái Đất ta không nhìn tới được.",
    ],
    nguonSau: { ten: "NASA, Tidal Locking", url: "https://science.nasa.gov/moon/tidal-locking/" },
    anDu: "Ai cũng có một mặt ít khi để người khác thấy. Mặt ấy không xấu, chỉ là chưa được nhìn tới.",
    tuSoi: "Mặt ít người thấy của bạn là gì?",
    baiDoc: {
      slug: "cam-xuc-bi-kim-nen-di-dau",
      tieuDe: "Kìm nén cảm xúc: nghiên cứu nói gì và bạn có thể thử gì",
    },
    loiAm: "Phần ít ai thấy ở bạn cũng là bạn, và cũng xứng đáng được thương như phần ai cũng thấy.",
  },
];

/** Lời chào khi bước vào tiểu hành tinh, theo lời chị Hằng. */
export const LOI_CHAO = {
  tieuDe: "Bạn đã tới đây",
  than: "Đây là tiểu hành tinh của bạn, nơi là con người bạn và cách bạn nhìn thế giới.",
  am: "Dù bạn mang theo điều gì tới đây, nơi này luôn có chỗ cho bạn.",
  goiY: "Ngẩng lên nhé: Mặt Trời, Trái Đất và Mặt Trăng đang ở trên bầu trời. Chạm vào để ghé thăm.",
};

/** Công tắc tắt nhanh: đặt NEXT_PUBLIC_VU_TRU_HE_MAT_TROI=tat trên Vercel rồi dựng lại là ẩn cả ba thiên thể. */
export const HE_MAT_TROI_BAT = process.env.NEXT_PUBLIC_VU_TRU_HE_MAT_TROI !== "tat";
