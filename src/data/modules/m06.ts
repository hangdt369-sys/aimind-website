// M06 — Lăng kính tư duy (đảo Trí). Nguồn: MASTER SPEC V1.0, mục 10 (V0.2, nội dung thử nghiệm).
// 8 tình huống hai bước. A/B/C/D không mang điểm; null (bỏ qua) không phải sai.
// Không suy ra IQ, cấp độ tư duy, tính cách hay thiên kiến; không chọn nhóm trội; không tổng điểm.
// Phản hồi theo đúng mapping trong spec, viết lại thành câu cho từng lựa chọn.
// Không import gì để web và test Node dùng chung.

export const M06_ID = "M06";
export const M06_VERSION = "0.2";

export type M06Focus = "F" | "H" | "E" | "U";
export type M06Letter = "A" | "B" | "C" | "D";
export type M06Answer = M06Letter | null;

export const M06_FOCUS: { key: M06Focus; label: string; desc: string }[] = [
  { key: "F", label: "Tách dữ kiện", desc: "Phân biệt điều đã biết với điều mình đang diễn giải." },
  { key: "H", label: "Đa góc nhìn", desc: "Giữ nhiều cách giải thích trước khi chọn một." },
  { key: "E", label: "Kiểm chứng", desc: "Tìm nguồn và dữ liệu phù hợp với điều cần biết." },
  { key: "U", label: "Cập nhật", desc: "Cân nhắc thông tin mới có làm thay đổi nhận định hay không." },
];

export interface M06Step {
  question: string;
  options: Record<M06Letter, string>;
  feedback: Record<M06Letter, string>;
}

export interface M06Scenario {
  id: string;
  focus: M06Focus;
  title: string;
  situation: string;
  step1: M06Step;
  newInfo: string;
  step2: M06Step;
  practice: string;
}

export const M06_SCENARIOS: M06Scenario[] = [
  {
    id: "F01", focus: "F", title: "Tin nhắn",
    situation: "Bạn gửi một tin nhắn quan trọng cho đồng nghiệp. Sau 4 tiếng chưa có phản hồi.",
    step1: {
      question: "Suy nghĩ nào gần với phản ứng đầu tiên?",
      options: { A: "Có lẽ họ cố tình phớt lờ tôi.", B: "Có thể họ đang bận.", C: "Có lẽ tin nhắn không quan trọng với họ.", D: "Chưa biết lý do." },
      feedback: {
        A: "Đây là một giả thuyết về động cơ của người kia.",
        B: "Đây là một giả thuyết về hoàn cảnh của người kia.",
        C: "Đây là một giả thuyết về động cơ của người kia.",
        D: "Lựa chọn này giữ lý do ở trạng thái chưa xác định.",
      },
    },
    newInfo: "Bạn biết họ đang họp ngoài công ty và không mang điện thoại bên cạnh.",
    step2: {
      question: "Nhận định nào phù hợp nhất với bạn lúc này?",
      options: { A: "Vẫn nghiêng về việc cố tình phớt lờ.", B: "Khả năng họ chưa đọc tin nhắn trở nên hợp lý hơn.", C: "Chắc chắn họ không có ý phớt lờ.", D: "Chưa thể khẳng định động cơ." },
      feedback: {
        A: "Để giữ nhận định này, cần thêm bằng chứng về ý định của họ.",
        B: "Thông tin mới cho nhận định này thêm căn cứ về việc họ chưa đọc tin nhắn.",
        C: "Nhận định này đi xa hơn những gì thông tin mới cho biết.",
        D: "Nhận định này đúng với giới hạn của thông tin hiện có.",
      },
    },
    practice: "Điều gì thực sự biết được?",
  },
  {
    id: "F02", focus: "F", title: "Cuộc họp",
    situation: "Trong buổi họp, quản lý đặt ba câu hỏi về bản kế hoạch bạn vừa trình bày.",
    step1: {
      question: "Điều nào là dữ kiện trực tiếp trong mô tả?",
      options: { A: "Quản lý không tin năng lực của tôi.", B: "Quản lý đặt ba câu hỏi.", C: "Bản kế hoạch của tôi không đạt.", D: "Quản lý thích kế hoạch." },
      feedback: {
        A: "Đây là một diễn giải, mô tả chưa xác nhận điều này.",
        B: "Đây là dữ kiện trực tiếp có trong mô tả.",
        C: "Đây là một diễn giải, mô tả chưa xác nhận điều này.",
        D: "Đây là một diễn giải, mô tả chưa xác nhận điều này.",
      },
    },
    newInfo: "Quản lý nói rằng cần làm rõ ngân sách trước khi quyết định.",
    step2: {
      question: "Ta biết thêm điều gì?",
      options: { A: "Quản lý chắc chắn sẽ bác kế hoạch.", B: "Quản lý chắc chắn sẽ duyệt.", C: "Quản lý nói cần làm rõ ngân sách.", D: "Quản lý không thích tôi." },
      feedback: {
        A: "Nhận định này vượt quá điều quản lý đã nói.",
        B: "Nhận định này vượt quá điều quản lý đã nói.",
        C: "Đây đúng là nội dung mới vừa được xác nhận.",
        D: "Nhận định này vượt quá điều quản lý đã nói.",
      },
    },
    practice: "Nếu có cảm xúc khó chịu, dữ kiện có thay đổi không?",
  },
  {
    id: "H01", focus: "H", title: "Quán ăn",
    situation: "Một quán ăn từng đông khách nay vắng khách vào ba buổi chiều liên tiếp.",
    step1: {
      question: "Bạn nghĩ đến khả năng nào trước?",
      options: { A: "Món ăn không còn hấp dẫn.", B: "Giờ mở cửa hoặc lượng người đi ngang thay đổi.", C: "Có đối thủ mới gần đó.", D: "Có nhiều khả năng, chưa biết cái nào." },
      feedback: {
        A: "Khả năng này có thể xảy ra, nhưng chưa đủ thông tin để xác nhận.",
        B: "Khả năng này có thể xảy ra, nhưng chưa đủ thông tin để xác nhận.",
        C: "Khả năng này có thể xảy ra, nhưng chưa đủ thông tin để xác nhận.",
        D: "Lựa chọn này giữ cả các khả năng, vì chưa đủ thông tin để xác nhận cái nào.",
      },
    },
    newInfo: "Đường trước quán đang sửa, người qua lại ít hơn.",
    step2: {
      question: "Bạn muốn tìm hiểu gì tiếp theo?",
      options: { A: "So sánh lượng khách lúc đường thông thoáng và lúc sửa.", B: "Chỉ hỏi về chất lượng món ăn.", C: "Kết luận đường sửa là nguyên nhân duy nhất.", D: "Chưa muốn kiểm tra thêm." },
      feedback: {
        A: "Cách này phù hợp để kiểm tra mối liên hệ, dù chưa chứng minh được nguyên nhân.",
        B: "Cách này có ích, nhưng bỏ qua dữ kiện mới về con đường.",
        C: "Kết luận này chắc chắn hơn mức thông tin cho phép.",
        D: "Lựa chọn này ghi nhận rằng điều này chưa được kiểm chứng.",
      },
    },
    practice: "Còn cách giải thích nào đáng cân nhắc?",
  },
  {
    id: "H02", focus: "H", title: "Hẹn gặp",
    situation: "Một người bạn hai lần xin đổi lịch gặp vào phút cuối.",
    step1: {
      question: "Bạn nghiêng về khả năng nào?",
      options: { A: "Họ không ưu tiên cuộc gặp.", B: "Lịch trình của họ hay thay đổi.", C: "Họ có lý do chưa chia sẻ.", D: "Chưa đủ thông tin về lý do." },
      feedback: {
        A: "Đây là một khả năng.",
        B: "Đây là một khả năng.",
        C: "Đây là một khả năng.",
        D: "Lựa chọn này để ngỏ lý do.",
      },
    },
    newInfo: "Lần này họ đề xuất ngày khác cụ thể và hỏi bạn có tiện không.",
    step2: {
      question: "Bạn nghĩ sao?",
      options: { A: "Việc đề xuất lịch khác cho thấy họ có thể vẫn muốn gặp.", B: "Điều này chứng minh họ luôn coi trọng tôi.", C: "Việc đổi lịch vẫn gây bất tiện; động cơ chưa chắc chắn.", D: "Họ chắc chắn đang lừa tôi." },
      feedback: {
        A: "Nhận định này có căn cứ ở ý định có thể có của họ.",
        B: "Thông tin hiện có chưa xác nhận được điều này.",
        C: "Nhận định này có căn cứ ở ảnh hưởng thực tế lên bạn.",
        D: "Thông tin hiện có chưa xác nhận được điều này.",
      },
    },
    practice: "Bạn tách ảnh hưởng đối với mình khỏi việc suy đoán động cơ của người kia như thế nào? Bạn không cần vì vậy mà tiếp tục mối quan hệ hay bỏ qua giới hạn của mình.",
  },
  {
    id: "E01", focus: "E", title: "Khóa học",
    situation: "Quảng cáo khóa học nói \"học xong ai cũng làm việc hiệu quả hơn\", kèm một khách hàng kể trải nghiệm tốt.",
    step1: {
      question: "Bạn muốn biết thêm điều gì?",
      options: { A: "Người kể có nổi tiếng không.", B: "Khóa học có nhiều lượt thích không.", C: "Có đánh giá kết quả của nhiều học viên bằng cách rõ ràng không.", D: "Chưa quan tâm tìm hiểu." },
      feedback: {
        A: "Điều này không cho biết khóa học có hiệu quả hay không.",
        B: "Điều này không cho biết khóa học có hiệu quả hay không.",
        C: "Điều này liên quan trực tiếp hơn đến câu hỏi khóa học có hiệu quả hay không.",
        D: "Bạn chưa đánh giá ở bước này.",
      },
    },
    newInfo: "Một khảo sát tự nguyện có 20/100 học viên phản hồi; 18 người nói thấy hữu ích.",
    step2: {
      question: "Nhận định của bạn?",
      options: { A: "90% mọi học viên thấy hữu ích.", B: "18/20 người phản hồi thấy hữu ích; chưa biết 80 người còn lại.", C: "Khóa học chắc chắn vô ích.", D: "Chắc chắn khóa học tăng hiệu suất." },
      feedback: {
        A: "Nhận định này suy rộng từ 20 người phản hồi ra toàn bộ học viên.",
        B: "Nhận định này mô tả đúng nhóm người đã phản hồi.",
        C: "Dữ liệu hiện có không cho căn cứ để kết luận điều này.",
        D: "Nhận định này suy rộng xa hơn dữ liệu khảo sát.",
      },
    },
    practice: "Dữ liệu đang đại diện cho ai?",
  },
  {
    id: "E02", focus: "E", title: "Tin trên nhóm cộng đồng",
    situation: "Một bài đăng nói công viên khu phố sẽ đóng cửa tuần tới; nhiều người chia sẻ lại.",
    step1: {
      question: "Bạn muốn kiểm tra ở đâu trước?",
      options: { A: "Nhiều bài chia sẻ cùng nội dung.", B: "Thông báo trực tiếp từ đơn vị quản lý công viên.", C: "Bình luận được nhiều người đồng tình.", D: "Chưa biết nguồn phù hợp." },
      feedback: {
        A: "Nhiều bài chia sẻ có thể cùng lặp lại một nguồn.",
        B: "Đây là nguồn trực tiếp, phù hợp hơn để biết lịch đóng cửa.",
        C: "Nhiều bình luận đồng tình có thể cùng lặp lại một nguồn.",
        D: "Bạn chưa xác định nguồn ở bước này.",
      },
    },
    newInfo: "Trang chính thức của đơn vị quản lý có thông báo ngày hôm nay: chỉ đóng khu vui chơi trong hai buổi sáng để bảo trì.",
    step2: {
      question: "Bạn sẽ diễn giải thế nào?",
      options: { A: "Cả công viên đóng cửa cả tuần.", B: "Thông báo hiện nói khu vui chơi đóng hai buổi sáng.", C: "Công viên chắc chắn không bao giờ đóng.", D: "Mọi bài đăng cộng đồng đều sai." },
      feedback: {
        A: "Nhận định này vượt quá nội dung thông báo.",
        B: "Nhận định này phản ánh đúng thông tin hiện có.",
        C: "Nhận định này vượt quá nội dung thông báo.",
        D: "Nhận định này vượt quá nội dung thông báo.",
      },
    },
    practice: "Nguồn nào có khả năng biết việc này trực tiếp?",
  },
  {
    id: "U01", focus: "U", title: "Đơn hàng giao trễ",
    situation: "Đơn hàng dự kiến đến thứ Hai nhưng đến thứ Ba vẫn chưa nhận.",
    step1: {
      question: "Bạn nghiêng về đâu?",
      options: { A: "Bên giao hàng chậm.", B: "Người bán chưa bàn giao.", C: "Địa chỉ giao có lỗi.", D: "Chưa đủ thông tin." },
      feedback: {
        A: "Đây là một giả thuyết.",
        B: "Đây là một giả thuyết.",
        C: "Đây là một giả thuyết.",
        D: "Lựa chọn này để ngỏ nguyên nhân.",
      },
    },
    newInfo: "Mã theo dõi cho biết người bán bàn giao đúng hạn, kho vận chuyển báo chậm do tuyến xe gián đoạn.",
    step2: {
      question: "Suy nghĩ nào gần với bạn?",
      options: { A: "Thông tin mới củng cố khả năng vận chuyển chậm.", B: "Tôi vẫn chắc người bán chưa bàn giao.", C: "Chắc chắn người bán không bao giờ mắc lỗi.", D: "Cần kiểm tra thêm nếu thông tin theo dõi không nhất quán." },
      feedback: {
        A: "Nhận định này phù hợp với thông tin mới, kể cả khi đó cũng là ý ban đầu của bạn.",
        B: "Thông tin mới không hỗ trợ nhận định này.",
        C: "Thông tin mới không hỗ trợ nhận định này.",
        D: "Nhận định này hợp lý nếu có dấu hiệu thông tin theo dõi không nhất quán.",
      },
    },
    practice: "Bằng chứng mới củng cố hay làm yếu giả thuyết ban đầu?",
  },
  {
    id: "U02", focus: "U", title: "Lịch thư viện",
    situation: "Lịch chính thức của thư viện ghi mở đến 18h hôm nay.",
    step1: {
      question: "Bạn nghĩ sao?",
      options: { A: "Có căn cứ để dự kiến mở đến 18h.", B: "Chắc chắn thư viện không bao giờ đổi lịch.", C: "Có lẽ đóng lúc 16h.", D: "Chưa hình thành nhận định." },
      feedback: {
        A: "Nhận định này dựa trên một thông tin cụ thể.",
        B: "Nhận định này chắc chắn hơn mức thông tin cho phép.",
        C: "Nhận định này chưa có căn cứ trong tình huống.",
        D: "Lựa chọn này để ngỏ nhận định.",
      },
    },
    newInfo: "Một người bạn nói thư viện hôm qua đóng lúc 16h, nhưng không biết lịch hôm nay.",
    step2: {
      question: "Bạn nghĩ sao?",
      options: { A: "Đổi sang kết luận chắc chắn hôm nay đóng 16h.", B: "Lịch hôm nay vẫn là căn cứ tốt hơn; có thể kiểm tra lại nếu chuyến đi quan trọng.", C: "Thông tin hôm qua chứng minh lịch chính thức luôn sai.", D: "Chưa muốn quyết định." },
      feedback: {
        A: "Nhận định này suy rộng từ thông tin của một ngày khác.",
        B: "Nhận định này giữ điều có căn cứ, đồng thời tính đến phần chưa chắc chắn.",
        C: "Nhận định này suy rộng từ thông tin của một ngày khác.",
        D: "Bạn chưa quyết định ở bước này.",
      },
    },
    practice: "Thông tin mới có thật sự liên quan tới nhận định đang xét?",
  },
];

// Thứ tự hiển thị xen kẽ theo đề xuất của spec.
export const M06_ORDER = ["F01", "H01", "E01", "U01", "F02", "H02", "E02", "U02"];

export const M06_SKIP_LABEL = "Bỏ qua / không muốn trả lời";
export const M06_NULL_FEEDBACK = "Bạn đã bỏ qua bước này. Bỏ qua không phải là sai.";

export interface M06Response {
  scenarioId: string;
  response1: M06Answer;
  response2: M06Answer;
  answeredAt: string;
}

export interface M06Result {
  moduleId: typeof M06_ID;
  version: string;
  sessionId: string;
  startedAt: string;
  completedAt: string;
  entryContext: "web" | "universe";
  responses: M06Response[];
}

export function scenarioById(id: string): M06Scenario {
  const s = M06_SCENARIOS.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown scenario ${id}`);
  return s;
}

export function isAnswer(v: unknown): v is M06Answer {
  return v === null || v === "A" || v === "B" || v === "C" || v === "D";
}

export function feedbackFor(step: M06Step, a: M06Answer): string {
  return a === null ? M06_NULL_FEEDBACK : step.feedback[a];
}

export function validateResult(raw: unknown): raw is M06Result {
  if (!raw || typeof raw !== "object") return false;
  const r = raw as Partial<M06Result>;
  if (r.moduleId !== M06_ID || r.version !== M06_VERSION) return false;
  if (typeof r.sessionId !== "string" || typeof r.completedAt !== "string") return false;
  if (!Array.isArray(r.responses) || r.responses.length !== M06_ORDER.length) return false;
  return r.responses.every((x, i) => !!x && x.scenarioId === M06_ORDER[i] && isAnswer(x.response1) && isAnswer(x.response2));
}

export interface M06ScenarioView {
  id: string;
  title: string;
  choice1: string;
  choice2: string;
  practice: string;
}

// Nhóm theo 4 trọng tâm, chỉ nhắc lại lựa chọn và câu hỏi thực hành. Không đếm, không chấm.
export function buildGroups(responses: M06Response[]): { key: M06Focus; label: string; desc: string; scenarios: M06ScenarioView[] }[] {
  const byId = new Map(responses.map((r) => [r.scenarioId, r] as const));
  return M06_FOCUS.map((f) => ({
    ...f,
    scenarios: M06_SCENARIOS.filter((s) => s.focus === f.key).map((s) => {
      const r = byId.get(s.id);
      const c = (step: M06Step, a: M06Answer | undefined) => (a ? step.options[a] : "Bạn đã bỏ qua bước này.");
      return { id: s.id, title: s.title, choice1: c(s.step1, r?.response1), choice2: c(s.step2, r?.response2), practice: s.practice };
    }),
  }));
}

// ─── Kết quả theo khuôn bài 20 câu (Hanna duyệt 10/12/2026, ghi đè quy tắc không đếm của spec) ───
// Đếm số bước bạn chọn nhận định nằm trong giới hạn thông tin, theo đúng lời phản hồi đã có ở từng lựa chọn.
// Bước 1: giữ ở dữ kiện / để ngỏ / tìm nguồn phù hợp. Bước 2: cập nhật vừa với thông tin mới.
// Bỏ qua không tính vào mẫu số. Đây là thói quen trong 8 tình huống, không phải trí thông minh.
export const M06_FITS: Record<string, { step1: M06Letter[]; step2: M06Letter[] }> = {
  F01: { step1: ["D"], step2: ["B", "D"] },
  F02: { step1: ["B"], step2: ["C"] },
  H01: { step1: ["D"], step2: ["A"] },
  H02: { step1: ["D"], step2: ["A", "C"] },
  E01: { step1: ["C"], step2: ["B"] },
  E02: { step1: ["B"], step2: ["B"] },
  U01: { step1: ["D"], step2: ["A", "D"] },
  U02: { step1: ["A"], step2: ["B"] },
};

export interface M06Scores {
  focus: Record<M06Focus, number | null>; // 0–100
  focusCounts: Record<M06Focus, { fit: number; answered: number }>;
  step1: number | null; // tỉ lệ 0–1
  step2: number | null;
}

export function computeScores(responses: M06Response[]): M06Scores {
  const byId = new Map(responses.map((r) => [r.scenarioId, r] as const));
  const focusCounts = { F: { fit: 0, answered: 0 }, H: { fit: 0, answered: 0 }, E: { fit: 0, answered: 0 }, U: { fit: 0, answered: 0 } } as Record<M06Focus, { fit: number; answered: number }>;
  const s1 = { fit: 0, answered: 0 }, s2 = { fit: 0, answered: 0 };
  for (const sc of M06_SCENARIOS) {
    const r = byId.get(sc.id);
    const f = M06_FITS[sc.id];
    for (const [a, fits, acc] of [[r?.response1, f.step1, s1], [r?.response2, f.step2, s2]] as const) {
      if (!a) continue;
      const ok = (fits as readonly string[]).includes(a);
      acc.answered++; focusCounts[sc.focus].answered++;
      if (ok) { acc.fit++; focusCounts[sc.focus].fit++; }
    }
  }
  const focus = {} as Record<M06Focus, number | null>;
  for (const k of ["F", "H", "E", "U"] as M06Focus[]) {
    const c = focusCounts[k];
    focus[k] = c.answered ? Math.round((c.fit / c.answered) * 100) : null;
  }
  return { focus, focusCounts, step1: s1.answered ? s1.fit / s1.answered : null, step2: s2.answered ? s2.fit / s2.answered : null };
}

export function profileFor(s: M06Scores): string | null {
  if (s.step1 === null || s.step2 === null) return null;
  const open = s.step1 >= 0.5, update = s.step2 >= 0.5;
  if (open && update) return "den-pin";
  if (!open && update) return "doan-nhanh-sua-nhanh";
  if (open && !update) return "chot-manh-tay";
  return "tin-cam-giac-dau";
}

// Mã link: 16 ký tự, mỗi tình huống 2 ký tự (bước 1, bước 2) theo M06_ORDER; "x" = bỏ qua.
export function encodeResponses(responses: M06Response[]): string {
  return M06_ORDER.map((id) => {
    const r = responses.find((x) => x.scenarioId === id);
    return (r?.response1 ?? "x") + (r?.response2 ?? "x");
  }).join("");
}

export function decodeResponses(code: unknown): M06Response[] | null {
  if (typeof code !== "string" || !/^[A-Dx]{16}$/.test(code)) return null;
  return M06_ORDER.map((id, i) => {
    const a = code[i * 2], b = code[i * 2 + 1];
    return { scenarioId: id, response1: a === "x" ? null : (a as M06Letter), response2: b === "x" ? null : (b as M06Letter), answeredAt: "" };
  });
}
