// 5 kết quả của Thời tiết cảm xúc bản 3.
// Tên, câu để nhớ và việc thử 7 ngày: đúng nguyên văn Hằng duyệt 14/12/2026.
// Điểm sáng, điều có thể bạn chưa để ý, điều có thể làm bạn mệt: BẢN NHÁP do Claude viết, chờ Hằng duyệt.
// Mọi chữ cho khách đặt ở đây để sau này dịch được.
import { M02_LEVEL_TEXT, type M02Level, type M02ProfileKey } from "./m02.ts";

export interface M02Profile {
  key: M02ProfileKey;
  name: string;
  /** Câu để nhớ (duyệt 14/12). */
  remember: string;
  /** Điểm sáng (nháp). */
  highlight: string;
  /** Điều có thể bạn chưa để ý (nháp). */
  unnoticed: string;
  /** Điều có thể làm bạn mệt (trước là "Cái giá đi kèm"), viết thành mặt trái của điểm mạnh (nháp). */
  cost: string;
  /** Một việc thử 7 ngày (duyệt 14/12). */
  tryWeek: string;
}

export const M02_PROFILES: Record<M02ProfileKey, M02Profile> = {
  "thay-may-tu-xa": {
    key: "thay-may-tu-xa",
    name: "Thấy mây từ xa",
    remember: "Bạn thường thấy cảm xúc đến và giữ được nhịp của mình.",
    highlight: "Bạn thường nhận ra cảm xúc khá sớm, và vẫn chọn được cách đáp lại hợp với lúc đó.",
    unnoticed: "Khi đang ổn, ta ít để ý điều gì đã giúp mình giữ nhịp. Vào một ngày khó, chính những điều nhỏ đó là thứ bạn cần tìm lại.",
    cost: "Giữ nhịp tốt đôi khi khiến bạn quen tự xoay xở một mình. Người bên cạnh có thể không biết có lúc bạn cũng cần được hỏi han.",
    tryWeek: "Khi dừng lại được trước một phản ứng, mình ghi lại điều gì đã giúp.",
  },
  "thay-mua-chua-kip-che": {
    key: "thay-mua-chua-kip-che",
    name: "Thấy mưa mà chưa kịp che",
    remember: "Bạn biết mình đang cảm thấy gì, nhưng lúc cảm xúc lên cao vẫn dễ bị cuốn.",
    highlight: "Bạn biết khá rõ mình đang cảm thấy gì, và ít khắt khe với cảm xúc của mình.",
    unnoticed: "Nhận ra cảm xúc và dừng lại trước khi phản ứng là hai việc khác nhau. Việc thứ hai cần luyện riêng, bằng những khoảng dừng rất ngắn lặp lại nhiều lần.",
    cost: "Thấy rõ cảm xúc không có nghĩa là lúc nào cũng dừng kịp. Có lúc lời nói đi trước một nhịp, rồi mình mới tiếc.",
    tryWeek: "Khi muốn trả lời tin nhắn lúc đang bực, mình sẽ đợi 10 hơi thở.",
  },
  "di-trong-suong": {
    key: "di-trong-suong",
    name: "Đi trong sương",
    remember: "Bạn giữ được bình tĩnh và làm tiếp, nhưng ít khi gọi tên được mình đang cảm thấy gì.",
    highlight: "Bạn giữ được bình tĩnh và vẫn làm tiếp được việc cần làm, kể cả khi trong lòng không yên.",
    unnoticed: "Khi chưa gọi được tên cảm xúc, mình cũng khó biết mình cần gì. Có khi chỉ một từ gần đúng là đủ để bắt đầu.",
    cost: "Quen giữ bình tĩnh đôi khi đi kèm việc gạt cảm xúc sang một bên. Lâu dần, câu hỏi “mình đang thấy thế nào?” có thể trở nên khó trả lời.",
    tryWeek: "Mỗi tối, mình chọn một từ cho cảm xúc rõ nhất trong ngày, kể cả 'không rõ'.",
  },
  "troi-dang-doi": {
    key: "troi-dang-doi",
    name: "Trời đang đổi",
    remember: "Có lúc bạn thấy rõ và giữ được nhịp, có lúc thì chưa.",
    highlight: "Bạn đã có những lúc thấy rõ cảm xúc và giữ được nhịp. Nghĩa là cách làm đó đã có sẵn trong bạn.",
    unnoticed: "Điều khác nhau giữa lúc giữ được nhịp và lúc chưa thường nằm ở những thứ rất đời thường: giấc ngủ, mức bận, hay có ai để nói chuyện.",
    cost: "Vì mỗi lúc một khác, bạn có thể khó biết trước hôm nay mình sẽ giữ được nhịp hay không. Điều đó cũng làm mình mệt.",
    tryWeek: "Tối nay, nhớ lại một lúc bạn vẫn bình tĩnh được và một lúc cảm xúc cuốn bạn đi. Ghi lại lúc đó bạn đang mệt, đang vội hay đang ở cạnh ai.",
  },
  "mua-den-bat-chot": {
    key: "mua-den-bat-chot",
    name: "Cơn mưa mùa hạ",
    remember: "7 ngày qua, cảm xúc thường đến nhanh và khó gọi tên. Đây là chuyện của tuần này, không phải con người bạn.",
    highlight: "Bạn đã dừng lại để trả lời thật lòng về cảm xúc của mình. Đó là bước đầu của việc nhìn rõ hơn.",
    unnoticed: "Khi áp lực kéo dài, khoảng dừng giữa cảm xúc và phản ứng ngắn lại, và gọi tên cảm xúc cũng khó hơn. Nhiều người cũng gặp điều này, không riêng bạn.",
    cost: "Bị cuốn đi nhiều lần trong một tuần thì mệt. Sau đó lại dễ tự trách, mà tự trách thì càng mệt hơn.",
    tryWeek: "Khi thấy khó chịu, mình chỉ cần gõ một từ vào ghi chú.",
  },
};

/** Dòng thêm khi chọn cùng một mức cho 11 hoặc 12 câu (duyệt 14/12). */
export const M02_SAME_LEVEL_NOTE = "Bạn chọn gần như cùng một mức cho mọi câu, nên kết quả chưa tách rõ các phần.";

/** Dòng có ở mọi kết quả (duyệt 14/12). */
export const M02_CARE_NOTE = "Nếu bạn đang thấy quá sức, hãy nói chuyện với một người bạn tin hoặc chuyên gia.";

/** Chữ chỉ mức cạnh mỗi phần, thay con số % (chị Hằng 29/12: "Giữ thanh, bỏ con số"). */
export function dimensionValue(level: M02Level | null): string {
  return level === null ? "chưa đủ câu trả lời" : M02_LEVEL_TEXT[level];
}

/** Phần "Với người xung quanh" (chị Hằng duyệt 29/12). Chữ hai đầu thanh là ĐỀ XUẤT, chờ chị duyệt trong bản xem thử. */
export const M02_AROUND_TEXT = {
  title: "Với người xung quanh",
  ends: { lo: "Còn ít để ý", hi: "Hiểu người khác" },
  lowTask: "Hôm nay, hỏi một người “Dạo này bạn thế nào?” và nghe hết câu trả lời, không chen vào.",
};

export const M02_RESULT_TEXT = {
  heroLabel: "Thời tiết cảm xúc 7 ngày gần đây",
  heroImage: "/buu-thiep/ht-04_buu-thiep_3x2_v1.jpg",
  heroImageAlt: "Lan và Minh cúi xuống bên mép sóng trên bãi cát Đảo Tâm, cùng đặt một chiếc thuyền giấy xuống nước.",
  toldTitle: "Bạn đã kể",
  dimensionsTitle: "Bốn phần của thời tiết cảm xúc",
  highlightTitle: "Điểm sáng",
  unnoticedTitle: "Điều có thể bạn chưa để ý",
  feedbackQuestion: "Điều này có đúng với bạn không?",
  feedbackOptions: [
    { key: "dung", label: "Đúng" },
    { key: "chua-dung", label: "Chưa đúng" },
    { key: "khong-chac", label: "Không chắc" },
  ],
  feedbackThanks: "Cảm ơn bạn. Câu trả lời này chỉ giữ trên máy của bạn.",
  costTitle: "Điều có thể làm bạn mệt",
  tryTitle: "Một việc thử trong 7 ngày",
  disclaimer: "Đây là cách bạn tự nhìn lại 7 ngày gần đây, không phải chẩn đoán.",
  notEnoughTitle: "Chưa đủ câu trả lời để gọi tên",
  notEnoughBody: "Mỗi phần cần ít nhất 2 trên 3 câu được trả lời. Bạn có thể làm lại và chọn mức gần nhất, kể cả khi chưa chắc.",
  othersLabel: "Bốn phần của thời tiết cảm xúc:",
  moreTitle: "Đọc thêm về thời tiết cảm xúc của bạn",
  todaySubtext: "Việc thử trong 7 ngày tới. Muốn ghi lại cảm xúc hôm nay thì chỉ mất chừng 30 giây.",
  todayCta: "Ghi nhận cảm xúc hôm nay →",
  todayNote: "Phần ghi nhận cảm xúc không chấm điểm và chỉ giữ trên máy của bạn.",
  nextM01: {
    link: "Làm tiếp Bản đồ nội tâm →",
    title: "Bài tiếp theo: Bản đồ nội tâm",
    body: "Thời tiết cảm xúc cho thấy 7 ngày gần đây. Bản đồ nội tâm nhìn sâu hơn vào những mô thức quen thuộc của bạn trong các mối quan hệ.",
    button: "Làm Bản đồ nội tâm",
    href: "/kham-pha/ban-do-noi-tam",
  },
  again: "Làm lại bài",
  // Câu chị Hằng duyệt 14/12 (dùng chung cho cả 6 bài).
  universe: { link: "Xem mảnh ghép này trên tiểu hành tinh của bạn →", href: "/vu-tru#manh=t4" },
  copyLink: "Sao chép link kết quả",
  copied: "Đã sao chép link",
  keepNote: "Kết quả được giữ trên trình duyệt này. Link kết quả không chứa email hay tên của bạn.",
};
