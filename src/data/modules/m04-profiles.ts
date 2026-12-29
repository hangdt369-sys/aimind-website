// Hồ sơ kết quả M04 Chân dung tính cách, theo khuôn bài 20 câu. BẢN NHÁP chờ Hanna duyệt câu chữ (10/12/2026).
// 10 hồ sơ theo chiều nghiêng rõ nhất (5 chiều × 2 phía) + 1 hồ sơ "Ở giữa nhiều chiều".
// Không phải kiểu người cố định; chỉ mô tả câu trả lời so với điểm giữa thang của chính bài.
import type { ResultProfile } from "./profile-types";

// Chữ ngắn ở hai đầu mỗi thanh (chị Hằng chốt 15/12: "Ghi chữ ở hai đầu thanh"). Bên trái = đầu thấp, bên phải = đầu cao.
export const M04_POLES_NGAN: Record<string, { lo: string; hi: string }> = {
  E: { lo: "Một mình", hi: "Đông người" },
  A: { lo: "Giữ khoảng cách", hi: "Mềm mỏng" },
  C: { lo: "Linh hoạt", hi: "Ngăn nắp" },
  N: { lo: "Ít dao động", hi: "Lên xuống rõ" },
  I: { lo: "Thực tế", hi: "Tưởng tượng" },
};

const P = (p: ResultProfile) => p;

export const M04_PROFILES: Record<string, ResultProfile> = {
  "E-hi": P({
    key: "E-hi", name: "Dễ bắt chuyện giữa đông người", icon: "🔥", color: "#D9774A",
    tagline: "Bạn hay trò chuyện và làm buổi gặp mặt vui lên",
    description: "Trong các câu trả lời, chiều bạn nghiêng rõ nhất là hướng ngoại: bạn hay nói chuyện với nhiều người, dễ làm buổi tụ họp sôi nổi lên, và không ngại được chú ý.",
    behaviors: ["Là người bắt chuyện trước trong nhóm mới", "Nói chuyện với nhiều người khác nhau trong một buổi gặp", "Nghĩ rõ hơn khi được nói ra thành lời", "Rủ mọi người đi chơi, gom nhóm", "Thích công việc có nhiều trao đổi"],
    understanding: [
      { title: "Điều này nói gì về bạn", body: "Hướng ngoại ở đây nói về việc bạn thường trò chuyện với nhiều người, không nói về việc bạn tốt hay giỏi hơn ai. Người hướng ngoại vẫn có lúc cần yên tĩnh." },
      { title: "Điều dễ bỏ qua", body: "Thường xuyên ở giữa nhiều người có thể làm bạn ít dành thời gian nghe chính mình. Đây là điều để để ý, không phải điểm yếu." },
    ],
    strengths: ["Kết nối người với người", "Làm không khí nhóm ấm lên", "Dễ bắt đầu những việc cần nhiều người"],
    observe: "Để ý sau một buổi đông người bạn thấy vui hay mệt. Kiểu gặp gỡ nào hợp với bạn nhất?",
    practice: ["Trong cuộc nói chuyện tới, thử hỏi nhiều hơn kể.", "Mỗi tuần dành 30 phút một mình không điện thoại và để ý cảm giác", "Ghi lại một cuộc gặp làm bạn vui và vì sao"],
    articles: ["huong-noi-hay-ne-tranh-su-khac-biet", "biet-minh-va-hieu-minh", "hanh-phuc-that-su-den-tu-dau"],
  }),
  "E-lo": P({
    key: "E-lo", name: "Thường chọn góc yên", icon: "🌙", color: "#5A6B9A",
    tagline: "Ở chỗ đông, bạn ít nói và không thích bị chú ý",
    description: "Chiều bạn nghiêng rõ nhất là phía ít hướng ngoại: bạn ít nói trong đám đông và thích đứng ở chỗ ít được chú ý.",
    behaviors: ["Thích nói chuyện sâu với một hai người hơn nhóm đông", "Để người khác nói trước", "Nghĩ kỹ rồi mới nói", "Thấy mệt khi phải là trung tâm chú ý", "Có thế giới riêng phong phú"],
    understanding: [
      { title: "Điều này nói gì về bạn", body: "Ít hướng ngoại không có nghĩa là ngại người hay không thích người. Ở bài này, nó chỉ nói rằng giữa đông người bạn thường nói ít." },
      { title: "Điều dễ nhầm", body: "Hướng nội và né tránh dễ bị nhầm với nhau. Một bên là nhu cầu yên tĩnh, một bên là sợ gần gũi. Bài viết bên dưới giúp phân biệt." },
    ],
    strengths: ["Lắng nghe kỹ", "Tập trung sâu một mình", "Giữ được những mối quan hệ ít mà chắc"],
    observe: "Để ý khi nào bạn từ chối một cuộc gặp vì cần nghỉ, và khi nào vì ngại. Hai lý do này khác nhau thế nào trong cơ thể bạn?",
    practice: ["Nhắn cho một người bạn muốn nói chuyện kỹ hơn.", "Đặt trước một khoảng nghỉ một mình sau mỗi buổi đông người", "Ghi lại một lúc ở một mình làm bạn thấy dễ chịu"],
    articles: ["huong-noi-hay-ne-tranh-su-khac-biet", "ranh-gioi-khong-phai-lanh-lung", "biet-minh-va-hieu-minh"],
  }),
  "A-hi": P({
    key: "A-hi", name: "Dễ cảm được lòng người khác", icon: "🤝", color: "#C97A8E",
    tagline: "Bạn thường nhận ra và để tâm đến cảm xúc của người khác",
    description: "Chiều bạn nghiêng rõ nhất là hòa hợp: bạn dễ cảm nhận cảm xúc của người khác, quan tâm đến chuyện của họ và đồng cảm khá tự nhiên.",
    behaviors: ["Nhận ra bạn bè đang buồn dù họ không nói", "Hay là người được tìm đến để tâm sự", "Khó làm ngơ khi ai đó gặp chuyện", "Nghe chuyện của ai đó mà thấy buồn vui theo", "Vui khi giúp được ai đó"],
    understanding: [
      { title: "Điều này nói gì về bạn", body: "Đồng cảm giúp bạn gần người khác và được tin. Nó là nguồn lực lớn trong mọi mối quan hệ." },
      { title: "Điều dễ bỏ qua", body: "Khi quá chú ý đến cảm xúc người khác, ta có thể khó nói không hoặc quên nhu cầu của mình. Đây là điều để để ý, không phải lời phán xét." },
    ],
    strengths: ["Cảm nhận người khác nhanh", "Tạo cảm giác an toàn cho người bên cạnh", "Sẵn lòng giúp đỡ"],
    observe: "Để ý một lần trong tuần bạn nói có trong khi muốn nói không. Lúc đó bạn sợ điều gì?",
    practice: ["Trước khi nhận lời giúp, hỏi mình: mình có thật sự muốn không?", "Mỗi tối ghi một nhu cầu của chính mình trong ngày", "Thử nói một lời từ chối nhỏ, nhẹ nhàng"],
    articles: ["tai-sao-ban-khong-the-noi-khong", "ranh-gioi-khong-phai-lanh-lung", "enneagram-type-2-cho-di-de-duoc-yeu"],
  }),
  "A-lo": P({
    key: "A-lo", name: "Ít cuốn vào chuyện người khác", icon: "🪨", color: "#7D7A6E",
    tagline: "Bạn giữ một khoảng cách với cảm xúc và vấn đề của người khác",
    description: "Chiều bạn nghiêng rõ nhất là phía ít hòa hợp: bạn không dễ bị cuốn vào cảm xúc hay vấn đề của người khác và giữ khoảng cách khá rõ.",
    behaviors: ["Nghe chuyện buồn của người khác mà không mang về nhà", "Không thấy cần làm vừa lòng mọi người", "Giữ chuyện người khác ở ngoài chuyện của mình", "Khó tìm lời an ủi khi ai đó buồn", "Ra quyết định không bị cảm xúc người khác kéo"],
    understanding: [
      { title: "Điều này nói gì về bạn", body: "Ít hòa hợp không có nghĩa là xấu tính. Nó thường đi cùng sự độc lập và khả năng giữ ranh giới, điều nhiều người khác phải học mới có." },
      { title: "Điều dễ bỏ qua", body: "Người xung quanh đôi khi hiểu khoảng cách của bạn là lạnh lùng. Một câu hỏi thăm ngắn thường đủ để họ biết bạn vẫn để tâm." },
    ],
    strengths: ["Giữ ranh giới rõ", "Để chuyện của ai ở phần người đó", "Không dễ bị lôi kéo"],
    observe: "Để ý một lần bạn đứng ngoài chuyện của ai đó: họ phản ứng thế nào, và bạn muốn họ hiểu điều gì?",
    practice: ["Hỏi một người quen: dạo này bạn thế nào? Rồi chỉ nghe.", "Trước khi góp ý, nói một điều bạn ghi nhận ở người kia", "Ghi lại một lần ranh giới của bạn giúp bạn giữ được điều quan trọng"],
    articles: ["ranh-gioi-khong-phai-lanh-lung", "tu-trong-va-tu-ai-nguoi-viet-hay-nham", "biet-minh-va-hieu-minh"],
  }),
  "C-hi": P({
    key: "C-hi", name: "Thích mọi thứ gọn gàng", icon: "📐", color: "#4E7F8E",
    tagline: "Bạn hay làm ngay việc thường ngày và để đồ đúng chỗ",
    description: "Chiều bạn nghiêng rõ nhất là tận tâm: bạn thích sự ngăn nắp, làm ngay việc thường ngày và ít để mọi thứ bừa bộn.",
    behaviors: ["Lên danh sách việc cần làm", "Thấy khó chịu khi đồ không đúng chỗ", "Làm xong việc rồi mới nghỉ", "Dùng xong là cất lại chỗ cũ", "Chuẩn bị trước cho bài kiểm tra, buổi họp"],
    understanding: [
      { title: "Điều này nói gì về bạn", body: "Tận tâm giúp bạn đáng tin và đi được đường dài. Đây là chiều có liên hệ khá rõ với kết quả học tập và công việc trong nhiều nghiên cứu." },
      { title: "Điều dễ bỏ qua", body: "Khi nhu cầu làm đúng, làm đủ lên quá cao, nó có thể thành áp lực cầu toàn. Đây là điều để để ý, không phải kết luận." },
    ],
    strengths: ["Kỷ luật và đáng tin", "Tổ chức việc tốt", "Hoàn thành việc đã nhận"],
    observe: "Để ý khi nào sự ngăn nắp giúp bạn nhẹ đầu, và khi nào nó làm bạn căng vì muốn mọi thứ hoàn hảo.",
    practice: ["Chọn một việc nhỏ và cho phép mình làm ở mức “đủ tốt”", "Dành một buổi trong tuần không lên kế hoạch", "Ghi lại một lúc bạn đã buông được một chi tiết không quan trọng"],
    articles: ["khi-cau-toan-tro-thanh-cai-bay", "thiet-lap-muc-tieu-bang-khoa-hoc-nao", "burnout-khong-phai-do-lam-nhieu"],
  }),
  "C-lo": P({
    key: "C-lo", name: "Thoải mái với chút bừa bộn", icon: "🍃", color: "#7FA65A",
    tagline: "Bạn ít bận tâm đồ phải đúng chỗ hay việc nhà phải làm ngay",
    description: "Chiều bạn nghiêng rõ nhất là phía ít tận tâm theo nghĩa của bài: bạn ít bám vào thứ tự, không thấy việc thường ngày nào cũng phải làm ngay, và không quá bận tâm đồ đạc có đúng chỗ hay không.",
    behaviors: ["Việc thường ngày để lát nữa làm cũng được", "Hay quên đồ, tìm đồ", "Đổi kế hoạch dễ dàng", "Thích thử cách mới hơn làm theo quy trình", "Bàn học hay góc làm việc khá bừa"],
    understanding: [
      { title: "Điều này nói gì về bạn", body: "Linh hoạt giúp bạn thích nghi nhanh và không bị kẹt khi mọi thứ thay đổi. Đó là một lợi thế thật." },
      { title: "Điều dễ bỏ qua", body: "Với việc dài hơi như ôn thi hay dự án, cứ để lát nữa có thể khiến việc dồn lại. Một vài thói quen nhỏ có thể giữ được sự linh hoạt mà bớt căng." },
    ],
    strengths: ["Thích nghi nhanh", "Thoải mái với thay đổi", "Nghĩ ra cách làm mới"],
    observe: "Để ý một việc bạn hay để lát nữa mới làm. Cảm giác trước khi bắt đầu là gì: chán, ngại, hay chưa thấy cần?",
    practice: ["Chia một việc lớn thành bước 10 phút và làm bước đầu ngay hôm nay", "Đặt một chỗ cố định cho chìa khóa, tai nghe, ví", "Dùng câu “nếu… thì…”: nếu 8 giờ tối, thì mở sách 10 phút"],
    articles: ["thiet-lap-muc-tieu-bang-khoa-hoc-nao", "vong-lap-thoi-quen", "y-chi-khong-du-thay-doi-hanh-vi"],
  }),
  "N-hi": P({
    key: "N-hi", name: "Cảm xúc lên xuống rõ", icon: "🌊", color: "#5B7DB8",
    tagline: "Tâm trạng của bạn hay đổi, và có lúc nỗi buồn bực đến khá nhanh",
    description: "Chiều bạn nghiêng rõ nhất là nhạy cảm cảm xúc: tâm trạng bạn hay thay đổi, bạn dễ thấy buồn bực và ít khi thấy hoàn toàn thư thái.",
    behaviors: ["Một câu nói nhỏ cũng có thể làm bạn nghĩ cả ngày", "Tâm trạng đổi trong ngày", "Có ngày sáng vui, chiều đã khác", "Cảm nhận rõ không khí của một căn phòng", "Cần thời gian để lắng xuống sau chuyện buồn"],
    understanding: [
      { title: "Điều này nói gì về bạn", body: "Nhạy cảm cảm xúc nói về mức cảm xúc khó đến mạnh và nhanh, không phải về việc bạn yếu đuối. Người cảm nhận mạnh thường cũng nhận ra nhiều điều người khác bỏ qua." },
      { title: "Điều cần nói rõ", body: "Đây không phải chẩn đoán. Nếu buồn bực hay lo lắng kéo dài, làm bạn quá tải hoặc ảnh hưởng nhiều đến cuộc sống, hãy nói chuyện với người bạn tin hoặc một chuyên gia tâm lý." },
    ],
    strengths: ["Nhận ra cảm xúc tinh tế", "Đồng cảm được với nỗi buồn của người khác", "Có chiều sâu trong cảm nhận"],
    observe: "Để ý điều gì thường khơi lên cơn buồn bực: thiếu ngủ, một kiểu câu nói, hay một kiểu tình huống?",
    practice: ["Mỗi tối ghi cảm xúc mạnh nhất và điều đã khơi lên nó", "Khi tâm trạng xuống, thử một việc dịu cơ thể: đi bộ 10 phút, tắm nước ấm", "Làm bài Thời tiết cảm xúc để xem bạn đang xoay xở với cảm xúc thế nào"],
    articles: ["he-than-kinh-dang-bao-ve-ban", "cam-xuc-bi-kim-nen-di-dau", "giac-ngu-va-suc-khoe-tam-than"],
  }),
  "N-lo": P({
    key: "N-lo", name: "Tâm trạng khá êm", icon: "🏔️", color: "#6E8F7A",
    tagline: "Phần lớn thời gian bạn thấy thư thái, ít buồn bực",
    description: "Chiều bạn nghiêng rõ nhất là phía ít nhạy cảm cảm xúc: phần lớn thời gian bạn thấy thư thái, ít buồn bực và tâm trạng khá ổn định.",
    behaviors: ["Bình tĩnh khi mọi người xung quanh rối", "Ít nghĩ mãi về chuyện đã qua", "Tâm trạng cuối ngày không khác buổi sáng nhiều", "Được người khác tìm đến khi họ hoảng", "Ít khi bị cuốn vào kịch tính"],
    understanding: [
      { title: "Điều này nói gì về bạn", body: "Điềm tĩnh giúp bạn vững trong lúc khó và là chỗ dựa cho người khác." },
      { title: "Điều dễ bỏ qua", body: "Ít dao động không có nghĩa là không có cảm xúc. Đôi khi cảm xúc nhỏ bị bỏ qua vì nó không đủ lớn để bạn chú ý. Đây là điều để để ý." },
    ],
    strengths: ["Giữ bình tĩnh dưới áp lực", "Ổn định, dễ đoán", "Hồi phục nhanh sau chuyện buồn"],
    observe: "Để ý một cảm xúc nhỏ trong ngày mà bình thường bạn sẽ lướt qua. Nó nói gì với bạn?",
    practice: ["Mỗi tối gọi tên một cảm xúc nhỏ trong ngày", "Hỏi một người thân: lúc nào bạn thấy mình khó đoán?", "Ghi lại một lúc sự bình tĩnh của bạn giúp được ai đó"],
    articles: ["biet-minh-va-hieu-minh", "cam-xuc-bi-kim-nen-di-dau", "hanh-phuc-that-su-den-tu-dau"],
  }),
  "I-hi": P({
    key: "I-hi", name: "Thích tưởng tượng", icon: "💭", color: "#8C6FC9",
    tagline: "Bạn dễ hình dung ra nhiều điều và thích những ý tưởng trừu tượng",
    description: "Chiều bạn nghiêng rõ nhất là trí tưởng tượng: bạn có trí tưởng tượng sống động và thích những ý tưởng trừu tượng. Chiều này chỉ nói về 4 câu trong bài, không phải toàn bộ sự cởi mở của bạn.",
    behaviors: ["Hay nghĩ về “nếu như…”", "Thích sách, phim, game có thế giới riêng", "Nối những ý tưởng tưởng như không liên quan", "Nghe một câu chuyện là thấy cảnh hiện ra trong đầu", "Thích câu hỏi lớn về cuộc sống"],
    understanding: [
      { title: "Điều này nói gì về bạn", body: "Trí tưởng tượng là nguồn của sáng tạo và của khả năng hình dung nhiều khả năng khác nhau." },
      { title: "Điều dễ bỏ qua", body: "Ý tưởng nhiều mà ít đi đến bước cụ thể có thể làm bạn thấy hụt. Một bước nhỏ biến ý tưởng thành việc làm thường giúp nhiều." },
    ],
    strengths: ["Sáng tạo", "Nhìn được nhiều khả năng", "Thích khám phá ý mới"],
    observe: "Để ý một ý tưởng bạn thích tuần này. Bước nhỏ nhất để thử nó là gì?",
    practice: ["Ghi lại một ý tưởng bạn nghĩ tới hôm nay.", "Chọn một ý tưởng và làm bước đầu tiên trong 15 phút", "Kể một ý tưởng cho một người và nghe họ phản hồi"],
    articles: ["tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu", "neuroplasticity-nao-bo-co-the-thay-doi", "thiet-lap-muc-tieu-bang-khoa-hoc-nao"],
  }),
  "I-lo": P({
    key: "I-lo", name: "Thích điều cụ thể", icon: "🧱", color: "#9A7B52",
    tagline: "Bạn hợp với điều rõ ràng hơn là ý tưởng trừu tượng",
    description: "Chiều bạn nghiêng rõ nhất là phía ít thiên về tưởng tượng: bạn ít hứng thú với ý tưởng trừu tượng và thích những điều cụ thể, rõ ràng. Chiều này chỉ nói về 4 câu trong bài, không phải toàn bộ sự cởi mở của bạn.",
    behaviors: ["Hỏi “làm thế nào?” trước “tại sao?”", "Thích ví dụ hơn lý thuyết", "Thấy chán với những cuộc bàn chuyện xa xôi", "Nghe chuyện trừu tượng thì muốn có ví dụ", "Tin vào điều mình đã thử"],
    understanding: [
      { title: "Điều này nói gì về bạn", body: "Thực tế giúp bạn biến việc thành kết quả và giữ cả nhóm bám đất." },
      { title: "Điều dễ bỏ qua", body: "Đôi khi một ý tưởng nghe xa vời lại là lối ra cho việc đang kẹt. Thử nghe hết một ý trước khi gạt đi có thể mở thêm lựa chọn." },
    ],
    strengths: ["Biến ý tưởng thành việc làm", "Rõ ràng, thực tế", "Kiên trì với cách đã hiệu quả"],
    observe: "Để ý một lần bạn gạt đi một ý vì thấy nó viển vông. Nếu thử nó ở quy mô rất nhỏ thì sao?",
    practice: ["Đọc một bài về chủ đề bạn chưa từng quan tâm", "Khi nghe một ý lạ, hỏi thêm một câu trước khi nhận xét", "Ghi lại một việc cụ thể bạn làm xong mỗi ngày"],
    articles: ["tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu", "vong-lap-thoi-quen", "biet-minh-va-hieu-minh"],
  }),
  "o-giua": P({
    key: "o-giua", name: "Ở giữa nhiều chiều", icon: "⚖️", color: "#B99A61",
    tagline: "Bạn không nghiêng hẳn về phía nào",
    description: "Câu trả lời của bạn nằm khá gần điểm giữa ở cả 5 chiều. Có thể bạn thay đổi nhiều theo hoàn cảnh, hoặc chưa chắc mình thường như thế nào. Cả hai đều bình thường.",
    behaviors: ["Hướng ngoại với người thân, ít nói với người lạ", "Ngăn nắp với việc quan trọng, thoải mái với việc khác", "Trả lời “tùy lúc” với nhiều câu", "Dễ hòa vào nhiều nhóm khác nhau", "Với nhiều câu, bạn chọn mức ở giữa"],
    understanding: [
      { title: "Điều này nói gì về bạn", body: "Nằm ở giữa không có nghĩa là mờ nhạt. Nó thường cho thấy bạn điều chỉnh theo hoàn cảnh khá linh hoạt." },
      { title: "Điều có thể giúp", body: "Khi câu trả lời là “tùy lúc”, câu hỏi tiếp theo là “tùy vào điều gì?”. Quan sát điều đó sẽ cho bạn nhiều thông tin hơn một con số." },
    ],
    strengths: ["Linh hoạt theo hoàn cảnh", "Hiểu được nhiều kiểu người", "Ít bị kẹt ở một cách làm"],
    observe: "Chọn một chiều và để ý: hoàn cảnh nào khiến bạn nghiêng về phía này, hoàn cảnh nào khiến bạn nghiêng về phía kia?",
    practice: ["Tối nay, nhớ lại một lúc bạn muốn có người bên cạnh và một lúc bạn muốn ở một mình.", "Hỏi hai người quen: họ thấy bạn thế nào?", "Làm lại bài sau một tháng để so sánh"],
    articles: ["biet-minh-va-hieu-minh", "khi-ban-thay-minh-trong-nhieu-mo-thuc", "huong-noi-hay-ne-tranh-su-khac-biet"],
  }),
};

const thuong = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);
const khacNhau = (ds: string[], n: number) => [...new Set(ds)].slice(0, n);

/**
 * Hồ sơ hiện ra theo các chiều đang nghiêng rõ nhất (chị Hằng duyệt 29/12):
 * một chiều = hồ sơ của chiều đó; hai chiều bằng nhau = nêu cả hai tên; từ ba chiều = "Nhiều chiều cùng rõ như nhau".
 */
export function hoSoTheoChieu(keys: string[]): ResultProfile | null {
  const ds = keys.map((k) => M04_PROFILES[k]).filter(Boolean);
  if (ds.length === 0) return null;
  if (ds.length === 1) return ds[0];
  if (ds.length === 2) {
    const [a, b] = ds;
    return {
      key: `${a.key}+${b.key}`, name: `${a.name}, và ${thuong(b.name)}`, icon: a.icon, color: a.color,
      tagline: `${a.tagline}. ${b.tagline}`,
      description: `Hai chiều của bạn nghiêng bằng nhau, nên bài nêu cả hai. ${a.description} ${b.description.replace(/^Chiều bạn nghiêng rõ nhất là/, "Chiều còn lại là")}`,
      behaviors: [...a.behaviors.slice(0, 3), ...b.behaviors.slice(0, 3)],
      understanding: ds.flatMap((p) => p.understanding.map((u) => ({ title: `${p.name}: ${thuong(u.title)}`, body: u.body }))),
      strengths: [...a.strengths.slice(0, 2), ...b.strengths.slice(0, 2)],
      observe: `${a.observe} ${b.observe}`,
      practice: khacNhau([a.practice[0], b.practice[0], a.practice[1]], 3),
      articles: khacNhau([a.articles[0], b.articles[0], a.articles[1], b.articles[1], ...a.articles], 3),
    };
  }
  const ten = ds.map((p, i) => (i ? thuong(p.name) : p.name));
  return {
    key: "nhieu-chieu", name: "Nhiều chiều cùng rõ như nhau", icon: "✨", color: "#B99A61",
    tagline: `${ten.slice(0, -1).join(", ")} và ${ten[ten.length - 1]}`,
    description: "Các chiều này của bạn nghiêng bằng nhau, nên bài kể tên tất cả thay vì chọn một chiều.",
    behaviors: ds.map((p) => p.behaviors[0]),
    understanding: ds.map((p) => ({ title: p.name, body: `${p.tagline}.` })),
    strengths: ds.map((p) => p.strengths[0]),
    observe: M04_PROFILES["o-giua"].observe,
    practice: khacNhau(ds.map((p) => p.practice[0]), 3),
    articles: khacNhau(ds.map((p) => p.articles[0]).concat(ds[0].articles), 3),
  };
}

/** Khi cả 20 câu cùng một mức đồng ý hoặc không đồng ý (chị Hằng duyệt 29/12). */
export const M04_CUNG_MUC = {
  title: "Chưa đủ để vẽ chân dung",
  tagline: "Bạn chọn cùng một mức cho mọi câu, trong khi có những câu hỏi ngược nhau.",
};
