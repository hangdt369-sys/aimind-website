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
      "Khi mệt, thường biết mình mệt vì đâu",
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
    tagline: "Cơ thể đang mệt, và bạn vẫn đang nhận ra điều đó",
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
      "Hồi phục khá nhanh",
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
    tagline: "Cơ thể đang mệt và đang nói khẽ, tuần này hãy lắng nghe thêm một chút",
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
  // 22/12: kết quả thứ năm khi mọi câu trả lời quanh mức "Thỉnh thoảng". BẢN NHÁP của Claude, chờ chị Hằng duyệt câu chữ.
  "lung-chung": {
    key: "lung-chung",
    name: "Nhịp đang lưng chừng",
    icon: "🌤️",
    color: "#8A9A7B",
    tagline: "Tuần này cơ thể không hẳn mệt, cũng chưa thật nhẹ",
    description:
      "Câu trả lời của bạn nằm quanh mức “thỉnh thoảng” ở hầu hết các câu: có hôm ngủ ngon, có hôm chưa; có lúc bạn nghe được cơ thể, có lúc lại quên. Kết quả này không nói cơ thể bạn đang mệt hay đang khỏe. Nó cho thấy tuần này nhịp của bạn còn đổi theo từng ngày.",
    behaviors: [
      "Có đêm ngủ sâu, có đêm trằn trọc mà không rõ vì sao",
      "Có ngày còn sức cho việc mình thích, có ngày chỉ đủ cho việc cần làm",
      "Lúc nhớ thì đứng dậy vươn vai, lúc mải việc thì quên",
      "Cuối tuần nghỉ bù được một chút, đầu tuần lại như cũ",
      "Khó trả lời ngay câu “tuần này mình thấy thế nào?”",
    ],
    understanding: [
      {
        title: "Điều dễ bỏ qua",
        body: "Khi mọi thứ ở mức “tạm được”, ta ít để ý ngày nào nhẹ hơn và vì sao. Chính sự khác nhau giữa một ngày dễ chịu và một ngày nặng nề là manh mối rõ nhất về điều cơ thể bạn cần.",
      },
      {
        title: "Vì sao kết quả này không gọi tên một trạng thái",
        body: "Khi câu trả lời đứng ở giữa, AIMIND không đoán thay bạn. Một tuần quan sát thêm thường cho biết nhịp của bạn đang nghiêng về phía nào.",
      },
    ],
    strengths: [
      "Trả lời thật, không tô đẹp cũng không tô tối",
      "Đã có những ngày cơ thể dễ chịu để học từ đó",
      "Còn đủ sức để thử một thay đổi nhỏ",
    ],
    observe:
      "Trong 7 ngày tới, mỗi tối chấm nhanh từ 1 đến 5: hôm nay cơ thể mình nhẹ hay nặng? Cuối tuần, xem ngày cao điểm nhất có điều gì khác những ngày còn lại.",
    practice: [
      "Mỗi tối chấm nhanh từ 1 đến 5: hôm nay cơ thể mình nhẹ hay nặng?",
      "Giữ một giờ đi ngủ giống nhau trong 3 đêm liền",
      "Khi thấy mình đang vội, thả lỏng vai và thở chậm 3 hơi",
    ],
    articles: ["giac-ngu-va-suc-khoe-tam-than", "ngon-ngu-co-the-khi-tam-tri-tu-choi", "he-than-kinh-dang-bao-ve-ban"],
  },
};
