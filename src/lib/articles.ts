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
    "title": "Mô thức Cho Đi (Enneagram Type 2): khi cho đi là cách để thấy mình có giá trị",
    "excerpt": "Mô thức Cho Đi không chỉ là 'người hay giúp đỡ'. Xem cách mô tả này, dấu hiệu và vài câu hỏi tự quan sát, kèm giới hạn của hệ thống Enneagram.",
    "readTime": "9 phút",
    "publishDate": "Tháng 3, 2026",
    "seoTitle": "Enneagram Type 2 (mô thức Cho Đi): đặc điểm và cách tự quan sát",
    "seoDescription": "Enneagram Type 2 hay mô thức Cho Đi: hay giúp đỡ, khó nói không. Xem mô tả, câu hỏi tự quan sát và giới hạn khoa học của Enneagram.",
    "datePublished": "2026-03-20",
    "dateModified": "2026-12-08",
    "faq": [
      {
        "q": "Mô thức Cho Đi (Type 2) là gì?",
        "a": "Trong mô tả Enneagram, đó là xu hướng chú ý nhu cầu người khác, hay giúp đỡ và tìm giá trị của mình qua việc được cần đến. Đây là mô tả gợi ý, chưa phải phân loại đã được kiểm chứng."
      },
      {
        "q": "Hay giúp người khác có phải là Type 2 không?",
        "a": "Không. Rất nhiều người hay giúp đỡ vì nhiều lý do khác nhau. Hãy hỏi điều gì xảy ra trong bạn khi bạn không được cần đến hay không thể giúp."
      },
      {
        "q": "Làm gì nếu khó nói không?",
        "a": "Thử từ chối một việc nhỏ, ghi lại điều thật sự xảy ra, và so với điều bạn đã dự đoán. Nếu việc này gây đau nhiều, hãy nói chuyện với chuyên gia."
      }
    ],
    "sections": [
      {
        "type": "paragraph",
        "content": "Bạn thường là người đầu tiên hỏi 'mình giúp gì được không?'. Bạn nhớ sinh nhật mọi người. Bạn nghe người khác kể hàng giờ. Nhưng có đêm nào đó, khi không ai hỏi thăm bạn dù bạn vừa có một ngày tệ, bạn thấy một khoảng trống mà không gọi tên được."
      },
      {
        "type": "paragraph",
        "content": "Ý chính: trong Enneagram, mô thức Cho Đi (Type 2) mô tả những người chú ý nhiều đến nhu cầu người khác và tìm giá trị của mình qua việc được cần đến. Đây là mô tả để bạn tự đối chiếu, không phải kết luận về con người bạn."
      },
      {
        "type": "heading",
        "content": "Mô tả theo truyền thống Enneagram"
      },
      {
        "type": "paragraph",
        "content": "Theo mô tả này, người ở mô thức Cho Đi đọc được 'không khí phòng' rất nhanh, biết ai cần gì trước khi họ nói. Đó có thể là điểm mạnh thật. Cái giá có thể là:"
      },
      {
        "type": "list",
        "items": [
          "Khó nói 'không', vì từ chối việc có thể bị hiểu là từ chối mối quan hệ.",
          "Khó nhận giúp đỡ, nhận mà không cho lại thấy mất cân bằng.",
          "Cho đến khi cạn, rồi thấy bị lợi dụng dù người kia không biết bạn đang mệt.",
          "Ít quen với câu 'mình muốn gì?'."
        ]
      },
      {
        "type": "paragraph",
        "content": "Bạn có thể thấy mình trong vài điều trên mà không phải mô thức này. Nhiều người có xu hướng 'cho đi để thấy mình có chỗ đứng', dù họ ở mô thức nào."
      },
      {
        "type": "heading",
        "content": "Vài câu hỏi tự quan sát"
      },
      {
        "type": "list",
        "items": [
          "Khi không giúp được ai, mình cảm thấy gì?",
          "Khi từ chối, mình dự đoán điều gì sẽ xảy ra? Điều đó có thật không?",
          "Hôm nay mình cần gì, và mình đã nói với ai chưa?"
        ]
      },
      {
        "type": "paragraph",
        "content": "Một cách thử nhẹ: từ chối một yêu cầu nhỏ, ghi lại phản ứng thật của người kia, rồi so với điều bạn đã lo. Kết quả đó cho bạn dữ kiện, không cần dựa vào mô tả nào."
      },
      {
        "type": "heading",
        "content": "Giới hạn cần biết"
      },
      {
        "type": "paragraph",
        "content": "Enneagram là hệ thống có bằng chứng còn lẫn lộn. Tổng quan hệ thống năm 2021 gồm 104 mẫu cho thấy phân tích nhân tố thường tìm ra ít hơn chín nhân tố (Hook và cộng sự, 2021). Mô tả ở trên là một lăng kính để đối chiếu, không phải phép đo. Phần 'học từ thời thơ ấu' thường thấy trong các mô tả Enneagram cũng chỉ là giả thuyết, bài này không khẳng định."
      },
      {
        "type": "quote",
        "content": "Giúp đỡ là điều đẹp. Câu hỏi đáng giữ lại là: bạn đang cho đi vì muốn, hay vì sợ?"
      },
      {
        "type": "heading",
        "content": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "Hook, J. N., Hall, T. W., Davis, D. E., Van Tongeren, D. R., & Conner, M. (2021). The Enneagram: A systematic review of the literature and directions for future research. Journal of Clinical Psychology, 77(4), 865-883. Loại: tổng quan hệ thống 104 mẫu."
        ]
      }
    ]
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
    "excerpt": "Bạn yêu nhiều, nhưng tình yêu ấy đi kèm lo lắng liên tục: cần được trấn an, đọc lại từng tin nhắn. Hiểu xu hướng này như một chiều trong cách gắn bó, không phải khuyết điểm.",
    "readTime": "8 phút",
    "publishDate": "Tháng 5, 2026",
    "seoTitle": "Gắn bó lo lắng trong tình yêu: dấu hiệu và cách tự quan sát",
    "seoDescription": "Gắn bó lo lắng là xu hướng sợ bị bỏ rơi, cần trấn an nhiều trong quan hệ. Xem dấu hiệu, giới hạn của khái niệm và cách tự quan sát mà không đổ lỗi.",
    "datePublished": "2026-05-10",
    "dateModified": "2026-12-22",
    "faq": [
      {
        "q": "Gắn bó lo lắng là gì?",
        "a": "Là xu hướng lo bị bỏ rơi hay bị đối phương rút tình cảm, nên cần trấn an nhiều trong quan hệ thân thiết. Trong nghiên cứu, đây là một chiều của gắn bó người lớn (mức lo lắng cao hay thấp), không phải bệnh hay chẩn đoán."
      },
      {
        "q": "Gắn bó lo lắng có phải do tuổi thơ không?",
        "a": "Không thể kết luận như vậy. Trải nghiệm sớm có thể góp phần, nhưng kiểu gắn bó cũng thay đổi theo quan hệ và biến cố về sau. Một nghiên cứu theo dõi 20 năm cho thấy 72% giữ nguyên nhóm, nghĩa là 28% đã đổi."
      },
      {
        "q": "Người gắn bó lo lắng có thay đổi được không?",
        "a": "Nhiều người thấy mình đổi theo những quan hệ an toàn, nhưng mức độ và tốc độ khác nhau. Nếu lo âu ảnh hưởng ngủ, ăn, công việc, hãy gặp chuyên gia sức khỏe tâm thần."
      }
    ],
    "sections": [
      {
        "type": "paragraph",
        "content": "Bạn gửi tin nhắn. Đợi. Đọc lại xem có gì sai không. Đợi thêm. Bắt đầu nghĩ họ có giận không, mình có làm gì sai không. Rồi họ trả lời, mọi thứ lại ổn. Cho đến lần sau."
      },
      {
        "type": "paragraph",
        "content": "Ý chính: gắn bó lo lắng (có nơi gọi là gắn bó lo âu) là xu hướng sợ bị bỏ rơi và cần được trấn an nhiều trong quan hệ thân thiết. Nó là một chiều để mô tả cách bạn gắn bó, không phải khuyết điểm tính cách hay một chẩn đoán."
      },
      {
        "type": "heading",
        "content": "Gắn bó lo lắng là gì?"
      },
      {
        "type": "paragraph",
        "content": "Khi các nhà nghiên cứu phân tích hàng trăm câu hỏi về cách người lớn yêu, họ tìm ra hai chiều độc lập: lo lắng và né tránh (Brennan, Clark và Shaver, 1998). Chiều lo lắng nói về mức độ bạn lo bị bỏ rơi hay bị yêu ít đi. Mỗi người nằm ở một điểm trên chiều đó, không phải ai cũng nằm ở hai đầu."
      },
      {
        "type": "heading",
        "content": "Dấu hiệu thường gặp"
      },
      {
        "type": "list",
        "items": [
          "Cần được trấn an nhiều: hỏi 'anh/em còn yêu không' dù không có lý do cụ thể.",
          "Phân tích kỹ tin nhắn, giọng điệu, tìm ý nghĩa ẩn trong chuyện bình thường.",
          "Phản ứng mạnh khi đối phương cần không gian, dễ hiểu đó là dấu hiệu sắp mất.",
          "Dễ đồng ý dù không muốn, tránh xung đột vì sợ ảnh hưởng quan hệ.",
          "Cảm xúc lên nhanh: từ 'chưa trả lời' đến 'không còn yêu mình' trong vài giờ."
        ]
      },
      {
        "type": "paragraph",
        "content": "Những dấu hiệu này cũng có thể xuất hiện khi bạn đang mệt, đang áp lực hoặc trong một mối quan hệ thực sự không ổn định. Vì vậy chúng không đủ để gán nhãn cho bạn."
      },
      {
        "type": "heading",
        "content": "Còn nguồn gốc thì sao?"
      },
      {
        "type": "paragraph",
        "content": "Lý thuyết gắn bó cho rằng trải nghiệm sớm với người chăm sóc góp phần định hình cách ta gắn bó. Nhưng bằng chứng cho thấy câu chuyện không dừng ở đó. Trong nghiên cứu theo dõi 20 năm của Waters và cộng sự (2000), 72% người giữ nguyên nhóm an toàn hay không an toàn từ lúc một tuổi đến khi trưởng thành, và những người gặp biến cố tiêu cực trong đời đổi nhóm nhiều hơn (44% so với 22%). Mẫu chỉ 50 người nên chưa thể suy rộng, nhưng nó cho thấy kiểu gắn bó không bị 'đóng đinh'."
      },
      {
        "type": "paragraph",
        "content": "Vì vậy bài này không nói bạn lo lắng 'vì cha mẹ đã thế này thế kia'. Bạn không cần tìm người để quy lỗi."
      },
      {
        "type": "heading",
        "content": "Thử gì khi lo lắng dâng lên"
      },
      {
        "type": "list",
        "items": [
          "Gọi tên: 'Mình đang lo bị bỏ rơi' thay vì 'họ đang xa mình'.",
          "Tách việc thật khỏi cảm giác: điều gì đã xảy ra, và điều gì mình đang đoán?",
          "Có vài nguồn ổn định ngoài một mối quan hệ: bạn bè, việc mình thích, giấc ngủ.",
          "Nói thẳng nhu cầu một lần, bằng câu cụ thể: 'Mình cần biết hôm nay bạn có rảnh nói chuyện không', thay vì thử lòng."
        ]
      },
      {
        "type": "paragraph",
        "content": "Lần tới khi đang đợi tin, thử viết hai dòng. Điều mình biết: mình nhắn lúc 8 giờ, giờ là 10 giờ, chưa có trả lời. Điều mình đang đoán: chắc họ giận mình. Rồi thêm một cách giải thích khác cũng có thể đúng. Một tin nhắn chậm không đủ để nói về kiểu gắn bó của ai.",
        "link": {
          "href": "/kien-thuc/bai-viet/tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau",
          "label": "Thử tách điều đã xảy ra khỏi ý nghĩa mình gán cho nó"
        }
      },
      {
        "type": "paragraph",
        "content": "Nếu lo lắng kéo dài, ảnh hưởng ngủ, ăn, công việc, hoặc đi kèm hoảng sợ, hãy gặp chuyên gia sức khỏe tâm thần. Bài này không thay cho đánh giá chuyên môn."
      },
      {
        "type": "quote",
        "content": "Lo lắng trong quan hệ cho biết bạn đang cần điều gì đó. Nó chưa nói bạn là ai."
      },
      {
        "type": "paragraph",
        "content": "Muốn tập thêm? Lăng kính tư duy có 8 tình huống đời thường để bạn luyện phân biệt điều mình thấy và điều mình đoán, mỗi tình huống hai bước, không chấm điểm.",
        "link": {
          "href": "/kham-pha/lang-kinh-tu-duy",
          "label": "Thử qua 8 tình huống"
        }
      },
      {
        "type": "heading",
        "content": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "Brennan, K. A., Clark, C. L., & Shaver, P. R. (1998). Self-report measurement of adult romantic attachment: An integrative overview. Trong Simpson & Rholes (Eds.), Attachment theory and close relationships (tr. 46-76). Guilford Press. Loại: phân tích nhân tố 323 mục câu hỏi, cho ra hai chiều độc lập là lo lắng và né tránh.",
          "Waters, E., Merrick, S., Treboux, D., Crowell, J., & Albersheim, L. (2000). Attachment security in infancy and early adulthood: A twenty-year longitudinal study. Child Development, 71(3), 684-689. Loại: theo dõi dọc 20 năm, 50 người."
        ]
      }
    ],
    "related": [
      "4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he",
      "tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau"
    ]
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
    "title": "Mô thức Độc Đáo hay mô thức Cho Đi (Type 4 hay Type 2)? Cách phân biệt",
    "excerpt": "Cả hai đều nhạy cảm, quan tâm cảm xúc và sợ bị từ chối. Cách phân biệt nằm ở điều bạn nghĩ đến khi một mình và điều bạn muốn khi buồn. Kèm giới hạn của hệ thống Enneagram.",
    "readTime": "7 phút",
    "publishDate": "Tháng 6, 2026",
    "seoTitle": "Type 4 hay Type 2? Phân biệt mô thức Độc Đáo và Cho Đi",
    "seoDescription": "Type 4 và Type 2 Enneagram (mô thức Độc Đáo và Cho Đi) dễ bị nhầm. Xem các câu hỏi phân biệt, nhưng nhớ đây chỉ là bản đồ gợi ý, chưa phải khoa học đã kiểm chứng.",
    "datePublished": "2026-06-12",
    "dateModified": "2026-12-08",
    "faq": [
      {
        "q": "Type 4 và Type 2 khác nhau thế nào?",
        "a": "Theo mô tả Enneagram, Type 4 (mô thức Độc Đáo) hướng vào cảm xúc và danh tính của mình, còn Type 2 (mô thức Cho Đi) hướng vào nhu cầu người khác. Đây là mô tả gợi ý, không phải kết quả đo được."
      },
      {
        "q": "Tôi thấy mình ở cả hai thì sao?",
        "a": "Rất phổ biến. Hệ thống 9 mô thức chưa được kiểm chứng đầy đủ, và một người có thể nhận ra mình ở nhiều mô tả. Hãy dùng chúng làm câu hỏi, không làm nhãn."
      },
      {
        "q": "Enneagram có đáng tin không?",
        "a": "Một tổng quan hệ thống năm 2021 gồm 104 mẫu cho thấy bằng chứng về độ tin cậy và giá trị còn lẫn lộn. Vì vậy AIMIND dùng nó như bản đồ gợi ý, không như phân loại khoa học."
      }
    ],
    "sections": [
      {
        "type": "paragraph",
        "content": "Bạn đọc về mô thức Độc Đáo (Type 4) và thấy đúng. Đọc về mô thức Cho Đi (Type 2) cũng thấy đúng. Cả hai đều nhạy cảm, quan tâm cảm xúc, sợ bị từ chối."
      },
      {
        "type": "paragraph",
        "content": "Ý chính: theo mô tả Enneagram, mô thức Độc Đáo hướng vào trong, quan tâm cảm xúc và danh tính của mình, còn mô thức Cho Đi hướng ra ngoài, quan tâm nhu cầu người khác. Hai mô tả này chỉ là gợi ý để bạn tự quan sát, không phải kết quả đo."
      },
      {
        "type": "heading",
        "content": "Mô thức Độc Đáo (Type 4)"
      },
      {
        "type": "paragraph",
        "content": "Mô tả quen thuộc: hay cảm thấy mình khác biệt hoặc thiếu một điều gì đó, muốn được hiểu vì chính sự độc đáo của mình, sống sâu trong cảm xúc. Nỗi sợ thường được nhắc là 'mình bình thường, không có gì đặc biệt'."
      },
      {
        "type": "heading",
        "content": "Mô thức Cho Đi (Type 2)"
      },
      {
        "type": "paragraph",
        "content": "Mô tả quen thuộc: nhạy với nhu cầu người khác, hay giúp đỡ, tìm giá trị của mình qua việc được cần đến. Nỗi sợ thường được nhắc là 'nếu mình không hữu ích thì không ai cần mình'."
      },
      {
        "type": "heading",
        "content": "Bốn câu hỏi giúp phân biệt"
      },
      {
        "type": "list",
        "items": [
          "Khi một mình, bạn thường nghĩ về điều gì? Về cảm xúc, ý nghĩa, danh tính của mình (gần mô thức Độc Đáo), hay về người khác, họ có ổn không, mình đã làm đủ chưa (gần mô thức Cho Đi)?",
          "Khi buồn, bạn muốn gì? Được thấy và hiểu nỗi đau của mình, hay giúp ai đó để thấy mình có giá trị?",
          "Điều gì gây xấu hổ nhất? Bị xem là nhạt nhẽo, bình thường, hay bị xem là ích kỷ, không quan tâm?",
          "Với người lạ, bạn tự nhiên làm gì? Quan sát và tự hỏi mình có hợp với họ không, hay tìm cách kết nối và giúp?"
        ]
      },
      {
        "type": "paragraph",
        "content": "Nếu câu trả lời trộn lẫn, đừng cố chọn. Hãy viết ra một tình huống thật gần đây, điều bạn nghĩ và điều bạn làm, rồi xem mô tả nào giúp bạn nhận ra điều gì mới."
      },
      {
        "type": "heading",
        "content": "Giới hạn cần biết"
      },
      {
        "type": "paragraph",
        "content": "Bằng chứng cho Enneagram còn lẫn lộn. Tổng quan hệ thống năm 2021 gồm 104 mẫu cho thấy phân tích nhân tố thường tìm ra ít hơn chín nhân tố, và chưa có nghiên cứu nào dùng phân cụm để tìm ra chín kiểu (Hook và cộng sự, 2021). Vì vậy không có 'câu trả lời đúng' về việc bạn là type nào. Mục đích của bài là giúp bạn đặt câu hỏi về mình, không phải gắn nhãn."
      },
      {
        "type": "quote",
        "content": "Điều đáng chú ý nhất là bạn thật sự làm gì khi căng thẳng, chứ không phải tên của mô thức."
      },
      {
        "type": "heading",
        "content": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "Hook, J. N., Hall, T. W., Davis, D. E., Van Tongeren, D. R., & Conner, M. (2021). The Enneagram: A systematic review of the literature and directions for future research. Journal of Clinical Psychology, 77(4), 865-883. Loại: tổng quan hệ thống 104 mẫu.",
          "Lưu ý: các câu hỏi phân biệt ở trên là mô tả theo truyền thống Enneagram, chưa được kiểm chứng độc lập."
        ]
      }
    ],
    "related": [
      "mo-thuc-noi-tam-co-ban"
    ]
  },
  {
    "slug": "huong-noi-hay-ne-tranh-su-khac-biet",
    "tag": "Phân biệt mô thức",
    "tagColor": "#9B7FD4",
    "title": "Hướng nội hay né tránh? Cách phân biệt hai điều dễ nhầm",
    "excerpt": "Thích ở một mình, ngại đám đông, cần thời gian nạp năng lượng: đây là hướng nội hay né tránh? Một câu hỏi tự kiểm tra, và khi nào nên nói chuyện với chuyên gia.",
    "readTime": "6 phút",
    "publishDate": "Tháng 6, 2026",
    "seoTitle": "Hướng nội hay né tránh xã hội? Cách phân biệt",
    "seoDescription": "Hướng nội là cách nạp năng lượng, còn né tránh xã hội thường đến từ nỗi sợ bị đánh giá. Xem cách phân biệt, câu hỏi tự kiểm tra và khi nào nên gặp chuyên gia.",
    "datePublished": "2026-06-14",
    "dateModified": "2026-12-08",
    "faq": [
      {
        "q": "Hướng nội và né tránh xã hội khác nhau thế nào?",
        "a": "Hướng nội mô tả cách bạn nạp năng lượng, thường là từ thời gian một mình. Né tránh xã hội thường liên quan đến nỗi sợ bị đánh giá hay bị từ chối khiến bạn tránh tiếp xúc dù có muốn kết nối."
      },
      {
        "q": "Tôi vừa hướng nội vừa lo lắng xã hội có được không?",
        "a": "Có. Hai điều này không loại trừ nhau. Một người hướng nội vẫn có thể lo lắng xã hội, và người hướng ngoại cũng vậy."
      },
      {
        "q": "Khi nào nên gặp chuyên gia?",
        "a": "Khi nỗi sợ tình huống xã hội kéo dài, khiến bạn bỏ học, bỏ việc, bỏ các mối quan hệ, hoặc gây đau khổ rõ rệt."
      }
    ],
    "sections": [
      {
        "type": "paragraph",
        "content": "'Mình chỉ là người hướng nội thôi.' Câu này đôi khi đúng. Đôi khi nó là cách tránh phải hỏi tiếp: mình có đang sợ điều gì không?"
      },
      {
        "type": "paragraph",
        "content": "Ý chính: hướng nội mô tả cách bạn nạp năng lượng, còn né tránh xã hội thường liên quan đến nỗi sợ bị đánh giá hoặc bị từ chối. Từ bên ngoài hai điều này có thể trông giống nhau, nhưng bên trong khác nhau."
      },
      {
        "type": "heading",
        "content": "Hướng nội là gì?"
      },
      {
        "type": "paragraph",
        "content": "Từ Carl Jung đến tâm lý học hiện đại, hướng nội thường được mô tả là xu hướng nạp năng lượng từ thế giới bên trong và thấy tương tác xã hội tiêu hao hơn. Người hướng nội vẫn có thể thích trò chuyện sâu, vẫn tận hưởng buổi gặp gỡ, nhưng cần thời gian một mình để phục hồi."
      },
      {
        "type": "heading",
        "content": "Né tránh xã hội là gì?"
      },
      {
        "type": "paragraph",
        "content": "Khi nỗi sợ bị đánh giá, bị từ chối hoặc xấu hổ khiến bạn tránh các tình huống xã hội, người ta gọi đó là né tránh. Điều quan trọng không phải ở việc bạn ít đi ra ngoài, mà ở lý do: bạn ở nhà vì thích, hay vì ra ngoài thấy đáng sợ?"
      },
      {
        "type": "list",
        "items": [
          "Hướng nội: ở một mình xong thấy được nạp lại, muốn gặp người trở lại.",
          "Né tránh: ở một mình để tránh rủi ro, sau đó vừa nhẹ nhõm vừa tiếc nuối hoặc cô đơn.",
          "Né tránh: hay hình dung trước tình huống xã hội và lo lắng về nó.",
          "Né tránh: cuộc sống thu hẹp dần theo thời gian."
        ]
      },
      {
        "type": "heading",
        "content": "Một câu hỏi tự kiểm tra"
      },
      {
        "type": "paragraph",
        "content": "Hãy tưởng tượng bạn chắc chắn không ai phán xét và không có hậu quả xấu. Bạn có muốn kết nối với người khác nhiều hơn không? Nếu có, có thể nỗi sợ đang chặn nhu cầu đó. Nếu không, có thể bạn đơn giản cần ít kết nối hơn, và điều đó không cần 'chữa'."
      },
      {
        "type": "paragraph",
        "content": "Đây chỉ là câu hỏi gợi ý, không phải phép thử. Hai trạng thái có thể cùng tồn tại, và chỉ có chuyên gia mới đánh giá được lo âu xã hội."
      },
      {
        "type": "heading",
        "content": "Vì sao nên phân biệt"
      },
      {
        "type": "paragraph",
        "content": "Người hướng nội cần thiết kế cuộc sống hợp với mình: ít tương tác hơn nhưng sâu hơn. Người né tránh có thể cần làm việc với nỗi sợ, dần dần và không ép buộc. Gọi nhầm có thể khiến bạn tự thu mình thêm, hoặc ép mình quá mức."
      },
      {
        "type": "paragraph",
        "content": "Nếu nỗi sợ khiến bạn bỏ học, bỏ việc, bỏ các mối quan hệ hoặc gây đau rõ rệt, hãy nói chuyện với chuyên gia sức khỏe tâm thần."
      },
      {
        "type": "quote",
        "content": "Ở nhà vì ở nhà tốt khác với ở nhà vì ra ngoài đáng sợ. Chỉ bạn mới biết mình đang ở trường hợp nào."
      },
      {
        "type": "heading",
        "content": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "Jung, C. G. (1921). Psychologische Typen (Psychological Types). Loại: lý thuyết.",
          "Lưu ý: bài này không dùng tiêu chí chẩn đoán và không thay cho đánh giá của chuyên gia sức khỏe tâm thần."
        ]
      }
    ]
  },
  {
    "slug": "khi-ban-thay-minh-trong-nhieu-mo-thuc",
    "tag": "Phân biệt mô thức",
    "tagColor": "#9B7FD4",
    "title": "Khi bạn thấy mình trong nhiều mô thức: điều gì đang xảy ra?",
    "excerpt": "Đọc 9 mô thức và thấy mình trong 3 đến 4 cái? Có nhiều lý do, trong đó có hiệu ứng Forer và giới hạn của hệ thống Enneagram. Cách dùng mô tả mà không bị nhãn dán giữ chặt.",
    "readTime": "7 phút",
    "publishDate": "Tháng 6, 2026",
    "seoTitle": "Thấy mình trong nhiều mô thức Enneagram: vì sao?",
    "seoDescription": "Đọc Enneagram thấy mình giống nhiều type là chuyện phổ biến. Xem các lý do, giới hạn của hệ thống 9 mô thức và cách dùng mô tả để tự quan sát.",
    "datePublished": "2026-06-18",
    "dateModified": "2026-12-08",
    "faq": [
      {
        "q": "Vì sao tôi thấy mình trong nhiều mô thức?",
        "a": "Có nhiều lý do: mô tả thường khái quát nên dễ thấy đúng (hiệu ứng Forer), con người thay đổi theo hoàn cảnh, và hệ thống 9 mô thức chưa được kiểm chứng đầy đủ nên ranh giới giữa các mô thức không rõ."
      },
      {
        "q": "Cánh và mũi tên stress trong Enneagram có đúng không?",
        "a": "Đây là phần của truyền thống Enneagram. Tổng quan hệ thống năm 2021 cho biết có rất ít nghiên cứu ủng hộ các yếu tố phụ như cánh và chuyển động giữa các type."
      },
      {
        "q": "Vậy nên làm gì với việc thấy mình ở nhiều nơi?",
        "a": "Đừng cố chọn một nhãn. Hãy chọn một tình huống cụ thể, ghi điều bạn nghĩ và làm, rồi xem mô tả nào giúp bạn nhận ra điều mới."
      }
    ],
    "sections": [
      {
        "type": "paragraph",
        "content": "Bạn đọc mô thức Hoàn Hảo (Type 1) thấy đúng. Đọc mô thức Độc Đáo (Type 4) cũng đúng. Mô thức Phiêu Lưu (Type 7) cũng giống mình. Vậy mình là gì?"
      },
      {
        "type": "paragraph",
        "content": "Ý chính: thấy mình trong nhiều mô thức là chuyện rất phổ biến, và không có nghĩa bạn làm test sai. Một phần do mô tả thường khái quát, một phần do hệ thống 9 mô thức chưa được kiểm chứng chặt, nên ranh giới giữa các mô thức không rõ."
      },
      {
        "type": "heading",
        "content": "Ba lý do có thể"
      },
      {
        "type": "list",
        "items": [
          "Hiệu ứng Forer: người ta dễ thấy những mô tả chung chung là rất đúng với riêng mình. Trong thí nghiệm kinh điển của Forer (1949), sinh viên chấm một bản mô tả tính cách giống nhau cho cả lớp là khá chính xác với họ.",
          "Con người thay đổi theo hoàn cảnh: bạn có thể ở một kiểu phản ứng khi ở nhà, kiểu khác ở công ty, kiểu khác khi căng thẳng.",
          "Giới hạn của hệ thống: tổng quan năm 2021 gồm 104 mẫu cho thấy phân tích nhân tố thường tìm ra ít hơn chín nhân tố, và có rất ít nghiên cứu ủng hộ các yếu tố phụ như cánh hay chuyển động giữa các type (Hook và cộng sự, 2021)."
        ]
      },
      {
        "type": "paragraph",
        "content": "Nói cách khác, 'cánh' và 'mũi tên stress' trong Enneagram là một phần của truyền thống, không phải điều khoa học đã xác nhận. Bạn có thể dùng chúng làm gợi ý, nhưng không nên coi là sự thật."
      },
      {
        "type": "heading",
        "content": "Thay vì tìm nhãn, hãy thử"
      },
      {
        "type": "list",
        "items": [
          "Chọn một tình huống căng thẳng gần đây.",
          "Ghi nỗi sợ đầu tiên xuất hiện, điều bạn muốn, và điều bạn đã làm.",
          "Đọc các mô tả và xem câu nào thật sự giúp bạn nhận ra điều gì mới. Câu nào chỉ làm bạn gật đầu vì nghe đúng thì để sang bên."
        ]
      },
      {
        "type": "paragraph",
        "content": "Một người hiểu rõ một vài kiểu phản ứng của mình và thử làm khác đi có giá trị hơn một người nhớ tên đủ chín mô thức mà không đổi gì."
      },
      {
        "type": "quote",
        "content": "Mô tả mô thức là câu hỏi để bạn tự quan sát, chưa phải câu trả lời về con người bạn."
      },
      {
        "type": "heading",
        "content": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "Hook, J. N., Hall, T. W., Davis, D. E., Van Tongeren, D. R., & Conner, M. (2021). The Enneagram: A systematic review of the literature and directions for future research. Journal of Clinical Psychology, 77(4), 865-883. Loại: tổng quan hệ thống 104 mẫu.",
          "Forer, B. R. (1949). The fallacy of personal validation. Journal of Abnormal and Social Psychology, 44, 118-123. Loại: thí nghiệm lớp học."
        ]
      }
    ],
    "related": [
      "mo-thuc-noi-tam-co-ban"
    ]
  }

,
  // ─── 7 BÀI MỚI — VIRAL INSIGHTS TOÀN CẦU ────────────────────────────────
  {
    "slug": "biet-type-van-khong-thay-doi-duoc",
    "tag": "Mô thức",
    "tagColor": "#7C6FF7",
    "title": "Biết mô thức của mình rồi, vì sao vẫn chưa thay đổi?",
    "excerpt": "Làm test, đọc mô tả thấy đúng quá, nhưng vài tuần sau vẫn phản ứng như cũ. Vì sao hiểu chưa đủ để đổi, và nên dùng kết quả test thế nào cho có ích.",
    "readTime": "7 phút",
    "publishDate": "Tháng 7, 2026",
    "seoTitle": "Biết mô thức của mình rồi, sao vẫn chưa đổi?",
    "seoDescription": "Làm test, đọc mô tả thấy đúng nhưng cách phản ứng vẫn như cũ? Xem khoảng cách giữa hiểu và hành động, hiệu ứng Barnum và cách dùng kết quả test.",
    "datePublished": "2026-07-05",
    "dateModified": "2026-12-08",
    "faq": [
      {
        "q": "Biết mô thức của mình rồi sao vẫn không đổi?",
        "a": "Hiểu một điều về bản thân chưa chắc đủ để đổi hành động. Một phân tích gộp năm 2006 cho thấy thay đổi ý định ở mức vừa đến lớn chỉ dẫn đến thay đổi hành vi ở mức nhỏ đến vừa."
      },
      {
        "q": "Vì sao mô tả tính cách nào cũng thấy 'đúng quá'?",
        "a": "Có hiệu ứng Forer hay Barnum: người ta dễ thấy những mô tả chung chung là đúng với riêng mình. Vì vậy hãy đối chiếu mô tả với tình huống cụ thể, đừng chỉ dựa vào cảm giác 'đúng quá'."
      },
      {
        "q": "Test có vô ích không?",
        "a": "Không nhất thiết. Test hữu ích khi xem như câu hỏi gợi ý để quan sát bản thân và thử hành động nhỏ, không phải câu trả lời cuối cùng."
      },
      {
        "q": "Nên làm gì sau khi biết kết quả?",
        "a": "Chọn một tình huống cụ thể, ghi lại điều bạn thường làm, thử một thay đổi nhỏ và xem điều thực sự xảy ra."
      }
    ],
    "sections": [
      {
        "type": "paragraph",
        "content": "Bạn làm bài test. Đọc mô tả, gật đầu liên tục: đúng quá, đây là mình. Chia sẻ cho bạn bè. Thấy được nhìn thấy lần đầu sau nhiều năm. Ba tuần sau, bạn lại phản ứng đúng như cũ, và tự hỏi: biết để làm gì?"
      },
      {
        "type": "paragraph",
        "content": "Ý chính: hiểu mô thức của mình là một bước hữu ích, nhưng chỉ hiểu thì thường chưa đủ để đổi cách phản ứng. Giá trị của kết quả test nằm ở việc nó giúp bạn đặt câu hỏi và thử hành động nhỏ, không nằm ở cảm giác 'đúng quá'."
      },
      {
        "type": "heading",
        "content": "Vì sao hiểu chưa chắc đổi?"
      },
      {
        "type": "paragraph",
        "content": "Khoảng cách giữa điều con người dự định và điều họ làm được nghiên cứu khá nhiều. Một phân tích gộp của Webb và Sheeran (2006) trên 47 thí nghiệm có phân nhóm ngẫu nhiên cho thấy: khi can thiệp làm ý định thay đổi ở mức vừa đến lớn (d = 0,66), hành vi chỉ thay đổi ở mức nhỏ đến vừa (d = 0,36). Nói cách khác, 'muốn' và 'hiểu' có liên quan đến hành động, nhưng không kéo theo hành động một cách tự động."
      },
      {
        "type": "paragraph",
        "content": "Đó là nghiên cứu về ý định, không phải về việc hiểu mô thức. Nhưng nó cho thấy vì sao một sự nhận ra, dù rất thấm, vẫn có thể cần thêm những bước khác."
      },
      {
        "type": "heading",
        "content": "Khi nào cảm giác 'đúng quá' đáng ngờ?"
      },
      {
        "type": "paragraph",
        "content": "Có một hiện tượng được gọi là hiệu ứng Forer hay Barnum: người ta dễ thấy một mô tả chung chung là rất đúng với riêng mình. Câu như 'bạn có lúc rất tự tin nhưng cũng có lúc nghi ngờ bản thân' hợp với hầu hết mọi người. Vì vậy cảm giác 'đúng quá' không đủ để kết luận mô tả ấy chính xác."
      },
      {
        "type": "paragraph",
        "content": "Cách thử đơn giản: đừng hỏi 'mô tả này có giống mình không', hãy hỏi 'trong tình huống cụ thể tuần trước, mình đã nghĩ gì, làm gì, và mô tả này có dự đoán đúng không?'. Nếu mô tả không giúp bạn nhận ra điều gì mới, hãy cẩn thận."
      },
      {
        "type": "heading",
        "content": "Ba chỗ hiểu có thể bị kẹt"
      },
      {
        "type": "list",
        "items": [
          "Có tên cho vấn đề dễ tạo cảm giác đã xong. Khi nói 'mình né tránh vì mô thức của mình là vậy', ta có thể dừng ở lời giải thích thay vì làm gì đó.",
          "Hiểu trong phòng yên tĩnh khác với hành động lúc cảm xúc mạnh. Giữ bình tĩnh khi người yêu chưa trả lời tin nhắn lúc 11 giờ đêm là một chuyện khác với hiểu về mô thức.",
          "Một nhãn có thể thu nhỏ bạn lại. Nếu bạn bắt đầu giải thích mọi chuyện bằng một mô thức, hãy nhớ nhãn đó chỉ là bản đồ gợi ý."
        ]
      },
      {
        "type": "heading",
        "content": "Vậy dùng kết quả để làm gì?"
      },
      {
        "type": "paragraph",
        "content": "Coi kết quả như một giả thuyết để thử. Nếu mô tả nói bạn hay rút lui khi bị phê bình, hãy theo dõi tuần này: lần nào bạn rút lui, điều gì xảy ra ngay trước đó, bạn đã nghĩ gì, điều gì xảy ra sau đó."
      },
      {
        "type": "list",
        "items": [
          "Gọi tên điều đang xảy ra ngay lúc nó diễn ra: 'Mình đang muốn rút lui', 'Mình đang cần được trấn an'.",
          "Chọn một thay đổi rất nhỏ trong tình huống thật, ví dụ ở lại cuộc trò chuyện thêm hai phút, hoặc nói một câu về nhu cầu của mình.",
          "Ghi lại điều thực sự xảy ra, rồi so với điều bạn dự đoán."
        ]
      },
      {
        "type": "paragraph",
        "content": "Nếu bạn thấy mình kẹt lâu, đau nhiều, hãy cân nhắc nói chuyện với chuyên gia sức khỏe tâm thần. Kết quả test không thay cho đánh giá chuyên môn."
      },
      {
        "type": "quote",
        "content": "Hiểu mô thức của mình là điểm bắt đầu. Điều giúp đổi thường là những lần thử nhỏ trong đời thật."
      },
      {
        "type": "heading",
        "content": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "Webb, T. L., & Sheeran, P. (2006). Does changing behavioral intentions engender behavior change? A meta-analysis of the experimental evidence. Psychological Bulletin, 132(2), 249-268. Loại: phân tích gộp 47 thí nghiệm.",
          "Forer, B. R. (1949). The fallacy of personal validation. Journal of Abnormal and Social Psychology, 44, 118-123. Loại: thí nghiệm lớp học kinh điển."
        ]
      }
    ],
    "related": ["mo-thuc-noi-tam-co-ban", "khi-ban-thay-minh-trong-nhieu-mo-thuc", "y-chi-khong-du-thay-doi-hanh-vi"]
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
    "excerpt": "Không chỉ bị thu hút bởi cùng một kiểu người, đôi khi ta còn góp phần tạo ra kịch bản quen thuộc. Một cách nhìn từ Freud và giới hạn của nó, kèm câu hỏi tự quan sát.",
    "readTime": "9 phút",
    "publishDate": "Tháng 7, 2026",
    "seoTitle": "Quan hệ lặp lại cùng một kịch bản: vì sao?",
    "seoDescription": "Quan hệ lặp lại cùng một kịch bản có thể do cách ta chọn, diễn giải và phản ứng. Xem khái niệm repetition compulsion của Freud, giới hạn và cách tự quan sát.",
    "datePublished": "2026-07-25",
    "dateModified": "2026-12-08",
    "faq": [
      {
        "q": "Repetition compulsion là gì?",
        "a": "Là khái niệm của Freud (1920) về xu hướng lặp lại những trải nghiệm chưa được giải quyết. Đây là khái niệm phân tâm học, còn tranh luận, không phải điều đã được đo trực tiếp."
      },
      {
        "q": "Tôi có đang 'tạo ra' kịch bản đó không?",
        "a": "Có thể một phần, qua cách chọn người, diễn giải hành vi và phản ứng của mình. Nhưng cũng có thể do hoàn cảnh và người kia. Không thể kết luận từ ngoài."
      },
      {
        "q": "Làm sao phá vòng lặp?",
        "a": "Quan sát điều lặp lại trong chính mình, làm chậm quyết định và, nếu cần, nói chuyện với chuyên gia."
      }
    ],
    "sections": [
      {
        "type": "paragraph",
        "content": "Hãy hình dung một người có ba mối quan hệ khác nhau trong ba năm: ba người khác nghề, khác tính. Nhưng kết thúc giống nhau: cảm giác không được lắng nghe, không được trân trọng, cô đơn trong quan hệ. Đó là ví dụ minh họa, không phải một người có thật."
      },
      {
        "type": "paragraph",
        "content": "Ý chính: nhiều người nhận ra cùng một kịch bản lặp lại trong các mối quan hệ. Có thể một phần đến từ cách ta chọn, cách ta diễn giải và cách ta phản ứng, nhưng cũng có thể do hoàn cảnh và người kia. Bài này đưa ra vài cách nhìn để bạn tự đối chiếu."
      },
      {
        "type": "heading",
        "content": "Một cách nhìn từ phân tâm học"
      },
      {
        "type": "paragraph",
        "content": "Sigmund Freud (1920) mô tả 'repetition compulsion': xu hướng lặp lại những trải nghiệm chưa được giải quyết. Một số nhà trị liệu dùng khái niệm này để nói về những người cứ tìm đến cùng một kiểu quan hệ. Nhưng nó là khái niệm lý thuyết, còn tranh luận, và không cho phép nói chắc rằng 'bạn đang cố sửa kịch bản tuổi thơ'."
      },
      {
        "type": "heading",
        "content": "Ba chỗ bạn có thể thử quan sát"
      },
      {
        "type": "list",
        "items": [
          "Cách chọn: ở những ngày đầu bạn chú ý đến điều gì (sự quan tâm dồn dập, sự bí ẩn, sự thành đạt) và bỏ qua điều gì?",
          "Cách diễn giải: khi người kia đến muộn hay trả lời chậm, bạn nghĩ gì đầu tiên? Có giải thích khác không?",
          "Cách phản ứng: khi cảm thấy bất an, bạn làm gì (bám, thử lòng, rút lui)? Người kia thường phản ứng ra sao?"
        ]
      },
      {
        "type": "paragraph",
        "content": "Bạn không cần tìm một nguyên nhân từ quá khứ để làm việc này. Chỉ cần quan sát điều gì lặp lại trong lựa chọn và phản ứng của mình hiện tại."
      },
      {
        "type": "heading",
        "content": "Phá vòng lặp không chỉ là chọn người khác"
      },
      {
        "type": "list",
        "items": [
          "Nhìn vào điều lặp lại trong chính mình, không chỉ trong từng người.",
          "Với sức hút quá mạnh ở giai đoạn đầu, thử làm chậm lại và gặp thêm vài lần trước khi quyết định.",
          "Hỏi một người bạn thân xem họ thấy điều gì lặp lại.",
          "Cân nhắc nói chuyện với chuyên gia sức khỏe tâm thần nếu các mối quan hệ lặp lại khiến bạn đau nhiều hoặc có bạo hành."
        ]
      },
      {
        "type": "quote",
        "content": "Câu hỏi hữu ích không phải 'tại sao họ như vậy?' mà là 'mình đang quen với điều gì ở mối quan hệ này?'"
      },
      {
        "type": "heading",
        "content": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "Freud, S. (1920). Beyond the Pleasure Principle. Loại: văn bản lý thuyết phân tâm học."
        ]
      }
    ]
  },
  {
    "slug": "bong-toi-noi-tam-dang-dieu-khien-ban",
    "tag": "Tự nhận thức",
    "tagColor": "#7BAE7F",
    "title": "Bóng tối nội tâm (Shadow) của Jung: những phần khó nhận là của mình",
    "excerpt": "Carl Jung gọi những phần ta khó nhận là của mình là Shadow. Xem ý tưởng này, bằng chứng thực nghiệm về phóng chiếu và vì sao cần thận trọng khi dùng.",
    "readTime": "8 phút",
    "publishDate": "Tháng 7, 2026",
    "seoTitle": "Bóng tối nội tâm (Shadow) của Jung: hiểu đúng",
    "seoDescription": "Shadow là khái niệm của Carl Jung về những phần ta khó nhận là của mình. Xem ý nghĩa, bằng chứng về phóng chiếu và vì sao cần thận trọng.",
    "datePublished": "2026-07-12",
    "dateModified": "2026-12-08",
    "faq": [
      {
        "q": "Shadow (bóng tối nội tâm) là gì?",
        "a": "Shadow là khái niệm của Carl Jung, chỉ những phần của bản thân mà ta khó nhận hoặc không muốn nhận. Đây là khái niệm lý thuyết, không phải thứ đo được bằng xét nghiệm."
      },
      {
        "q": "Phản ứng mạnh với người khác có phải dấu hiệu Shadow?",
        "a": "Có thể, nhưng không phải lúc nào cũng vậy. Phản ứng mạnh còn có thể do người kia thực sự vượt ranh giới, do bạn mệt, hoặc do hoàn cảnh. Hãy kiểm tra nhiều giả thuyết."
      },
      {
        "q": "Phóng chiếu có bằng chứng khoa học không?",
        "a": "Có một số nghiên cứu thực nghiệm, như Schimel và cộng sự (2003), cho thấy trong một số điều kiện người ta gán đặc điểm mình sợ có cho người khác. Nhưng bằng chứng không chứng minh học thuyết Shadow nói chung."
      },
      {
        "q": "Shadow work có an toàn không?",
        "a": "Tự quan sát nhẹ nhàng thường ổn. Nếu bạn thấy đau mạnh, ký ức hay cảm xúc quá tải, hãy dừng và gặp chuyên gia sức khỏe tâm thần."
      }
    ],
    "sections": [
      {
        "type": "paragraph",
        "content": "Bạn ghét khi người ta khoe khoang, và ghét rất mạnh. Mạnh đến mức bạn tự hỏi: sao mình phản ứng nhiều thế? Carl Jung có một cách giải thích cho kiểu phản ứng này."
      },
      {
        "type": "paragraph",
        "content": "Ý chính: Shadow là khái niệm của Jung chỉ những phần bản thân ta khó nhận là của mình. Ý tưởng rằng ta có thể thấy ở người khác điều ta không muốn thấy ở mình có thể giúp tự quan sát, nhưng nó là lý thuyết, không phải kết luận đã được chứng minh."
      },
      {
        "type": "heading",
        "content": "Shadow là gì theo Jung?"
      },
      {
        "type": "paragraph",
        "content": "Jung dùng từ Shadow cho những đặc điểm, cảm xúc, nhu cầu mà ý thức không nhận hoặc đẩy ra xa. Ông cho rằng nếu không nhìn thấy chúng, ta có thể phóng chiếu chúng lên người khác. Ví dụ: người rất khó chịu với sự tự cao có thể đang có một phần của mình khó nhận."
      },
      {
        "type": "paragraph",
        "content": "Cách nghĩ này là sản phẩm của phân tâm học và tâm lý học phân tích. Nó có giá trị như một câu hỏi gợi mở. Nó không được dùng như phương pháp chẩn đoán trong tâm lý học thực nghiệm, và bài viết này cũng không dùng như vậy."
      },
      {
        "type": "heading",
        "content": "Bằng chứng cho phóng chiếu: có, nhưng hạn chế"
      },
      {
        "type": "paragraph",
        "content": "Một số thí nghiệm có đo hiện tượng gần với phóng chiếu. Trong nghiên cứu của Schimel, Greenberg và Martens (2003), người tham gia được cho biết họ có mức tức giận bị kìm nén cao. Những người đó, khi có cơ hội, đánh giá một người mơ hồ là tức giận hơn, và sau đó ít nghĩ đến sự tức giận của chính mình hơn. Kết quả gợi ý rằng trong một số điều kiện, gán đặc điểm mình sợ cho người khác có thể giúp người ta tránh phải đối diện đặc điểm đó."
      },
      {
        "type": "paragraph",
        "content": "Giới hạn: đây là thí nghiệm trên một số tình huống cụ thể, với đặc điểm cụ thể (tức giận, không trung thực), và phản hồi về tính cách do nhà nghiên cứu đưa ra. Kết quả không cho phép kết luận rằng mọi phản ứng mạnh đều là Shadow, và không xác nhận học thuyết của Jung nói chung."
      },
      {
        "type": "heading",
        "content": "Dùng ý tưởng này để tự quan sát, nhưng kiểm tra nhiều giả thuyết"
      },
      {
        "type": "paragraph",
        "content": "Khi bạn phản ứng mạnh với ai đó, Shadow chỉ là một trong nhiều giải thích. Còn những khả năng khác: người kia thật sự vượt ranh giới, bạn đang mệt hoặc thiếu ngủ, tình huống gợi lại điều gì đó, hoặc bạn đang thật sự đúng. Thay vì kết luận ngay, bạn có thể hỏi:"
      },
      {
        "type": "list",
        "items": [
          "Điều gì đã xảy ra cụ thể? Một người khác chứng kiến sẽ mô tả thế nào?",
          "Phản ứng của mình lớn hơn tình huống ở chỗ nào?",
          "Có phần nào trong điều mình ghét mà mình thấy quen không? Nếu có, nó có thể là thông tin hữu ích về một giá trị hay nhu cầu của mình.",
          "Nếu không thấy gì quen, có lẽ lời giải thích khác phù hợp hơn."
        ]
      },
      {
        "type": "paragraph",
        "content": "Cẩn trọng với những câu như 'người hay phán xét người khác kiêu ngạo thì đang kìm nén sự kiêu ngạo của chính mình'. Đó là khái quát, không đúng với mọi người. Dùng nó để trả lời thay cho người khác là một cách dễ gây tổn thương."
      },
      {
        "type": "paragraph",
        "content": "Nếu khi tự quan sát bạn thấy cảm xúc quá mạnh, ký ức ùa về hay khó chịu kéo dài, hãy dừng lại và nói chuyện với chuyên gia sức khỏe tâm thần. Tự quan sát không cần ép bản thân vào chỗ đau."
      },
      {
        "type": "quote",
        "content": "Một phản ứng mạnh là thông tin. Nó có thể nói về bạn, về người kia, hoặc về cả hai. Việc của bạn là hỏi, không phải kết luận."
      },
      {
        "type": "heading",
        "content": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "Jung, C. G. (1951). Aion: Researches into the Phenomenology of the Self. Loại: văn bản lý thuyết.",
          "Schimel, J., Greenberg, J., & Martens, A. (2003). Evidence that projection of a feared trait can serve a defensive function. Personality and Social Psychology Bulletin, 29(8), 969-979. Loại: hai thí nghiệm.",
          "Lưu ý: bài viết không khẳng định hiệu quả của 'shadow work' như một phương pháp can thiệp."
        ]
      }
    ],
    "related": ["enneagram-va-shadow-khi-diem-manh-la-diem-mu", "tai-sao-ban-khong-chi-bi-thu-hut-ma-con-tai-tao", "tu-pha-hoai-va-khoa-hoc-dang-sau"]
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
    "excerpt": "Bạn khao khát gần gũi, nhưng khi có được lại hoảng sợ. Hiểu kiểu gắn bó này đến từ đâu trong nghiên cứu về trẻ nhỏ, và vì sao cần thận trọng khi áp dụng cho người lớn.",
    "readTime": "9 phút",
    "publishDate": "Tháng 7, 2026",
    "seoTitle": "Gắn bó hỗn loạn: vừa muốn gần vừa sợ gần",
    "seoDescription": "Gắn bó hỗn loạn mô tả người vừa muốn gần vừa sợ gần. Xem nguồn gốc khái niệm, giới hạn bằng chứng ở người lớn và khi nào nên gặp chuyên gia.",
    "datePublished": "2026-07-15",
    "dateModified": "2026-12-08",
    "faq": [
      {
        "q": "Gắn bó hỗn loạn là gì?",
        "a": "Là cách gọi cho những người vừa muốn gần vừa sợ gần, hành vi trong quan hệ khó đoán. Khái niệm này xuất phát từ nghiên cứu trẻ nhỏ; việc áp dụng cho người lớn còn nhiều tranh luận."
      },
      {
        "q": "Gắn bó hỗn loạn có phải do bị tổn thương thời nhỏ không?",
        "a": "Nghiên cứu trẻ nhỏ cho thấy kiểu hỗn loạn hay đi cùng môi trường chăm sóc đáng sợ hay không nhất quán. Nhưng không thể từ cách bạn yêu mà kết luận bạn từng trải qua điều đó."
      },
      {
        "q": "Nên làm gì nếu thấy mình giống mô tả?",
        "a": "Quan sát tình huống cụ thể, gọi tên phản ứng, và cân nhắc nói chuyện với chuyên gia sức khỏe tâm thần, nhất là khi quan hệ gây đau nhiều hoặc có hồi tưởng, ác mộng."
      }
    ],
    "sections": [
      {
        "type": "paragraph",
        "content": "Bạn muốn yêu và được yêu, về điều đó bạn khá chắc. Nhưng mỗi khi ai đó thật sự đến gần, có gì đó trong bạn muốn bỏ chạy. Và khi bạn chạy, hoặc họ rời đi, bạn lại sụp xuống vì cô đơn."
      },
      {
        "type": "paragraph",
        "content": "Ý chính: gắn bó hỗn loạn là cách gọi cho tình trạng vừa muốn gần vừa sợ gần. Khái niệm bắt đầu từ nghiên cứu về trẻ nhỏ, và việc áp dụng cho người lớn còn nhiều tranh luận, nên hãy xem nó là một cách mô tả chứ chưa phải chẩn đoán."
      },
      {
        "type": "heading",
        "content": "Khái niệm này đến từ đâu?"
      },
      {
        "type": "paragraph",
        "content": "Từ những quan sát về trẻ nhỏ, Mary Main và cộng sự mô tả một nhóm trẻ có hành vi khó đoán khi người chăm sóc quay lại: vừa lại gần vừa lảng tránh, hoặc đứng khựng lại. Họ gọi đó là gắn bó hỗn loạn. Nhóm này thường được nhắc cùng với môi trường chăm sóc đáng sợ hoặc không nhất quán."
      },
      {
        "type": "paragraph",
        "content": "Từ đó đến việc nói về người trưởng thành là một bước dài. Các bảng câu hỏi dành cho người lớn thường chia theo hai chiều lo lắng và né tránh (Brennan, Clark và Shaver, 1998). Người có điểm cao ở cả hai chiều đôi khi được gọi là 'hỗn loạn' hay 'sợ hãi', nhưng đó là cách gom nhóm khác với quan sát ở trẻ nhỏ."
      },
      {
        "type": "heading",
        "content": "Dấu hiệu bạn có thể thấy"
      },
      {
        "type": "list",
        "items": [
          "Khi người kia xa thì khao khát, khi gần thì ngộp và muốn tạo khoảng cách.",
          "Cảm xúc dao động mạnh: có lúc lý tưởng hóa, có lúc thất vọng hoàn toàn.",
          "Khó tin người khác sẽ ở lại, nhưng lại bám chặt theo cách làm đối phương mệt.",
          "Khi mọi thứ ổn định, thấy lạ và dễ khuấy lên chuyện."
        ]
      },
      {
        "type": "paragraph",
        "content": "Những biểu hiện này cũng gặp khi một người đang bị áp lực lớn, đang trầm cảm, đang trong quan hệ thật sự bất ổn, hoặc có những vấn đề sức khỏe tinh thần khác. Chỉ từ chúng ta không thể kết luận gì về tuổi thơ của bạn."
      },
      {
        "type": "heading",
        "content": "Nên làm gì"
      },
      {
        "type": "list",
        "items": [
          "Gọi tên vòng lặp: 'Mình đang muốn lại gần' rồi 'Mình đang muốn chạy', thay vì tự trách.",
          "Làm chậm lại: một việc nhỏ trong một lần, chưa cần quyết định lớn lúc cảm xúc đang mạnh.",
          "Nói chuyện với chuyên gia sức khỏe tâm thần nếu quan hệ gây đau nhiều, hoặc đi kèm hồi tưởng, ác mộng, hoảng sợ. Một bài viết không thay được điều đó."
        ]
      },
      {
        "type": "quote",
        "content": "Bạn không bị 'hỏng'. Bạn đang tìm cách an toàn trong một vùng khó, và có người có thể cùng bạn tìm."
      },
      {
        "type": "heading",
        "content": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "Main, M., & Solomon, J. (1990). Procedures for identifying infants as disorganized/disoriented during the Ainsworth Strange Situation. Trong Greenberg, Cicchetti & Cummings (Eds.), Attachment in the Preschool Years. University of Chicago Press. Loại: mô tả quan sát trẻ nhỏ.",
          "Brennan, K. A., Clark, C. L., & Shaver, P. R. (1998). Self-report measurement of adult romantic attachment: An integrative overview. Trong Simpson & Rholes (Eds.), Attachment theory and close relationships (tr. 46-76). Guilford Press. Loại: phân tích nhân tố 323 mục câu hỏi, cho ra hai chiều độc lập là lo lắng và né tránh."
        ]
      }
    ],
    "related": [
      "4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he"
    ]
  },
  {
    "slug": "enneagram-va-shadow-khi-diem-manh-la-diem-mu",
    "tag": "Phân biệt mô thức",
    "tagColor": "#9B7FD4",
    "title": "Khi điểm mạnh thành điểm mù: nhìn các mô thức qua khái niệm Shadow",
    "excerpt": "Điểm mạnh dùng quá mức đôi khi tạo ra điểm mù. Xem 9 mô thức qua góc nhìn này, kèm giới hạn của Enneagram và của khái niệm Shadow.",
    "readTime": "8 phút",
    "publishDate": "Tháng 7, 2026",
    "seoTitle": "Điểm mạnh thành điểm mù: Enneagram và Shadow",
    "seoDescription": "Điểm mạnh dùng quá mức có thể thành điểm mù. Xem 9 mô thức Enneagram qua khái niệm Shadow của Jung, với giới hạn của cả hai lý thuyết.",
    "datePublished": "2026-07-20",
    "dateModified": "2026-12-08",
    "faq": [
      {
        "q": "Điểm mạnh có thể thành điểm mù không?",
        "a": "Có thể. Một cách làm quen thuộc, nếu dùng quá mức và không đổi theo hoàn cảnh, đôi khi gây vấn đề. Đây là quan sát thường gặp, không phải quy luật cho mọi người."
      },
      {
        "q": "Shadow trong bài này là gì?",
        "a": "Là khái niệm của Carl Jung về những phần ta khó nhận là của mình. Đây là lý thuyết, không phải thứ đo được."
      },
      {
        "q": "Mỗi mô thức có điểm mù cố định không?",
        "a": "Không có bằng chứng cho điều đó. Các mô tả bên dưới là gợi ý để tự đối chiếu."
      }
    ],
    "sections": [
      {
        "type": "paragraph",
        "content": "Người cầu toàn rất có trách nhiệm, và khó tha thứ khi mình không hoàn hảo. Người hay cho đi rất quan tâm, và khó nhận lại. Người làm việc không mệt rất giỏi, và không biết mình là ai khi không làm gì."
      },
      {
        "type": "paragraph",
        "content": "Ý chính: một cách làm quen thuộc, khi dùng quá mức hoặc không đổi theo hoàn cảnh, có thể tạo ra điểm mù. Bài này nhìn 9 mô thức qua góc đó, như một bộ câu hỏi tự quan sát chứ không phải phán đoán về con người."
      },
      {
        "type": "heading",
        "content": "Ý tưởng đằng sau"
      },
      {
        "type": "paragraph",
        "content": "Carl Jung dùng từ 'phát triển một chiều' (one-sidedness) cho việc phát triển mạnh một mặt trong khi bỏ quên mặt đối lập, và gọi phần bị bỏ quên là Shadow. Đây là lý thuyết lâm sàng. Thí nghiệm của Schimel và cộng sự (2003) cho thấy trong một số điều kiện, người ta gán đặc điểm mình sợ có cho người khác, nhưng nó không xác nhận học thuyết Shadow nói chung."
      },
      {
        "type": "heading",
        "content": "Mô tả gợi ý theo từng mô thức"
      },
      {
        "type": "list",
        "items": [
          "Hoàn Hảo (Type 1): điểm mạnh là chính trực, trách nhiệm. Điểm mù có thể là phán xét bản thân và người khác theo tiêu chuẩn khó đạt.",
          "Cho Đi (Type 2): điểm mạnh là ấm áp. Điểm mù có thể là khó nhận và khó nhận ra nhu cầu của mình.",
          "Thành Tích (Type 3): điểm mạnh là năng lực, hiệu quả. Điểm mù có thể là gắn giá trị với thành tích.",
          "Độc Đáo (Type 4): điểm mạnh là chiều sâu cảm xúc. Điểm mù có thể là chìm trong cảm xúc hoặc lý tưởng hóa điều chưa có.",
          "Thu Mình (Type 5): điểm mạnh là phân tích độc lập. Điểm mù có thể là rút vào đầu, tách khỏi cơ thể và người khác.",
          "An Toàn (Type 6): điểm mạnh là cẩn trọng, trung thành. Điểm mù có thể là lo lắng kéo dài về rủi ro.",
          "Phiêu Lưu (Type 7): điểm mạnh là năng lượng, lạc quan. Điểm mù có thể là né những cảm xúc nặng bằng cách chuyển sang điều mới.",
          "Kiểm Soát (Type 8): điểm mạnh là sức mạnh, bảo vệ. Điểm mù có thể là ngại bộc lộ sự dễ tổn thương.",
          "Hòa Bình (Type 9): điểm mạnh là điềm tĩnh, chấp nhận. Điểm mù có thể là mờ đi tiếng nói riêng để tránh xung đột."
        ]
      },
      {
        "type": "paragraph",
        "content": "Hãy đọc danh sách này như bộ câu hỏi. Nó không nói bạn là ai, cũng không nói người khác thuộc mô thức nào."
      },
      {
        "type": "heading",
        "content": "Giới hạn"
      },
      {
        "type": "paragraph",
        "content": "Cả hai lý thuyết đều hạn chế về bằng chứng. Tổng quan năm 2021 về Enneagram (104 mẫu) cho thấy bằng chứng lẫn lộn (Hook và cộng sự, 2021), và Shadow là khái niệm lý thuyết. Đừng dùng chúng để giải thích hộ hay phán đoán người khác."
      },
      {
        "type": "quote",
        "content": "Câu hỏi hữu ích không phải 'mình là mô thức nào?' mà là 'điểm mạnh của mình đang giúp mình hay đang chạy tự động?'"
      },
      {
        "type": "heading",
        "content": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "Hook, J. N., Hall, T. W., Davis, D. E., Van Tongeren, D. R., & Conner, M. (2021). The Enneagram: A systematic review of the literature and directions for future research. Journal of Clinical Psychology, 77(4), 865-883. Loại: tổng quan hệ thống 104 mẫu.",
          "Schimel, J., Greenberg, J., & Martens, A. (2003). Evidence that projection of a feared trait can serve a defensive function. Personality and Social Psychology Bulletin, 29(8), 969-979. Loại: hai thí nghiệm.",
          "Jung, C. G. (1951). Aion. Loại: văn bản lý thuyết, không phải nghiên cứu thực nghiệm."
        ]
      }
    ],
    "related": [
      "bong-toi-noi-tam-dang-dieu-khien-ban"
    ]
  }

,
  // ─── CLUSTER 1: GIA ĐÌNH & MÔ THỨC THẾ HỆ ───────────────────────────────
  {
    "slug": "trauma-the-he-nhung-gi-cha-me-chua-chua-lanh",
    "tag": "Gia đình",
    "tagColor": "#C4752A",
    "title": "Tổn thương thế hệ: điều khoa học nói và chưa nói",
    "excerpt": "Trải nghiệm đau của thế hệ trước có thể để lại dấu vết ở thế hệ sau, nhưng cơ chế còn nhiều tranh luận. Hiểu để quan sát nhẹ nhàng, không đổ lỗi.",
    "readTime": "9 phút",
    "publishDate": "Tháng 8, 2026",
    "seoTitle": "Tổn thương thế hệ: điều khoa học nói và chưa nói",
    "seoDescription": "Tổn thương thế hệ là gì? Xem bằng chứng hiện có về việc tổn thương lan sang thế hệ sau, giới hạn của nghiên cứu và cách quan sát nhẹ nhàng, không đổ lỗi.",
    "datePublished": "2026-08-20",
    "dateModified": "2026-12-08",
    "faq": [
      {
        "q": "Tổn thương thế hệ là gì?",
        "a": "Là ý tưởng rằng ảnh hưởng của những trải nghiệm đau trong một gia đình có thể thể hiện ở thế hệ sau, qua cách nuôi dạy, hoàn cảnh sống, và có thể cả các cơ chế sinh học. Mức độ và cơ chế vẫn còn nhiều tranh luận."
      },
      {
        "q": "Tổn thương có truyền qua gen không?",
        "a": "Bằng chứng ở người chưa kết luận được. Tổng quan của Yehuda và Lehrner (2018) nói rằng bằng chứng mạnh nhất đến từ mô hình động vật, và các nghiên cứu ở người chưa chứng minh dứt khoát cơ chế biểu sinh."
      },
      {
        "q": "Tôi lo lắng, có phải vì cha mẹ không?",
        "a": "Không thể kết luận như vậy. Lo lắng có nhiều nguyên nhân: di truyền, hoàn cảnh sống, sức khỏe, áp lực hiện tại, trải nghiệm riêng. Không nên quy cho một nguyên nhân duy nhất."
      },
      {
        "q": "Làm gì khi thấy mình lặp lại cách phản ứng của cha mẹ?",
        "a": "Quan sát tình huống cụ thể, thử một cách khác, và nói chuyện với người tin cậy hoặc chuyên gia. Mục đích là hiểu và chọn, không phải đổ lỗi."
      }
    ],
    "sections": [
      {
        "type": "paragraph",
        "content": "Có những điều bạn không nhớ đã học bao giờ, nhưng bạn có: cách im lặng khi có xung đột, cách tự xử lý một mình thay vì nhờ giúp, cảm giác có lỗi khi nói ra nhu cầu. Bạn nhìn lại và thấy giống ai đó trong nhà."
      },
      {
        "type": "paragraph",
        "content": "Ý chính: tổn thương thế hệ là ý tưởng rằng trải nghiệm đau của thế hệ trước có thể để lại dấu vết ở thế hệ sau. Bằng chứng cho thấy có liên quan, nhưng cơ chế còn tranh luận, và ta không thể từ cách bạn phản ứng mà kết luận cha mẹ đã gây ra điều gì."
      },
      {
        "type": "heading",
        "content": "Khoa học nói gì và chưa nói gì?"
      },
      {
        "type": "paragraph",
        "content": "Rachel Yehuda và Amy Lehrner (2018) tổng quan nghiên cứu về việc ảnh hưởng của tổn thương có truyền sang con cháu không, và liệu cơ chế biểu sinh có giải thích được không. Họ mô tả hai con đường: sự hình thành theo môi trường sớm, gồm cả chăm sóc sau sinh và stress của mẹ khi mang thai, và những thay đổi biểu sinh có thể xảy ra từ trải nghiệm của cha mẹ trước khi thụ thai."
      },
      {
        "type": "paragraph",
        "content": "Điều đáng chú ý là các tác giả nói thẳng rằng bằng chứng mạnh nhất đến từ mô hình động vật, nghiên cứu ở người còn ít và gặp nhiều khó khăn về phương pháp, và chưa chứng minh dứt khoát việc truyền biểu sinh ở người. Tách riêng ảnh hưởng của môi trường sau sinh, của stress khi mang thai và của trải nghiệm trước thụ thai cũng rất khó."
      },
      {
        "type": "paragraph",
        "content": "Vì vậy, khi ai đó nói 'bạn đang mang tổn thương của cha mẹ', hãy nhớ đó là một giả thuyết hợp lý trong một số hoàn cảnh, không phải kết luận đã chắc chắn cho từng người."
      },
      {
        "type": "heading",
        "content": "Điều gì là hợp lý, và điều gì nên cẩn thận?"
      },
      {
        "type": "paragraph",
        "content": "Hợp lý: trẻ em học cách ứng xử một phần từ những người quanh mình. Gia đình sống qua chiến tranh, đói nghèo, mất mát có thể có những cách ứng phó mà thế hệ sau thấy lạ hoặc nặng nề. Nhiều người khi nhìn lại thấy mình hiểu cha mẹ hơn."
      },
      {
        "type": "paragraph",
        "content": "Cần cẩn thận: những danh sách 'dấu hiệu bạn mang tổn thương thế hệ' thường khá chung chung. Cảm xúc quá mạnh, niềm tin giới hạn, cảm giác có lỗi khi tốt hơn cha mẹ đều có thể đến từ nhiều nguồn: tính khí, hoàn cảnh hiện tại, văn hóa, hay những trải nghiệm riêng của bạn. Chỉ từ dấu hiệu ta không thể kết luận nguồn gốc."
      },
      {
        "type": "heading",
        "content": "Hiểu, không đổ lỗi"
      },
      {
        "type": "paragraph",
        "content": "Cha mẹ bạn cũng lớn lên trong hoàn cảnh họ không chọn. Mục đích của việc nhìn lại là hiểu rõ hơn, chứ không phải tìm người để trách. Có nhiều gia đình mà việc nhắc lại chuyện cũ gây thêm đau. Bạn không cần nói với cha mẹ nếu chưa thấy an toàn."
      },
      {
        "type": "list",
        "items": [
          "Quan sát một niềm tin cụ thể: 'Mình tin điều này từ đâu? Nó có đúng trong cuộc sống hiện tại của mình không?'",
          "Chú ý lúc mình phản ứng giống người nhà, rồi thử một cách khác ở một tình huống nhỏ.",
          "Nói chuyện với người tin cậy hoặc chuyên gia nếu chuyện này làm bạn đau hay rối."
        ]
      },
      {
        "type": "paragraph",
        "content": "Nếu gia đình bạn từng trải qua bạo lực, mất mát lớn hoặc những điều quá nặng, hãy cân nhắc làm việc với chuyên gia sức khỏe tâm thần có kinh nghiệm. Một bài viết không thay được điều đó."
      },
      {
        "type": "quote",
        "content": "Bạn không chọn được điều đã xảy ra trước mình. Bạn có thể chọn cách mình quan sát nó, và từng bước điều mình muốn làm tiếp."
      },
      {
        "type": "heading",
        "content": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "Yehuda, R., & Lehrner, A. (2018). Intergenerational transmission of trauma effects: putative role of epigenetic mechanisms. World Psychiatry, 17(3), 243-257. Loại: tổng quan tường thuật.",
          "Lưu ý: nhiều nghiên cứu trong lĩnh vực này đến từ các cộng đồng phương Tây, như con cháu người sống sót sau Holocaust; chưa có kết luận tương đương cho gia đình Việt Nam."
        ]
      }
    ],
    "related": ["sang-chan-tam-ly-khong-chi-o-trong-ky-uc", "tai-sao-ban-yeu-theo-cach-ba-me-yeu-nhau", "con-ngoan-va-cai-gia-phai-tra"]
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
    "title": "Tách quan sát khỏi diễn giải: cách kiểm tra câu chuyện trong đầu và thông tin trên mạng",
    "excerpt": "Sếp nhìn bạn, bạn nghĩ sếp ghét mình. Tách điều quan sát được khỏi cách giải thích là kỹ năng nền của tư duy phản biện, và có thể dùng cho cả những gì bạn đọc trên mạng.",
    "readTime": "8 phút",
    "publishDate": "Tháng 12, 2026",
    "seoTitle": "Quan sát và diễn giải: cách tách để suy nghĩ rõ hơn",
    "seoDescription": "Tách điều quan sát được khỏi cách diễn giải giúp kiểm tra câu chuyện trong đầu và thông tin trên mạng. Xem cách thử, đọc ngang (Wineburg) và giới hạn.",
    "datePublished": "2026-12-08",
    "dateModified": "2026-12-08",
    "faq": [
      {
        "q": "Khác nhau giữa quan sát và diễn giải là gì?",
        "a": "Quan sát là điều người khác cũng có thể thấy hoặc kiểm tra, ví dụ 'sếp nhìn về phía mình'. Diễn giải là ý nghĩa ta gán cho nó, ví dụ 'sếp không hài lòng'. Diễn giải có thể đúng, nhưng cần thêm bằng chứng."
      },
      {
        "q": "Đọc ngang là gì?",
        "a": "Là rời khỏi trang đang đọc để xem các nguồn khác nói gì về nguồn đó. Nhóm của Wineburg và McGrew (2018) so sánh cách người kiểm chứng chuyên nghiệp, sử gia và sinh viên đánh giá thông tin trực tuyến."
      },
      {
        "q": "Tách quan sát khỏi diễn giải có thay cho trị liệu không?",
        "a": "Không. Đây là kỹ năng tự quan sát. Nếu bạn thường xuyên có những suy nghĩ tiêu cực dai dẳng hoặc thấy lo âu, buồn nhiều, hãy gặp chuyên gia sức khỏe tâm thần."
      }
    ],
    "related": [
      "tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu",
      "khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu",
      "khi-ban-thay-minh-trong-nhieu-mo-thuc"
    ],
    "sections": [
      {
        "type": "paragraph",
        "content": "Trong buổi họp, sếp nhìn về phía bạn rồi nhíu mày. Cả buổi bạn nghĩ: chắc sếp không hài lòng. Sau cuộc họp, sếp chỉ hỏi bạn có mang sạc điện thoại không. (Đây là tình huống minh họa.)"
      },
      {
        "type": "paragraph",
        "content": "Ý chính: một kỹ năng nền của tư duy phản biện là tách điều quan sát được khỏi cách ta diễn giải nó. Khi tách ra, bạn thấy câu chuyện trong đầu chỉ là một giả thuyết trong nhiều giả thuyết. Kỹ năng này dùng được cho cả những gì bạn nghĩ về người khác lẫn những gì bạn đọc trên mạng."
      },
      {
        "type": "heading",
        "content": "Một cái thang gợi ý"
      },
      {
        "type": "paragraph",
        "content": "Có thể sắp xếp điều ta biết theo các mức, từ chắc đến chưa chắc. Đây là khung gợi ý của AIMIND để tự dùng, không phải mô hình đã được kiểm chứng:"
      },
      {
        "type": "list",
        "items": [
          "Cảm nhận: 'mình thấy sếp không thích mình'. Đây là dữ liệu về trạng thái bên trong của bạn, có thật.",
          "Quan sát: 'sếp nhìn về phía mình và nhíu mày'. Người khác cũng có thể thấy.",
          "Suy luận: 'sếp không hài lòng'. Đây là giả thuyết.",
          "Mô hình: 'người như mình hay bị chê'. Đây là một kiểu giải thích rộng, cần nhiều dữ liệu hơn để tin."
        ]
      },
      {
        "type": "paragraph",
        "content": "Sai lầm hay gặp là nhảy từ quan sát lên mô hình mà không đi qua bước kiểm tra. Một cảm nhận mạnh vẫn đáng được lắng nghe, nhưng nó chưa chứng minh ý định của người khác."
      },
      {
        "type": "heading",
        "content": "Thử ngay"
      },
      {
        "type": "list",
        "items": [
          "Viết một câu chỉ gồm điều camera ghi lại được.",
          "Viết ba cách giải thích khác nhau cho cùng sự việc, kể cả cách bạn không thích.",
          "Chọn một việc nhỏ có thể làm để biết thêm, ví dụ hỏi thẳng hoặc chờ thêm dữ kiện.",
          "Nếu bạn nhận ra mình luôn chọn cách giải thích tệ nhất, hãy ghi lại và nói với người đáng tin hoặc chuyên gia."
        ]
      },
      {
        "type": "heading",
        "content": "Khi áp dụng cho thông tin trên mạng"
      },
      {
        "type": "paragraph",
        "content": "Cùng cách nghĩ ấy dùng được với một bài đăng hay một thống kê. Một con số có thể đúng nhưng kết luận rút ra từ nó vẫn sai. Hai điều xảy ra cùng nhau cũng chưa chắc điều này gây ra điều kia."
      },
      {
        "type": "paragraph",
        "content": "Wineburg và McGrew (2018) so sánh cách người kiểm chứng chuyên nghiệp, sử gia và sinh viên năm nhất đánh giá thông tin trực tuyến, và mô tả các chiến lược mà người kiểm chứng dùng để tìm nguồn đáng tin nhanh. Chiến lược được đặt tên là đọc ngang: rời trang đang đọc để xem các nguồn khác nói gì về nó. Bài này không đưa con số kết quả vì chỉ đọc được phần tóm tắt; đây là báo cáo kỹ thuật chưa qua bình duyệt tạp chí."
      },
      {
        "type": "heading",
        "content": "Giới hạn quan trọng"
      },
      {
        "type": "paragraph",
        "content": "Willingham (2007) nhắc rằng ta suy nghĩ tốt hơn khi hiểu lĩnh vực đang bàn. Biết 'tách quan sát khỏi diễn giải' là một mẹo hữu ích, nhưng không thay được kiến thức nền. Ngoài ra, một số diễn giải của bạn có thể đúng: không phải mọi suy luận đều là ảo giác."
      },
      {
        "type": "quote",
        "content": "Một cảm giác mạnh là dữ liệu đáng nghe. Nhưng nó chưa phải phán quyết."
      },
      {
        "type": "heading",
        "content": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "Wineburg, S., & McGrew, S. (2018). Lateral reading and the nature of expertise: Reading less and learning more when evaluating digital information. Stanford History Education Group, báo cáo kỹ thuật (Stanford Digital Repository). Loại: nghiên cứu so sánh ba nhóm.",
          "Willingham, D. T. (2007). Critical thinking: Why is it so hard to teach? American Educator, Summer 2007. Loại: bài trình bày quan điểm.",
          "Cái thang bốn mức và ví dụ về sếp là gợi ý thực hành của AIMIND dựa trên ghi chép nội bộ, không phải mô hình đã được kiểm chứng. Ví dụ là minh họa, không phải trường hợp có thật."
        ]
      }
    ]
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

