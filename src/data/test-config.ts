import type { ArchetypeKey, TestQuestion } from "@/types";

// ─── AIMIND Bài Test Bản Đồ Nội Tâm ────────────────────────────────────────
// Bản 12 câu (chị Hằng duyệt 14/12/2026). Mỗi câu có 4 lựa chọn, mỗi lựa
// chọn cho đúng 1 điểm vào đúng 1 xu hướng. Mỗi xu hướng có mặt trong đúng
// 8 câu, nên điểm tối đa của 6 xu hướng bằng nhau (8).
// Chữ câu hỏi lấy đúng từ doc "AIMIND | Kế hoạch nâng cấp bài khám phá",
// mục "12 câu". Hanna Dang có thể chỉnh sửa câu hỏi ở đây.

/** Phiên bản bài. Kết quả lưu kèm số này; kết quả không có số là bản 20 câu cũ. */
export const TEST_VERSION = 2;

export const testQuestions: TestQuestion[] = [
  {
    id: "q1",
    text: "Bạn nhắn cho người thân, vài giờ sau họ vẫn chưa trả lời. Bạn thường…",
    options: [
      { value: 1, label: "Hay mở điện thoại xem lại, nghĩ có chuyện gì không", archetypeScores: { "lo-au": 1 } },
      { value: 2, label: "Không để ý, mình cũng ít khi nhắn trước", archetypeScores: { "ne-tranh": 1 } },
      { value: 3, label: "Gọi luôn hoặc nhắn tiếp để hỏi cho rõ", archetypeScores: { "kiem-soat": 1 } },
      { value: 4, label: "Thoáng nghĩ tới rồi làm tiếp việc của mình", archetypeScores: { "can-bang": 1 } },
    ],
  },
  {
    id: "q2",
    text: "Có người góp ý về việc bạn làm. Điều đầu tiên bạn làm là…",
    options: [
      { value: 1, label: "Giải thích ngay vì sao mình làm như vậy", archetypeScores: { "kiem-soat": 1 } },
      { value: 2, label: "Xin lỗi trước, sợ họ không vui", archetypeScores: { "hy-sinh": 1 } },
      { value: 3, label: "Nghĩ đằng nào mình cũng không làm tốt, rồi bớt cố", archetypeScores: { "tu-huy": 1 } },
      { value: 4, label: "Nghe hết rồi mới xem góp ý nào đúng", archetypeScores: { "can-bang": 1 } },
    ],
  },
  {
    id: "q3",
    text: "Bạn đang mệt thì có người nhờ giúp. Bạn thường…",
    options: [
      { value: 1, label: "Vẫn giúp, dù trong lòng không muốn", archetypeScores: { "hy-sinh": 1 } },
      { value: 2, label: "Tìm cách tránh, chưa trả lời ngay", archetypeScores: { "ne-tranh": 1 } },
      { value: 3, label: "Giúp, vì sợ nếu từ chối họ sẽ xa mình", archetypeScores: { "lo-au": 1 } },
      { value: 4, label: "Nói thật là hôm nay mình không giúp được", archetypeScores: { "can-bang": 1 } },
    ],
  },
  {
    id: "q4",
    text: "Khi bắt đầu một việc quan trọng với mình, bạn thường…",
    options: [
      { value: 1, label: "Lên kế hoạch kỹ, khó chịu khi mọi thứ lệch kế hoạch", archetypeScores: { "kiem-soat": 1 } },
      { value: 2, label: "Hào hứng lúc đầu rồi bỏ dở giữa chừng", archetypeScores: { "tu-huy": 1 } },
      { value: 3, label: "Làm nhưng hay lo đủ thứ có thể hỏng", archetypeScores: { "lo-au": 1 } },
      { value: 4, label: "Làm từng bước, đổi cách khi cần", archetypeScores: { "can-bang": 1 } },
    ],
  },
  {
    id: "q5",
    text: "Khi có bất đồng với người trong nhà, bạn thường…",
    options: [
      { value: 1, label: "Muốn nói cho xong ngay, không để lửng", archetypeScores: { "kiem-soat": 1 } },
      { value: 2, label: "Im lặng, cần ở một mình trước đã", archetypeScores: { "ne-tranh": 1 } },
      { value: 3, label: "Nhận lỗi trước cho êm, dù không chắc mình sai", archetypeScores: { "hy-sinh": 1 } },
      { value: 4, label: "Nói trước \"mình vốn nóng tính mà\", rồi để lời nói đi quá đà", archetypeScores: { "tu-huy": 1 } },
    ],
  },
  {
    id: "q6",
    text: "Khi một điều tốt sắp đến với bạn (được nhận việc, được ai đó thương), bạn thường…",
    options: [
      { value: 1, label: "Thấy mình không xứng, tự lùi lại", archetypeScores: { "tu-huy": 1 } },
      { value: 2, label: "Lo có chuyện gì đó làm hỏng", archetypeScores: { "lo-au": 1 } },
      { value: 3, label: "Chuẩn bị thật kỹ để mọi thứ không trượt", archetypeScores: { "kiem-soat": 1 } },
      { value: 4, label: "Vui và đón nhận", archetypeScores: { "can-bang": 1 } },
    ],
  },
  {
    id: "q7",
    text: "Khi đang gặp chuyện buồn, bạn thường…",
    options: [
      { value: 1, label: "Tự xoay xở một mình, không muốn phiền ai", archetypeScores: { "ne-tranh": 1 } },
      { value: 2, label: "Cần có người ở bên để nói chuyện", archetypeScores: { "lo-au": 1 } },
      { value: 3, label: "Lo cho người khác để quên chuyện của mình", archetypeScores: { "hy-sinh": 1 } },
      { value: 4, label: "Để việc quan trọng trôi tới sát hạn, rồi tự nhủ tại mình đang buồn", archetypeScores: { "tu-huy": 1 } },
    ],
  },
  {
    id: "q8",
    text: "Câu nào bạn khó nói nhất với người thân?",
    options: [
      { value: 1, label: "\"Mình cần bạn.\"", archetypeScores: { "ne-tranh": 1 } },
      { value: 2, label: "\"Mình không muốn làm việc đó.\"", archetypeScores: { "hy-sinh": 1 } },
      { value: 3, label: "\"Mình đã sai.\"", archetypeScores: { "kiem-soat": 1 } },
      { value: 4, label: "\"Mình sợ bạn bỏ đi.\"", archetypeScores: { "lo-au": 1 } },
    ],
  },
  {
    id: "q9",
    text: "Khi được khen, bạn thường…",
    options: [
      { value: 1, label: "Ngại, tìm cách gạt đi", archetypeScores: { "tu-huy": 1 } },
      { value: 2, label: "Cảm ơn nhưng nghĩ ngay tới chỗ mình chưa đủ", archetypeScores: { "kiem-soat": 1 } },
      { value: 3, label: "Vui nhưng nghi họ không thật lòng", archetypeScores: { "lo-au": 1 } },
      { value: 4, label: "Vui và nhận lời khen", archetypeScores: { "can-bang": 1 } },
    ],
  },
  {
    id: "q10",
    text: "Điều gì làm bạn thấy yên lòng nhất?",
    options: [
      { value: 1, label: "Có không gian riêng, tự quyết theo cách của mình", archetypeScores: { "ne-tranh": 1 } },
      { value: 2, label: "Được cần đến, thấy mình có ích", archetypeScores: { "hy-sinh": 1 } },
      { value: 3, label: "Biết người quan trọng luôn ở đó", archetypeScores: { "lo-au": 1 } },
      { value: 4, label: "Mọi việc đi đúng kế hoạch", archetypeScores: { "kiem-soat": 1 } },
    ],
  },
  {
    id: "q11",
    text: "Câu nào bạn hay tự nói với mình nhất?",
    options: [
      { value: 1, label: "\"Mình tự lo được, không cần ai.\"", archetypeScores: { "ne-tranh": 1 } },
      { value: 2, label: "\"Mong là họ không phiền lòng vì mình.\"", archetypeScores: { "hy-sinh": 1 } },
      { value: 3, label: "\"Lần này chắc mình lại làm hỏng.\"", archetypeScores: { "tu-huy": 1 } },
      { value: 4, label: "\"Cứ làm, sai thì sửa.\"", archetypeScores: { "can-bang": 1 } },
    ],
  },
  {
    id: "q12",
    text: "Khi nhóm của bạn (gia đình, bạn bè, nơi làm) cần chia việc chung, bạn thường…",
    options: [
      { value: 1, label: "Đứng ngoài, ai chọn gì cũng được", archetypeScores: { "ne-tranh": 1 } },
      { value: 2, label: "Nhận phần việc không ai muốn làm", archetypeScores: { "hy-sinh": 1 } },
      { value: 3, label: "Có ý kiến nhưng không nói, sau lại thấy tiếc", archetypeScores: { "tu-huy": 1 } },
      { value: 4, label: "Nói điều mình muốn và nghe người khác", archetypeScores: { "can-bang": 1 } },
    ],
  },
];

// Maximum attainable score for each archetype, derived from the current questions.
export const MAX_SCORE_BY_ARCHETYPE = testQuestions.reduce<Record<ArchetypeKey, number>>(
  (totals, question) => {
    (Object.keys(totals) as ArchetypeKey[]).forEach((key) => {
      const questionMax = Math.max(
        0,
        ...question.options.map((option) => option.archetypeScores[key] ?? 0)
      );
      totals[key] += questionMax;
    });

    return totals;
  },
  {
    "lo-au": 0,
    "ne-tranh": 0,
    "kiem-soat": 0,
    "hy-sinh": 0,
    "tu-huy": 0,
    "can-bang": 0,
  }
);

export const TOTAL_QUESTIONS = testQuestions.length;

/**
 * Điểm tối đa của bản 20 câu cũ (trước 14/12/2026), chỉ dùng để nhận ra
 * kết quả cũ còn lưu trong trình duyệt. Không dùng để tính hay hiện %.
 */
export const LEGACY_V1_MAX_SCORE: Record<ArchetypeKey, number> = {
  "lo-au": 47,
  "ne-tranh": 41,
  "kiem-soat": 37,
  "hy-sinh": 36,
  "tu-huy": 30,
  "can-bang": 25,
};
