// Bưu thiếp Đảo Tâm cho bài Thời tiết cảm xúc (M02).
// 14/12: ảnh đổi sang HT-04 (Lan và Minh thả thuyền giấy) theo bộ hình ảnh chốt; lời tả ảnh viết lại cho khớp.
// Lời lấy từ "Brief thiết kế hành trình bưu thiếp V1.0" của Hanna, đã gọt theo quyết định 11/12/2026:
// một thư duy nhất (bưu thiếp + tên kết quả), ký AIMIND, gửi lúc 20:00, chưa đánh số bộ sưu tập.
// Chữ cho khách đặt ở đây để sau này dịch được.

export const M02_COVER = {
  image: "/buu-thiep/ht-04_buu-thiep_3x2_v1.jpg",
  imageAlt: "Lan và Minh cúi xuống bên mép sóng trên bãi cát Đảo Tâm, cùng đặt một chiếc thuyền giấy xuống nước. Xa phía sau là ngọn hải đăng nhỏ.",
  description: "Có những ngày ta hiểu rất rõ mình đang cảm thấy gì. Cũng có những ngày mọi thứ cứ đan xen mà chẳng dễ gọi tên.\n\nMột chuyến ghé thăm Đảo Tâm để nhìn lại những cảm xúc đang hiện diện trong bạn.",
  button: "Bắt đầu khám phá",
  meta: "12 câu · khoảng 3–5 phút · nhìn lại 4 tuần gần đây",
};

export const M02_POSTCARD_INVITE = {
  title: "Một bưu thiếp từ Đảo Tâm",
  body: "Trước khi rời Đảo Tâm, bạn có thể mang theo một tấm bưu thiếp nhỏ. Một hình ảnh và một câu chuyện dành cho lần ghé thăm hôm nay.",
  field: "Địa chỉ email của bạn",
  button: "Nhận bưu thiếp",
  note: "Bưu thiếp đến vào 20:00 tối, kèm tên kết quả hôm nay của bạn. Thư gửi một lần, AIMIND không đưa email của bạn vào danh sách nhận tin.",
  sentTonight: "Tấm bưu thiếp sẽ đến hộp thư của bạn lúc 20:00 tối nay.",
  sentTomorrow: "Tấm bưu thiếp sẽ đến hộp thư của bạn lúc 20:00 tối mai.",
};

/** Dòng thêm trong popup sau khi gửi, báo trước bưu thiếp. */
export function postcardNotice(tonight: boolean): string {
  return `Lúc 20:00 ${tonight ? "tối nay" : "tối mai"}, bạn sẽ nhận thêm một tấm bưu thiếp nhỏ từ Đảo Tâm.`;
}

export const M02_POSTCARD_EMAIL = {
  subject: "Bưu thiếp từ Đảo Tâm",
  preview: "Có những chuyện đã qua từ sáng, nhưng đến tối ta vẫn còn nghĩ về chúng.",
  collection: "Bưu thiếp từ Đảo Tâm",
  image: "/buu-thiep/ht-04_buu-thiep_3x2_v1.jpg",
  imageAlt: "Lan và Minh bên mép sóng Đảo Tâm, hai tay còn giữ chiếc thuyền giấy, sắp để những con sóng nhỏ đưa nó ra xa.",
  body: [
    "Có bao giờ bạn đang rửa bát vào cuối ngày, bỗng nhớ lại một câu nói của ai đó từ buổi sáng?",
    "Lúc nghe, bạn thấy cũng chẳng có gì. Vậy mà đến tối, câu nói ấy vẫn trở về trong đầu.",
    "Có những chuyện chỉ diễn ra trong vài giây, nhưng cảm xúc về chúng lại kéo dài hơn thế.",
    "Hôm bạn ghé Đảo Tâm, Lan và Minh đang thả một chiếc thuyền giấy xuống nước. Giờ này, có lẽ nó đã trôi đi khá xa, mang theo những điều chưa kịp gọi tên.",
  ],
  resultLead: "Hôm bạn ghé, bầu trời cảm xúc của bạn là",
  signOff: "Thân mến,",
  signature: "AIMIND",
  brandLine: "Awareness Intelligence Mind · Một vũ trụ để hiểu mình.",
  contact: "aimind.hcm@gmail.com",
  reply: "Nếu muốn kể điều gì, bạn cứ trả lời thư này.",
  footer: "Bạn nhận tấm bưu thiếp này vì đã nhập email để nhận kết quả Thời tiết cảm xúc trên aimind.com.vn. Bưu thiếp chỉ gửi một lần, AIMIND không đưa email của bạn vào danh sách nhận tin.",
  illustration: "Hình minh họa.",
};

// 11/12: popup gửi thư kết quả ngay như cũ; bưu thiếp là thư thứ hai, hẹn 20:00 (chỉ khi gửi qua Brevo).
export const M02_SEND_AT_20H: boolean = true;

/** Giờ gửi bưu thiếp: 20:00 giờ Việt Nam hôm nay, hoặc hôm sau nếu đã quá 19:55. */
export function postcardSendAt(now: Date = new Date()): { at: Date; tonight: boolean } {
  const VN_OFFSET_MS = 7 * 60 * 60 * 1000;
  const vn = new Date(now.getTime() + VN_OFFSET_MS); // đọc các trường UTC như giờ Việt Nam
  const target = Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth(), vn.getUTCDate(), 20, 0, 0) - VN_OFFSET_MS;
  if (target - now.getTime() >= 5 * 60 * 1000) return { at: new Date(target), tonight: true };
  return { at: new Date(target + 24 * 60 * 60 * 1000), tonight: false };
}
