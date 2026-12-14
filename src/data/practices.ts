// Nội dung Nhật ký quan sát mô thức (dùng chung cho trang /thuc-hanh và trang kết quả).
export interface PracticePrompt {
  prompt: string;
  subtext: string;
}

export interface Practice {
  name: string;
  color: string;
  icon: string;
  tagline: string;
  morning: PracticePrompt[];
  pattern: PracticePrompt[];
  evening: PracticePrompt[];
  reminder: string;
}

/** Ba buổi của nhật ký. */
export type PracticeSession = "morning" | "pattern" | "evening";

/** Tên buổi trong link /thuc-hanh?buoi=... */
export const SESSION_PARAM: Record<PracticeSession, string> = {
  morning: "sang",
  pattern: "giua-ngay",
  evening: "toi",
};

export function sessionFromParam(value: string | null): PracticeSession | null {
  const found = (Object.keys(SESSION_PARAM) as PracticeSession[]).find((k) => SESSION_PARAM[k] === value);
  return found ?? null;
}

/** Buổi gợi ý theo giờ trên máy người đọc: trước 11 giờ là sáng, 11–17 giờ là giữa ngày, sau đó là tối. */
export function sessionForNow(): PracticeSession {
  const h = new Date().getHours();
  if (h < 11) return "morning";
  if (h < 17) return "pattern";
  return "evening";
}

export const practices: Record<string, Practice> = {
  "lo-au": {
    name: "Xu hướng Lo Âu",
    color: "#192B43",
    icon: "🌊",
    tagline: "Học cách cảm thấy an toàn từ bên trong",
    morning: [
      { prompt: "Sáng nay tôi đang mang theo lo lắng nào?", subtext: "Viết ra — không phán xét, chỉ quan sát." },
      { prompt: "Niềm lo này dựa trên điều đang thực sự xảy ra, hay trên cách tôi đang diễn giải tình huống?", subtext: "Phân biệt dữ kiện hiện tại với điều mình đang dự đoán." },
      { prompt: "Hôm nay tôi cần gì từ chính mình?", subtext: "Không phải từ người khác — từ chính mình." },
    ],
    pattern: [
      { prompt: "Hôm nay tôi có kiểm tra tin nhắn/phản hồi quá nhiều không? Khi nào?", subtext: "Ghi lại thời điểm và cảm giác lúc đó." },
      { prompt: "Điều gì kích hoạt cảm giác lo lắng/bất an hôm nay?", subtext: "Người? Tình huống? Câu nói?" },
      { prompt: "Khi lo lắng bùng lên, tôi đã phản ứng thế nào?", subtext: "Quan sát hành vi — không tự trách." },
    ],
    evening: [
      { prompt: "Có khoảnh khắc nào hôm nay tôi cảm thấy an toàn mà không cần ai xác nhận?", subtext: "Dù nhỏ — ghi lại." },
      { prompt: "Điều tôi tự hào về bản thân hôm nay là gì?", subtext: "Ít nhất một điều." },
      { prompt: "Ngày mai, tôi muốn thử điều gì khác đi?", subtext: "Một hành động nhỏ, cụ thể." },
    ],
    reminder: "Khi cần được trấn an, hãy thử quan sát cả điều đang xảy ra và điều bạn đang dự đoán trước khi phản ứng.",
  },
  "ne-tranh": {
    name: "Xu hướng Né Tránh",
    color: "#B99A61",
    icon: "🏔️",
    tagline: "Học cách kết nối mà không mất đi chính mình",
    morning: [
      { prompt: "Có cuộc trò chuyện hay tình huống nào tôi đang né tránh không?", subtext: "Viết ra — chỉ quan sát, không ép buộc phải làm gì." },
      { prompt: "Hôm nay tôi cần bao nhiêu không gian riêng để nạp lại năng lượng?", subtext: "Lắng nghe cơ thể — không so sánh với người khác." },
      { prompt: "Có người nào tôi muốn kết nối hôm nay — dù chỉ một tin nhắn ngắn?", subtext: "Không ép — chỉ chú ý." },
    ],
    pattern: [
      { prompt: "Hôm nay khi nào tôi cảm thấy muốn rút lui? Điều gì xảy ra trước đó?", subtext: "Trigger là gì: lời nói, cảm giác, tình huống?" },
      { prompt: "Tôi có bận rộn để né tránh cảm xúc nào không?", subtext: "Công việc, điện thoại, hay thứ gì khác?" },
      { prompt: "Khi rút lui, tôi cảm thấy thế nào — nhẹ nhõm hay cô đơn?", subtext: "Cả hai đều có thể đúng." },
    ],
    evening: [
      { prompt: "Có khoảnh khắc nào hôm nay tôi chọn kết nối thay vì rút lui?", subtext: "Dù nhỏ — ghi lại." },
      { prompt: "Điều gì trong ngày hôm nay khiến tôi cảm thấy an toàn?", subtext: "Môi trường, người, hoạt động." },
      { prompt: "Ngày mai, tôi muốn thử mở lòng với điều gì?", subtext: "Một bước nhỏ, không ép." },
    ],
    reminder: "Kết nối không có nghĩa là mất đi chính mình. Bạn có thể ở bên người khác và vẫn là bạn.",
  },
  "kiem-soat": {
    name: "Xu hướng Kiểm Soát",
    color: "#0F1C2E",
    icon: "⚡",
    tagline: "Học cách tin tưởng — vào người khác và vào bản thân",
    morning: [
      { prompt: "Hôm nay tôi đang cố kiểm soát điều gì?", subtext: "Liệt kê ra — không phán xét." },
      { prompt: "Điều gì tôi có thể buông xuống hôm nay — dù chỉ một chút?", subtext: "Chọn thứ nhỏ nhất." },
      { prompt: "Sáng nay tôi cảm thấy thế nào trong cơ thể — căng hay thư giãn?", subtext: "Chú ý từ cổ, vai, hàm." },
    ],
    pattern: [
      { prompt: "Khi có gì đó không theo kế hoạch, tôi phản ứng thế nào?", subtext: "Hành vi cụ thể — không phải ý định." },
      { prompt: "Hôm nay tôi có tự phê phán mình nặng hơn mức cần thiết không?", subtext: "Lần nào? Về điều gì?" },
      { prompt: "Tôi có giao việc cho ai hôm nay không? Cảm giác thế nào?", subtext: "Khó hay dễ — và tại sao?" },
    ],
    evening: [
      { prompt: "Điều gì hôm nay diễn ra tốt dù tôi không kiểm soát hoàn toàn?", subtext: "Bằng chứng rằng buông cũng ổn." },
      { prompt: "Tôi đã tự khen mình chưa — dù nhỏ?", subtext: "Nếu chưa, làm ngay bây giờ." },
      { prompt: "Ngày mai, tôi muốn tin tưởng điều gì?", subtext: "Một người, một tình huống, hay chính mình." },
    ],
    reminder: "Lập kế hoạch có thể hữu ích. Hãy quan sát khi nào sự chuẩn bị đang hỗ trợ bạn và khi nào nó khiến bạn khó linh hoạt.",
  },
  "hy-sinh": {
    name: "Xu hướng Hy Sinh",
    color: "#E67E74",
    icon: "🫶",
    tagline: "Học cách cho — và học cách nhận",
    morning: [
      { prompt: "Hôm nay nhu cầu của tôi là gì?", subtext: "Không phải nhu cầu của người khác — của tôi." },
      { prompt: "Có điều gì tôi cần nói không — nhưng đang ngại?", subtext: "Ghi ra đây trước. Không cần phải nói ngay." },
      { prompt: "Tôi cho phép mình có điều gì tốt hôm nay?", subtext: "Dù nhỏ — một bữa ăn ngon, một khoảng yên tĩnh." },
    ],
    pattern: [
      { prompt: "Hôm nay tôi có nói không với điều gì không?", subtext: "Nếu chưa — tại sao?" },
      { prompt: "Tôi có làm điều gì vì thực sự muốn, hay vì cảm thấy phải làm?", subtext: "Phân biệt: chọn vs bắt buộc." },
      { prompt: "Khi tôi từ chối ai đó, tôi cảm thấy gì?", subtext: "Tội lỗi, nhẹ nhõm, hay cả hai?" },
    ],
    evening: [
      { prompt: "Hôm nay tôi đã cho bản thân mình điều gì?", subtext: "Thời gian, sự chú ý, sự tử tế." },
      { prompt: "Có ai cho tôi điều gì hôm nay mà tôi đã đón nhận không?", subtext: "Đón nhận cũng là kỹ năng." },
      { prompt: "Ngày mai, điều gì tôi muốn ưu tiên cho chính mình?", subtext: "Một điều cụ thể." },
    ],
    reminder: "Bạn không thể tiếp tục rót từ một cái cốc rỗng. Chăm sóc bản thân không phải ích kỷ — đó là điều kiện để bạn có thể tiếp tục yêu thương người khác.",
  },
  "tu-huy": {
    name: "Xu hướng Tự Cản Mình",
    color: "#9B59B6",
    icon: "🔮",
    tagline: "Quan sát những lúc bạn trì hoãn, mất đà hoặc làm gián đoạn tiến trình",
    morning: [
      { prompt: "Hôm nay có điều tốt nào đang đến gần mà tôi cảm thấy khó đón nhận?", subtext: "Quan sát sự kháng cự — không phán xét." },
      { prompt: "Tôi tin mình xứng đáng có điều gì hôm nay?", subtext: "Dù nhỏ — ghi ra." },
      { prompt: "Có việc quan trọng nào tôi đang trì hoãn hoặc làm gián đoạn không?", subtext: "Chỉ ghi nhận hành vi đang xảy ra, chưa cần kết luận nguyên nhân." },
    ],
    pattern: [
      { prompt: "Khi có điều tích cực xảy ra, phản ứng đầu tiên của tôi là gì?", subtext: "Đón nhận, nghi ngờ, chững lại hay đổi hướng?" },
      { prompt: "Hôm nay tôi có tự làm khó mình ở đâu không?", subtext: "Hành vi cụ thể." },
      { prompt: "Tôi có đang nghĩ rằng mình chưa đủ tốt hoặc không xứng đáng không?", subtext: "Ghi lại suy nghĩ như một điều để quan sát, không phải sự thật." },
    ],
    evening: [
      { prompt: "Điều tích cực nào hôm nay tôi đã cho phép mình tiếp nhận?", subtext: "Dù nhỏ — chỉ cần ghi nhận." },
      { prompt: "Tôi đã đối xử với mình hôm nay như một người bạn hay như kẻ thù?", subtext: "Trung thực — không tự trách thêm." },
      { prompt: "Ngày mai, tôi muốn để một điều tốt nào đi vào?", subtext: "Đặt ý định cụ thể." },
    ],
    reminder: "Trì hoãn hoặc mất đà có thể xuất phát từ nhiều nguyên nhân. Hãy bắt đầu bằng việc quan sát điều xảy ra ngay trước thời điểm tiến trình bị gián đoạn.",
  },
  "can-bang": {
    name: "Xu hướng Cân Bằng",
    color: "#27AE60",
    icon: "🌿",
    tagline: "Quan sát khi nào bạn phản ứng linh hoạt và khi nào một xu hướng khác nổi bật",
    morning: [
      { prompt: "Hôm nay phản ứng nào của tôi phù hợp với hoàn cảnh?", subtext: "Không đánh giá — chỉ quan sát." },
      { prompt: "Mô thức nào tôi cảm thấy đang hoạt động nhiều nhất gần đây?", subtext: "Lo âu, né tránh, kiểm soát, hy sinh, tự cản mình?" },
      { prompt: "Điều gì đang giúp tôi ổn định nhất lúc này?", subtext: "Thói quen, người, môi trường?" },
    ],
    pattern: [
      { prompt: "Hôm nay tôi đã phản ứng tự động ở đâu — và có bắt được không?", subtext: "Khoảng dừng giữa kích hoạt và phản ứng." },
      { prompt: "Có khoảnh khắc nào hôm nay tôi cân nhắc trước khi phản ứng?", subtext: "Ghi lại tình huống và lựa chọn của bạn." },
      { prompt: "Tôi có đang tự ép mình thay đổi quá nhanh không?", subtext: "Thay đổi cần nhất quán, không cần cường độ." },
    ],
    evening: [
      { prompt: "Điều tôi học được về bản thân hôm nay là gì?", subtext: "Một insight nhỏ cũng có giá trị." },
      { prompt: "Tôi đã tử tế với mình hôm nay chưa?", subtext: "Không phải hoàn hảo — tử tế." },
      { prompt: "Ngày mai, tôi muốn tiếp tục điều gì?", subtext: "Nhất quán quan trọng hơn hoàn hảo." },
    ],
    reminder: "Điểm Cân Bằng không có nghĩa mọi phản ứng đều cân bằng. Hãy tiếp tục quan sát sự khác nhau giữa từng bối cảnh.",
  },
};
