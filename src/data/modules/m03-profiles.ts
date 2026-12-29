// Hồ sơ kết quả M03 Nhịp cơ thể, theo khuôn Bản đồ nội tâm 20 câu.
// BẢN NHÁP chờ Hanna duyệt câu chữ (10/12/2026). Không chẩn đoán, không nói về bệnh.
// 14/12: bộ 12 câu mới. Giữ tên "Nhịp đều", "Ngọn đèn cần thêm dầu"; quan-tinh → "Đôi chân quen đường",
// tin-hieu-chim → "Tiếng thì thầm của cơ thể" (giữ mã). Nội dung 2 kết quả đổi tên và 4 dòng gợi ý chiều
// là NHÁP MỚI của Claude, chờ chị Hằng duyệt.
// Không import gì để web, API email và test Node dùng chung.

import type { ResultProfile } from "./profile-types";

export type M03Profile = ResultProfile & { key: "nhip-deu" | "can-them-dau" | "quan-tinh" | "tin-hieu-chim" | "lung-chung" };

export const M03_DIMENSION_HINTS: Record<string, string> = {
  "nghi-ngoi": "Dễ vào giấc, ngủ liền mạch và thức dậy nhẹ nhõm",
  "suc-luc": "Còn sức cho việc cần làm và việc mình thích",
  "lang-nghe": "Nhận ra khi cơ thể mỏi, căng hay thở gấp",
  "dap-ung": "Đáp lại bằng vươn vai, nghỉ một lúc, đi ngủ đúng lúc",
};

export const M03_PROFILES: Record<M03Profile["key"], M03Profile> = {
  "nhip-deu": {
    key: "nhip-deu",
    name: "Nhịp đều",
    icon: "🌿",
    color: "#4E9F7A",
    tagline: "Cơ thể đang có sức, và bạn đang nghe nó khá rõ",
    description:
      "Trong 7 ngày qua, câu trả lời của bạn cho thấy giấc nghỉ và sức lực tương đối ổn, và bạn thường nhận ra khi cơ thể cần gì rồi đáp lại nếu hoàn cảnh cho phép. Đây là một tuần mà bạn và cơ thể đang đi cùng một nhịp.",
    behaviors: [
      "Thức dậy thường thấy mình đã được nghỉ",
      "Nhận ra khi vai gáy hoặc mắt bắt đầu mỏi",
      "Tự đứng dậy, uống nước, đổi tư thế mà không cần ai nhắc",
      "Còn sức cho việc mình muốn làm sau giờ học hoặc giờ làm",
      "Thấy mệt thì cho mình nghỉ một lúc nếu được",
    ],
    understanding: [
      {
        title: "Vì sao điều này đáng giữ",
        body: "Lắng nghe cơ thể là một thói quen, không phải tính cách cố định. Nó giữ được khi nhịp sống đều, và dễ mất đi khi bước vào mùa thi, mùa dự án hay một giai đoạn nhiều lo lắng.",
      },
      {
        title: "Điều dễ bỏ qua",
        body: "Khi mọi thứ đang ổn, ta ít để ý mình đang làm gì đúng. Biết rõ điều gì đang giúp bạn ngủ được và có sức sẽ giúp bạn quay lại nhịp này nhanh hơn khi những tuần sau bận hơn.",
      },
    ],
    strengths: [
      "Nhận ra tín hiệu cơ thể từ sớm",
      "Có thói quen đáp lại những nhu cầu cơ bản",
      "Có nền sức lực để dồn cho việc mình quan tâm",
    ],
    observe:
      "Ghi lại 2–3 điều đang giúp bạn có tuần này: giờ ngủ, bữa ăn, lúc vận động, người bạn gặp. Đó là công thức riêng của bạn để quay lại khi cần.",
    practice: [
      "Mỗi tối ghi một dòng: hôm nay điều gì giúp cơ thể mình dễ chịu?",
      "Giữ giờ đi ngủ hiện tại, kể cả cuối tuần",
      "Cuối tuần đọc lại 7 dòng và khoanh điều lặp lại nhiều nhất",
    ],
    articles: ["giac-ngu-va-suc-khoe-tam-than", "ngon-ngu-co-the-khi-tam-tri-tu-choi", "he-than-kinh-dang-bao-ve-ban"],
  },
  "can-them-dau": {
    key: "can-them-dau",
    name: "Ngọn đèn cần thêm dầu",
    icon: "🕯️",
    color: "#C98A3E",
    tagline: "Tuần này sức của bạn chưa đầy, và bạn vẫn để ý đến cơ thể",
    description:
      "Câu trả lời của bạn cho thấy 7 ngày qua giấc nghỉ hoặc sức lực chưa được như mong muốn: có thể khó vào giấc, ngủ chập chờn hoặc thấy mệt trong ngày. Điều đáng chú ý là bạn vẫn nhận ra cơ thể cần gì và tìm cách đáp lại khi có thể. Thứ đang thiếu lúc này thường là thời gian và điều kiện, không phải sự chú ý của bạn.",
    behaviors: [
      "Biết mình mệt nhưng lịch vẫn kín",
      "Tranh thủ nghỉ được lúc nào hay lúc đó",
      "Nằm xuống rồi vẫn khó vào giấc, hoặc ngủ chưa sâu",
      "Vẫn uống nước, đổi tư thế, đứng dậy khi nhận ra",
      "Cuối ngày còn ít sức cho việc mình thật sự muốn làm",
    ],
    understanding: [
      {
        title: "Vì sao vẫn mệt dù đã để ý",
        body: "Nhận ra nhu cầu và đáp ứng được nhu cầu là hai việc khác nhau. Một tuần thi cử, làm thêm, việc nhà hay lo lắng có thể lấy đi thời gian nghỉ, dù bạn biết rõ mình cần nghỉ.",
      },
      {
        title: "Điều có thể đang diễn ra",
        body: "Khi căng thẳng kéo dài, cơ thể có thể khó chuyển sang trạng thái nghỉ, nên nằm xuống vẫn chưa ngủ được ngay. Đây là một giả thuyết để bạn quan sát, không phải kết luận về sức khỏe của bạn.",
      },
    ],
    strengths: [
      "Vẫn giữ được sự chú ý đến cơ thể khi bận",
      "Biết tận dụng những khoảng nghỉ ngắn",
      "Có dữ liệu thật về điều gì đang lấy đi sức của mình",
    ],
    observe:
      "Để ý điều gì xảy ra trong một giờ trước khi ngủ: màn hình, suy nghĩ về việc ngày mai, hay việc còn dang dở. Chỉ quan sát, chưa cần sửa.",
    practice: [
      "Chọn một khoảng nghỉ 10 phút cố định mỗi ngày và giữ nó như một cuộc hẹn",
      "Để điện thoại xa giường 30 phút trước giờ ngủ trong 3 đêm",
      "Mỗi sáng chấm nhanh từ 1 đến 5: đêm qua mình ngủ thế nào?",
    ],
    articles: ["giac-ngu-va-suc-khoe-tam-than", "burnout-khong-phai-do-lam-nhieu", "he-than-kinh-dang-bao-ve-ban"],
  },
  "quan-tinh": {
    key: "quan-tinh",
    name: "Đôi chân quen đường",
    icon: "🚲",
    color: "#4A7FB5",
    tagline: "Bạn đang có sức, và đôi khi đi tiếp mà quên dừng lại hỏi cơ thể",
    description:
      "Trong 7 ngày qua, câu trả lời của bạn cho thấy giấc nghỉ và sức lực khá ổn. Bạn đi qua ngày như đôi chân đã quen một con đường: nhẹ nhàng, ít khi phải nghĩ. Vì đã quen nên đôi khi bạn chưa kịp để ý lúc vai bắt đầu mỏi hay hơi thở gấp lên, hoặc để ý rồi vẫn đi tiếp.",
    behaviors: [
      "Ngồi một lúc lâu rồi mới thấy vai gáy cứng",
      "Mải việc, đến lúc đứng dậy mới thấy lưng mỏi",
      "Thấy hơi mệt nhưng vẫn làm tiếp vì còn làm được",
      "Đã khuya mà vẫn xem điện thoại thêm một chút",
      "Sáng dậy thấy khá ổn, nên ít khi nghĩ về cơ thể",
    ],
    understanding: [
      {
        title: "Vì sao dễ đi tiếp",
        body: "Khi đang tập trung hay đang vui, sự chú ý hướng ra bên ngoài, và những tín hiệu nhỏ của cơ thể nghe nhỏ đi. Ai cũng có lúc như vậy, nhất là khi đang còn sức.",
      },
      {
        title: "Một điều nhỏ để giữ",
        body: "Sức lực tốt là điều đáng quý. Vài lần dừng lại ngắn trong ngày giúp bạn giữ nó lâu hơn, nhất là khi những tuần sau bận hơn. Đây là điều để để ý, không phải lời dự đoán.",
      },
    ],
    strengths: [
      "Có nền sức lực tốt trong tuần này",
      "Có khả năng tập trung sâu vào việc mình làm",
      "Ngủ dậy thường thấy nhẹ người",
    ],
    observe:
      "Mỗi ngày thử bắt một tín hiệu nhỏ: lúc vai bắt đầu mỏi, lúc hơi thở gấp lên. Ghi lại bạn nhận ra nó sớm hay muộn.",
    practice: [
      "Cứ khoảng 50 phút, đứng dậy vươn vai và đi lại vài bước",
      "Khi thấy mình đang vội, thả lỏng vai và thở chậm 3 hơi",
      "Mỗi tối ghi một tín hiệu cơ thể mình đã nhận ra trong ngày",
    ],
    articles: ["ngon-ngu-co-the-khi-tam-tri-tu-choi", "he-than-kinh-dang-bao-ve-ban", "burnout-khong-phai-do-lam-nhieu"],
  },
  "tin-hieu-chim": {
    key: "tin-hieu-chim",
    name: "Tiếng thì thầm của cơ thể",
    icon: "🍃",
    color: "#7A7F9A",
    tagline: "Tuần này có vẻ bạn cần nghỉ thêm, và tiếng của cơ thể còn khẽ",
    description:
      "Câu trả lời cho thấy 7 ngày qua giấc nghỉ hoặc sức lực chưa được như bạn mong. Cơ thể vẫn đang lên tiếng, nhưng tiếng của nó còn khẽ như lời thì thầm, nên dễ lẫn vào nhịp sống bận rộn. Một khoảng dừng nhỏ mỗi ngày thường giúp tiếng đó rõ hơn.",
    behaviors: [
      "Thấy mệt cả ngày mà khó nói rõ mệt vì đâu",
      "Nằm xuống rồi vẫn trằn trọc, hoặc thức giấc giữa đêm",
      "Đã khuya mà vẫn cầm điện thoại thêm một lúc",
      "Biết mình nên nghỉ nhưng vẫn làm tiếp",
      "Cuối ngày ít còn sức cho việc mình thích",
    ],
    understanding: [
      {
        title: "Vì sao tiếng cơ thể nghe khẽ",
        body: "Khi mệt đã lâu, ta còn ít sức để chú ý vào bên trong, nên tín hiệu của cơ thể dễ lẫn vào tiếng ồn của ngày. Nghỉ ít lại khiến tiếng đó càng khẽ hơn. Vòng này có thể bắt đầu đổi từ một việc rất nhỏ.",
      },
    ],
    strengths: [
      "Đã dừng lại để trả lời thật về cơ thể mình",
      "Có một điểm bắt đầu rõ: chỉ cần một thói quen nhỏ",
      "Biết tuần này mình cần được nghỉ nhiều hơn",
    ],
    observe:
      "Chọn một tín hiệu dễ nhận nhất, như vai mỏi khi ngồi lâu, và chỉ để ý tín hiệu đó trong 3 ngày. Không cần sửa gì khác.",
    practice: [
      "Đặt điện thoại xa giường 20 phút trước giờ ngủ, trong 3 đêm",
      "Khi thấy mệt, cho mình nghỉ 5 phút: nhắm mắt, thả lỏng vai",
      "Mỗi tối viết một câu: hôm nay cơ thể mình cần gì nhất?",
    ],
    articles: ["giac-ngu-va-suc-khoe-tam-than", "burnout-khong-phai-do-lam-nhieu", "ngon-ngu-co-the-khi-tam-tri-tu-choi"],
  },
  // Kết quả thứ năm (chị Hằng duyệt 29/12): cả hai lớp đều quanh mức "Thỉnh thoảng".
  "lung-chung": {
    key: "lung-chung",
    name: "Nhịp đang lưng chừng",
    icon: "🌤️",
    color: "#8A9A7B",
    tagline: "Tuần này cơ thể không hẳn mệt, cũng chưa thật nhẹ",
    description:
      "Câu trả lời của bạn nằm quanh mức “thỉnh thoảng”. Có hôm ngủ ngon, có hôm chưa. Có lúc bạn nghe được cơ thể, có lúc lại quên. Kết quả này không nói bạn đang mệt hay đang khỏe, chỉ cho thấy nhịp của bạn tuần này còn đổi theo từng ngày.",
    behaviors: [
      "Có đêm ngủ một mạch, có đêm trằn trọc",
      "Có ngày còn sức cho việc mình thích, có ngày chỉ đủ cho việc cần làm",
      "Lúc nhớ thì đứng dậy vươn vai, lúc mải việc thì quên",
      "Có hôm đặt điện thoại xuống kịp giờ ngủ, có hôm xem thêm một lúc",
      "Khó trả lời ngay câu “tuần này mình thấy thế nào?”",
    ],
    understanding: [
      {
        title: "Điều dễ bỏ qua",
        body: "Khi mọi thứ ở mức “tạm được”, ta ít để ý ngày nào nhẹ hơn và vì sao. Chỗ khác nhau giữa một ngày dễ chịu và một ngày nặng nề có thể cho bạn biết cơ thể đang cần gì.",
      },
      {
        title: "Vì sao kết quả này đứng ở giữa",
        body: "Khi câu trả lời nằm ở giữa, AIMIND không đoán thay bạn. Thêm một tuần để ý, bạn sẽ dễ thấy nhịp của mình đang nghiêng về phía nào.",
      },
    ],
    strengths: [
      "Trả lời thật, không tô đẹp cũng không tô tối",
      "Đã có những ngày cơ thể dễ chịu để học từ đó",
      "Có lúc đã nghe được cơ thể mình",
    ],
    observe:
      "Chọn một ngày bạn thấy nhẹ người trong tuần. Đêm trước đó bạn ngủ thế nào, và hôm đó có gì khác những ngày còn lại?",
    practice: [
      "Tối nay, chấm từ 1 đến 5 xem người mình nhẹ hay nặng. Làm vậy vài tối rồi xem ngày nhẹ nhất có gì khác.",
      "Giữ một giờ đi ngủ giống nhau trong 3 đêm liền",
      "Khi thấy mình đang vội, thả lỏng vai và thở chậm 3 hơi",
    ],
    articles: ["giac-ngu-va-suc-khoe-tam-than", "ngon-ngu-co-the-khi-tam-tri-tu-choi", "he-than-kinh-dang-bao-ve-ban"],
  },
};
