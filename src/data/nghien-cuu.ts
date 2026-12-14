// "Bài này dựa trên nghiên cứu nào?" — hiện dưới mỗi bài khám phá (chị Hằng yêu cầu 14/12/2026).
// Mọi chữ khách đọc đặt ở đây để sau này dịch được. Chỉ dẫn nghiên cứu gốc, có link mở được.
// Nói thật: câu hỏi M01, M02, M03, M05, M06 do AIMIND viết, lấy cảm hứng từ các khung dưới đây;
// M04 dịch từ Mini-IPIP. Chưa bài nào được kiểm định trên người Việt.

export type BaiId = "M01" | "M02" | "M03" | "M04" | "M05" | "M06";

export interface NguonNghienCuu {
  /** Tác giả, năm và tên nghiên cứu. */
  ten: string;
  /** Bài dùng ý gì từ nghiên cứu này. */
  dung: string;
  url: string;
}

export const NGHIEN_CUU_TIEU_DE = "Bài này dựa trên nghiên cứu nào?";

export const NGHIEN_CUU_LUU_Y_CHUNG =
  "Chưa bài khám phá nào của AIMIND được kiểm định trên người Việt. Hãy xem kết quả như một gợi ý để tự quan sát, không phải chẩn đoán.";

export const NGHIEN_CUU: Record<BaiId, { cachLam: string; nguon: NguonNghienCuu[] }> = {
  M01: {
    cachLam: "12 câu do AIMIND viết cho đời sống người Việt, lấy cảm hứng từ ba hướng nghiên cứu dưới đây. Đây không phải thang đo gắn bó chuẩn.",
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
    cachLam: "12 câu do AIMIND viết, chia 4 phần theo các nghiên cứu về điều tiết cảm xúc dưới đây. Đây không phải thang đo chuẩn.",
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
    cachLam: "12 câu do AIMIND viết về 7 ngày gần đây, lấy cảm hứng từ các nghiên cứu dưới đây. Đây không phải thang đo sức khỏe hay giấc ngủ chuẩn.",
    nguon: [
      {
        ten: "Mehling và cộng sự (2012), Multidimensional Assessment of Interoceptive Awareness (MAIA)",
        dung: "Khả năng nhận ra và lắng nghe tín hiệu cơ thể: gốc của Lắng nghe và Đáp ứng.",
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
    cachLam: "20 câu dịch từ thang Mini-IPIP. Bản tiếng Việt là bản dịch của AIMIND, chưa được kiểm định.",
    nguon: [
      {
        ten: "Donnellan và cộng sự (2006), The Mini-IPIP scales: tiny-yet-effective measures of the Big Five factors of personality",
        dung: "Toàn bộ 20 câu và 5 chiều tính cách lớn (Big Five).",
        url: "https://pubmed.ncbi.nlm.nih.gov/16768595/",
      },
    ],
  },
  M05: {
    cachLam: "10 thẻ giá trị và 4 hướng của la bàn theo lý thuyết giá trị cơ bản của Schwartz. Lời văn trên thẻ do AIMIND viết.",
    nguon: [
      {
        ten: "Schwartz (2012), An Overview of the Schwartz Theory of Basic Values",
        dung: "10 giá trị cơ bản và 4 nhóm lớn: Cởi mở với thay đổi, Khẳng định bản thân, Gìn giữ ổn định, Vượt khỏi lợi ích bản thân.",
        url: "https://scholarworks.gvsu.edu/orpc/vol2/iss1/11/",
      },
    ],
  },
  M06: {
    cachLam: "8 tình huống do AIMIND viết, dựa trên nghiên cứu về tư duy cởi mở chủ động. Đây không phải bài đo trí thông minh.",
    nguon: [
      {
        ten: "Stanovich & Toplak (2023), Actively Open-Minded Thinking and Its Measurement",
        dung: "Sẵn lòng xem xét cách nhìn khác và cập nhật nhận định khi có bằng chứng mới: gốc của Đa góc nhìn, Kiểm chứng và Cập nhật.",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9966223",
      },
    ],
  },
};
