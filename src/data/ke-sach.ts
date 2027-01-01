// Cách xếp Thư viện: ba kệ Thân, Tâm, Trí, mỗi kệ vài ngăn. Mỗi bài nằm ở đúng một ngăn.
// Trang Thư viện, ba trang Thân, Tâm, Trí, các trang chủ đề và danh sách tiếng Anh đều xếp theo tệp này.
// Thêm bài mới thì thêm slug vào đúng một ngăn, bài muốn đọc trước đặt trước. tests/ke-sach.test.mjs sẽ nhắc nếu quên.

export type KhoaKe = "than" | "tam" | "tri";

export interface Ngan {
  /** Cũng là mỏ neo trên trang: /than#an-uong. */
  id: string;
  ten: string;
  moTa: string;
  en: { ten: string; moTa: string };
  bai: string[];
  /** Trang chủ đề đi cùng ngăn này. */
  chuDe: { ten: string; href: string }[];
}

export interface Ke {
  khoa: KhoaKe;
  ten: string;
  moTa: string;
  en: { ten: string; moTa: string };
  ngan: Ngan[];
}

export const KE_SACH: Ke[] = [
  {
    khoa: "than",
    ten: "Thân",
    moTa: "Cơ thể, giấc ngủ, bữa ăn và sức lực.",
    en: { ten: "Body", moTa: "Your body, sleep, food and energy." },
    ngan: [
      {
        id: "he-than-kinh",
        ten: "Căng thẳng và hệ thần kinh",
        moTa: "Vì sao cơ thể phản ứng trước khi ta kịp nghĩ.",
        en: { ten: "Stress and the nervous system", moTa: "Why the body reacts before we have time to think." },
        bai: [
          "he-than-kinh-dang-bao-ve-ban",
          "vi-sao-moi-nghi-ma-co-the-da-phan-ung",
          "ngon-ngu-co-the-khi-tam-tri-tu-choi",
          "day-phe-vi-bung-tam-trang-tri-nho",
          "vi-sao-me-phim-kinh-di-roi-het-thich",
        ],
        chuDe: [
          { ten: "Hệ thần kinh", href: "/than/hieu-co-the/he-than-kinh" },
          { ten: "Căng thẳng", href: "/than/hieu-co-the/stress" },
        ],
      },
      {
        id: "giac-ngu",
        ten: "Giấc ngủ và nghỉ ngơi",
        moTa: "Khi ngủ rồi, nghỉ rồi mà vẫn thấy mệt.",
        en: { ten: "Sleep and rest", moTa: "When you have slept and rested, and still feel tired." },
        bai: ["giac-ngu-va-suc-khoe-tam-than", "burnout-khong-phai-do-lam-nhieu"],
        chuDe: [{ ten: "Giấc ngủ", href: "/than/hieu-co-the/giac-ngu" }],
      },
      {
        id: "van-dong",
        ten: "Hơi thở, tư thế và vận động",
        moTa: "Cách ta thở, ngồi và tập mỗi ngày.",
        en: { ten: "Breath, posture and movement", moTa: "How we breathe, sit and train every day." },
        bai: ["co-hoanh-vi-sao-hit-sau-van-thieu-hoi", "ngoi-thang-ma-lung-van-gu", "tap-cham-ma-cang-tap-cang-met"],
        chuDe: [
          { ten: "Hơi thở", href: "/than/hieu-co-the/ho-hap" },
          { ten: "Căng cơ", href: "/than/hieu-co-the/cang-co" },
          { ten: "Vận động", href: "/than/hieu-co-the/van-dong" },
        ],
      },
      {
        id: "an-uong",
        ten: "Ăn uống, hormone và miễn dịch",
        moTa: "Những điều bên trong làm nên sức khỏe mỗi ngày.",
        en: { ten: "Food, hormones and immunity", moTa: "What goes on inside to keep us well each day." },
        bai: [
          "benh-tat-la-van-de-ve-an-uong",
          "dich-mat-thai-doc-hormone-lao-hoa",
          "cung-nhin-an-nguoi-khoe-nguoi-ru-ra",
          "kinh-nguyet-deu-ma-noi-tiet-hut-hoi",
          "tuyen-uc-la-gi",
          "hat-thi-la-den-lam-duoc-gi",
        ],
        chuDe: [],
      },
      {
        id: "cham-soc-co-the",
        ten: "Chăm sóc cơ thể tại nhà",
        moTa: "Bốn món nhỏ, bốn nếp chăm mình. Từ cung đình và y thư phương Đông đến nghiên cứu ngày nay, kèm cách làm nhẹ nhàng tại nhà.",
        en: { ten: "Body care at home", moTa: "Four small tools and four gentle habits, from old Eastern texts to today’s research." },
        bai: ["gua-sha-co-tac-dung-gi", "con-lan-massage-co-tac-dung-gi", "chai-kho-co-tac-dung-gi", "luoc-massage-da-dau-co-tac-dung-gi"],
        chuDe: [],
      },
    ],
  },
  {
    khoa: "tam",
    ten: "Tâm",
    moTa: "Cảm xúc, gia đình và những người ta thương.",
    en: { ten: "Heart", moTa: "Emotions, family and the people we love." },
    ngan: [
      {
        id: "cam-xuc",
        ten: "Cảm xúc",
        moTa: "Khi buồn, khi muốn khóc, khi chuyện cũ vẫn còn đau.",
        en: { ten: "Emotions", moTa: "When we are sad, close to tears, or still hurt by something old." },
        bai: ["cam-xuc-bi-kim-nen-di-dau", "tai-sao-khoc-khong-phai-yeu-duoi", "sang-chan-tam-ly-khong-chi-o-trong-ky-uc"],
        chuDe: [
          { ten: "Cảm xúc", href: "/tam/hieu-tam-ly/cam-xuc" },
          { ten: "Cách tâm trí tự bảo vệ", href: "/tam/hieu-tam-ly/defense-mechanisms" },
        ],
      },
      {
        id: "yeu-va-gan-bo",
        ten: "Yêu và gắn bó",
        moTa: "Vì sao có người cần gần thêm chút nữa, có người lại lùi ra.",
        en: { ten: "Love and attachment", moTa: "Why some of us need to be closer, and others step back." },
        bai: [
          "4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he",
          "gan-bo-lo-lang-khi-yeu-dong-nghia-voi-so-mat",
          "gan-bo-ne-tranh-khi-gan-gui-cam-thay-nguy-hiem",
          "gan-bo-hon-loan-khi-yeu-la-chay-tron",
          "tai-sao-ban-cu-thu-hut-cung-mot-kieu-nguoi",
          "tai-sao-ban-khong-chi-bi-thu-hut-ma-con-tai-tao",
        ],
        chuDe: [{ ten: "Cách ta gắn bó", href: "/tam/hieu-tam-ly/attachment" }],
      },
      {
        id: "gia-dinh",
        ten: "Gia đình",
        moTa: "Những điều ta mang theo từ nhà mình.",
        en: { ten: "Family", moTa: "What we carry with us from home." },
        bai: [
          "vi-sao-hay-cau-voi-nguoi-than",
          "con-nha-nguoi-ta",
          "nguoi-ganh-ca-nha",
          "con-ngoan-va-cai-gia-phai-tra",
          "tai-sao-ban-yeu-theo-cach-ba-me-yeu-nhau",
          "trauma-the-he-nhung-gi-cha-me-chua-chua-lanh",
        ],
        chuDe: [{ ten: "Gia đình và cách ta yêu", href: "/tam/hieu-tam-ly/gia-dinh" }],
      },
      {
        id: "ranh-gioi",
        ten: "Ranh giới và lòng tự trọng",
        moTa: "Nói không mà không áy náy, làm được mà không sợ bị lộ.",
        en: { ten: "Boundaries and self-worth", moTa: "Saying no without guilt, doing well without fear of being found out." },
        bai: [
          "ranh-gioi-khong-phai-lanh-lung",
          "tai-sao-ban-khong-the-noi-khong",
          "tu-trong-va-tu-ai-nguoi-viet-hay-nham",
          "hoi-chung-ke-mao-danh-imposter-syndrome",
          "khi-cau-toan-tro-thanh-cai-bay",
        ],
        chuDe: [
          { ten: "Ranh giới", href: "/tam/hieu-tam-ly/ranh-gioi" },
          { ten: "Niềm tin về mình", href: "/tam/hieu-tam-ly/niem-tin" },
          { ten: "Công việc và động lực", href: "/tam/hieu-hanh-vi/cong-viec" },
        ],
      },
      {
        id: "mo-thuc",
        ten: "Mô thức: cách ta quen phản ứng",
        moTa: "Chín cách phản ứng quen thuộc, và cách phân biệt những kiểu dễ nhầm.",
        en: { ten: "Patterns: how we usually react", moTa: "Nine familiar ways of reacting, and how to tell apart the ones we often confuse." },
        bai: [
          "mo-thuc-noi-tam-co-ban",
          "khi-ban-thay-minh-trong-nhieu-mo-thuc",
          "biet-type-van-khong-thay-doi-duoc",
          "enneagram-type-2-cho-di-de-duoc-yeu",
          "type-4-hay-type-2-cach-phan-biet",
          "huong-noi-hay-ne-tranh-su-khac-biet",
          "bong-toi-noi-tam-dang-dieu-khien-ban",
          "enneagram-va-shadow-khi-diem-manh-la-diem-mu",
        ],
        chuDe: [
          { ten: "Mô thức", href: "/tam/hieu-tam-ly/mo-thuc" },
          { ten: "Vô thức", href: "/tam/hieu-tam-ly/vo-thuc" },
          { ten: "Khuôn mẫu hình thành sớm", href: "/tam/hieu-tam-ly/schema" },
        ],
      },
    ],
  },
  {
    khoa: "tri",
    ten: "Trí",
    moTa: "Cách ta nghĩ, thói quen và điều ta coi trọng.",
    en: { ten: "Mind", moTa: "How we think, our habits and what we value." },
    ngan: [
      {
        id: "nghi-cho-ro",
        ten: "Nghĩ cho rõ",
        moTa: "Tách điều mình thấy khỏi điều mình đoán.",
        en: { ten: "Thinking clearly", moTa: "Telling what we see from what we guess." },
        bai: [
          "tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau",
          "khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu",
          "tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu",
        ],
        chuDe: [
          { ten: "Tư duy phản biện", href: "/tri/tu-duy-phan-bien" },
          { ten: "Các bẫy suy nghĩ", href: "/tri/thien-kien-nhan-thuc" },
        ],
      },
      {
        id: "thoi-quen",
        ten: "Thói quen và thay đổi",
        moTa: "Vì sao biết rồi mà chưa làm, và những bước nhỏ để bắt đầu.",
        en: { ten: "Habits and change", moTa: "Why we know and still don’t do it, and small ways to begin." },
        bai: [
          "vong-lap-thoi-quen",
          "y-chi-khong-du-thay-doi-hanh-vi",
          "thiet-lap-muc-tieu-bang-khoa-hoc-nao",
          "tu-pha-hoai-va-khoa-hoc-dang-sau",
          "dopamine-va-nhung-nguoi-gay-nghien",
          "neuroplasticity-nao-bo-co-the-thay-doi",
        ],
        chuDe: [
          { ten: "Thói quen", href: "/tam/hieu-tam-ly/habit" },
          { ten: "Vì sao ta làm vậy", href: "/tam/hieu-hanh-vi" },
          { ten: "Khoa học về con người", href: "/tri/khoa-hoc-con-nguoi" },
        ],
      },
      {
        id: "hieu-minh",
        ten: "Hiểu mình và điều mình coi trọng",
        moTa: "Mình là ai, và điều gì làm mình thấy đủ.",
        en: { ten: "Knowing yourself and what matters", moTa: "Who we are, and what feels like enough." },
        bai: ["biet-minh-va-hieu-minh", "hanh-phuc-that-su-den-tu-dau"],
        chuDe: [{ ten: "Mình là ai", href: "/tam/hieu-tam-ly/identity" }],
      },
    ],
  },
];

/** Bài này nằm ở kệ nào, ngăn nào. */
export function choCuaBai(slug: string): { ke: Ke; ngan: Ngan } | null {
  for (const ke of KE_SACH) for (const ngan of ke.ngan) if (ngan.bai.includes(slug)) return { ke, ngan };
  return null;
}

/** Trang chủ đề này đi cùng ngăn nào. */
export function choCuaChuDe(href: string): { ke: Ke; ngan: Ngan } | null {
  for (const ke of KE_SACH) for (const ngan of ke.ngan) if (ngan.chuDe.some((c) => c.href === href)) return { ke, ngan };
  return null;
}
