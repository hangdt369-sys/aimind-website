# Đăng bài trên Blog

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
- Sau khi triển khai, đi từ Bài Viết đến Blog, mở bài và kiểm tra tiêu đề, ngày, đoạn văn trên điện thoại. Nếu có quyền Google Search Console, kiểm tra URL chính xác bằng công cụ Kiểm tra URL và theo dõi truy vấn, lượt hiển thị, lượt nhấp của riêng bài đó.

[Tài liệu SEO của Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=vi)

## Bài có hình, lời thoại và câu nhấn (từ 23/12/2026)

Ngoài `paragraphs`, bài có thể có `blocks` (trang bài dùng `blocks` nếu có), `anhBia`, `the` và `lienQuan`. Xem mẫu đầy đủ ở `my-vi-nhan-gian.json`.

- `{"loai": "p", "text": "..."}` đoạn văn. Đoạn đầu tiên tự có chữ cái lớn.
- `{"loai": "loi", "text": "— ..."}` lời thoại, in nghiêng có vạch bên trái.
- `{"loai": "nhan", "text": "..."}` câu nhấn giữa trang.
- `{"loai": "ngat"}` chuyển cảnh.
- `{"loai": "anh", "src": "/anh/blog/<bai>/<ten>.jpg", "alt": "...", "chu": "..."}` hình minh họa. Trang tự ghi "Hình minh họa". Thêm `"tacGiaAnh": "Tên / Pexels"` để ghi tên người chụp. Chỉ dùng ảnh có giấy phép miễn phí (Pexels, Unsplash, không phải Unsplash+) và không dùng ảnh có người thật nhận ra được mặt.
- `anhBia` là hình đầu bài và hình khi chia sẻ lên mạng xã hội (16:9, 1600×900).
- `lienQuan` là các bài khám phá gợi ý cuối bài; link tự gắn `?nguon=blog-<bai>`.

Bình luận và cảm xúc dưới bài dùng chung công tắc với Khoảng trời chung (`DEN_CHUNG_BAT=1`, `DEN_CHUNG_CHE_DO=tu-do`). Tắt công tắc thì bài vẫn đọc được, chỉ ẩn khung bình luận.
- `tacGia`: tên tác giả (bỏ trống thì là Hanna Dang). Dùng khi mời tác giả khác.
