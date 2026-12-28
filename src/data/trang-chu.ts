// Chữ của trang chủ, hai ngôn ngữ. Bản tiếng Anh do Hanna duyệt 24/12/2026.
import { BRAND_TAGLINE, BRAND_TAGLINE_EN } from "@/data/brand";
import { DEN_CHUNG_CHU } from "@/data/vu-tru/den";
import type { NgonNgu } from "@/data/ngon-ngu";

export type LoaiCamXuc = "nhe" | "nang" | "khac";

export interface ChuTrangChu {
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  ogAlt: string;
  /** Nhãn nhỏ dưới tranh minh họa. */
  hinhMinhHoa: string;
  title: string;
  lead: string;
  nutVuTru: string;
  /** Đưa xuống phần sáu bài ngay trên trang chủ (#bat-dau). */
  nutChonBai: string;
  /** Chỉ có ở bản tiếng Anh: báo trước phần nào còn là tiếng Việt. */
  ghiChuNgonNgu?: string;
  altDau: string;
  kinh: { title: string; lead: string; aria: string; dung: string; chay: string };
  homNay: {
    title: string;
    lead: string;
    aria: string;
    tu: { chu: string; dap: string; loai: LoaiCamXuc }[];
    /** Câu thứ hai, theo loại cảm xúc. */
    loi: Record<LoaiCamXuc, string>;
    /** Gợi ý một bài, chỉ hiện khi cảm xúc không phải loại nhẹ. */
    goiY: { chu: string; href: string };
  };
  batDau: {
    title: string;
    lead: string;
    /** href khớp với danh mục bài khám phá của cùng ngôn ngữ; tên và thời lượng lấy từ danh mục. */
    bai: { href: string; can: string; anh: string }[];
    xemHet: string;
  };
  doc?: { title: string; lead: string; phutDoc: string; blog: string; nutBlog: string; nutThuVien: string };
  khoangTroi: {
    title: string;
    lead: string;
    ghiChu: string;
    alt: string;
    nhanO: string;
    goiY: string;
    chung: string;
    chungGiai: { tuDo: string; duyet: string };
    nut: string;
    dangTha: string;
    xong: { rieng: string; bay: string; cho: string };
    loi: Record<"ngan" | "nganChung" | "lien-he" | "tu-ngu" | "gui" | "nhieu" | "luu" | "xoa", string>;
    nangLong: string;
    xem: string;
    xoa: string;
    daXoa: string;
    them: string;
  };
}

export const TRANG_CHU: Record<NgonNgu, ChuTrangChu> = {
  vi: {
    metaTitle: `AIMIND — ${BRAND_TAGLINE.replace(/\.$/, "")} | Các bài khám phá miễn phí`,
    metaDescription: "Mỗi người sống trên một hành tinh nhỏ của riêng mình. Khám phá chính mình qua các bài khám phá, đọc để hiểu và du hành trong vũ trụ AIMIND.",
    ogTitle: `AIMIND — ${BRAND_TAGLINE.replace(/\.$/, "")}`,
    ogDescription: "Khám phá chính mình. Lắng nghe người khác. Mở rộng thế giới của bạn.",
    ogAlt: "Tiểu hành tinh AIMIND giữa vũ trụ ban đêm, những hòn đảo nổi và đèn lồng sáng",
    hinhMinhHoa: "Hình minh họa",
    title: "Mỗi người sống trên một hành tinh nhỏ của riêng mình.",
    lead: "AIMIND là nơi bạn hiểu mình hơn, qua 6 bài trắc nghiệm ngắn, những bài viết dễ đọc và một vũ trụ để dạo chơi. Miễn phí, không cần tài khoản.",
    nutVuTru: "Du hành vũ trụ",
    nutChonBai: "Chọn bài khám phá",
    altDau: "Cậu bé quỳ trên sân thượng, nhìn bầu trời đêm qua kính thiên văn, dưới dãy đèn lồng giấy",
    kinh: {
      title: "Một vũ trụ, mỗi người một tiểu hành tinh",
      lead: "Tiểu hành tinh là nơi bạn quay về với chính mình. Trên đó có ba hòn đảo: Thân là cơ thể, Tâm là cảm xúc, Trí là cách nghĩ. Bạn cứ dạo chơi, không cần làm bài nào trước.",
      aria: "Bước vào vũ trụ AIMIND",
      dung: "Dừng hình chuyển động",
      chay: "Cho hình chuyển động",
    },
    homNay: {
      title: "Hôm nay, bạn thấy mình thế nào?",
      lead: "Chạm vào từ gần nhất. Không chấm điểm, không có câu trả lời đúng.",
      aria: "Cảm xúc lúc này",
      tu: [
        { chu: "Bình yên", dap: "Lúc này, bạn đang thấy bình yên.", loai: "nhe" },
        { chu: "Vui", dap: "Lúc này, bạn đang thấy vui.", loai: "nhe" },
        { chu: "Buồn", dap: "Lúc này, bạn đang thấy buồn.", loai: "nang" },
        { chu: "Lo", dap: "Lúc này, bạn đang thấy lo.", loai: "nang" },
        { chu: "Tức giận", dap: "Lúc này, bạn đang thấy tức giận.", loai: "nang" },
        { chu: "Mơ hồ", dap: "Lúc này, bạn đang thấy mơ hồ.", loai: "nang" },
        { chu: "Khác", dap: "Chưa có từ nào vừa cũng không sao.", loai: "khac" },
      ],
      loi: {
        nhe: "Cứ để cảm giác này ở lại thêm một chút.",
        nang: "Bạn chưa cần làm gì với nó ngay. Dừng ở đây cũng được.",
        khac: "Có những ngày cảm xúc chưa kịp có tên.",
      },
      goiY: { chu: "Còn 3 phút? Làm bài trắc nghiệm Thời tiết cảm xúc", href: "/kham-pha/thoi-tiet-cam-xuc" },
    },
    batDau: {
      title: "Bắt đầu từ điều bạn đang cần",
      lead: "Chọn câu giống bạn nhất lúc này. Mỗi câu mở một bài trắc nghiệm ngắn, có kết quả ngay, không phải chẩn đoán.",
      bai: [
        { href: "/kham-pha/thoi-tiet-cam-xuc", can: "Cảm xúc dạo này lên xuống, mình muốn nhìn lại.", anh: "/anh/bai/ht-04_bai_3x2_v1.jpg" },
        { href: "/kham-pha/ban-do-noi-tam", can: "Mình hay phản ứng theo một kiểu với người thân.", anh: "/anh/bai/ht-01_bai_3x2_v1.jpg" },
        { href: "/kham-pha/nhip-co-the", can: "Ngủ rồi mà vẫn thấy mệt.", anh: "/anh/bai/th-03_bai_3x2_v1.jpg" },
        { href: "/kham-pha/la-ban-gia-tri", can: "Đứng trước lựa chọn, chưa biết điều gì quan trọng hơn.", anh: "/anh/bai/ht-03_bai_3x2_v1.jpg" },
        { href: "/kham-pha/lang-kinh-tu-duy", can: "Đọc một tin, nghe một chuyện, muốn nghĩ cho kỹ.", anh: "/anh/bai/ht-02_bai_3x2_v1.jpg" },
        { href: "/kham-pha/chan-dung-tinh-cach", can: "Tò mò không biết tính mình thế nào.", anh: "/anh/bai/nv-00_bai_3x2_v1.jpg" },
      ],
      xemHet: "Xem giới thiệu từng bài",
    },
    doc: {
      title: "Đọc chậm một chút",
      lead: "Chuyện đời thường ở Blog, và những bài có nguồn nghiên cứu ở Thư viện.",
      phutDoc: "phút đọc",
      blog: "Blog",
      nutBlog: "Đọc thêm ở Blog",
      nutThuVien: "Vào Thư viện",
    },
    // Đúng khi đèn chung đang bật (DEN_CHUNG_BAT=1). Tắt đèn chung thì sửa lại câu này ở cả hai ngôn ngữ.
    // Hai câu giữa của lead do Hanna duyệt 24/12/2026.
    khoangTroi: {
      title: "Khoảng trời chung",
      lead: "Có điều gì chưa kịp nói, bạn viết lên một chiếc đèn rồi thả nó đi. Đèn mặc định chỉ mình bạn thấy. Khi muốn, bạn chia sẻ ẩn danh, như một lời tâm sự được gửi về vũ trụ.",
      ghiChu: "Mọi chiếc đèn trên bầu trời chung đều do người thật thả.",
      nhanO: "Điều bạn chưa kịp nói",
      goiY: "Có những điều tôi chưa từng nói…",
      chung: DEN_CHUNG_CHU.chonChung,
      chungGiai: { tuDo: DEN_CHUNG_CHU.tuDo.chonChungGiai, duyet: DEN_CHUNG_CHU.chonChungGiai },
      nut: "Thả đèn",
      dangTha: "Đèn đang bay lên…",
      xong: {
        rieng: "Đèn đã bay lên. Chỉ mình bạn thấy, và đèn được lưu trong trình duyệt này.",
        bay: "Đèn đã bay lên bầu trời chung. Mọi người có thể đọc mà không biết bạn là ai.",
        cho: DEN_CHUNG_CHU.daGui,
      },
      loi: {
        ngan: "Bạn viết một câu trước nhé.",
        nganChung: "Để người khác hiểu được, bạn viết dài thêm một chút nhé, ít nhất 10 ký tự.",
        "lien-he": DEN_CHUNG_CHU.loiNoiDung["lien-he"],
        "tu-ngu": DEN_CHUNG_CHU.loiNoiDung["tu-ngu"],
        gui: DEN_CHUNG_CHU.guiLoi,
        nhieu: "Hôm nay bạn đã thả nhiều đèn lên bầu trời chung. Đèn này ở riêng với bạn trên máy này.",
        luu: "Trình duyệt này không cho lưu nên đèn chưa thả được. Lời bạn viết vẫn còn ở trên.",
        xoa: DEN_CHUNG_CHU.goLoi,
      },
      nangLong: "Mình nghe thấy bạn đang rất nặng lòng. Đèn này chỉ ở riêng với bạn. Nếu bạn đang nghĩ đến việc làm hại bản thân, hãy gọi 115 hoặc nhắn một người bạn tin tưởng ngay bây giờ.",
      xem: "Xem đèn trong vũ trụ",
      xoa: "Xóa đèn này",
      daXoa: "Đã xóa đèn.",
      them: "Thả thêm một chiếc",
      alt: "Năm người ở nhiều lứa tuổi cùng thả một chiếc đèn lồng bên sông",
    },
  },
  en: {
    metaTitle: `AIMIND — ${BRAND_TAGLINE_EN.replace(/\.$/, "")}`,
    metaDescription: "Each of us lives on a small planet of our own. Get to know yourself through short explorations and travel the AIMIND universe.",
    ogTitle: `AIMIND — ${BRAND_TAGLINE_EN.replace(/\.$/, "")}`,
    ogDescription: "Get to know yourself. Listen to others. Widen your world.",
    ogAlt: "The AIMIND asteroid in the night sky, with floating islands and glowing lanterns",
    hinhMinhHoa: "Illustration",
    title: "Each of us lives on a small planet of our own.",
    lead: "AIMIND is a place to get to know yourself better, through six short self-tests, easy-to-read articles and a universe to wander. Free, no account needed.",
    nutVuTru: "Travel the universe",
    nutChonBai: "Choose a self-test",
    ghiChuNgonNgu: "Inner Map is ready in English. The universe, the articles and the other explorations are in Vietnamese for now.",
    altDau: "A boy kneeling on a rooftop, looking at the night sky through a telescope under a string of paper lanterns",
    kinh: {
      title: "One universe, an asteroid for each of us",
      lead: "Your asteroid is where you come back to yourself. It has three islands: Body, Heart for your emotions, and Mind for how you think. Wander as you like. There is nothing you need to finish first.",
      aria: "Step into the AIMIND universe",
      dung: "Pause the moving picture",
      chay: "Play the moving picture",
    },
    homNay: {
      title: "How are you feeling today?",
      lead: "Tap the closest word. No score, no right answer.",
      aria: "How you feel right now",
      tu: [
        { chu: "At peace", dap: "Right now, you feel at peace.", loai: "nhe" },
        { chu: "Happy", dap: "Right now, you feel happy.", loai: "nhe" },
        { chu: "Sad", dap: "Right now, you feel sad.", loai: "nang" },
        { chu: "Worried", dap: "Right now, you feel worried.", loai: "nang" },
        { chu: "Angry", dap: "Right now, you feel angry.", loai: "nang" },
        { chu: "Unclear", dap: "Right now, it feels unclear.", loai: "nang" },
        { chu: "Something else", dap: "It's fine if no word fits yet.", loai: "khac" },
      ],
      loi: {
        nhe: "Let the feeling stay a little longer.",
        nang: "You don't have to do anything about it yet. Stopping here is fine too.",
        khac: "Some days a feeling arrives before its name.",
      },
      goiY: { chu: "Have 5 minutes? Try the Inner Map self-test", href: "/en/explore/inner-map" },
    },
    batDau: {
      title: "Start from what you need",
      lead: "Pick the line that sounds most like you right now. Each one opens a short self-test with a result right away. It is not a diagnosis.",
      bai: [
        { href: "/en/explore/inner-map", can: "I keep reacting the same way with people close to me.", anh: "/anh/bai/ht-01_bai_3x2_v1.jpg" },
        { href: "/kham-pha/thoi-tiet-cam-xuc", can: "My emotions have been up and down. I'd like to look back.", anh: "/anh/bai/ht-04_bai_3x2_v1.jpg" },
        { href: "/kham-pha/nhip-co-the", can: "I slept, and I'm still tired.", anh: "/anh/bai/th-03_bai_3x2_v1.jpg" },
        { href: "/kham-pha/la-ban-gia-tri", can: "I have a choice to make and don't know what matters more.", anh: "/anh/bai/ht-03_bai_3x2_v1.jpg" },
        { href: "/kham-pha/lang-kinh-tu-duy", can: "I read or heard something and want to think it through.", anh: "/anh/bai/ht-02_bai_3x2_v1.jpg" },
        { href: "/kham-pha/chan-dung-tinh-cach", can: "I'm curious what my personality is like.", anh: "/anh/bai/nv-00_bai_3x2_v1.jpg" },
      ],
      xemHet: "Read about each one",
    },
    khoangTroi: {
      title: "The shared sky",
      lead: "If there is something you never got to say, write it on a lantern and let it go. By default, only you can see it. When you want to, you can share it anonymously, like a quiet confession sent out to the universe.",
      ghiChu: "Every lantern in the shared sky was released by a real person.",
      nhanO: "What you never got to say",
      goiY: "There are things I have never said…",
      chung: "Release it into the shared sky (anonymous)",
      chungGiai: {
        tuDo: "Everyone can read it right away. No name or email is attached. It disappears after 30 days, and you can delete it at any time. By ticking this box you agree that AIMIND stores the words on this lantern, even if they are about your mental health.",
        duyet: "A person at AIMIND reads it first, then everyone can read it. No name or email is attached. It disappears after 30 days, and you can delete it at any time. By ticking this box you agree that AIMIND stores the words on this lantern, even if they are about your mental health.",
      },
      nut: "Release the lantern",
      dangTha: "Your lantern is rising…",
      xong: {
        rieng: "Your lantern is in the sky. Only you can see it, and it is saved in this browser.",
        bay: "Your lantern is in the shared sky. People can read it without knowing who you are.",
        cho: "Your lantern has been sent. A person at AIMIND will read it before others can see it.",
      },
      loi: {
        ngan: "Write a line first.",
        nganChung: "Write a little more so others can understand it, at least 10 characters.",
        "lien-he": "Please remove phone numbers, emails, links and social accounts so you stay anonymous.",
        "tu-ngu": "Some of these words may hurt a reader. Could you soften them a little?",
        gui: "The lantern could not reach the shared sky. It is still here, private, on this device.",
        nhieu: "You have released many lanterns into the shared sky today. This one stays private on this device.",
        luu: "This browser does not allow saving, so the lantern was not released. Your words are still above.",
        xoa: "The lantern could not be removed from the shared sky. Please try again in a few minutes.",
      },
      nangLong: "This sounds very heavy to carry. This lantern stays private, only for you. If you are thinking about hurting yourself, call your local emergency number (115 in Vietnam) or reach someone you trust right now.",
      xem: "See it in the universe (in Vietnamese)",
      xoa: "Delete this lantern",
      daXoa: "Lantern deleted.",
      them: "Release another",
      alt: "Five people of different ages releasing a paper lantern together by a river",
    },
  },
};
