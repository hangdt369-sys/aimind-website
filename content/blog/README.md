# Đăng bài trên Blog của Hanna

Tạo một tệp JSON trong thư mục này. Tên tệp dùng chữ thường không dấu và dấu gạch nối. Ví dụ, một tệp mang tên ghi-chep-dau-tien.json tạo đường dẫn /blog/ghi-chep-dau-tien. Điền ngày đăng thực tế theo dạng YYYY-MM-DD và mỗi đoạn văn thành một phần tử trong paragraphs.

```json
{
  "title": "Tiêu đề bài viết",
  "date": "2026-12-08",
  "summary": "Một câu giới thiệu để bạn đọc chọn bài.",
  "paragraphs": ["Đoạn mở đầu.", "Đoạn tiếp theo."]
}
```

Kiểm tra bản xem trước trước khi hợp nhất thay đổi và triển khai website. Trang /blog tự sắp xếp bài theo ngày mới nhất.

## Quy trình đăng trên GitHub

Sau khi tính năng Blog được triển khai, mở thư mục content/blog trên nhánh main. Chọn **Add file → Create new file**. Đặt tên theo chủ đề, chẳng hạn vi-sao-kho-noi-loi-tu-choi.json. Sao chép mẫu ở trên và thay toàn bộ nội dung. Khi lưu, chọn tạo nhánh mới rồi mở pull request để duyệt trước khi xuất bản.

## Biên tập cho tìm kiếm

- Chọn một câu hỏi thực tế mà bài sẽ trả lời. Dùng title cho nhan đề riêng của bài. Website tự thêm tên tác giả và thương hiệu vào tiêu đề SEO.
- Viết summary bằng một hoặc hai câu nêu rõ tình huống và điều người đọc sẽ hiểu. Trường này xuất hiện trên danh sách blog và làm mô tả trang.
- Mở bằng trải nghiệm cụ thể, sau đó giải thích điều rút ra và giới hạn của kết luận. Với dữ kiện nghiên cứu, ghi tác giả, tên tài liệu và năm để người đọc có thể kiểm tra.
- Mẫu hiện tại hiển thị paragraphs dưới dạng văn bản thuần. Mỗi phần tử là một đoạn. Không chèn HTML hoặc Markdown.
- Sau khi triển khai, đi từ Bài Viết đến Blog của Hanna, mở bài và kiểm tra tiêu đề, ngày, đoạn văn trên điện thoại. Nếu có quyền Google Search Console, kiểm tra URL chính xác bằng công cụ Kiểm tra URL và theo dõi truy vấn, lượt hiển thị, lượt nhấp của riêng bài đó.

[Tài liệu SEO của Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=vi)
