// Chữ của trang Sứ mệnh ("AIMIND là gì?" trên menu).
// Không ghi mốc thời gian hay chữ "đầu tiên tại Việt Nam" khi Hằng chưa xác nhận.

const ANH = "/anh/su-menh/";

export const SU_MENH = {
  title: "Sứ mệnh: AIMIND là gì và vì sao có AIMIND",
  description:
    "AIMIND giúp bạn nhìn thấy mình rõ hơn, qua sáu bài trắc nghiệm ngắn, những bài viết có ghi nguồn và một vũ trụ để dạo chơi. Miễn phí, không cần tài khoản.",
  dau: {
    h1: "Giúp bạn nhìn thấy mình rõ hơn, rồi tự chọn bước tiếp theo",
    lead: "AIMIND là trang web để bạn hiểu mình, qua những bài trắc nghiệm ngắn, những bài viết dễ đọc và một vũ trụ để dạo chơi. Miễn phí, không cần tài khoản.",
    anh: { src: `${ANH}ht-02_dau-trang_2x1_v1.jpg`, alt: "Cậu bé Minh và Khải nhìn ra từ cửa sổ một đoàn tàu đang chạy qua cầu đá, trước mặt là núi và mặt trời đang lên." },
  },
  viSao: {
    tieuDe: "Vì sao có AIMIND",
    doan: [
      "Bạn định nói không, rồi lại gật đầu. Bạn nhắn xin lỗi dù chưa rõ mình sai ở đâu. Tuần sau, chuyện y như vậy lại xảy ra.",
      "AIMIND gọi những cách phản ứng quen thuộc ấy là mô thức. Chúng có thể bắt đầu từ gia đình, từ nơi mình lớn lên, hay từ những chuyện đã qua. Vì quá quen nên mình khó thấy.",
      "Đôi khi chỉ cần ai đó chỉ tay ra cửa sổ, mình mới để ý khung cảnh vẫn ở đó từ lâu. AIMIND muốn làm việc nhỏ ấy. Nhìn ra rồi, đi hướng nào là quyền của bạn.",
    ],
    anh: { src: `${ANH}ht-01_vi-sao_4x3_v1.jpg`, alt: "Trên toa tàu, bà Hòa chỉ tay ra cửa sổ cho An nhìn cánh đồng xanh." },
  },
  // Lời của Hằng, giữ nguyên từ trang cũ.
  loi: {
    // Đoạn Hằng gửi 24/12/2026, giữ nguyên văn.
    niemTin: "AIMIND — Awareness Intelligence Mind — ra đời từ một niềm tin đơn giản: Khi bạn thật sự tự nhận thức về mình và hệ thống niềm tin nào đang vận hành bên trong, bạn không còn phải cố gắng thay đổi bằng ý chí — thay đổi sẽ tự xảy ra.",
    cau: "Bạn không thể thay đổi điều mà bạn chưa nhìn thấy. Nhìn thấy là bước đầu tiên của tự do.", ai: "Hanna Dang, người sáng lập AIMIND",
  },
  // Chỉ kể những gì khách dùng được ngay trên web. Có thêm hay bớt tính năng thì sửa ở đây.
  lamDuoc: {
    tieuDe: "AIMIND làm được gì cho bạn",
    moDau: "Sáu việc cụ thể. Bạn đang cần việc nào thì bắt đầu từ đó.",
    ds: [
      {
        ten: "Gọi tên điều bạn hay lặp lại",
        moTa: "Gật đầu rồi tiếc. Im lặng rồi bùng lên. Một bài trắc nghiệm vài phút cho bạn thấy xu hướng nào đang nổi bật ở mình, kèm một việc nhỏ để thử ngay hôm nay.",
        nut: "Xem sáu bài trắc nghiệm", href: "/kham-pha",
        anh: { src: `${ANH}sh-07_lam-duoc_4x3_v1.jpg`, alt: "Khải ngồi làm việc với máy tính trong quán cà phê ngày mưa." },
      },
      {
        ten: "Hiểu vì sao mình như vậy",
        moTa: "Vì sao khó nói không? Vì sao biết phải làm mà vẫn chưa làm? Mỗi bài trong Thư viện bắt đầu từ chuyện thường ngày, giải thích bằng lời dễ hiểu và ghi nguồn để bạn tự kiểm tra.",
        nut: "Tìm bài trong Thư viện", href: "/thu-vien",
        anh: { src: `${ANH}sh-10_lam-duoc_4x3_v1.jpg`, alt: "Buổi tối, Minh ngồi viết bài bên bàn ăn, bà Hòa ngồi cạnh bóc cam." },
      },
      {
        ten: "Đi tiếp sau khi đã hiểu",
        moTa: "Hiểu rồi mà hôm sau vẫn như cũ là chuyện rất thường. Nhật ký cho bạn vài câu hỏi ngắn mỗi ngày. Khi làm lại bài trắc nghiệm trên cùng máy, bạn thấy lần này khác lần trước ở đâu.",
        nut: "Mở nhật ký", href: "/thuc-hanh",
        anh: { src: `${ANH}sh-01_lam-duoc_4x3_v1.jpg`, alt: "Lan đứng tưới cây trong cửa hàng cây nhỏ đầy nắng." },
      },
      {
        ten: "Để ý tới cơ thể mình",
        moTa: "Vai căng, ngủ không sâu, mệt mà chưa rõ vì sao. Trang Thân giúp bạn hiểu những tín hiệu ấy và có vài cách chăm mình tại nhà.",
        nut: "Đến trang Thân", href: "/than",
        anh: { src: `${ANH}sh-08_lam-duoc_4x3_v1.jpg`, alt: "Lan và bà Hòa vươn vai bên hồ lúc bình minh." },
      },
      {
        ten: "Nói ra điều chưa kịp nói",
        moTa: "Có lời không biết gửi cho ai. Bạn viết lên một chiếc đèn rồi thả nó đi. Chỉ mình bạn thấy, trừ khi bạn chọn chia sẻ ẩn danh.",
        nut: "Thả một chiếc đèn", href: "/#tha-den",
        anh: { src: `${ANH}ht-05_lam-duoc_4x3_v1.jpg`, alt: "Năm người cùng thả đèn lồng bên sông trong đêm." },
      },
      {
        ten: "Nghỉ một chút giữa các vì sao",
        moTa: "Có những tối bạn không muốn hiểu thêm điều gì. Cứ dạo một vòng quanh các hành tinh và tiểu hành tinh của riêng mình, không cần làm bài nào trước.",
        nut: "Dạo vũ trụ", href: "/vu-tru",
        anh: { src: `${ANH}sh-12_lam-duoc_4x3_v1.jpg`, alt: "Khải và Minh khoác chung tấm chăn, ngồi bên lửa trại dưới dải Ngân Hà." },
      },
    ],
  },
  tin: {
    tieuDe: "Bốn điều AIMIND giữ",
    anh: { src: `${ANH}sh-11_giu_v1.jpg`, alt: "An và Lan đi chung chiếc ô vàng trên con phố ướt mưa, đèn lồng sáng hai bên." },
    ds: [
      { ten: "Tự nhận thức sâu", moTa: "Dừng lại và nhìn mình, không phán xét, không né tránh, không tô hồng." },
      { ten: "Dựa trên khoa học", moTa: "Bài trắc nghiệm và bài viết trong Thư viện có ghi nguồn. Điều gì nghiên cứu chưa chắc, AIMIND nói là chưa chắc." },
      { ten: "Chuyển hóa thực tế", moTa: "Hiểu rồi thì thử một việc nhỏ ngay hôm nay. Thay đổi cần thời gian và nhiều lần thử." },
      { ten: "Đồng hành không phán xét", moTa: "Kết quả chỉ nói xu hướng của bạn lúc này, không gọi bạn là kiểu người nào và không so bạn với ai." },
    ],
    gioiHan: "AIMIND không chẩn đoán và không thay thế chuyên gia. Khi khó khăn kéo dài hoặc ảnh hưởng nhiều đến cuộc sống, bạn nên gặp một chuyên gia tâm lý.",
    phuongPhap: "Đọc về phương pháp của AIMIND",
  },
  // Theo tầm nhìn Hằng viết ngày 10/12/2026.
  mangVe: {
    tieuDe: "Điều AIMIND mong bạn mang về",
    doan: "Khi rời AIMIND, bạn có thể không nhớ hết những điều vừa đọc. Mong bạn vẫn mang theo một câu hỏi mới, một góc nhìn khác, hoặc niềm vui muốn tiếp tục tìm hiểu thế giới.",
    nut: { ten: "Chọn một bài để bắt đầu", href: "/kham-pha" },
    phu: { ten: "Dạo vũ trụ trước", href: "/vu-tru" },
    anh: { src: `${ANH}ht-03_mang-ve_16x9_v1.jpg`, dienThoai: `${ANH}ht-03_mang-ve_dien-thoai_v1.jpg`, alt: "Minh chỉ tay lên trời sao, Khải ngồi cạnh cầm đèn, sau lưng là ngọn hải đăng đang chiếu sáng." },
  },
  hinhMinhHoa: "Hình minh họa",
};
