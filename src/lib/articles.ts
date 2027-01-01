import type { Metadata } from "next";

export interface Article {
  slug: string;
  tag: string;
  tagColor: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishDate: string;
  sections: ArticleSection[]; // để trống khi bài có content/bai-viet/<slug>.json (bản sâu)
  // Trường SEO/GEO (tùy chọn). Bài chưa điền sẽ dùng title và excerpt.
  seoTitle?: string; // dưới 60 ký tự, từ khóa chính ở đầu
  seoDescription?: string; // 120-155 ký tự
  datePublished?: string; // YYYY-MM-DD
  dateModified?: string; // YYYY-MM-DD
  author?: string; // mặc định là FOUNDER.name (Hanna xác nhận 09/12/2026); chỉ điền để ghi đè
  faq?: { q: string; a: string }[]; // hiển thị trên trang và xuất FAQPage
  related?: string[]; // slug bài liên quan chọn tay, ưu tiên trước bài cùng nhóm
}

export interface ArticleSection {
  type: "heading" | "paragraph" | "quote" | "list" | "divider";
  content?: string;
  items?: string[];
  // Liên kết đặt ngay sau đoạn văn (chỉ dùng cho "paragraph"), để nối bài theo đúng ngữ cảnh.
  link?: { href: string; label: string };
}

export const articles: Article[] = [
  {
    "slug": "mo-thuc-noi-tam-co-ban",
    "tag": "Mô thức",
    "tagColor": "#7C6FF7",
    "title": "9 mô thức nội tâm: vì sao mình cứ phản ứng như cũ",
    "excerpt": "Mô thức nội tâm là cách bạn quen để ý, cảm nhận và phản ứng khi căng. Xem 9 mô thức, ví dụ đời thường, điều khoa học nói và bảy ngày tự quan sát.",
    "readTime": "9 phút",
    "publishDate": "Tháng 1, 2026",
    "seoTitle": "9 mô thức nội tâm là gì? Cách nhận ra mô thức của bạn",
    "seoDescription": "Mô thức nội tâm là cách bạn quen để ý, cảm nhận và phản ứng khi căng. Xem 9 mô thức, ví dụ đời thường, điều khoa học nói và bảy ngày tự quan sát.",
    "datePublished": "2026-01-15",
    "dateModified": "2026-12-28",
    "related": ["khi-ban-thay-minh-trong-nhieu-mo-thuc", "vong-lap-thoi-quen", "biet-minh-va-hieu-minh"],
    "sections": []
  },
  {
    "slug": "y-chi-khong-du-thay-doi-hanh-vi",
    "tag": "Khoa học thần kinh",
    "tagColor": "#18B5B0",
    "title": "Vì sao ý chí không đủ để thay đổi? Bốn chỗ hay bị vướng",
    "excerpt": "Biết nên làm mà vẫn không làm thường không phải vì thiếu ý chí. Xem bốn chỗ hay bị vướng, nghiên cứu mới về tự chủ và cách thay đổi hành vi nhẹ hơn.",
    "readTime": "8 phút",
    "publishDate": "Tháng 1, 2026",
    "seoTitle": "Vì sao ý chí không đủ để thay đổi hành vi?",
    "seoDescription": "Biết nên làm mà vẫn không làm thường không phải vì thiếu ý chí. Xem bốn chỗ hay bị vướng, nghiên cứu mới về tự chủ và cách thay đổi hành vi nhẹ hơn.",
    "datePublished": "2026-01-20",
    "dateModified": "2026-12-28",
    "related": ["vong-lap-thoi-quen", "thiet-lap-muc-tieu-bang-khoa-hoc-nao", "tu-pha-hoai-va-khoa-hoc-dang-sau"],
    "sections": []
  },
  {
    "slug": "tai-sao-ban-cu-thu-hut-cung-mot-kieu-nguoi",
    "tag": "Quan hệ",
    "tagColor": "#E8A87C",
    "title": "Vì sao mình cứ yêu cùng một kiểu người?",
    "excerpt": "Người yêu mới mà câu chuyện cũ? Xem nghiên cứu nói gì về “gu” yêu, bốn lý do ta hay chọn giống nhau, cách phân biệt quen với hợp và cách chọn khác đi.",
    "readTime": "8 phút",
    "publishDate": "Tháng 2, 2026",
    "seoTitle": "Vì sao cứ yêu cùng một kiểu người? Cách chọn khác đi",
    "seoDescription": "Người yêu mới mà câu chuyện cũ? Xem nghiên cứu nói gì về “gu” yêu, bốn lý do ta hay chọn giống nhau, cách phân biệt quen với hợp và cách chọn khác đi.",
    "datePublished": "2026-02-14",
    "dateModified": "2026-12-28",
    "related": ["4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he", "tai-sao-ban-khong-chi-bi-thu-hut-ma-con-tai-tao", "ranh-gioi-khong-phai-lanh-lung"],
    "sections": []
  },
  {
    "slug": "biet-minh-va-hieu-minh",
    "tag": "Tự nhận thức",
    "tagColor": "#7BAE7F",
    "title": "Biết mình và hiểu mình: vì sao biết rồi mà vẫn như cũ",
    "excerpt": "Biết mình hay lo mà vẫn lo. Bài này nói về khoảng cách giữa biết và hiểu bản thân, câu nên hỏi thay cho “tại sao”, và bảy ngày tập nhìn lại mình.",
    "readTime": "10 phút",
    "publishDate": "Tháng 2, 2026",
    "seoTitle": "Hiểu bản thân: vì sao biết mình rồi mà vẫn như cũ?",
    "seoDescription": "Biết mình hay lo mà vẫn lo. Bài này nói về khoảng cách giữa biết và hiểu bản thân, câu nên hỏi thay cho “tại sao”, và bảy ngày tập nhìn lại mình.",
    "datePublished": "2026-02-10",
    "dateModified": "2026-12-28",
    "related": ["mo-thuc-noi-tam-co-ban", "tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau", "vong-lap-thoi-quen"],
    "sections": []
  },
  {
    "slug": "enneagram-type-2-cho-di-de-duoc-yeu",
    "tag": "Mô thức",
    "tagColor": "#7C6FF7",
    "title": "Enneagram Type 2, mô thức Cho Đi: thương người mà quên mình",
    "excerpt": "Enneagram Type 2 hay mô thức Cho Đi: giúp ai cũng được, chỉ khó nói mình cần gì. Dấu hiệu, nghiên cứu mới và cách cho đi mà không cạn mình.",
    "readTime": "9 phút",
    "publishDate": "Tháng 3, 2026",
    "seoTitle": "Enneagram Type 2 là gì? Khi cho đi để được thương",
    "seoDescription": "Enneagram Type 2 hay mô thức Cho Đi: giúp ai cũng được, chỉ khó nói mình cần gì. Dấu hiệu, nghiên cứu mới và cách cho đi mà không cạn mình.",
    "datePublished": "2026-03-20",
    "dateModified": "2026-12-28",
    "related": ["type-4-hay-type-2-cach-phan-biet", "tai-sao-ban-khong-the-noi-khong", "ranh-gioi-khong-phai-lanh-lung"],
    "sections": []
  },
  {
    "slug": "vong-lap-thoi-quen",
    "tag": "Hành vi",
    "tagColor": "#18B5B0",
    "title": "Vòng lặp thói quen là gì? Vì sao bỏ rồi lại quay về",
    "excerpt": "Vòng lặp thói quen gồm tín hiệu, hành động, phần thưởng. Xem mất bao lâu để thành thói quen, vì sao thói quen cũ quay lại và cách thay đổi từng bước.",
    "readTime": "8 phút",
    "publishDate": "Tháng 3, 2026",
    "seoTitle": "Vòng lặp thói quen: cách thay đổi thói quen xấu",
    "seoDescription": "Vòng lặp thói quen gồm tín hiệu, hành động, phần thưởng. Xem mất bao lâu để thành thói quen, vì sao thói quen cũ quay lại và cách thay đổi từng bước.",
    "datePublished": "2026-03-18",
    "dateModified": "2026-12-28",
    "related": ["y-chi-khong-du-thay-doi-hanh-vi", "dopamine-va-nhung-nguoi-gay-nghien", "thiet-lap-muc-tieu-bang-khoa-hoc-nao"],
    "sections": []
  }
,
  // ─── CHUỖI: KHOA HỌC THẦN KINH ───────────────────────────────────────────
  {
    "slug": "he-than-kinh-dang-bao-ve-ban",
    "tag": "Khoa học thần kinh",
    "tagColor": "#18B5B0",
    "title": "Hệ thần kinh khi căng thẳng: vì sao cơ thể phản ứng trước bạn",
    "excerpt": "Tim đập nhanh, tay lạnh, đầu trống khi căng thẳng là hệ thần kinh đang bảo vệ bạn. Hiểu giao cảm, phó giao cảm và cách làm dịu cơ thể trong năm phút.",
    "readTime": "8 phút",
    "publishDate": "Tháng 4, 2026",
    "seoTitle": "Hệ thần kinh khi căng thẳng: vì sao và cách làm dịu",
    "seoDescription": "Tim đập nhanh, tay lạnh, đầu trống khi căng thẳng là hệ thần kinh đang bảo vệ bạn. Hiểu giao cảm, phó giao cảm và cách làm dịu cơ thể trong năm phút.",
    "datePublished": "2026-04-10",
    "dateModified": "2026-12-28",
    "related": ["ngon-ngu-co-the-khi-tam-tri-tu-choi", "giac-ngu-va-suc-khoe-tam-than", "cam-xuc-bi-kim-nen-di-dau"],
    "sections": []
  },
  {
    "slug": "sang-chan-tam-ly-khong-chi-o-trong-ky-uc",
    "tag": "Khoa học thần kinh",
    "tagColor": "#18B5B0",
    "title": "Tổn thương tâm lý: đã hiểu rồi, sao vai vẫn co lại?",
    "excerpt": "Đã hiểu, đã tha thứ, mà nghe giọng to tim vẫn đập nhanh. Xem tổn thương tâm lý ở lại trong cơ thể thế nào, dấu hiệu và điều được ghi nhận là giúp được.",
    "readTime": "10 phút",
    "publishDate": "Tháng 4, 2026",
    "seoTitle": "Tổn thương tâm lý: vì sao cơ thể vẫn phản ứng?",
    "seoDescription": "Đã hiểu, đã tha thứ, mà nghe giọng to tim vẫn đập nhanh. Xem tổn thương tâm lý ở lại trong cơ thể thế nào, dấu hiệu và điều được ghi nhận là giúp được.",
    "datePublished": "2026-04-18",
    "dateModified": "2026-12-28",
    "related": ["he-than-kinh-dang-bao-ve-ban", "ngon-ngu-co-the-khi-tam-tri-tu-choi", "trauma-the-he-nhung-gi-cha-me-chua-chua-lanh"],
    "sections": []
  },
  {
    "slug": "neuroplasticity-nao-bo-co-the-thay-doi",
    "tag": "Khoa học thần kinh",
    "tagColor": "#18B5B0",
    "title": "Não bộ có thể thay đổi: neuroplasticity là gì, và mất bao lâu",
    "excerpt": "Neuroplasticity là khả năng não thay đổi khi ta học và lặp lại. Xem nghiên cứu mới tới 2025, điều gì giúp não đổi thật và cách tập trong ba tuần đầu.",
    "readTime": "9 phút",
    "publishDate": "Tháng 4, 2026",
    "seoTitle": "Neuroplasticity là gì? Não thay đổi thế nào, bao lâu",
    "seoDescription": "Neuroplasticity là khả năng não thay đổi khi ta học và lặp lại. Xem nghiên cứu mới tới 2025, điều gì giúp não đổi thật và cách tập trong ba tuần đầu.",
    "datePublished": "2026-04-10",
    "dateModified": "2026-12-28",
    "related": ["vong-lap-thoi-quen", "y-chi-khong-du-thay-doi-hanh-vi", "giac-ngu-va-suc-khoe-tam-than"],
    "sections": []
  },

  // ─── CHUỖI: CÁC KIỂU GẮN BÓ ───────────────────────────────────────────────
  {
    "slug": "4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he",
    "tag": "Gắn bó",
    "tagColor": "#E8A87C",
    "title": "4 kiểu gắn bó trong tình yêu: vì sao người cần gần, người cần xa",
    "excerpt": "4 kiểu gắn bó gồm an toàn, lo âu, né tránh và hỗn loạn. Xem dấu hiệu từng kiểu, nghiên cứu theo dõi 30 năm mới nhất và cách để yêu thấy yên hơn.",
    "readTime": "8 phút",
    "publishDate": "Tháng 5, 2026",
    "seoTitle": "4 kiểu gắn bó trong tình yêu và cách nhận ra mình",
    "seoDescription": "4 kiểu gắn bó gồm an toàn, lo âu, né tránh và hỗn loạn. Xem dấu hiệu từng kiểu, nghiên cứu theo dõi 30 năm mới nhất và cách để yêu thấy yên hơn.",
    "datePublished": "2026-05-05",
    "dateModified": "2026-12-28",
    "related": ["gan-bo-lo-lang-khi-yeu-dong-nghia-voi-so-mat", "gan-bo-ne-tranh-khi-gan-gui-cam-thay-nguy-hiem", "gan-bo-hon-loan-khi-yeu-la-chay-tron"],
    "sections": []
  },
  {
    "slug": "gan-bo-lo-lang-khi-yeu-dong-nghia-voi-so-mat",
    "tag": "Gắn bó",
    "tagColor": "#E8A87C",
    "title": "Gắn bó lo lắng: khi yêu đi kèm nỗi sợ bị bỏ rơi",
    "excerpt": "Gắn bó lo lắng hay gắn bó lo âu là gì, dấu hiệu ra sao, có thay đổi được không? Kèm câu nói mẫu khi cần trấn an và cách tập yên lòng khi yêu.",
    "readTime": "10 phút",
    "publishDate": "Tháng 5, 2026",
    "seoTitle": "Gắn bó lo lắng (gắn bó lo âu) là gì? Dấu hiệu, cách dịu lại",
    "seoDescription": "Gắn bó lo lắng hay gắn bó lo âu là gì, dấu hiệu ra sao, có thay đổi được không? Kèm câu nói mẫu khi cần trấn an và cách tập yên lòng khi yêu.",
    "datePublished": "2026-05-10",
    "dateModified": "2026-12-28",
    "related": ["4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he", "tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau", "gan-bo-ne-tranh-khi-gan-gui-cam-thay-nguy-hiem"],
    "sections": []
  },
  {
    "slug": "gan-bo-ne-tranh-khi-gan-gui-cam-thay-nguy-hiem",
    "tag": "Gắn bó",
    "tagColor": "#E8A87C",
    "title": "Gắn bó né tránh: thương mà vẫn muốn lùi lại",
    "excerpt": "Gắn bó né tránh là thấy ngộp khi ai đó tới quá gần, dù vẫn thương. Xem dấu hiệu, điều diễn ra bên trong và cách cả hai cùng nhích lại gần nhau.",
    "readTime": "9 phút",
    "publishDate": "Tháng 5, 2026",
    "seoTitle": "Gắn bó né tránh là gì? Dấu hiệu và cách yêu gần hơn",
    "seoDescription": "Gắn bó né tránh là thấy ngộp khi ai đó tới quá gần, dù vẫn thương. Xem dấu hiệu, điều diễn ra bên trong và cách cả hai cùng nhích lại gần nhau.",
    "datePublished": "2026-05-12",
    "dateModified": "2026-12-28",
    "related": ["4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he", "ranh-gioi-khong-phai-lanh-lung", "cam-xuc-bi-kim-nen-di-dau"],
    "sections": []
  },

  // ─── CHUỖI: RANH GIỚI GIỮA CÁC MÔ THỨC ──────────────────────────────────
  {
    "slug": "type-4-hay-type-2-cach-phan-biet",
    "tag": "Phân biệt mô thức",
    "tagColor": "#9B7FD4",
    "title": "Type 4 hay Type 2? Phân biệt mô thức Độc Đáo và Cho Đi",
    "excerpt": "Type 4 hay Type 2 Enneagram? Cả hai đều nhạy cảm và sợ không được thương. Xem điều mỗi bên tìm lúc buồn, câu hỏi phân biệt và cách tự chăm mình.",
    "readTime": "8 phút",
    "publishDate": "Tháng 6, 2026",
    "seoTitle": "Type 4 hay Type 2? Cách phân biệt dễ hiểu nhất",
    "seoDescription": "Type 4 hay Type 2 Enneagram? Cả hai đều nhạy cảm và sợ không được thương. Xem điều mỗi bên tìm lúc buồn, câu hỏi phân biệt và cách tự chăm mình.",
    "datePublished": "2026-06-12",
    "dateModified": "2026-12-28",
    "related": ["enneagram-type-2-cho-di-de-duoc-yeu", "khi-ban-thay-minh-trong-nhieu-mo-thuc", "mo-thuc-noi-tam-co-ban"],
    "sections": []
  },
  {
    "slug": "huong-noi-hay-ne-tranh-su-khac-biet",
    "tag": "Phân biệt mô thức",
    "tagColor": "#9B7FD4",
    "title": "Hướng nội hay né tránh? Cách phân biệt hai điều dễ nhầm",
    "excerpt": "Hướng nội hay né tránh xã hội? Ở nhà vì thích khác với ở nhà vì sợ. Cách phân biệt, bốn kiểu dễ nhầm, nghiên cứu mới và bảy ngày tập nhẹ nhàng.",
    "readTime": "9 phút",
    "publishDate": "Tháng 6, 2026",
    "seoTitle": "Hướng nội hay né tránh xã hội? Cách phân biệt",
    "seoDescription": "Hướng nội hay né tránh xã hội? Ở nhà vì thích khác với ở nhà vì sợ. Cách phân biệt, bốn kiểu dễ nhầm, nghiên cứu mới và bảy ngày tập nhẹ nhàng.",
    "datePublished": "2026-06-14",
    "dateModified": "2026-12-28",
    "related": ["gan-bo-ne-tranh-khi-gan-gui-cam-thay-nguy-hiem", "khi-ban-thay-minh-trong-nhieu-mo-thuc", "tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau"],
    "sections": []
  },
  {
    "slug": "khi-ban-thay-minh-trong-nhieu-mo-thuc",
    "tag": "Phân biệt mô thức",
    "tagColor": "#9B7FD4",
    "title": "Thấy mình trong nhiều mô thức Enneagram: vì sao và chọn thế nào?",
    "excerpt": "Đọc Enneagram thấy mình giống nhiều type? Hiệu ứng Forer là gì, vì sao con người đổi theo nơi chốn, và cách tìm câu đúng của mình.",
    "readTime": "9 phút",
    "publishDate": "Tháng 6, 2026",
    "seoTitle": "Thấy mình giống nhiều type Enneagram: vì sao?",
    "seoDescription": "Đọc Enneagram thấy mình giống nhiều type? Hiệu ứng Forer là gì, vì sao con người đổi theo nơi chốn, và cách tìm câu đúng của mình.",
    "datePublished": "2026-06-18",
    "dateModified": "2026-12-28",
    "related": ["mo-thuc-noi-tam-co-ban", "type-4-hay-type-2-cach-phan-biet", "khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu"],
    "sections": []
  }

,
  // ─── 7 BÀI MỚI — VIRAL INSIGHTS TOÀN CẦU ────────────────────────────────
  {
    "slug": "biet-type-van-khong-thay-doi-duoc",
    "tag": "Mô thức",
    "tagColor": "#7C6FF7",
    "title": "Biết mô thức của mình rồi, vì sao vẫn chưa thay đổi?",
    "excerpt": "Làm trắc nghiệm thấy đúng quá mà vài tuần sau vẫn như cũ? Xem vì sao hiểu chưa đủ để thay đổi bản thân, và cách biến một câu mô tả thành việc nhỏ.",
    "readTime": "9 phút",
    "publishDate": "Tháng 7, 2026",
    "seoTitle": "Hiểu bản thân rồi, sao vẫn không thay đổi được?",
    "seoDescription": "Làm trắc nghiệm thấy đúng quá mà vài tuần sau vẫn như cũ? Xem vì sao hiểu chưa đủ để thay đổi bản thân, và cách biến một câu mô tả thành việc nhỏ.",
    "datePublished": "2026-07-05",
    "dateModified": "2026-12-28",
    "related": ["y-chi-khong-du-thay-doi-hanh-vi", "khi-ban-thay-minh-trong-nhieu-mo-thuc", "mo-thuc-noi-tam-co-ban"],
    "sections": []
  },
  {
    "slug": "dopamine-va-nhung-nguoi-gay-nghien",
    "tag": "Khoa học thần kinh",
    "tagColor": "#18B5B0",
    "title": "Dopamine là gì? Vì sao biết không tốt mà vẫn khó buông",
    "excerpt": "Dopamine là chất truyền tin trong não, gắn với cảm giác muốn nhiều hơn thích. Xem vì sao khó buông điện thoại, một người, và cách lấy lại quyền chọn.",
    "readTime": "10 phút",
    "publishDate": "Tháng 7, 2026",
    "seoTitle": "Dopamine là gì? Vì sao khó buông điều không tốt",
    "seoDescription": "Dopamine là chất truyền tin trong não, gắn với cảm giác muốn nhiều hơn thích. Xem vì sao khó buông điện thoại, một người, và cách lấy lại quyền chọn.",
    "datePublished": "2026-07-15",
    "dateModified": "2026-12-28",
    "related": ["vong-lap-thoi-quen", "y-chi-khong-du-thay-doi-hanh-vi", "4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he"],
    "sections": []
  },
  {
    "slug": "tai-sao-ban-khong-chi-bi-thu-hut-ma-con-tai-tao",
    "tag": "Quan hệ",
    "tagColor": "#E8A87C",
    "title": "Vì sao quan hệ hay lặp lại cùng một kịch bản?",
    "excerpt": "Đổi người mà chuyện vẫn y như cũ? Xem vì sao quan hệ lặp lại cùng một kịch bản, ta góp phần nào trong đó, và cách đổi một câu thoại quen thuộc.",
    "readTime": "10 phút",
    "publishDate": "Tháng 7, 2026",
    "seoTitle": "Vì sao quan hệ hay lặp lại cùng một kịch bản?",
    "seoDescription": "Đổi người mà chuyện vẫn y như cũ? Xem vì sao quan hệ lặp lại cùng một kịch bản, ta góp phần nào trong đó, và cách đổi một câu thoại quen thuộc.",
    "datePublished": "2026-07-25",
    "dateModified": "2026-12-28",
    "related": ["tai-sao-ban-cu-thu-hut-cung-mot-kieu-nguoi", "gan-bo-lo-lang-khi-yeu-dong-nghia-voi-so-mat", "tai-sao-ban-yeu-theo-cach-ba-me-yeu-nhau"],
    "sections": []
  },
  {
    "slug": "bong-toi-noi-tam-dang-dieu-khien-ban",
    "tag": "Tự nhận thức",
    "tagColor": "#7BAE7F",
    "title": "Bóng tối nội tâm (Shadow): phần mình cất đi vẫn đang lên tiếng",
    "excerpt": "Shadow, hay bóng tối nội tâm, là những phần ta khó nhận là của mình. Xem ý của Carl Jung, nghiên cứu nói gì và cách làm quen với nó thật nhẹ.",
    "readTime": "9 phút",
    "publishDate": "Tháng 7, 2026",
    "seoTitle": "Bóng tối nội tâm (Shadow) là gì? Cách làm quen với nó",
    "seoDescription": "Shadow, hay bóng tối nội tâm, là những phần ta khó nhận là của mình. Xem ý của Carl Jung, nghiên cứu nói gì và cách làm quen với nó thật nhẹ.",
    "datePublished": "2026-07-12",
    "dateModified": "2026-12-28",
    "related": ["khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu", "mo-thuc-noi-tam-co-ban", "enneagram-va-shadow-khi-diem-manh-la-diem-mu"],
    "sections": []
  },
  {
    "slug": "tu-pha-hoai-va-khoa-hoc-dang-sau",
    "tag": "Hành vi",
    "tagColor": "#6B678F",
    "title": "Tự phá hoại là gì? Vì sao ta cản mình đúng lúc sắp được",
    "excerpt": "Tự phá hoại bản thân là làm điều cản chính mình đúng lúc quan trọng. Xem dấu hiệu, vì sao ta làm vậy, nghiên cứu mới của Harvard và cách dừng lại.",
    "readTime": "8 phút",
    "publishDate": "Tháng 7, 2026",
    "seoTitle": "Tự phá hoại bản thân là gì? Nguyên nhân, cách dừng",
    "seoDescription": "Tự phá hoại bản thân là làm điều cản chính mình đúng lúc quan trọng. Xem dấu hiệu, vì sao ta làm vậy, nghiên cứu mới của Harvard và cách dừng lại.",
    "datePublished": "2026-07-28",
    "dateModified": "2026-12-28",
    "related": ["y-chi-khong-du-thay-doi-hanh-vi", "hoi-chung-ke-mao-danh-imposter-syndrome", "tai-sao-ban-khong-chi-bi-thu-hut-ma-con-tai-tao"],
    "sections": []
  },
  {
    "slug": "gan-bo-hon-loan-khi-yeu-la-chay-tron",
    "tag": "Gắn bó",
    "tagColor": "#E8A87C",
    "title": "Gắn bó hỗn loạn: vừa muốn gần vừa muốn chạy",
    "excerpt": "Nhớ người ta tới khóc, họ tới gần lại muốn chạy. Gắn bó hỗn loạn là gì, đến từ đâu, có đổi được không, kèm câu nói mẫu và bảy ngày tập ở lại.",
    "readTime": "10 phút",
    "publishDate": "Tháng 7, 2026",
    "seoTitle": "Gắn bó hỗn loạn là gì? Vừa muốn gần vừa muốn chạy",
    "seoDescription": "Nhớ người ta tới khóc, họ tới gần lại muốn chạy. Gắn bó hỗn loạn là gì, đến từ đâu, có đổi được không, kèm câu nói mẫu và bảy ngày tập ở lại.",
    "datePublished": "2026-07-15",
    "dateModified": "2026-12-28",
    "related": ["4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he", "gan-bo-ne-tranh-khi-gan-gui-cam-thay-nguy-hiem", "sang-chan-tam-ly-khong-chi-o-trong-ky-uc"],
    "sections": []
  },
  {
    "slug": "enneagram-va-shadow-khi-diem-manh-la-diem-mu",
    "tag": "Phân biệt mô thức",
    "tagColor": "#9B7FD4",
    "title": "Khi điểm mạnh thành điểm mù: 9 mô thức và phần ta khó thấy",
    "excerpt": "Điểm mù của bản thân thường nằm ngay dưới điều ta giỏi nhất. Xem 9 mô thức Enneagram, dấu hiệu đang dùng quá tay và cách chỉnh lại cho vừa.",
    "readTime": "9 phút",
    "publishDate": "Tháng 7, 2026",
    "seoTitle": "Điểm mù của bản thân: khi điểm mạnh dùng quá tay",
    "seoDescription": "Điểm mù của bản thân thường nằm ngay dưới điều ta giỏi nhất. Xem 9 mô thức Enneagram, dấu hiệu đang dùng quá tay và cách chỉnh lại cho vừa.",
    "datePublished": "2026-07-20",
    "dateModified": "2026-12-28",
    "related": ["bong-toi-noi-tam-dang-dieu-khien-ban", "khi-ban-thay-minh-trong-nhieu-mo-thuc", "biet-minh-va-hieu-minh"],
    "sections": []
  }

,
  // ─── CLUSTER 1: GIA ĐÌNH & MÔ THỨC THẾ HỆ ───────────────────────────────
  {
    "slug": "trauma-the-he-nhung-gi-cha-me-chua-chua-lanh",
    "tag": "Gia đình",
    "tagColor": "#C4752A",
    "title": "Tổn thương thế hệ: nỗi đau ba mẹ chưa kịp chữa lành",
    "excerpt": "Tổn thương thế hệ là gì, có di truyền không, và vì sao nhiều người dừng được? Bằng chứng mới, dấu hiệu nên đọc thận trọng và cách bắt đầu từ mình.",
    "readTime": "10 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Tổn thương thế hệ là gì? Nhận ra và dừng lại ở mình",
    "seoDescription": "Tổn thương thế hệ là gì, có di truyền không, và vì sao nhiều người dừng được? Bằng chứng mới, dấu hiệu nên đọc thận trọng và cách bắt đầu từ mình.",
    "datePublished": "2026-08-20",
    "dateModified": "2026-12-28",
    "related": ["tai-sao-ban-yeu-theo-cach-ba-me-yeu-nhau", "sang-chan-tam-ly-khong-chi-o-trong-ky-uc", "con-ngoan-va-cai-gia-phai-tra"],
    "sections": []
  },
  {
    "slug": "con-ngoan-va-cai-gia-phai-tra",
    "tag": "Gia đình",
    "tagColor": "#C4752A",
    "title": "Con ngoan và cái giá phải trả: khi lớn lên không biết mình muốn gì",
    "excerpt": "Làm con ngoan nhiều năm, có người lớn lên khó biết mình muốn gì, khó từ chối và hay thấy có lỗi. Xem dấu hiệu, nghiên cứu về hiếu thảo và cách thử nhỏ.",
    "readTime": "8 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Con ngoan: vì sao lớn lên khó biết mình muốn gì",
    "seoDescription": "Làm con ngoan nhiều năm, có người lớn lên khó biết mình muốn gì, khó từ chối và hay thấy có lỗi. Xem dấu hiệu, nghiên cứu về hiếu thảo và cách thử nhỏ.",
    "datePublished": "2026-08-24",
    "dateModified": "2026-12-28",
    "related": ["tai-sao-ban-khong-the-noi-khong", "khi-cau-toan-tro-thanh-cai-bay", "ranh-gioi-khong-phai-lanh-lung"],
    "sections": []
  },
  {
    "slug": "tai-sao-ban-yeu-theo-cach-ba-me-yeu-nhau",
    "tag": "Gia đình",
    "tagColor": "#C4752A",
    "title": "Bạn có đang yêu theo cách ba mẹ từng yêu nhau?",
    "excerpt": "Hứa không giống ba mẹ, rồi nghe mình nói đúng câu mẹ hay nói. Xem ta học gì từ hôn nhân của ba mẹ, ảnh hưởng tới đâu và cách yêu khác đi.",
    "readTime": "10 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Vì sao ta yêu giống cách ba mẹ yêu nhau? Cách yêu khác đi",
    "seoDescription": "Hứa không giống ba mẹ, rồi nghe mình nói đúng câu mẹ hay nói. Xem ta học gì từ hôn nhân của ba mẹ, ảnh hưởng tới đâu và cách yêu khác đi.",
    "datePublished": "2026-08-26",
    "dateModified": "2026-12-28",
    "related": ["tai-sao-ban-cu-thu-hut-cung-mot-kieu-nguoi", "4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he", "trauma-the-he-nhung-gi-cha-me-chua-chua-lanh"],
    "sections": []
  },
  {
    "slug": "vi-sao-hay-cau-voi-nguoi-than",
    "tag": "Gia đình",
    "tagColor": "#C4752A",
    "title": "Vì sao ta lịch sự với người lạ mà hay cáu với người nhà?",
    "excerpt": "Với người lạ thì dạ, về nhà thì gắt, gắt xong lại hối. Xem vì sao ta hay cáu gắt với người thân, vòng lặp phía sau và bốn câu hỏi để bước ra.",
    "readTime": "8 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Vì sao hay cáu gắt với người thân? Vòng lặp và lối ra",
    "seoDescription": "Với người lạ thì dạ, về nhà thì gắt, gắt xong lại hối. Xem vì sao ta hay cáu gắt với người thân, vòng lặp phía sau và bốn câu hỏi để bước ra.",
    "datePublished": "2026-12-28",
    "dateModified": "2026-12-28",
    "related": ["con-nha-nguoi-ta", "nguoi-ganh-ca-nha", "ranh-gioi-khong-phai-lanh-lung"],
    "sections": []
  },
  {
    "slug": "con-nha-nguoi-ta",
    "tag": "Gia đình",
    "tagColor": "#C4752A",
    "title": "Con nhà người ta: lớn rồi, sao vẫn thấy mình thua?",
    "excerpt": "Hồi nhỏ bị so với con nhà người ta, lớn lên ta tự so tiếp. Xem vì sao thắng rồi vẫn không thấy yên, và bốn câu hỏi giúp ta đặt cây thước xuống.",
    "readTime": "8 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Con nhà người ta: vì sao lớn rồi vẫn thấy mình thua?",
    "seoDescription": "Hồi nhỏ bị so với con nhà người ta, lớn lên ta tự so tiếp. Xem vì sao thắng rồi vẫn không thấy yên, và bốn câu hỏi giúp ta đặt cây thước xuống.",
    "datePublished": "2026-12-28",
    "dateModified": "2026-12-28",
    "related": ["vi-sao-hay-cau-voi-nguoi-than", "nguoi-ganh-ca-nha", "con-ngoan-va-cai-gia-phai-tra"],
    "sections": []
  },
  {
    "slug": "nguoi-ganh-ca-nha",
    "tag": "Gia đình",
    "tagColor": "#C4752A",
    "title": "Người gánh cả nhà: vì sao mệt mà không đặt xuống được?",
    "excerpt": "Con cả, trụ cột, người luôn nói “để con lo”: vì sao mệt mà không ai biết? Xem vòng lặp của người gánh vác gia đình và cách chia bớt cho cả nhà.",
    "readTime": "8 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Con cả gánh vác gia đình: vì sao mệt mà khó buông?",
    "seoDescription": "Con cả, trụ cột, người luôn nói “để con lo”: vì sao mệt mà không ai biết? Xem vòng lặp của người gánh vác gia đình và cách chia bớt cho cả nhà.",
    "datePublished": "2026-12-28",
    "dateModified": "2026-12-28",
    "related": ["con-ngoan-va-cai-gia-phai-tra", "vi-sao-hay-cau-voi-nguoi-than", "con-nha-nguoi-ta"],
    "sections": []
  },

  // ─── CLUSTER 2: RANH GIỚI & GIÁ TRỊ BẢN THÂN ───────────────────────────
  {
    "slug": "ranh-gioi-khong-phai-lanh-lung",
    "tag": "Ranh giới",
    "tagColor": "#E85A71",
    "title": "Ranh giới là gì? Vì sao nói rõ không phải là lạnh lùng",
    "excerpt": "Ranh giới là điều bạn nói rõ mình sẽ làm gì, không phải bắt người khác đổi. Xem cách đặt ranh giới với cha mẹ, người yêu, đồng nghiệp mà vẫn giữ tình.",
    "readTime": "8 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Ranh giới là gì? Cách đặt ranh giới mà vẫn ấm",
    "seoDescription": "Ranh giới là điều bạn nói rõ mình sẽ làm gì, không phải bắt người khác đổi. Xem cách đặt ranh giới với cha mẹ, người yêu, đồng nghiệp mà vẫn giữ tình.",
    "datePublished": "2026-08-18",
    "dateModified": "2026-12-28",
    "related": ["tai-sao-ban-khong-the-noi-khong", "con-ngoan-va-cai-gia-phai-tra", "tu-trong-va-tu-ai-nguoi-viet-hay-nham"],
    "sections": []
  },
  {
    "slug": "tai-sao-ban-khong-the-noi-khong",
    "tag": "Ranh giới",
    "tagColor": "#E85A71",
    "title": "Cả nể, khó nói không: điều ta sợ thường lớn hơn điều xảy ra",
    "excerpt": "Khó nói không vì sợ mất lòng? Nghiên cứu cho thấy người bị từ chối ít giận hơn ta nghĩ. Xem câu mẫu với sếp, bạn bè, người nhà và 7 ngày tập.",
    "readTime": "8 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Vì sao khó nói không? Cách từ chối khéo, không áy náy",
    "seoDescription": "Khó nói không vì sợ mất lòng? Nghiên cứu cho thấy người bị từ chối ít giận hơn ta nghĩ. Xem câu mẫu với sếp, bạn bè, người nhà và 7 ngày tập.",
    "datePublished": "2026-08-20",
    "dateModified": "2026-12-28",
    "related": ["ranh-gioi-khong-phai-lanh-lung", "cam-xuc-bi-kim-nen-di-dau", "con-ngoan-va-cai-gia-phai-tra"],
    "sections": []
  },
  {
    "slug": "tu-trong-va-tu-ai-nguoi-viet-hay-nham",
    "tag": "Ranh giới",
    "tagColor": "#E85A71",
    "title": "Tự ái là gì, tự trọng là gì? Cách phân biệt khi bị góp ý",
    "excerpt": "Tự ái là thấy mình bị coi thường nên giận, tự trọng là giữ điều mình coi là đúng. Xem cách phân biệt, vì sao lời góp ý làm ta nhói và cách bớt tự ái.",
    "readTime": "8 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Tự trọng và tự ái khác nhau thế nào? Cách nhận ra",
    "seoDescription": "Tự ái là thấy mình bị coi thường nên giận, tự trọng là giữ điều mình coi là đúng. Xem cách phân biệt, vì sao lời góp ý làm ta nhói và cách bớt tự ái.",
    "datePublished": "2026-08-22",
    "dateModified": "2026-12-28",
    "related": ["ranh-gioi-khong-phai-lanh-lung", "khi-cau-toan-tro-thanh-cai-bay", "khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu"],
    "sections": []
  }
,
  // ─── CLUSTER 3: CẢM XÚC & CƠ THỂ ─────────────────────────────────────────
  {
    "slug": "cam-xuc-bi-kim-nen-di-dau",
    "tag": "Cảm xúc",
    "tagColor": "#4A9EBA",
    "title": "Kìm nén cảm xúc có hại không? Vì sao trút giận cũng chưa chắc nhẹ lòng",
    "excerpt": "Giấu cảm xúc quá lâu làm ta mệt, mà trút giận cũng ít khi giúp. Xem nghiên cứu 2024–2026 và một cách thứ ba để cảm xúc dịu xuống trong 5 phút.",
    "readTime": "8 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Kìm nén cảm xúc có hại không? Cách để lòng nhẹ hơn",
    "seoDescription": "Giấu cảm xúc quá lâu làm ta mệt, mà trút giận cũng ít khi giúp. Xem nghiên cứu 2024–2026 và một cách thứ ba để cảm xúc dịu xuống trong 5 phút.",
    "datePublished": "2026-08-12",
    "dateModified": "2026-12-28",
    "related": ["tai-sao-khoc-khong-phai-yeu-duoi", "tai-sao-ban-khong-the-noi-khong", "giac-ngu-va-suc-khoe-tam-than"],
    "sections": []
  },
  {
    "slug": "tai-sao-khoc-khong-phai-yeu-duoi",
    "tag": "Cảm xúc",
    "tagColor": "#4A9EBA",
    "title": "Khóc có phải yếu đuối không? Khi nào khóc xong thấy nhẹ lòng",
    "excerpt": "Khóc không phải yếu đuối. Nghiên cứu 2026 theo dõi 315 lần khóc cho thấy có nhẹ lòng hay không tùy vì sao bạn khóc và có ai ở bên. Xem cách khóc cho nhẹ.",
    "readTime": "9 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Khóc có tốt không? Khi nào khóc giúp nhẹ lòng",
    "seoDescription": "Khóc không phải yếu đuối. Nghiên cứu 2026 theo dõi 315 lần khóc cho thấy có nhẹ lòng hay không tùy vì sao bạn khóc và có ai ở bên. Xem cách khóc cho nhẹ.",
    "datePublished": "2026-08-14",
    "dateModified": "2026-12-28",
    "related": ["cam-xuc-bi-kim-nen-di-dau", "ngon-ngu-co-the-khi-tam-tri-tu-choi", "con-ngoan-va-cai-gia-phai-tra"],
    "sections": []
  },
  {
    "slug": "ngon-ngu-co-the-khi-tam-tri-tu-choi",
    "tag": "Cảm xúc",
    "tagColor": "#4A9EBA",
    "title": "Cơ thể báo gì khi bạn nói mình ổn? Lắng nghe cảm giác cơ thể",
    "excerpt": "Hàm nghiến, vai gồng, bụng thắt: mỗi cảm xúc thường có chỗ của nó trong cơ thể. Xem bản đồ cảm xúc, somatic là gì và cách lắng nghe trong 30 giây.",
    "readTime": "9 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Cảm giác cơ thể và cảm xúc: bản đồ và cách lắng nghe",
    "seoDescription": "Hàm nghiến, vai gồng, bụng thắt: mỗi cảm xúc thường có chỗ của nó trong cơ thể. Xem bản đồ cảm xúc, somatic là gì và cách lắng nghe trong 30 giây.",
    "datePublished": "2026-08-16",
    "dateModified": "2026-12-28",
    "related": ["cam-xuc-bi-kim-nen-di-dau", "he-than-kinh-dang-bao-ve-ban", "tai-sao-khoc-khong-phai-yeu-duoi"],
    "sections": []
  },

  // ─── CLUSTER 4: MÔ THỨC TRONG CÔNG VIỆC ────────────────────────────────
  {
    "slug": "hoi-chung-ke-mao-danh-imposter-syndrome",
    "tag": "Sự nghiệp",
    "tagColor": "#5B8A3C",
    "title": "Hội chứng kẻ mạo danh là gì? Khi làm được rồi vẫn sợ bị lộ",
    "excerpt": "Hội chứng kẻ mạo danh (imposter syndrome) là cảm giác mình không giỏi như người khác nghĩ, dù đã làm được. Xem dấu hiệu, nguyên nhân và cách vượt qua.",
    "readTime": "9 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Hội chứng kẻ mạo danh: dấu hiệu và cách vượt qua",
    "seoDescription": "Hội chứng kẻ mạo danh (imposter syndrome) là cảm giác mình không giỏi như người khác nghĩ, dù đã làm được. Xem dấu hiệu, nguyên nhân và cách vượt qua.",
    "datePublished": "2026-08-06",
    "dateModified": "2026-12-28",
    "related": ["khi-cau-toan-tro-thanh-cai-bay", "con-ngoan-va-cai-gia-phai-tra", "burnout-khong-phai-do-lam-nhieu"],
    "sections": []
  },
  {
    "slug": "khi-cau-toan-tro-thanh-cai-bay",
    "tag": "Sự nghiệp",
    "tagColor": "#5B8A3C",
    "title": "Cầu toàn là gì? Khi tiêu chuẩn cao trở thành cái bẫy",
    "excerpt": "Cầu toàn là đòi mình không được sai và thấy mình kém khi có lỗi. Xem dấu hiệu, vì sao người trẻ ngày càng cầu toàn và cách bớt cầu toàn trong mười ngày.",
    "readTime": "8 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Cầu toàn là gì? Dấu hiệu và cách bớt cầu toàn",
    "seoDescription": "Cầu toàn là đòi mình không được sai và thấy mình kém khi có lỗi. Xem dấu hiệu, vì sao người trẻ ngày càng cầu toàn và cách bớt cầu toàn trong mười ngày.",
    "datePublished": "2026-08-08",
    "dateModified": "2026-12-28",
    "related": ["hoi-chung-ke-mao-danh-imposter-syndrome", "burnout-khong-phai-do-lam-nhieu", "con-ngoan-va-cai-gia-phai-tra"],
    "sections": []
  },
  {
    "slug": "burnout-khong-phai-do-lam-nhieu",
    "tag": "Sự nghiệp",
    "tagColor": "#5B8A3C",
    "title": "Burnout là gì? Vì sao nghỉ rồi đi làm lại vẫn thấy cạn",
    "excerpt": "Burnout là kiệt sức do căng thẳng công việc kéo dài. Xem 3 dấu hiệu theo WHO, 6 chỗ dễ lệch và cách tìm đúng chỗ cần sửa trong 7 ngày.",
    "readTime": "9 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Burnout là gì? Dấu hiệu kiệt sức và cách hồi lại",
    "seoDescription": "Burnout là kiệt sức do căng thẳng công việc kéo dài. Xem 3 dấu hiệu theo WHO, 6 chỗ dễ lệch và cách tìm đúng chỗ cần sửa trong 7 ngày.",
    "datePublished": "2026-08-10",
    "dateModified": "2026-12-28",
    "related": ["giac-ngu-va-suc-khoe-tam-than", "tai-sao-ban-khong-the-noi-khong", "khi-cau-toan-tro-thanh-cai-bay"],
    "sections": []
  },

  // ─── HUBERMAN-INSPIRED: KHOA HỌC ỨNG DỤNG ─────────────────────────────
  {
    "slug": "benh-tat-la-van-de-ve-an-uong",
    "tag": "Chăm sóc cơ thể",
    "tagColor": "#8A7346",
    "title": "Bệnh tật là một vấn đề về ăn uống",
    "excerpt": "Vì sao mắt, tim và thận hay hỏng cùng nhau, và vì sao có người đái tháo đường ăn cơm trắng lại đỡ? Câu chuyện thật và năm việc nhỏ trong bữa ăn.",
    "readTime": "16 phút",
    "publishDate": "Tháng 1, 2027",
    "seoTitle": "Bệnh tật là vấn đề về ăn uống: bài học từ bát cơm trắng",
    "seoDescription": "Vì sao mắt, tim và thận hay hỏng cùng nhau, và vì sao có người đái tháo đường ăn cơm trắng lại đỡ? Câu chuyện thật và năm việc nhỏ trong bữa ăn.",
    "datePublished": "2027-01-01",
    "dateModified": "2027-01-01",
    "related": ["dich-mat-thai-doc-hormone-lao-hoa", "cung-nhin-an-nguoi-khoe-nguoi-ru-ra", "day-phe-vi-bung-tam-trang-tri-nho"],
    "sections": []
  },
  {
    "slug": "dich-mat-thai-doc-hormone-lao-hoa",
    "tag": "Chăm sóc cơ thể",
    "tagColor": "#8A7346",
    "title": "Chất dịch quyết định quá trình thải độc, lão hóa và sản sinh hormone của bạn",
    "excerpt": "Dịch mật giúp ta hấp thu vitamin, đưa chất thải và hormone ra ngoài. Xem đường đi của mật qua hình 3D, dấu hiệu cần khám và năm việc nhỏ mỗi ngày.",
    "readTime": "19 phút",
    "publishDate": "Tháng 1, 2027",
    "seoTitle": "Dịch mật là gì? Vai trò với thải độc, hormone, lão hóa",
    "seoDescription": "Dịch mật giúp ta hấp thu vitamin, đưa chất thải và hormone ra ngoài. Xem đường đi của mật qua hình 3D, dấu hiệu cần khám và năm việc nhỏ mỗi ngày.",
    "datePublished": "2027-01-01",
    "dateModified": "2027-01-01",
    "related": ["kinh-nguyet-deu-ma-noi-tiet-hut-hoi", "cung-nhin-an-nguoi-khoe-nguoi-ru-ra", "day-phe-vi-bung-tam-trang-tri-nho"],
    "sections": []
  },
  {
    "slug": "day-phe-vi-bung-tam-trang-tri-nho",
    "tag": "Chăm sóc cơ thể",
    "tagColor": "#8A7346",
    "title": "Vì sao bụng, tâm trạng và trí nhớ hay trở chứng cùng lúc?",
    "excerpt": "Dây phế vị và acetylcholine nối bụng, tâm trạng, miễn dịch với trí nhớ ra sao, thuốc quen nào chặn chúng và năm việc nhỏ giúp cơ thể dịu lại.",
    "readTime": "13 phút",
    "publishDate": "Tháng 1, 2027",
    "seoTitle": "Dây phế vị là gì? Vì sao bụng, tâm trạng đi cùng nhau",
    "seoDescription": "Dây phế vị và acetylcholine nối bụng, tâm trạng, miễn dịch với trí nhớ ra sao, thuốc quen nào chặn chúng và năm việc nhỏ giúp cơ thể dịu lại.",
    "datePublished": "2027-01-01",
    "dateModified": "2027-01-01",
    "related": ["co-hoanh-vi-sao-hit-sau-van-thieu-hoi", "he-than-kinh-dang-bao-ve-ban", "giac-ngu-va-suc-khoe-tam-than"],
    "sections": []
  },
  {
    "slug": "hat-thi-la-den-lam-duoc-gi",
    "tag": "Chăm sóc cơ thể",
    "tagColor": "#8A7346",
    "title": "Hạt thì là đen có thực sự chữa bách bệnh?",
    "excerpt": "Hạt thì là đen giúp gì cho khớp, mũi, đường huyết, huyết áp? Nghiên cứu trên người, cách dùng trong bếp và ai nên hỏi bác sĩ trước.",
    "readTime": "12 phút",
    "publishDate": "Tháng 1, 2027",
    "seoTitle": "Hạt thì là đen có thực sự chữa bách bệnh?",
    "seoDescription": "Hạt thì là đen giúp gì cho khớp, mũi, đường huyết, huyết áp? Nghiên cứu trên người, cách dùng trong bếp và ai nên hỏi bác sĩ trước.",
    "datePublished": "2027-01-01",
    "dateModified": "2027-01-01",
    "related": ["kinh-nguyet-deu-ma-noi-tiet-hut-hoi", "vi-sao-moi-nghi-ma-co-the-da-phan-ung", "tuyen-uc-la-gi"],
    "sections": []
  },
  {
    "slug": "kinh-nguyet-deu-ma-noi-tiet-hut-hoi",
    "tag": "Chăm sóc cơ thể",
    "tagColor": "#8A7346",
    "title": "Kinh nguyệt vẫn đều, sao nội tiết vẫn có thể đang hụt hơi?",
    "excerpt": "Kinh đều chưa chắc đã rụng trứng hay đủ hormone. Cách ăn, một tuần tập mẫu và kế hoạch bốn tuần giúp nội tiết nữ cân bằng hơn.",
    "readTime": "21 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Kinh nguyệt vẫn đều, sao nội tiết vẫn hụt hơi?",
    "seoDescription": "Kinh đều chưa chắc đã rụng trứng hay đủ hormone. Cách ăn, một tuần tập mẫu và kế hoạch bốn tuần giúp nội tiết nữ cân bằng hơn.",
    "datePublished": "2026-12-30",
    "dateModified": "2026-12-30",
    "related": ["cung-nhin-an-nguoi-khoe-nguoi-ru-ra", "tap-cham-ma-cang-tap-cang-met", "giac-ngu-va-suc-khoe-tam-than"],
    "sections": []
  },
  {
    "slug": "vi-sao-me-phim-kinh-di-roi-het-thich",
    "tag": "Chăm sóc cơ thể",
    "tagColor": "#8A7346",
    "title": "Vì sao có người mê phim kinh dị, rồi một ngày bỗng hết thích?",
    "excerpt": "Khi cạn sức, ta hay tìm cảm giác mạnh để thấy mình còn tỉnh. Khi cơ thể khỏe lên, cơn thèm ấy có thể tự lặng đi. Vì sao vậy?",
    "readTime": "22 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Vì sao mê phim kinh dị, rồi một ngày hết thích?",
    "seoDescription": "Khi cạn sức, ta hay tìm cảm giác mạnh để thấy mình còn tỉnh. Khi cơ thể khỏe lên, cơn thèm ấy có thể tự lặng đi. Vì sao vậy?",
    "datePublished": "2026-12-30",
    "dateModified": "2026-12-30",
    "related": ["he-than-kinh-dang-bao-ve-ban", "giac-ngu-va-suc-khoe-tam-than", "dopamine-va-nhung-nguoi-gay-nghien"],
    "sections": []
  },
  {
    "slug": "cung-nhin-an-nguoi-khoe-nguoi-ru-ra",
    "tag": "Chăm sóc cơ thể",
    "tagColor": "#8A7346",
    "title": "Cùng nhịn ăn, sao người thì khỏe, người lại rệu rã?",
    "excerpt": "Nhịn ăn tốt cho ai, không hợp với ai? Năm điều làm hai người khác nhau, dấu hiệu cơ thể đang thiếu và bốn bước để ăn đủ trở lại.",
    "readTime": "27 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Cùng nhịn ăn, sao người khỏe, người rệu rã?",
    "seoDescription": "Nhịn ăn tốt cho ai, không hợp với ai? Năm điều làm hai người khác nhau, dấu hiệu cơ thể đang thiếu và bốn bước để ăn đủ trở lại.",
    "datePublished": "2026-12-30",
    "dateModified": "2026-12-30",
    "related": ["kinh-nguyet-deu-ma-noi-tiet-hut-hoi", "tap-cham-ma-cang-tap-cang-met", "giac-ngu-va-suc-khoe-tam-than"],
    "sections": []
  },
  {
    "slug": "tap-cham-ma-cang-tap-cang-met",
    "tag": "Chăm sóc cơ thể",
    "tagColor": "#8A7346",
    "title": "Vì sao tập chăm mà người càng lúc càng mệt?",
    "excerpt": "Tập đều mà mất ngủ, cáu gắt, uể oải? Cơ thể khỏe lên lúc hồi phục. Dấu hiệu tập quá sức, liều vừa đủ và bảy cách bắt đầu lại.",
    "readTime": "21 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Vì sao tập chăm mà người càng lúc càng mệt?",
    "seoDescription": "Tập đều mà mất ngủ, cáu gắt, uể oải? Cơ thể khỏe lên lúc hồi phục. Dấu hiệu tập quá sức, liều vừa đủ và bảy cách bắt đầu lại.",
    "datePublished": "2026-12-30",
    "dateModified": "2026-12-30",
    "related": ["cung-nhin-an-nguoi-khoe-nguoi-ru-ra", "kinh-nguyet-deu-ma-noi-tiet-hut-hoi", "giac-ngu-va-suc-khoe-tam-than"],
    "sections": []
  },
  {
    "slug": "vi-sao-moi-nghi-ma-co-the-da-phan-ung",
    "tag": "Chăm sóc cơ thể",
    "tagColor": "#8A7346",
    "title": "Vì sao chỉ mới nghĩ thôi mà cơ thể đã phản ứng?",
    "excerpt": "Chưa có gì xảy ra mà bụng đã thắt, tim đã nhanh. Niềm tin tác động lên cơn đau, cơn đói, cơ bắp ra sao, và khi nào cần thuốc thật.",
    "readTime": "25 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Vì sao mới nghĩ thôi mà cơ thể đã phản ứng?",
    "seoDescription": "Chưa có gì xảy ra mà bụng đã thắt, tim đã nhanh. Niềm tin tác động lên cơn đau, cơn đói, cơ bắp ra sao, và khi nào cần thuốc thật.",
    "datePublished": "2026-12-30",
    "dateModified": "2026-12-30",
    "related": ["he-than-kinh-dang-bao-ve-ban", "tap-cham-ma-cang-tap-cang-met", "ngon-ngu-co-the-khi-tam-tri-tu-choi"],
    "sections": []
  },
  {
    "slug": "co-hoanh-vi-sao-hit-sau-van-thieu-hoi",
    "tag": "Chăm sóc cơ thể",
    "tagColor": "#8A7346",
    "title": "Vì sao càng cố hít sâu lại càng thấy thiếu hơi?",
    "excerpt": "Cơ hoành nằm ở đâu, vì sao cố hít sâu lại càng hụt hơi? Xem hình giải thích liên hệ với cổ vai, lưng, dạ dày và bốn việc nhỏ để thở nhẹ hơn.",
    "readTime": "20 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Cơ hoành: vì sao càng hít sâu càng thiếu hơi?",
    "seoDescription": "Cơ hoành nằm ở đâu, vì sao cố hít sâu lại càng hụt hơi? Xem hình giải thích liên hệ với cổ vai, lưng, dạ dày và bốn việc nhỏ để thở nhẹ hơn.",
    "datePublished": "2026-12-30",
    "dateModified": "2026-12-30",
    "related": ["he-than-kinh-dang-bao-ve-ban", "giac-ngu-va-suc-khoe-tam-than", "burnout-khong-phai-do-lam-nhieu"],
    "sections": []
  },
  {
    "slug": "ngoi-thang-ma-lung-van-gu",
    "tag": "Chăm sóc cơ thể",
    "tagColor": "#8A7346",
    "title": "Vì sao cứ nhắc mình ngồi thẳng mà lưng vẫn gù?",
    "excerpt": "Lưng gù không chỉ do lười. Xem hình các nhóm cơ giữ dáng, vai trò của hơi thở, giấc ngủ, căng thẳng và bốn việc nhỏ giúp lưng nhẹ hơn.",
    "readTime": "17 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Vì sao cố ngồi thẳng mà lưng vẫn gù?",
    "seoDescription": "Lưng gù không chỉ do lười. Xem hình các nhóm cơ giữ dáng, vai trò của hơi thở, giấc ngủ, căng thẳng và bốn việc nhỏ giúp lưng nhẹ hơn.",
    "datePublished": "2026-12-30",
    "dateModified": "2026-12-30",
    "related": ["he-than-kinh-dang-bao-ve-ban", "tuyen-uc-la-gi", "giac-ngu-va-suc-khoe-tam-than"],
    "sections": []
  },
  {
    "slug": "tuyen-uc-la-gi",
    "tag": "Chăm sóc cơ thể",
    "tagColor": "#8A7346",
    "title": "Tuyến ức là gì? Người gác cổng thầm lặng của cơ thể",
    "excerpt": "Tuyến ức là cơ quan nhỏ sau xương ức, nơi tế bào miễn dịch học việc. Xem vì sao nó nhỏ dần và mối nối với căng thẳng, giấc ngủ, cảm xúc.",
    "readTime": "16 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Tuyến ức là gì? Vì sao người lớn vẫn cần",
    "seoDescription": "Tuyến ức là cơ quan nhỏ sau xương ức, nơi tế bào miễn dịch học việc. Xem vì sao nó nhỏ dần và mối nối với căng thẳng, giấc ngủ, cảm xúc.",
    "datePublished": "2026-12-30",
    "dateModified": "2026-12-30",
    "related": ["he-than-kinh-dang-bao-ve-ban", "giac-ngu-va-suc-khoe-tam-than", "vi-sao-hay-cau-voi-nguoi-than"],
    "sections": []
  },
  {
    "slug": "giac-ngu-va-suc-khoe-tam-than",
    "tag": "Khoa học thần kinh",
    "tagColor": "#6B5B95",
    "title": "Mất ngủ và tâm trạng: vì sao ngủ đều giờ đáng để tâm hơn bạn nghĩ",
    "excerpt": "Mất ngủ và tâm trạng kéo nhau theo cả hai chiều. Xem nghiên cứu 2025 về giờ ngủ đều, thái cực quyền và cách dỗ giấc ngủ quay lại trong 14 đêm.",
    "readTime": "8 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Mất ngủ và sức khỏe tinh thần: cách ngủ ngon lại",
    "seoDescription": "Mất ngủ và tâm trạng kéo nhau theo cả hai chiều. Xem nghiên cứu 2025 về giờ ngủ đều, thái cực quyền và cách dỗ giấc ngủ quay lại trong 14 đêm.",
    "datePublished": "2026-08-04",
    "dateModified": "2026-12-28",
    "related": ["burnout-khong-phai-do-lam-nhieu", "he-than-kinh-dang-bao-ve-ban", "cam-xuc-bi-kim-nen-di-dau"],
    "sections": []
  },
  {
    "slug": "hanh-phuc-that-su-den-tu-dau",
    "tag": "Tự nhận thức",
    "tagColor": "#D4A017",
    "title": "Hạnh phúc đến từ đâu? Điều nghiên cứu mới nhất nói với người hay chờ đợi",
    "excerpt": "Hạnh phúc đến từ đâu: tiền, thành công hay người bên cạnh? Xem nghiên cứu Harvard hơn 80 năm, báo cáo 2025 và 2026, cùng bảy việc nhỏ đáng thử.",
    "readTime": "9 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Hạnh phúc đến từ đâu? Nghiên cứu Harvard nói gì",
    "seoDescription": "Hạnh phúc đến từ đâu: tiền, thành công hay người bên cạnh? Xem nghiên cứu Harvard hơn 80 năm, báo cáo 2025 và 2026, cùng bảy việc nhỏ đáng thử.",
    "datePublished": "2026-08-02",
    "dateModified": "2026-12-28",
    "related": ["tu-trong-va-tu-ai-nguoi-viet-hay-nham", "dopamine-va-nhung-nguoi-gay-nghien", "gan-bo-ne-tranh-khi-gan-gui-cam-thay-nguy-hiem"],
    "sections": []
  },
  {
    "slug": "thiet-lap-muc-tieu-bang-khoa-hoc-nao",
    "tag": "Hành vi",
    "tagColor": "#E8925A",
    "title": "Thiết lập mục tiêu: vì sao quyết tâm nhiều mà vẫn bỏ dở",
    "excerpt": "Vì sao quyết tâm cao mà mục tiêu vẫn dở dang? Cách viết mục tiêu, lập kế hoạch nếu-thì, WOOP và theo dõi, kèm câu mẫu và bảy ngày thực hành.",
    "readTime": "10 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Cách đặt mục tiêu không bỏ dở: kế hoạch nếu-thì, WOOP",
    "seoDescription": "Vì sao quyết tâm cao mà mục tiêu vẫn dở dang? Cách viết mục tiêu, lập kế hoạch nếu-thì, WOOP và theo dõi, kèm câu mẫu và bảy ngày thực hành.",
    "datePublished": "2026-08-14",
    "dateModified": "2026-12-28",
    "related": ["vong-lap-thoi-quen", "y-chi-khong-du-thay-doi-hanh-vi", "khi-cau-toan-tro-thanh-cai-bay"],
    "sections": []
  },
  {
    "slug": "tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu",
    "tag": "Tư duy phản biện",
    "tagColor": "#5B4FD4",
    "title": "Tư duy phản biện là gì? Nghĩ kỹ mà không nghi ngờ mọi thứ",
    "excerpt": "Tư duy phản biện là đi tới kết luận bằng lý do và sẵn lòng xem lại. Xem ví dụ đời thường, năm câu hỏi, cách kiểm tin trên mạng và dùng AI mà vẫn tự nghĩ.",
    "readTime": "9 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Tư duy phản biện là gì? Ví dụ và cách rèn luyện",
    "seoDescription": "Tư duy phản biện là đi tới kết luận bằng lý do và sẵn lòng xem lại. Xem ví dụ đời thường, năm câu hỏi, cách kiểm tin trên mạng và dùng AI mà vẫn tự nghĩ.",
    "datePublished": "2026-12-08",
    "dateModified": "2026-12-28",
    "related": ["khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu", "tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau", "biet-minh-va-hieu-minh"],
    "sections": []
  },
  {
    "slug": "khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu",
    "tag": "Tư duy phản biện",
    "tagColor": "#5B4FD4",
    "title": "Thiên kiến xác nhận: khi lý lẽ đi bảo vệ điều mình đã tin",
    "excerpt": "Thiên kiến xác nhận khiến ta tìm lý do cho điều đã tin. Xem ví dụ đời thường, vì sao người thông minh cũng có điểm mù và năm cách nhìn lại mình.",
    "readTime": "10 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Thiên kiến xác nhận là gì? Ví dụ và cách thấy điểm mù",
    "seoDescription": "Thiên kiến xác nhận khiến ta tìm lý do cho điều đã tin. Xem ví dụ đời thường, vì sao người thông minh cũng có điểm mù và năm cách nhìn lại mình.",
    "datePublished": "2026-12-08",
    "dateModified": "2026-12-28",
    "related": ["tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu", "tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau", "bong-toi-noi-tam-dang-dieu-khien-ban"],
    "sections": []
  },
  {
    "slug": "tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau",
    "tag": "Tư duy phản biện",
    "tagColor": "#5B4FD4",
    "title": "Quan sát và diễn giải: kiểm tra câu chuyện trong đầu mình",
    "excerpt": "Sếp nhíu mày, mình thức cả đêm. Cách tách quan sát khỏi diễn giải, vì sao ta hay suy diễn, câu hỏi để kiểm lại và bảy ngày tập nhìn cho rõ.",
    "readTime": "9 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Quan sát và diễn giải: cách dừng suy diễn, suy nghĩ quá",
    "seoDescription": "Sếp nhíu mày, mình thức cả đêm. Cách tách quan sát khỏi diễn giải, vì sao ta hay suy diễn, câu hỏi để kiểm lại và bảy ngày tập nhìn cho rõ.",
    "datePublished": "2026-12-08",
    "dateModified": "2026-12-28",
    "related": ["khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu", "tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu", "khi-ban-thay-minh-trong-nhieu-mo-thuc"],
    "sections": []
  }
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug);
}

export function getAllArticleSlugs(): string[] {
  return articles.map(a => a.slug);
}

export function getRelatedArticles(currentSlug: string, tag: string, limit = 3): Article[] {
  const current = articles.find(a => a.slug === currentSlug);
  const chosen = (current?.related ?? [])
    .map(slug => articles.find(a => a.slug === slug))
    .filter((a): a is Article => a !== undefined && a.slug !== currentSlug);
  const sameTag = articles.filter(
    a => a.slug !== currentSlug && a.tag === tag && !chosen.includes(a)
  );
  return [...chosen, ...sameTag].slice(0, limit);
}

