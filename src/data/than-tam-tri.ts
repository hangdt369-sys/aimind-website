import type { Dao } from "@/data/cac-bai-kham-pha";

// Chữ và tranh của ba trang Thân, Tâm, Trí. Mỗi trang đi cùng một mạch:
// điều khách đang gặp, một bài trắc nghiệm ngắn, các chủ đề để đọc sâu, rồi hai phút thử ngay.

export type KhoaDao = "than" | "tam" | "tri";

export interface TrangDao {
  ten: Dao;
  gioiThieu: string;
  title: string;
  lead: string;
  anh: { src: string; alt: string };
  gap: { tieuDe: string; ds: { chuyen: string; bai: string }[] };
  tieuDeBai: string;
  chuDe: { tieuDe: string; phu?: string; ds: { ten: string; moTa: string; href: string }[] };
  bay?: { tieuDe: string; ds: { ten: string; moTa: string }[]; href: string; nut: string };
  haiPhut: { viec: string; nho: string; anh: { src: string; alt: string } };
}

export const DAO_THEO_THU_TU: KhoaDao[] = ["than", "tam", "tri"];

export const HAI_PHUT = "Hai phút cho hôm nay";

export const TRANG_DAO: Record<KhoaDao, TrangDao> = {
  than: {
    ten: "Thân",
    gioiThieu: "Giấc nghỉ, sức lực và tín hiệu của cơ thể.",
    title: "Cơ thể bạn đang nói gì mà bạn chưa nghe?",
    lead: "Căng thẳng, mất ngủ, đau vai gáy có thể liên quan đến tâm trạng, nhưng cũng có thể do nguyên nhân y khoa. Nếu kéo dài, bạn nên đi khám.",
    anh: { src: "/anh/than-tam-tri/sh-02_than_16x9_v1.jpg", alt: "Khải đạp xe trên con đường ven sông lúc mặt trời vừa lên" },
    gap: {
      tieuDe: "Dạo này bạn có gặp chuyện này không?",
      ds: [
        { chuyen: "Mệt cả ngày, nằm xuống lại tỉnh như sáo.", bai: "giac-ngu-va-suc-khoe-tam-than" },
        { chuyen: "Chưa kịp nghĩ gì, tim đã đập nhanh.", bai: "he-than-kinh-dang-bao-ve-ban" },
        { chuyen: "Miệng nói “em ổn”, hai vai thì không.", bai: "ngon-ngu-co-the-khi-tam-tri-tu-choi" },
        { chuyen: "Nghỉ hết cuối tuần, sáng thứ Hai vẫn thấy cạn.", bai: "burnout-khong-phai-do-lam-nhieu" },
      ],
    },
    tieuDeBai: "Thử một bài trắc nghiệm ngắn",
    chuDe: {
      tieuDe: "Đọc sâu theo chủ đề",
      ds: [
        { ten: "Hệ thần kinh", moTa: "Hiểu cách hệ thần kinh ảnh hưởng đến nhiều phản ứng của bạn.", href: "/than/hieu-co-the/he-than-kinh" },
        { ten: "Căng thẳng (stress)", moTa: "Cơ thể phản ứng ra sao khi căng thẳng, và cách phục hồi.", href: "/than/hieu-co-the/stress" },
        { ten: "Giấc ngủ", moTa: "Điều nghiên cứu cho thấy về giấc ngủ và sức khỏe tinh thần.", href: "/than/hieu-co-the/giac-ngu" },
        { ten: "Vận động", moTa: "Vận động liên quan đến tâm trạng, giấc ngủ và sự chú ý.", href: "/than/hieu-co-the/van-dong" },
        { ten: "Căng cơ", moTa: "Vì sao cơ bắp căng cứng, và cách thả lỏng.", href: "/than/hieu-co-the/cang-co" },
        { ten: "Hơi thở", moTa: "Nhịp thở là một công cụ giúp điều hòa trạng thái của cơ thể.", href: "/than/hieu-co-the/ho-hap" },
        { ten: "Những thực hành nhỏ", moTa: "Không thay cho tư vấn y khoa. Nếu đau hoặc có bệnh nền, bạn hỏi bác sĩ trước nhé.", href: "/than/thuc-hanh" },
        { ten: "Hiểu cơ thể từ đầu", moTa: "Cảm giác căng, mệt, khó ngủ đang cho bạn biết điều gì.", href: "/than/hieu-co-the" },
      ],
    },
    haiPhut: {
      viec: "Đặt một tay lên bụng. Thở ra chậm hơn lúc hít vào, ba lần. Để ý xem hai vai mình có đang nhấc lên không.",
      nho: "Không cần ghi lại, không ai chấm điểm.",
      anh: { src: "/anh/than-tam-tri/sh-28_hai-phut_4x5_v1.jpg", alt: "Lan nhắm mắt nghỉ bên khung cửa đêm mưa, chú mèo tam thể ngủ trong lòng" },
    },
  },
  tam: {
    ten: "Tâm",
    gioiThieu: "Cảm xúc và cách bạn gắn bó với người khác.",
    title: "Tại sao bạn cứ lặp lại cùng một khuôn mẫu?",
    lead: "Không phải lúc nào cũng do yếu đuối hay thiếu ý chí. Hiểu điều đang diễn ra bên dưới những lựa chọn đó có thể giúp bạn chọn khác đi.",
    anh: { src: "/anh/than-tam-tri/ta-04_tam_16x9_v1.jpg", alt: "Bà Hòa cầm tách trà bên cửa sổ ngày mưa, con mèo ngủ cạnh bếp lửa" },
    gap: {
      tieuDe: "Bạn có thấy mình trong câu nào không?",
      ds: [
        { chuyen: "Người thì mới, mà chuyện cãi nhau vẫn y như cũ.", bai: "tai-sao-ban-khong-chi-bi-thu-hut-ma-con-tai-tao" },
        { chuyen: "Lòng muốn từ chối, miệng đã “dạ được ạ”.", bai: "tai-sao-ban-khong-the-noi-khong" },
        { chuyen: "Người ta trả lời chậm một chút, mình đã nghĩ đủ thứ.", bai: "gan-bo-lo-lang-khi-yeu-dong-nghia-voi-so-mat" },
        { chuyen: "Biết rõ nên làm gì, mà vẫn chưa làm.", bai: "y-chi-khong-du-thay-doi-hanh-vi" },
        { chuyen: "Việc sắp xong thì tự nhiên mình buông.", bai: "tu-pha-hoai-va-khoa-hoc-dang-sau" },
        { chuyen: "Muốn khóc một trận, mà sợ người ta bảo yếu.", bai: "tai-sao-khoc-khong-phai-yeu-duoi" },
      ],
    },
    tieuDeBai: "Thử một bài trắc nghiệm ngắn",
    chuDe: {
      tieuDe: "Đọc sâu theo chủ đề",
      ds: [
        { ten: "Cảm xúc", moTa: "Cảm xúc là thông tin, không phải kẻ thù. Học cách đọc và điều tiết.", href: "/tam/hieu-tam-ly/cam-xuc" },
        { ten: "Cách ta gắn bó (attachment)", moTa: "Vì sao có người cần gần thêm chút nữa, có người lại lùi ra.", href: "/tam/hieu-tam-ly/attachment" },
        { ten: "Gia đình và cách ta yêu", moTa: "Cách ta yêu mang dấu vết của nhà mình, nhưng không quyết định tất cả.", href: "/tam/hieu-tam-ly/gia-dinh" },
        { ten: "Ranh giới", moTa: "Ranh giới không phải lạnh lùng. Vì sao nói không lại khó đến vậy.", href: "/tam/hieu-tam-ly/ranh-gioi" },
        { ten: "Thói quen", moTa: "Vì sao thói quen khó đổi, và những bước nhỏ để thử thay đổi.", href: "/tam/hieu-tam-ly/habit" },
        { ten: "Công việc và động lực", moTa: "Cầu toàn, cảm giác mình không xứng, kiệt sức, đặt mục tiêu.", href: "/tam/hieu-hanh-vi/cong-viec" },
        { ten: "Vì sao ta làm vậy", moTa: "Lặp lại chuyện cũ, trì hoãn, tự cản mình: hành vi nào cũng đang giúp ta tránh hoặc giữ một điều gì đó.", href: "/tam/hieu-hanh-vi" },
        { ten: "Niềm tin", moTa: "Những kết luận về mình và người khác có thể hình thành sớm, và ảnh hưởng đến cách ta nhìn sự việc.", href: "/tam/hieu-tam-ly/niem-tin" },
        { ten: "Mình là ai", moTa: "Bản sắc của ta được xây dựng như thế nào.", href: "/tam/hieu-tam-ly/identity" },
        { ten: "Phản ứng quen thuộc (mô thức)", moTa: "Cách quen thuộc bạn phản ứng, và cách phân biệt những kiểu dễ nhầm với nhau.", href: "/tam/hieu-tam-ly/mo-thuc" },
        { ten: "Cách tâm trí tự bảo vệ", moTa: "Những cơ chế phòng vệ thường diễn ra mà bạn không để ý.", href: "/tam/hieu-tam-ly/defense-mechanisms" },
        { ten: "Vô thức", moTa: "Nhiều phản ứng diễn ra ngoài vùng chú ý, trước khi lý trí kịp can thiệp.", href: "/tam/hieu-tam-ly/vo-thuc" },
        { ten: "Khuôn mẫu hình thành sớm (schema)", moTa: "Khung của Jeffrey Young mô tả 18 khuôn mẫu. Đây là một khung lý thuyết, không phải chẩn đoán.", href: "/tam/hieu-tam-ly/schema" },
        { ten: "Những thực hành nhỏ", moTa: "Tự quan sát, viết nhật ký, thử nhìn lại câu chuyện theo cách khác.", href: "/tam/thuc-hanh" },
        { ten: "Hiểu tâm lý từ đầu", moTa: "Điều gì đang diễn ra phía sau một phản ứng.", href: "/tam/hieu-tam-ly" },
      ],
    },
    haiPhut: {
      viec: "Nhớ lại một lúc hôm nay bạn thấy khó chịu. Gọi tên cảm xúc đó bằng một từ, chưa cần giải thích vì sao.",
      nho: "Không cần ghi lại, không ai chấm điểm.",
      anh: { src: "/anh/than-tam-tri/sh-22_hai-phut_4x5_v1.jpg", alt: "Khải ngồi trên chuyến tàu đêm, nhìn ra ngôi làng sáng đèn ngoài cửa sổ" },
    },
  },
  tri: {
    ten: "Trí",
    gioiThieu: "Điều bạn coi trọng, cách bạn nghĩ và tính cách.",
    title: "Bạn có đang bị chính mình lừa không?",
    lead: "Trí không phải là IQ hay học giỏi. Đó là khả năng nhìn rõ hơn về thế giới, về người khác và về chính mình.",
    anh: { src: "/anh/than-tam-tri/sh-09_tri_16x9_v1.jpg", alt: "An vẽ bầu trời bằng màu nước bên khung cửa sổ mở rộng" },
    gap: {
      tieuDe: "Bạn có thấy mình trong câu nào không?",
      ds: [
        { chuyen: "Sếp nhắn “mai gặp em nhé”, mình đã nghĩ xong cả câu chuyện.", bai: "tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau" },
        { chuyen: "Càng cãi càng thấy mình đúng.", bai: "khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu" },
        { chuyen: "Đọc tin nào cũng phân vân, chẳng biết nên tin ai.", bai: "tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu" },
        { chuyen: "Đầu năm đặt mục tiêu, giữa năm quên mất.", bai: "thiet-lap-muc-tieu-bang-khoa-hoc-nao" },
      ],
    },
    tieuDeBai: "Thử một bài trắc nghiệm ngắn",
    bay: {
      tieuDe: "Năm cái bẫy suy nghĩ ai cũng có lúc mắc",
      ds: [
        { ten: "Chỉ thấy điều mình đã tin", moTa: "Ta hay tìm và nhớ những thông tin hợp với điều mình tin sẵn. Tiếng Anh gọi là confirmation bias." },
        { ten: "Chuyện dễ nhớ thì tưởng hay xảy ra", moTa: "Ta đoán khả năng xảy ra dựa trên ví dụ nào hiện ra trong đầu trước. Tiếng Anh gọi là availability bias." },
        { ten: "Bị con số đầu tiên kéo đi", moTa: "Con số nghe trước ảnh hưởng đến mọi con số nghe sau. Tiếng Anh gọi là anchoring." },
        { ten: "Chỉ nhìn người thành công", moTa: "Ta thấy người làm được, mà không thấy những người làm y như vậy rồi thất bại. Tiếng Anh gọi là survivorship bias." },
        { ten: "Người khác thì do tính, mình thì do hoàn cảnh", moTa: "Tiếng Anh gọi là fundamental attribution error. Mức độ phổ biến của nó còn đang được tranh luận." },
      ],
      href: "/tri/thien-kien-nhan-thuc",
      nut: "Đọc thêm về các bẫy suy nghĩ",
    },
    chuDe: {
      tieuDe: "Đọc sâu theo chủ đề",
      ds: [
        { ten: "Tư duy phản biện", moTa: "Tách điều mình thấy khỏi điều mình suy ra, ý kiến khỏi sự thật, trùng hợp khỏi nguyên nhân. Biết xem bằng chứng và dám kiểm tra lại điều mình tin.", href: "/tri/tu-duy-phan-bien" },
        { ten: "Khoa học về con người", moTa: "Não bộ, hệ thần kinh, hormone, các chất dẫn truyền trong não và tiến hóa: điều gì đã rõ, điều gì còn đang tranh luận.", href: "/tri/khoa-hoc-con-nguoi" },
        { ten: "Lớp học thứ 7", moTa: "Cùng phân tích một vấn đề và tập diễn đạt quan điểm cho rõ. Lớp đang chờ lịch tiếp theo.", href: "/tri/lop-hoc" },
      ],
    },
    haiPhut: {
      viec: "Chọn một điều bạn đang rất chắc. Viết ra một lý do khiến nó có thể sai.",
      nho: "Viết cho mình đọc thôi, không ai chấm điểm.",
      anh: { src: "/anh/than-tam-tri/sh-24_hai-phut_4x5_v1.jpg", alt: "Bàn học của An nhìn từ trên xuống: cuốn sổ trắng, tách trà và chiếc đèn lồng nhỏ" },
    },
  },
};
