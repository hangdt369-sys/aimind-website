// Hồ sơ kết quả M06 Lăng kính tư duy, theo khuôn bài 20 câu. BẢN NHÁP chờ Hanna duyệt câu chữ (10/12/2026).
// Hai lớp: lúc đầu bạn giữ ở dữ kiện hay đoán sớm × khi có tin mới bạn cập nhật vừa đủ hay đi xa hơn thông tin.
// Mô tả thói quen trong 8 tình huống, không phải trí thông minh hay cấp độ tư duy.
import type { ResultProfile } from "./profile-types";

export const M06_FOCUS_HINTS: Record<string, string> = {
  F: "Phân biệt điều đã biết với điều mình đang diễn giải",
  H: "Giữ nhiều cách giải thích trước khi chọn một",
  E: "Tìm nguồn và dữ liệu phù hợp với điều cần biết",
  U: "Cân nhắc thông tin mới có làm thay đổi nhận định không",
};

export const M06_PROFILES: Record<string, ResultProfile> = {
  "den-pin": {
    key: "den-pin", name: "Soi đèn trước khi tin", icon: "🔦", color: "#D9A441",
    tagline: "Bạn soi vào dữ kiện trước, và đổi ý khi có tin mới",
    description: "Trong 8 tình huống, bạn thường giữ ở điều đã biết hoặc để ngỏ khi chưa đủ thông tin, và khi có tin mới thì bạn cập nhật vừa đúng với điều tin đó cho biết. Giống như đi trong tối với một chiếc đèn pin: chỉ nói về chỗ mình đã soi tới.",
    behaviors: ["Nói “chưa biết” khi chưa đủ thông tin", "Hỏi lại nguồn trước khi chia sẻ tin", "Đổi ý khi có bằng chứng mới mà không thấy mất mặt", "Tách điều người khác nói với điều mình đoán họ nghĩ", "Ít khi kết luận chắc chắn tuyệt đối"],
    understanding: [
      { title: "Thói quen này giúp gì", body: "Giữ ở dữ kiện giúp bạn bớt bị cuốn bởi tin đồn và bởi câu chuyện mình tự kể trong đầu, nhất là khi đang có cảm xúc mạnh." },
      { title: "Điều dễ bỏ qua", body: "Có lúc cần quyết định dù chưa đủ thông tin. Biết khi nào nên chờ thêm, khi nào nên chọn tạm một hướng cũng là một kỹ năng." },
    ],
    strengths: ["Phân biệt dữ kiện với diễn giải", "Cập nhật khi có tin mới", "Ít bị tin đồn kéo đi"],
    observe: "Để ý một lần trong tuần bạn phải quyết định khi chưa đủ thông tin. Bạn chọn thế nào?",
    practice: ["Trước khi chia sẻ một tin, hỏi: nguồn nào biết việc này trực tiếp?", "Khi đoán ý ai đó, viết ra hai cách giải thích khác", "Ghi lại một lần bạn đổi ý vì có tin mới"],
    articles: ["tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau", "tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu", "khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu"],
  },
  "doan-nhanh-sua-nhanh": {
    key: "doan-nhanh-sua-nhanh", name: "Đoán nhanh, sửa nhanh", icon: "⚡", color: "#5B8DB8",
    tagline: "Bạn hay có giả thuyết ngay, nhưng sẵn lòng đổi khi có tin mới",
    description: "Ở bước đầu của các tình huống, bạn thường nghiêng ngay về một cách giải thích. Khi có thông tin mới, bạn lại cập nhật khá vừa với điều thông tin cho biết. Đoán nhanh là cách bộ não tiết kiệm sức; phần sửa nhanh là điểm mạnh của bạn.",
    behaviors: ["Có ngay một lời giải thích khi thấy chuyện lạ", "Đoán ý người khác qua tin nhắn", "Nhận ra mình đoán sai khi có thêm tin", "Không ngại nói “à, vậy là mình nghĩ sai”", "Quyết định nhanh trong việc nhỏ"],
    understanding: [
      { title: "Vì sao ta hay đoán sớm", body: "Bộ não thích lấp chỗ trống bằng một câu chuyện, nhất là câu chuyện về động cơ của người khác. Điều này nhanh nhưng dễ lệch khi ta đang lo hoặc đang buồn." },
      { title: "Điều đáng giữ", body: "Bạn đã có phần khó hơn: sẵn lòng đổi ý. Chỉ cần thêm một nhịp “còn cách giải thích nào khác?” trước khi tin vào giả thuyết đầu tiên." },
    ],
    strengths: ["Phản ứng nhanh", "Sẵn lòng đổi ý", "Học được từ thông tin mới"],
    observe: "Để ý giả thuyết đầu tiên bạn có khi ai đó chưa trả lời tin nhắn. Nó thường là về họ, về hoàn cảnh, hay về bạn?",
    practice: ["Mỗi lần đoán ý ai đó, viết thêm một cách giải thích khác", "Tách một tình huống thành: điều mình thấy / điều mình đoán", "Ghi lại một lần giả thuyết đầu tiên của bạn sai"],
    articles: ["tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau", "khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu", "he-than-kinh-dang-bao-ve-ban"],
  },
  "chot-manh-tay": {
    key: "chot-manh-tay", name: "Chờ kỹ, chốt mạnh", icon: "🎯", color: "#B5674A",
    tagline: "Bạn thận trọng lúc đầu, nhưng khi có tin mới lại kết luận hơi xa",
    description: "Ở bước đầu, bạn thường giữ ở dữ kiện hoặc để ngỏ. Nhưng khi có thông tin mới, bạn hay chọn nhận định chắc hơn những gì thông tin cho biết, hoặc giữ ý cũ dù tin mới không ủng hộ. Như người chờ lâu rồi muốn chốt hẳn cho xong.",
    behaviors: ["Không vội kết luận khi mới nghe chuyện", "Khi có thêm một chi tiết thì thấy “vậy là rõ rồi”", "Dùng từ “chắc chắn”, “luôn luôn” sau khi đã nghĩ kỹ", "Khó đổi lại sau khi đã chốt", "Thấy mệt khi phải giữ điều chưa chắc quá lâu"],
    understanding: [
      { title: "Vì sao ta muốn chốt", body: "Giữ điều chưa chắc trong đầu khá mệt. Khi có một mẩu tin mới, ta dễ dùng nó để đóng câu hỏi lại cho nhẹ, dù mẩu tin đó chỉ nói một phần." },
      { title: "Điều có thể giúp", body: "Bạn đã có thói quen tốt ở bước đầu. Mang chính sự thận trọng đó sang bước sau: tin mới cho biết thêm điều gì, và chưa cho biết điều gì?" },
    ],
    strengths: ["Không vội kết luận lúc đầu", "Quyết đoán khi cần", "Muốn mọi thứ rõ ràng"],
    observe: "Để ý lần tới bạn nói “vậy là rõ rồi”. Thông tin mới thật sự cho biết bao nhiêu?",
    practice: ["Khi có tin mới, viết hai cột: điều tin này cho biết / điều nó chưa cho biết", "Thay “chắc chắn” bằng “có vẻ” trong một tuần và để ý cảm giác", "Ghi lại một nhận định bạn đã chốt và kiểm tra lại sau vài ngày"],
    articles: ["tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu", "khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu", "tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau"],
  },
  "tin-cam-giac-dau": {
    key: "tin-cam-giac-dau", name: "Theo cảm giác đầu", icon: "💫", color: "#8C6FC9",
    tagline: "Bạn hay tin vào ấn tượng đầu tiên và giữ nó khá lâu",
    description: "Trong các tình huống, bạn thường nghiêng ngay về một cách giải thích, và khi có tin mới, bạn hay giữ ý ban đầu hoặc kết luận xa hơn thông tin. Ấn tượng đầu có thể đúng, nhưng nó cần được kiểm lại.",
    behaviors: ["Tin vào linh cảm về người khác", "Thấy một bài đăng được chia sẻ nhiều là đáng tin", "Khó đổi ý khi đã có cảm giác về chuyện gì", "Kết luận về động cơ người khác từ một hành động", "Thấy cách giải thích đầu tiên nghe đã khá hợp lý"],
    understanding: [
      { title: "Vì sao ấn tượng đầu mạnh", body: "Bộ não ưu tiên thông tin đến trước và thông tin khớp với điều ta đã tin. Đây là cách mọi người đều vận hành, không riêng bạn." },
      { title: "Điều có thể giúp", body: "Không cần bỏ trực giác. Chỉ cần thêm một bước nhỏ: tìm một dữ kiện có thể làm mình đổi ý trước khi chốt." },
    ],
    strengths: ["Phản ứng nhanh", "Tin vào cảm nhận của mình", "Có quan điểm rõ"],
    observe: "Để ý một lần bạn tin ngay một tin trên mạng. Nguồn của nó là ai, và họ có biết trực tiếp không?",
    practice: ["Trước khi chia sẻ tin, tìm nguồn gốc trong 2 phút", "Khi nghĩ về động cơ của ai đó, hỏi: có cách giải thích nào khác?", "Mỗi tối ghi một điều bạn đã kiểm lại trong ngày"],
    articles: ["tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau", "tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu", "khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu"],
  },
};
