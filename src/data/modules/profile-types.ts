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
  practice: string[];
  articles: string[];
}
