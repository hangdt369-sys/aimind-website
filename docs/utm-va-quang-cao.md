# UTM và chuẩn bị chạy quảng cáo cho AIMIND

Cập nhật 08/12/2026. Trạng thái: hướng dẫn đề xuất, chưa có mã quảng cáo nào được cài trên website.

## 1. Gắn UTM vào link

Mọi link đưa người dùng về aimind.com.vn từ nơi bạn kiểm soát (quảng cáo, bài đăng, email, bio) đều nên có UTM:

```
https://www.aimind.com.vn/kham-pha/ban-do-noi-tam?utm_source=facebook&utm_medium=cpc&utm_campaign=ban-do-noi-tam-t12&utm_content=video-01
```

| Tham số | Ý nghĩa | Ví dụ |
|---|---|---|
| utm_source | Nơi khách đến | facebook, tiktok, threads, instagram, zalo, email |
| utm_medium | Loại kênh | cpc (quảng cáo trả phí), organic (bài đăng thường), email, bio |
| utm_campaign | Tên chiến dịch, viết thường, nối bằng dấu gạch | ban-do-noi-tam-t12 |
| utm_content | Phân biệt mẫu quảng cáo (không bắt buộc) | video-01, anh-02 |

Quy tắc: viết thường, không dấu, không khoảng trắng, đặt tên nhất quán (không lúc "fb" lúc "facebook").

## 2. Xem kết quả

- Microsoft Clarity: lọc bản ghi phiên theo nguồn/chiến dịch UTM (kiểm tra mục lọc trên Clarity trước khi chạy quảng cáo, vì giao diện có thể thay đổi).
- Sự kiện đã đo trong Clarity: `test_start`, `test_q5_done`, `test_q10_done`, `test_q15_done`, `test_complete`, `result_view`, `email_submitted`, `click_test_cta`, `click_deep_course`, `click_coaching`, `click_companion`, `click_library_article`.
- Vercel Analytics gói miễn phí: xem được lượt xem trang và nguồn truy cập; không có UTM và sự kiện tùy chỉnh (cần gói Pro).

Phễu cần xem: vào trang → `click_test_cta` → `test_start` → `test_q10_done` → `test_complete` → `email_submitted`. Chỗ rớt nhiều nhất cho biết nên sửa bài viết, nút kêu gọi hay độ dài bài test.

## 3. Trước khi bật quảng cáo (chưa làm, cần Hanna quyết định)

1. Chọn nền tảng chạy trước (Facebook/Instagram, TikTok hoặc Google). Mỗi nền tảng có mã theo dõi riêng (Meta Pixel, TikTok Pixel, thẻ Google). Chưa cài mã nào.
2. Các mã này gửi dữ liệu hành vi cho bên thứ ba: cần cập nhật Chính sách bảo mật và cân nhắc hộp đồng ý cookie trước khi cài.
3. Không gắn mã quảng cáo vào trang kết quả `/kham-pha/ket-qua` và không gửi mô thức, đáp án, email hay số điện thoại cho nền tảng quảng cáo.
4. Lời quảng cáo theo Doctrine: nói "nhận diện xu hướng", không hứa "chữa lành", "giải mã vô thức" hay thay đổi từ gốc.
