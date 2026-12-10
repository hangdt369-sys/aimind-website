// Hồ sơ kết quả M03 Nhịp cơ thể, theo khuôn Bản đồ nội tâm 20 câu.
// BẢN NHÁP chờ Hanna duyệt câu chữ (10/12/2026). Không chẩn đoán, không nói về bệnh.
// Không import gì để web, API email và test Node dùng chung.

export interface M03Profile {
  key: "nhip-deu" | "can-them-dau" | "quan-tinh" | "tin-hieu-chim";
  name: string;
  icon: string;
  color: string;
  tagline: string;
  description: string;
  behaviors: string[];
  understanding: { title: string; body: string }[];
  strengths: string[];
  observe: string;
  practice: string[];
  articles: string[];
}

export const M03_DIMENSION_HINTS: Record<string, string> = {
  "nghi-ngoi": "Giấc ngủ và cảm giác đã được nghỉ khi thức dậy",
  "suc-luc": "Sức cho việc thường ngày và việc mình muốn làm",
  "lang-nghe": "Nhận ra sớm khi cơ thể mỏi, khát hay cần nghỉ",
  "dap-ung": "Đáp lại nhu cầu đó khi hoàn cảnh cho phép",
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
    name: "Chạy theo quán tính",
    icon: "🚲",
    color: "#4A7FB5",
    tagline: "Bạn còn sức, nhưng ít dừng lại để nghe cơ thể",
    description:
      "Câu trả lời cho thấy giấc nghỉ và sức lực trong 7 ngày qua tương đối ổn, nhưng bạn ít khi nhận ra lúc cơ thể bắt đầu mỏi, khát hay cần nghỉ, hoặc nhận ra rồi vẫn tiếp tục. Lúc còn sức, điều này chưa gây ra nhiều chuyện, nên rất dễ không thấy.",
    behaviors: [
      "Ngồi lâu rồi mới thấy cổ vai cứng",
      "Chỉ uống nước khi đã rất khát",
      "Mải học, chơi game hay lướt điện thoại đến quên giờ",
      "Thấy mệt thì bỏ qua vì vẫn làm được",
      "Nhận ra mình đói hoặc mệt khi đã bắt đầu cáu",
    ],
    understanding: [
      {
        title: "Vì sao tín hiệu bị lướt qua",
        body: "Khi đang tập trung hoặc đang hứng thú, sự chú ý dồn ra bên ngoài, và những tín hiệu nhỏ từ cơ thể dễ bị lấn át. Điều này rất phổ biến, nhất là khi ta còn hồi phục nhanh.",
      },
      {
        title: "Điều có thể đến sau",
        body: "Sức lực tốt có thể che đi thói quen bỏ qua tín hiệu. Khi bước vào giai đoạn bận hơn, thói quen này có thể khiến cái mệt đến bất ngờ. Đây là điều để để ý, không phải lời dự đoán.",
      },
    ],
    strengths: [
      "Có nền sức lực tốt trong tuần này",
      "Có khả năng tập trung sâu vào việc mình làm",
      "Hồi phục khá nhanh",
    ],
    observe:
      "Thử bắt một tín hiệu nhỏ mỗi ngày: lúc mắt mỏi, lúc vai cứng, lúc khát. Ghi lại bạn nhận ra nó sớm hay muộn.",
    practice: [
      "Đặt nhắc mỗi 50 phút: đứng dậy, uống một ngụm nước, thả lỏng vai",
      "Trước bữa ăn, dừng 3 hơi thở và hỏi: mình đói đến mức nào?",
      "Mỗi tối ghi một tín hiệu cơ thể mình đã bắt được trong ngày",
    ],
    articles: ["ngon-ngu-co-the-khi-tam-tri-tu-choi", "he-than-kinh-dang-bao-ve-ban", "burnout-khong-phai-do-lam-nhieu"],
  },
  "tin-hieu-chim": {
    key: "tin-hieu-chim",
    name: "Tín hiệu bị chìm",
    icon: "🌫️",
    color: "#7A7F9A",
    tagline: "Cơ thể đang mệt, và tín hiệu của nó dễ bị lướt qua",
    description:
      "Câu trả lời cho thấy 7 ngày qua giấc nghỉ hoặc sức lực chưa được như mong muốn, và bạn cũng ít khi nhận ra hoặc đáp lại lúc cơ thể cần nghỉ, cần nước hay cần đổi tư thế. Hai điều này hay đi cùng nhau: khi đã mệt, ta càng khó nghe cơ thể.",
    behaviors: [
      "Thấy mệt cả ngày nhưng khó nói rõ mệt từ đâu",
      "Thức khuya rồi ngủ bù không đều",
      "Quên ăn, quên uống khi bận hoặc khi buồn",
      "Biết mình nên nghỉ nhưng vẫn tiếp tục",
      "Ít còn sức cho những việc mình từng thích",
    ],
    understanding: [
      {
        title: "Vì sao hai điều này hay đi cùng nhau",
        body: "Khi thiếu ngủ hoặc mệt lâu, sự chú ý vào bên trong giảm xuống, và tín hiệu cơ thể nghe như tiếng ồn nền. Bỏ qua tín hiệu lại khiến ta nghỉ ít hơn. Vòng lặp này có thể bắt đầu đổi từ một việc rất nhỏ.",
      },
      {
        title: "Điều cần nói rõ",
        body: "Kết quả này không phải đánh giá sức khỏe. Nếu tình trạng ngủ kém hoặc mệt mỏi kéo dài, khiến bạn lo lắng hay ảnh hưởng nhiều đến việc học, việc làm, hãy nói chuyện với nhân viên y tế.",
      },
    ],
    strengths: [
      "Đã dừng lại để trả lời thật về cơ thể mình",
      "Có một điểm bắt đầu rõ: chỉ cần một thói quen nhỏ",
      "Nhận ra tuần này khó là bước đầu để đổi nó",
    ],
    observe:
      "Chọn một tín hiệu dễ nhất, như khát nước hoặc mỏi mắt, và chỉ để ý tín hiệu đó trong 3 ngày. Không cần sửa gì khác.",
    practice: [
      "Đặt một cốc nước ở chỗ ngồi học hoặc làm việc và uống hết trước trưa",
      "Đi ngủ sớm hơn 20 phút trong 3 đêm liên tiếp",
      "Mỗi tối viết một câu: hôm nay cơ thể mình cần gì nhất?",
    ],
    articles: ["giac-ngu-va-suc-khoe-tam-than", "burnout-khong-phai-do-lam-nhieu", "ngon-ngu-co-the-khi-tam-tri-tu-choi"],
  },
};
