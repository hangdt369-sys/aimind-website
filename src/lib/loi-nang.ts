// Nhận ra lời rất nặng lòng, ngay trên máy khách, để đưa lời hỗ trợ lên trước.
// Máy chủ vẫn kiểm lại đèn chia sẻ theo danh sách riêng ở den-chung.ts.

const CO_DAU =
  /tự tử|tự sát|muốn chết|không muốn sống|chán sống|kết thúc cuộc (đời|sống)|làm hại bản thân|tự làm (đau|hại)|tự hại|rạch tay|cắt tay|nhảy (cầu|lầu)|uống thuốc ngủ/;
const KHONG_DAU =
  /\b(tu tu|tu sat|muon chet|khong muon song|chan song|ket thuc cuoc (doi|song)|lam hai ban than|tu lam (dau|hai)|tu hai|rach tay|cat tay|nhay (cau|lau)|uong thuoc ngu)\b/;
const TIENG_ANH = /\b(suicid\w*|kill(ing)? myself|want to die|end (my|it) (life|all)|hurt(ing)? myself|harm(ing)? myself|self harm|not want to live|don t want to live)\b/;

export function dangNangLong(loi: string): boolean {
  const k = loi.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const boDau = k.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  // Chỉ dò kiểu không dấu khi khách gõ không dấu, để "từ từ", "tự trọng" không bị báo nhầm.
  return CO_DAU.test(k) || TIENG_ANH.test(k) || (k === boDau && KHONG_DAU.test(k));
}
