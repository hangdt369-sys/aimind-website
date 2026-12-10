// Hồ sơ kết quả M02 Thời tiết cảm xúc, theo khuôn bài 20 câu. BẢN NHÁP chờ Hanna duyệt câu chữ (10/12/2026).
// Hai lớp: thấy cảm xúc (Nhận diện + Chấp nhận) × xoay xở với cảm xúc (Phản ứng + Điều chỉnh).
import type { ResultProfile } from "./profile-types";

export const M02_DIMENSION_HINTS: Record<string, string> = {
  "nhan-dien": "Nhận ra và gọi tên được cảm xúc của mình",
  "chap-nhan": "Cho phép cảm xúc có mặt mà không tự trách",
  "phan-ung": "Có một nhịp dừng trước khi nói hay làm",
  "dieu-chinh": "Thử cách khác khi cách quen không còn giúp",
};

export const M02_PROFILES: Record<string, ResultProfile> = {
  "troi-trong": {
    key: "troi-trong",
    name: "Trời trong",
    icon: "☀️",
    color: "#D9A441",
    tagline: "Bạn thấy rõ cảm xúc và có chỗ để xoay xở với nó",
    description:
      "Trong 4 tuần gần đây, câu trả lời của bạn cho thấy bạn thường nhận ra mình đang cảm thấy gì, ít tự trách vì cảm xúc đó, và thường có một nhịp dừng trước khi phản ứng. Trời trong không có nghĩa là không có mưa. Nó có nghĩa là khi mưa đến, bạn vẫn nhìn thấy nó.",
    behaviors: [
      "Nói được “mình đang bực” hoặc “mình đang buồn” khá sớm",
      "Để mình buồn một lúc mà không vội bảo mình phải vui lên",
      "Dừng lại một nhịp trước khi nhắn tin lúc đang giận",
      "Đổi cách khi thấy cách quen không còn giúp",
      "Nhận ra lúc có hai cảm xúc cùng lúc",
    ],
    understanding: [
      { title: "Vì sao điều này đáng giữ", body: "Gọi tên được cảm xúc giúp nó bớt cuốn mình đi. Khả năng này không cố định: nó dễ giữ khi cuộc sống đủ yên, và dễ mờ đi khi áp lực dồn lại." },
      { title: "Điều dễ bỏ qua", body: "Khi đang ổn, ta ít để ý mình đang làm gì đúng. Biết rõ điều gì giúp bạn dừng lại được sẽ giúp bạn quay lại nhanh hơn vào tuần khó." },
    ],
    strengths: ["Gọi tên được cảm xúc của mình", "Cho phép cảm xúc khó có mặt", "Có một nhịp dừng trước khi phản ứng"],
    observe: "Để ý lần tới khi bạn dừng lại được trước một phản ứng: điều gì đã giúp bạn dừng? Hơi thở, một người, hay một câu bạn tự nói?",
    practice: [
      "Mỗi tối ghi một cảm xúc rõ nhất trong ngày và điều đã khơi lên nó",
      "Chọn một lúc trong ngày để hỏi: mình đang cảm thấy gì, ở đâu trong cơ thể?",
      "Cuối tuần đọc lại và khoanh cách xoay xở giúp bạn nhiều nhất",
    ],
    articles: ["cam-xuc-bi-kim-nen-di-dau", "biet-minh-va-hieu-minh", "tai-sao-khoc-khong-phai-yeu-duoi"],
  },
  "mua-bao-truoc": {
    key: "mua-bao-truoc",
    name: "Mưa có báo trước",
    icon: "🌦️",
    color: "#5B8DB8",
    tagline: "Bạn thấy cảm xúc đến, nhưng nó vẫn hay cuốn bạn đi",
    description:
      "Câu trả lời cho thấy bạn khá rõ mình đang cảm thấy gì và không quá khắt khe với cảm xúc của mình. Phần khó hơn là lúc cảm xúc lên cao: bạn có thể nói hoặc quyết định trước khi kịp cân nhắc, hoặc vẫn dùng cách quen dù thấy nó không còn giúp.",
    behaviors: [
      "Biết mình đang giận nhưng vẫn lỡ lời",
      "Quyết định nhanh lúc đang hào hứng rồi mới thấy vội",
      "Thấy rõ cảm xúc nhưng khó đổi cách đáp lại",
      "Dùng đi dùng lại một cách xả cảm xúc quen thuộc",
      "Sau khi bình tĩnh mới thấy mình đã phản ứng mạnh",
    ],
    understanding: [
      { title: "Vì sao thấy rồi vẫn bị cuốn", body: "Nhận ra cảm xúc và có khoảng dừng trước khi phản ứng là hai kỹ năng khác nhau. Cái thứ hai cần luyện riêng, thường bằng những việc rất nhỏ lặp lại nhiều lần." },
      { title: "Điều có thể đang diễn ra", body: "Khi cảm xúc mạnh, cơ thể phản ứng trước suy nghĩ vài nhịp. Bạn đã thấy được cảm xúc, nên chỉ cần thêm một khoảng dừng ngắn giữa thấy và làm. Đây là giả thuyết để quan sát, không phải kết luận về bạn." },
    ],
    strengths: ["Nhận ra cảm xúc của mình khá rõ", "Ít tự trách khi có cảm xúc khó", "Có nhiều năng lượng cảm xúc để làm việc mình quan tâm"],
    observe: "Để ý khoảng thời gian từ lúc bạn nhận ra cảm xúc đến lúc bạn làm gì đó. Nó dài bao lâu? Có lúc nào bạn kéo dài được thêm vài giây không?",
    practice: [
      "Khi thấy giận, đợi 10 hơi thở rồi mới gửi tin nhắn hay trả lời",
      "Với quyết định lúc đang hào hứng, hẹn mình ngủ một đêm rồi mới chốt",
      "Mỗi tối ghi một lần mình đã dừng lại được, dù chỉ vài giây",
    ],
    articles: ["he-than-kinh-dang-bao-ve-ban", "vong-lap-thoi-quen", "cam-xuc-bi-kim-nen-di-dau"],
  },
  "may-che": {
    key: "may-che",
    name: "Mây che",
    icon: "⛅",
    color: "#8A94A6",
    tagline: "Bạn xoay xở được, nhưng ít khi nhìn rõ mình đang cảm thấy gì",
    description:
      "Câu trả lời cho thấy bạn thường giữ được bình tĩnh và vẫn làm được việc cần làm, nhưng khó gọi tên mình đang cảm thấy gì, hoặc hay tự bảo mình không nên buồn, không nên vui quá. Mọi thứ vẫn chạy, chỉ là bầu trời bên trong hơi khó nhìn.",
    behaviors: [
      "Khi ai hỏi “bạn thấy sao?” thường trả lời “bình thường”",
      "Vẫn làm xong việc dù trong lòng đang nặng",
      "Tự nhủ “có gì đâu mà buồn”",
      "Thấy ngại khi vui quá vì một điều mình làm được",
      "Nhận ra mình đã căng thẳng khi cơ thể báo trước",
    ],
    understanding: [
      { title: "Vì sao cảm xúc bị che", body: "Nhiều người lớn lên trong môi trường coi trọng việc giữ bình tĩnh và làm tròn việc hơn là nói ra cảm xúc. Cách này giúp ta vững trong lúc khó, nhưng lâu dần có thể làm ta ít nghe thấy mình." },
      { title: "Điều có thể đến sau", body: "Cảm xúc không được gọi tên không biến mất, nó có thể hiện ra qua mệt mỏi, cáu bất chợt hay cơ thể căng. Đây là điều để để ý, không phải lời dự đoán." },
    ],
    strengths: ["Giữ được bình tĩnh khi cần", "Vẫn làm được việc quan trọng lúc khó", "Có sẵn khả năng điều chỉnh, chỉ cần thêm chỗ cho cảm xúc"],
    observe: "Ba lần mỗi ngày, dừng lại và chọn một từ cho cảm xúc của mình, kể cả “không rõ”. Chỉ ghi, không cần sửa.",
    practice: [
      "Dùng một danh sách từ cảm xúc (vui, bực, lo, tủi, nhẹ nhõm…) để chọn từ gần nhất mỗi tối",
      "Khi tự nói “có gì đâu”, thử đổi thành “mình đang thấy…”",
      "Chia sẻ một cảm xúc nhỏ với một người bạn tin trong tuần này",
    ],
    articles: ["cam-xuc-bi-kim-nen-di-dau", "con-ngoan-va-cai-gia-phai-tra", "ngon-ngu-co-the-khi-tam-tri-tu-choi"],
  },
  "giong-chua-ten": {
    key: "giong-chua-ten",
    name: "Giông chưa gọi tên",
    icon: "⛈️",
    color: "#6B6F8E",
    tagline: "Cảm xúc đến nhanh và khó gọi tên, nên dễ bị cuốn theo",
    description:
      "Câu trả lời cho thấy 4 tuần gần đây, bạn khó nhận ra mình đang cảm thấy gì, dễ tự trách vì cảm xúc, và thường phản ứng trước khi kịp cân nhắc. Đây là một khoảng trời nhiều giông. Nó cho biết tháng này khó với bạn, không phải bạn là người như vậy.",
    behaviors: [
      "Cảm xúc ập đến mà không rõ từ đâu",
      "Lỡ lời hoặc quyết định vội rồi hối hận",
      "Trách mình vì đã buồn hay đã giận",
      "Dùng một cách quen để xả dù nó không giúp",
      "Sau một ngày thấy kiệt mà không biết vì sao",
    ],
    understanding: [
      { title: "Vì sao mọi thứ dồn lại", body: "Khi áp lực kéo dài, khoảng dừng giữa cảm xúc và phản ứng ngắn lại, và việc gọi tên cảm xúc cũng khó hơn. Tự trách lại làm cảm xúc nặng thêm. Vòng lặp này có thể bắt đầu đổi từ một việc rất nhỏ." },
      { title: "Điều cần nói rõ", body: "Kết quả này không phải chẩn đoán. Nếu cảm xúc khó khiến bạn quá tải kéo dài hoặc ảnh hưởng nhiều đến việc học, việc làm, các mối quan hệ, hãy nói chuyện với người bạn tin hoặc một chuyên gia tâm lý." },
    ],
    strengths: ["Đã dừng lại để trả lời thật về cảm xúc của mình", "Có nhiều cảm xúc, nghĩa là có nhiều điều bạn quan tâm", "Có một điểm bắt đầu rõ: gọi tên một cảm xúc mỗi ngày"],
    observe: "Chọn một cảm xúc hay gặp nhất tuần này và chỉ để ý lúc nó xuất hiện: ở đâu, với ai, sau chuyện gì. Không cần sửa gì khác.",
    practice: [
      "Mỗi tối viết một câu: hôm nay mình đã thấy… khi…",
      "Khi bắt gặp mình tự trách, thử nói như với một người bạn: “buồn là được”",
      "Hẹn mình chờ 10 hơi thở trước khi trả lời một tin nhắn làm bạn bực",
    ],
    articles: ["cam-xuc-bi-kim-nen-di-dau", "he-than-kinh-dang-bao-ve-ban", "tai-sao-khoc-khong-phai-yeu-duoi"],
  },
};
