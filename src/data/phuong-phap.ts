// Chữ của trang "Triết lý & Phương pháp". Triết lý lấy từ các ghi chép của Hằng
// (Tuyên ngôn nền tảng; Nghiên cứu AIMIND - Tìm trọng tâm). Nguồn nghiên cứu của sáu bài lấy từ nghien-cuu.ts.

import type { BaiId } from "@/data/nghien-cuu";

const ANH = "/anh/phuong-phap/";

export const TIN_NHAN = {
  tieuDe: "Một tin nhắn, ba câu chuyện",
  moDau: "Bạn nhắn cho một người mình quý. Hai tiếng rồi, chưa thấy trả lời. Bạn thường nghĩ gì trước?",
  tin: "Tối nay mình gọi cho bạn nhé?",
  gio: "Đã gửi",
  nhan: { thay: "Rồi mình thấy", lam: "Và mình thường" },
  ds: [
    { nghi: "Chắc họ đang bận.", thay: "Bình thường.", lam: "Làm tiếp việc đang dở." },
    { nghi: "Hay mình nói gì sai rồi?", thay: "Lo, và hơi có lỗi.", lam: "Mở điện thoại xem lại, rồi nhắn thêm một câu." },
    { nghi: "Thôi, không trả lời thì thôi.", thay: "Hụt hẫng, giận một chút.", lam: "Im lặng, chờ họ nhắn trước." },
  ],
  ket: "Chuyện xảy ra chỉ có một: họ chưa trả lời. Phần còn lại là cách mình hiểu chuyện đó. Không câu nào sai. AIMIND chỉ mời bạn dừng ở đây một chút, và tự hỏi: điều gì mình biết chắc, điều gì mình đang đoán?",
};

export const PHUONG_PHAP = {
  title: "Triết lý và phương pháp của AIMIND",
  description:
    "AIMIND tin điều gì, sáu bài trắc nghiệm được tính ra sao, dựa trên nghiên cứu nào, và kết quả nói được gì về bạn.",
  dau: {
    h1: "Nhìn thấy trước, rồi hãy nghĩ đến thay đổi",
    lead: "Trang này kể AIMIND tin điều gì, sáu bài trắc nghiệm được tính ra sao, và kết quả nói được gì về bạn.",
    anh: { src: `${ANH}tr-04_dau-trang_5x4_v1.jpg`, alt: "An ngồi bên cửa sổ, tay chống má, đang viết vào cuốn sổ." },
  },
  trietLy: {
    // Tuyên ngôn nền tảng của Hằng, nguyên văn.
    cau: "Bạn đến với cuộc đời này đã là một điều tuyệt vời rồi.",
    anh: { src: `${ANH}sh-02_triet-ly_16x9_v1.jpg`, alt: "Khải đạp xe trên con đường ven sông lúc mặt trời mọc." },
    tieuDe: "Điều AIMIND tin",
    ds: [
      { ten: "Bạn có giá trị sẵn", moTa: "Trước khi làm được điều gì hay được ai công nhận. Vì vậy AIMIND không xem bạn là một vấn đề cần sửa." },
      { ten: "Hiểu mình thì có thêm lựa chọn", moTa: "Cách mình hiểu một chuyện ảnh hưởng tới cách mình phản ứng. Thói quen, cơ thể và hoàn cảnh cũng góp phần, nên không phải chuyện gì cũng do suy nghĩ." },
      { ten: "Người quyết định là bạn", moTa: "AIMIND đưa ra câu hỏi và gợi ý. Giữ điều gì, thử điều gì, đi nhanh hay chậm là tùy bạn." },
    ],
  },
  buoc: {
    tieuDe: "Bốn bước, đi theo nhịp của bạn",
    ds: [
      { ten: "Nhận ra", moTa: "Làm một bài trắc nghiệm ngắn để thấy xu hướng của mình lúc này.", anh: { src: `${ANH}sh-14_buoc_4x5_v1.jpg`, alt: "Lan nhắm mắt ngồi yên trên ban công lúc hoàng hôn." } },
      { ten: "Hiểu thêm", moTa: "Đọc xem nghiên cứu đã biết gì về xu hướng ấy, rồi so với chuyện của mình.", anh: { src: `${ANH}sh-04_buoc_4x5_v1.jpg`, alt: "An đứng trên thang gỗ, với tay lấy một cuốn sách." } },
      { ten: "Thử một việc nhỏ", moTa: "Mỗi kết quả kèm một việc làm được ngay hôm nay. Bạn có thể bỏ qua.", anh: { src: `${ANH}sh-09_buoc_4x5_v1.jpg`, alt: "An vẽ bầu trời bằng màu nước bên cửa sổ." } },
      { ten: "Quay lại nhìn", moTa: "Làm lại sau một thời gian để xem điều gì đã khác, điều gì vẫn vậy.", anh: { src: `${ANH}th-03_buoc_4x5_v1.jpg`, alt: "Khải vươn vai trên đỉnh núi, cạnh tấm biển chỉ đường." } },
    ],
  },
  tinh: {
    tieuDe: "Kết quả được tính ra sao",
    moDau: "Bằng phép đếm và phép tính trung bình trên chính câu trả lời của bạn. Không có AI chấm bài. Chọn một bài để xem cách tính và nguồn nghiên cứu.",
    nguon: "Dựa trên nghiên cứu",
    ds: [
      { id: "M02", ten: "Thời tiết cảm xúc", cach: "15 câu. 12 câu đầu chia đều cho bốn phần: Nhận diện, Đón nhận, Khoảng dừng, Điều chỉnh. 3 câu cuối là phần Với người xung quanh, không dùng để đặt tên kết quả. Mỗi phần lấy trung bình rồi vẽ thành một thanh ngang." },
      { id: "M03", ten: "Nhịp cơ thể", cach: "12 câu chia đều cho bốn phần: Nghỉ ngơi, Sức lực, Lắng nghe, Chăm sóc. Mỗi phần lấy trung bình rồi vẽ thành một thanh ngang." },
      { id: "M01", ten: "Bản đồ nội tâm", cach: "Mỗi câu trả lời ứng với một trong sáu xu hướng. Thanh càng dài nghĩa là bạn chọn xu hướng đó càng nhiều lần trong 12 câu." },
      { id: "M05", ten: "La bàn giá trị", cach: "Bạn chọn những thẻ mình coi trọng, rồi chọn thẻ ưu tiên. Kết quả gọi tên đúng những thẻ bạn ưu tiên. Bốn thanh cho thấy thẻ bạn chọn nằm ở hướng nào, mỗi thẻ dài bằng nhau." },
      { id: "M06", ten: "Lăng kính tư duy", cach: "Tám tình huống, mỗi tình huống hai bước. Kết quả đếm số lần nhận định bạn chọn vừa với thông tin đang có." },
      { id: "M04", ten: "Chân dung tính cách", cach: "Năm chiều tính cách, mỗi chiều bốn câu lấy trung bình. Kết quả cho thấy bạn nghiêng về phía nào của từng chiều." },
    ] as { id: BaiId; ten: string; cach: string }[],
  },
  gioiHan: {
    tieuDe: "Kết quả nói được đến đâu",
    ds: [
      { ten: "Nói về lúc này", moTa: "Kết quả đến từ điều bạn tự kể trong hôm làm bài. Hôm khác, câu trả lời có thể khác." },
      { ten: "Không phải chẩn đoán", moTa: "AIMIND không thay thế chuyên gia. Khi khó khăn kéo dài hoặc ảnh hưởng nhiều đến cuộc sống, bạn nên gặp một chuyên gia tâm lý." },
      { ten: "Không so bạn với ai", moTa: "Các thanh chỉ so câu trả lời của chính bạn với nhau. Không có điểm đậu, điểm rớt hay xếp hạng." },
      { ten: "Câu trả lời ở trên máy bạn", moTa: "Bạn xem kết quả mà không cần để lại email. Chỉ khi bạn xin nhận kết quả qua thư, trang web mới gửi email và kết quả của bạn cho AIMIND." },
    ],
    rieng: { ten: "Đọc chính sách bảo mật", href: "/chinh-sach-bao-mat" },
  },
  cuoi: {
    tieuDe: "Bạn thử nhìn một lần xem",
    moTa: "Chọn bài gần với điều bạn đang bận tâm nhất. Mỗi bài chỉ vài phút.",
    nut: { ten: "Xem sáu bài trắc nghiệm", href: "/kham-pha" },
    phu: { ten: "Đọc trong Thư viện", href: "/thu-vien" },
    anh: { src: `${ANH}tr-03_cuoi-trang_4x3_v1.jpg`, alt: "Minh quỳ trên ban công, ngắm sao qua kính viễn vọng." },
  },
  hinhMinhHoa: "Hình minh họa",
};
