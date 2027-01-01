import type { Dao } from "@/data/cac-bai-kham-pha";

// Chữ và tranh của ba trang Thân, Tâm, Trí. Mỗi trang đi cùng một mạch:
// điều khách đang gặp, các ngăn bài để đọc (src/data/ke-sach.ts), một bài trắc nghiệm ngắn, rồi hai phút thử ngay.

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
      tieuDe: "Bắt đầu và thực hành",
      ds: [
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
        { chuyen: "Muốn khóc một trận, mà sợ người ta bảo yếu.", bai: "tai-sao-khoc-khong-phai-yeu-duoi" },
      ],
    },
    tieuDeBai: "Thử một bài trắc nghiệm ngắn",
    chuDe: {
      tieuDe: "Bắt đầu và thực hành",
      ds: [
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
    gioiThieu: "Cách bạn nghĩ, thói quen và điều bạn coi trọng.",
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
        { chuyen: "Biết rõ nên làm gì, mà vẫn chưa làm.", bai: "y-chi-khong-du-thay-doi-hanh-vi" },
        { chuyen: "Việc sắp xong thì tự nhiên mình buông.", bai: "tu-pha-hoai-va-khoa-hoc-dang-sau" },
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
      tieuDe: "Bắt đầu và thực hành",
      ds: [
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
