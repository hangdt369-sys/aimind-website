// Hồ sơ kết quả M05 La bàn giá trị, theo khuôn bài 20 câu. BẢN NHÁP chờ Hanna duyệt câu chữ (10/12/2026).
// Hồ sơ theo hướng la bàn đang chỉ, không phải giá trị "thật" hay cố định của một người.
import type { ResultProfile } from "./profile-types";

export const M05_DIRECTION_HINTS: Record<string, string> = {
  mo: "Tự chủ, Khám phá, Tận hưởng",
  "khang-dinh": "Tận hưởng, Thành tựu, Ảnh hưởng",
  giu: "An toàn, Quy tắc chung, Truyền thống",
  vuot: "Chăm sóc, Công bằng",
};

export const M05_PROFILES: Record<string, ResultProfile> = {
  mo: {
    key: "mo", name: "Người mở đường", icon: "🌅", color: "#D98C4A",
    tagline: "La bàn của bạn đang chỉ về phía tự do và điều mới",
    description: "Những điều bạn ưu tiên lúc này nghiêng về phía cởi mở với thay đổi: được tự quyết, được thử điều mới, được sống có niềm vui. Giai đoạn này, bạn có vẻ cần không gian để tự chọn đường hơn là một lối đi đã vạch sẵn.",
    behaviors: ["Muốn tự chọn ngành, chọn việc, chọn cách sống", "Thấy ngột khi bị sắp đặt quá nhiều", "Hào hứng với chuyến đi, việc mới, người mới", "Sẵn sàng thử dù chưa chắc kết quả", "Coi trọng niềm vui trong việc mình làm"],
    understanding: [
      { title: "Giá trị này nói gì", body: "Giá trị là điều ta muốn dành chỗ trong cuộc sống, và nó thay đổi theo giai đoạn. Ở tuổi bắt đầu tự lập, mong muốn tự chủ và khám phá thường rõ hơn." },
      { title: "Điều có thể kéo ngược", body: "Phía đối diện của la bàn là gìn giữ ổn định. Khi bạn muốn tự do mà gia đình mong bạn an toàn, căng kéo có thể xuất hiện. Nhìn thấy cả hai giúp bạn nói chuyện rõ hơn." },
    ],
    strengths: ["Dám thử", "Thích nghi với điều mới", "Biết điều mình muốn tự chọn"],
    observe: "Để ý một quyết định tuần này: bạn chọn vì mình muốn, hay vì muốn thoát khỏi điều gì đó?",
    practice: ["Thử một việc nhỏ mới mỗi tuần: món ăn, con đường, câu lạc bộ", "Viết ra một quyết định gần đây bạn đã tự chọn và điều nó cho bạn", "Nói với một người thân vì sao điều này quan trọng với bạn lúc này"],
    articles: ["biet-minh-va-hieu-minh", "hanh-phuc-that-su-den-tu-dau", "thiet-lap-muc-tieu-bang-khoa-hoc-nao"],
  },
  "khang-dinh": {
    key: "khang-dinh", name: "Người leo dốc", icon: "⛰️", color: "#B5674A",
    tagline: "La bàn của bạn đang chỉ về phía thành tựu và tiếng nói",
    description: "Những điều bạn ưu tiên lúc này nghiêng về phía khẳng định bản thân: đạt mục tiêu, thể hiện năng lực, có tiếng nói. Giai đoạn này, bạn có vẻ muốn chứng minh mình làm được.",
    behaviors: ["Đặt mục tiêu rõ cho kỳ thi, công việc", "Thích được ghi nhận khi làm tốt", "So sánh mình với người khác để biết mình đang ở đâu", "Muốn có vai trò, có tiếng nói trong nhóm", "Chịu khó khi thấy đích đến"],
    understanding: [
      { title: "Giá trị này nói gì", body: "Muốn thành tựu là một động lực mạnh, giúp ta kiên trì và lớn lên. Nó đặc biệt rõ ở những giai đoạn chuyển tiếp như thi cử, bắt đầu đi làm." },
      { title: "Điều có thể kéo ngược", body: "Phía đối diện là quan tâm đến người khác và điều chung. Khi chỉ đo mình bằng thành tích, ta dễ mệt và dễ thấy mình chưa đủ. Đây là điều để để ý, không phải lời phán xét." },
    ],
    strengths: ["Có động lực rõ", "Kiên trì với mục tiêu", "Dám nhận trách nhiệm"],
    observe: "Để ý khi đạt được một mục tiêu nhỏ: bạn vui được bao lâu trước khi nghĩ đến mục tiêu tiếp theo?",
    practice: ["Viết ra một thành tựu tuần này và ghi nhận nó, không so sánh", "Hỏi mình: mục tiêu này là của mình hay của người khác kỳ vọng?", "Giúp một người khác đạt được điều họ muốn trong tuần"],
    articles: ["hoi-chung-ke-mao-danh-imposter-syndrome", "khi-cau-toan-tro-thanh-cai-bay", "thiet-lap-muc-tieu-bang-khoa-hoc-nao"],
  },
  giu: {
    key: "giu", name: "Người giữ lửa nhà", icon: "🏡", color: "#8E7A52",
    tagline: "La bàn của bạn đang chỉ về phía bình yên và nền nếp",
    description: "Những điều bạn ưu tiên lúc này nghiêng về phía gìn giữ ổn định: an toàn cho mình và người thân, tôn trọng quy tắc, giữ những điều mình trân trọng. Giai đoạn này, bạn có vẻ cần một nền vững để đứng.",
    behaviors: ["Cân nhắc kỹ trước khi thay đổi lớn", "Coi trọng gia đình và lời hứa", "Thấy yên khi mọi thứ có nền nếp", "Ngại làm người khác khó chịu", "Giữ những thói quen, ngày lễ, kỷ niệm"],
    understanding: [
      { title: "Giá trị này nói gì", body: "Mong ổn định thường rõ hơn khi xung quanh nhiều biến động. Nó giúp ta và người thân có chỗ dựa." },
      { title: "Điều có thể kéo ngược", body: "Phía đối diện là tự do và khám phá. Khi an toàn trở thành lý do để không thử, ta có thể bỏ lỡ điều mình muốn. Nhìn thấy cả hai giúp bạn chọn có ý thức hơn." },
    ],
    strengths: ["Đáng tin, giữ lời", "Tạo cảm giác an toàn cho người khác", "Biết trân trọng điều đang có"],
    observe: "Để ý một lần bạn từ chối một điều mới. Đó là vì nó thật sự không hợp, hay vì nó chưa quen?",
    practice: ["Viết ra một điều mang lại cảm giác an toàn cho bạn và giữ nó trong tuần", "Thử một thay đổi rất nhỏ trong thói quen và để ý cảm giác", "Hỏi một người lớn trong nhà: truyền thống nào họ muốn giữ, vì sao?"],
    articles: ["con-ngoan-va-cai-gia-phai-tra", "biet-minh-va-hieu-minh", "trauma-the-he-nhung-gi-cha-me-chua-chua-lanh"],
  },
  vuot: {
    key: "vuot", name: "Người chăm vườn chung", icon: "🌳", color: "#5E9A6E",
    tagline: "La bàn của bạn đang chỉ về phía người khác và điều chung",
    description: "Những điều bạn ưu tiên lúc này nghiêng về phía vượt khỏi lợi ích bản thân: chăm sóc người gần gũi, quan tâm đến công bằng và thiên nhiên. Giai đoạn này, điều có ý nghĩa với bạn có vẻ gắn với người khác.",
    behaviors: ["Để ý khi bạn bè gặp chuyện", "Khó chịu trước điều bất công", "Tham gia hoạt động tình nguyện, gây quỹ", "Cân nhắc việc mình làm ảnh hưởng đến người khác thế nào", "Quan tâm đến môi trường, động vật"],
    understanding: [
      { title: "Giá trị này nói gì", body: "Quan tâm đến điều chung là nguồn của ý nghĩa và kết nối. Nhiều nghiên cứu về hạnh phúc cho thấy quan hệ và sự cho đi đóng vai trò lớn." },
      { title: "Điều có thể kéo ngược", body: "Phía đối diện là nhu cầu thành tựu và tiếng nói của chính bạn. Khi chỉ lo cho người khác, ta dễ quên mình. Đây là điều để để ý." },
    ],
    strengths: ["Biết quan tâm", "Có la bàn đạo đức rõ", "Kết nối được với cộng đồng"],
    observe: "Để ý một lần trong tuần bạn giúp ai đó: bạn có còn chỗ cho nhu cầu của mình không?",
    practice: ["Làm một việc tử tế nhỏ mỗi ngày và ghi lại", "Chọn một vấn đề chung bạn quan tâm và đọc thêm về nó", "Dành một buổi trong tuần chỉ để chăm sóc chính mình"],
    articles: ["hanh-phuc-that-su-den-tu-dau", "tai-sao-ban-khong-the-noi-khong", "ranh-gioi-khong-phai-lanh-lung"],
  },
  "nhieu-huong": {
    key: "nhieu-huong", name: "La bàn nhiều kim", icon: "✨", color: "#B99A61",
    tagline: "Bạn đang giữ nhiều điều quan trọng cùng lúc",
    description: "Những điều bạn chọn trải đều ở nhiều hướng của la bàn, không hướng nào trội hẳn. Có thể bạn đang ở giai đoạn có nhiều điều cùng quan trọng, hoặc đang cân nhắc giữa những hướng hay kéo nhau.",
    behaviors: ["Khó chọn khi phải bỏ một điều", "Muốn vừa tự do vừa an toàn", "Thấy mỗi lựa chọn đều có lý", "Thay đổi ưu tiên theo hoàn cảnh", "Hay cân nhắc lâu trước quyết định lớn"],
    understanding: [
      { title: "Điều này nói gì", body: "Giữ nhiều giá trị cùng lúc là bình thường. Căng kéo giữa chúng không có nghĩa là bạn rối, mà là bạn đang trân trọng nhiều thứ." },
      { title: "Điều có thể giúp", body: "Khi phải chọn, câu hỏi “trong giai đoạn này, điều gì cần đi trước?” thường dễ trả lời hơn “điều gì quan trọng hơn?”." },
    ],
    strengths: ["Nhìn được nhiều mặt của một lựa chọn", "Linh hoạt theo hoàn cảnh", "Trân trọng nhiều điều trong cuộc sống"],
    observe: "Để ý quyết định gần nhất làm bạn phân vân. Hai giá trị nào đang kéo nhau trong đó?",
    practice: ["Viết ra 3 giá trị bạn chọn và một việc nhỏ tuần này cho mỗi giá trị", "Khi phân vân, hỏi: 3 tháng tới, điều gì cần đi trước?", "Làm lại bài sau một tháng để xem la bàn có đổi hướng không"],
    articles: ["biet-minh-va-hieu-minh", "khi-ban-thay-minh-trong-nhieu-mo-thuc", "hanh-phuc-that-su-den-tu-dau"],
  },
};
