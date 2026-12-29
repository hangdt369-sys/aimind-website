// "Bài này dựa trên nghiên cứu nào?" — hiện dưới mỗi bài khám phá (chị Hằng yêu cầu 14/12/2026).
// Mọi chữ khách đọc đặt ở đây để sau này dịch được. Chỉ dẫn nghiên cứu gốc, có link mở được.
// Chị Hằng 14/12: không ghi trên trang các câu "AIMIND tự viết" hay "chưa kiểm định".
// (Ghi chú nội bộ: câu hỏi M01–M03, M05, M06 do AIMIND viết; M04 dịch Mini-IPIP; chưa kiểm định trên người Việt.)

import type { NgonNgu } from "@/data/ngon-ngu";

export type BaiId = "M01" | "M02" | "M03" | "M04" | "M05" | "M06";

export interface NguonNghienCuu {
  /** Tác giả, năm và tên nghiên cứu. */
  ten: string;
  /** Bài dùng ý gì từ nghiên cứu này. */
  dung: string;
  url: string;
}

export const NGHIEN_CUU_TIEU_DE = "Bài này dựa trên nghiên cứu nào?";

type KhoiNghienCuu = { cachLam: string; nguon: NguonNghienCuu[] };

export const NGHIEN_CUU: Record<BaiId, KhoiNghienCuu> = {
  M01: {
    cachLam: "12 câu gần với đời sống người Việt, xây dựng dựa trên các nghiên cứu dưới đây.",
    nguon: [
      {
        ten: "Hazan & Shaver (1987), Romantic love conceptualized as an attachment process",
        dung: "Lý thuyết gắn bó ở người lớn: nền của xu hướng Lo Âu, Né Tránh và Cân Bằng.",
        url: "https://pubmed.ncbi.nlm.nih.gov/3572722/",
      },
      {
        ten: "Bartholomew & Horowitz (1991), Attachment styles among young adults: a test of a four-category model",
        dung: "Cách nhìn gắn bó qua hai trục: lo bị bỏ rơi và ngại gần gũi.",
        url: "https://pubmed.ncbi.nlm.nih.gov/1920064/",
      },
      {
        ten: "Young, Klosko & Weishaar (2003), Schema Therapy (danh sách các lược đồ)",
        dung: "Gợi ý cho xu hướng Hy Sinh (lược đồ hy sinh bản thân) và Kiểm Soát (lược đồ tiêu chuẩn khắt khe).",
        url: "https://en.wikipedia.org/wiki/List_of_maladaptive_schemas",
      },
      {
        ten: "Berglas & Jones (1978), Drug choice as a self-handicapping strategy",
        dung: "Khái niệm tự cản trở bản thân (self-handicapping): gốc của xu hướng Tự Cản Mình.",
        url: "https://pubmed.ncbi.nlm.nih.gov/650387/",
      },
    ],
  },
  M02: {
    cachLam: "15 câu. 12 câu đầu chia 4 phần, dựa trên các nghiên cứu về điều tiết cảm xúc dưới đây. 3 câu cuối hỏi về cách bạn để ý đến người xung quanh.",
    nguon: [
      {
        ten: "Gratz & Roemer (2004), Difficulties in Emotion Regulation Scale (DERS)",
        dung: "Các phần nhận ra cảm xúc, chấp nhận cảm xúc và kiềm chế hành động bốc đồng: gốc của Nhận diện, Đón nhận và Khoảng dừng.",
        url: "https://www.doi.org/10.1023/B:JOBA.0000007455.08539.94",
      },
      {
        ten: "Gross (1998), The emerging field of emotion regulation: an integrative review",
        dung: "Mô hình các cách điều chỉnh cảm xúc: gốc của phần Điều chỉnh.",
        url: "https://static1.squarespace.com/static/55917f64e4b0cd3b4705b68c/t/5c47fda9758d46280be433e9/1548221901394/Gross+%281998%29.pdf",
      },
      {
        ten: "Neff (2003), Self-Compassion Scale",
        dung: "Nói với bản thân nhẹ nhàng khi gặp lỗi: một ý trong phần Đón nhận.",
        url: "https://self-compassion.org/wptest/wp-content/uploads/Self_Compassion_Scale_for_researchers.pdf",
      },
    ],
  },
  M03: {
    cachLam: "12 câu về 7 ngày gần đây, dựa trên các nghiên cứu dưới đây. Đây không phải đánh giá sức khỏe.",
    nguon: [
      {
        ten: "Mehling và cộng sự (2012), Multidimensional Assessment of Interoceptive Awareness (MAIA)",
        dung: "Khả năng nhận ra và lắng nghe tín hiệu cơ thể: gốc của Lắng nghe và Chăm sóc.",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3486814",
      },
      {
        ten: "Buysse và cộng sự (1989), Pittsburgh Sleep Quality Index (PSQI)",
        dung: "Các khía cạnh của giấc ngủ (vào giấc, ngủ liền mạch, cảm giác khi thức dậy): gốc của phần Nghỉ ngơi.",
        url: "https://sleep.pitt.edu/psqi/",
      },
      {
        ten: "Ryan & Frederick (1997), Subjective Vitality Scale",
        dung: "Cảm giác còn năng lượng và sức sống: gốc của phần Sức lực.",
        url: "https://selfdeterminationtheory.org/subjective-vitality-scales/",
      },
    ],
  },
  M04: {
    cachLam: "20 câu theo thang Mini-IPIP về 5 chiều tính cách lớn.",
    nguon: [
      {
        ten: "Donnellan và cộng sự (2006), The Mini-IPIP scales: tiny-yet-effective measures of the Big Five factors of personality",
        dung: "Toàn bộ 20 câu và 5 chiều tính cách lớn (Big Five).",
        url: "https://pubmed.ncbi.nlm.nih.gov/16768595/",
      },
    ],
  },
  M05: {
    cachLam: "10 thẻ giá trị và 4 hướng của la bàn theo lý thuyết giá trị cơ bản của Schwartz.",
    nguon: [
      {
        ten: "Schwartz (2012), An Overview of the Schwartz Theory of Basic Values",
        dung: "10 giá trị cơ bản và 4 nhóm lớn: Cởi mở với thay đổi, Khẳng định bản thân, Gìn giữ ổn định, Vượt khỏi lợi ích bản thân.",
        url: "https://scholarworks.gvsu.edu/orpc/vol2/iss1/11/",
      },
    ],
  },
  M06: {
    cachLam: "8 tình huống dựa trên nghiên cứu về tư duy cởi mở chủ động. Đây không phải bài đo trí thông minh.",
    nguon: [
      {
        ten: "Stanovich & Toplak (2023), Actively Open-Minded Thinking and Its Measurement",
        dung: "Sẵn lòng xem xét cách nhìn khác và cập nhật nhận định khi có bằng chứng mới: gốc của Đa góc nhìn, Kiểm chứng và Cập nhật.",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9966223",
      },
    ],
  },
};

/** Bản tiếng Anh (Hanna duyệt 24/12/2026). Bài chưa dịch thì dùng bản tiếng Việt. */
const NGHIEN_CUU_EN: Partial<Record<BaiId, KhoiNghienCuu>> = {
  M01: {
    cachLam: "12 questions close to everyday life, built on the studies below.",
    nguon: [
      { ...NGHIEN_CUU.M01.nguon[0], dung: "Adult attachment theory: the basis of the Worry, Avoidance and Balance tendencies." },
      { ...NGHIEN_CUU.M01.nguon[1], dung: "Seeing attachment along two axes: fear of being abandoned, and unease with closeness." },
      {
        ...NGHIEN_CUU.M01.nguon[2],
        ten: "Young, Klosko & Weishaar (2003), Schema Therapy (list of schemas)",
        dung: "Ideas for the Self-Sacrifice tendency (self-sacrifice schema) and the Control tendency (unrelenting standards schema).",
      },
      { ...NGHIEN_CUU.M01.nguon[3], dung: "The concept of self-handicapping: the root of the Holding Back tendency." },
    ],
  },
};

export function nghienCuu(bai: BaiId, lang: NgonNgu): { tieuDe: string; d: KhoiNghienCuu } {
  const en = lang === "en" ? NGHIEN_CUU_EN[bai] : undefined;
  return en ? { tieuDe: "What research is this based on?", d: en } : { tieuDe: NGHIEN_CUU_TIEU_DE, d: NGHIEN_CUU[bai] };
}
