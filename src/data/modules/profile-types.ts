// Kiểu dữ liệu chung cho hồ sơ kết quả các bài khám phá (khuôn bài 20 câu). Chỉ có kiểu, không có mã chạy.
export interface ResultProfile {
  key: string;
  name: string;
  icon: string;
  color: string;
  tagline: string;
  description: string;
  behaviors: string[];
  understanding: { title: string; body: string }[];
  strengths: string[];
  observe: string;
  /** "Điều có thể bạn chưa để ý" ở khối Nhìn gần hơn. Bỏ trống thì lấy đoạn hợp nhất trong understanding (xem chonChuaThay). */
  chuaThay?: string;
  practice: string[];
  articles: string[];
}

/** Đoạn "điều có thể bạn chưa để ý" của một hồ sơ: chuaThay nếu có; nếu không, đoạn understanding nói về điều dễ bỏ qua / kéo ngược / dễ nhầm / đang diễn ra; rồi đoạn "Vì sao…"; cuối cùng là đoạn cuối. */
export function chonChuaThay(p: ResultProfile): string | undefined {
  if (p.chuaThay) return p.chuaThay;
  const u = p.understanding;
  const hit = u.find((x) => /bỏ qua|kéo ngược|dễ nhầm|đang diễn ra/i.test(x.title)) ?? u.find((x) => /^Vì sao/i.test(x.title)) ?? u[u.length - 1];
  return hit?.body;
}
