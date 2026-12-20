# Bầu trời đèn chung (Bước 1)

Hằng chọn ngày 20/12/2026: đèn thật, duyệt trước khi hiện, chỉ 3 tín hiệu. Chưa có lời nhắn, chưa có phòng chat.
Phương án và phản biện: https://claude.ai/artifact/QezuX4EvKySBHTr6HYSSDE

## Cách chạy

- Mặc định đèn vẫn riêng tư, chỉ lưu trong trình duyệt (như trước).
- Người thả tự tích ô "Thả lên bầu trời chung (ẩn danh)" thì đèn mới được gửi lên máy chủ, ở trạng thái **chờ duyệt**.
- Người duyệt nhận email "Có một chiếc đèn chờ duyệt", bấm "Mở trang duyệt", chọn **Cho bay** hoặc **Không cho bay**.
- Đèn được cho bay hiện với mọi người, ghi "Một người ẩn danh · thả ngày …". Đèn mẫu AIMIND vẫn bay, giữ nhãn "Đèn của AIMIND".
- Người đọc gửi được 3 tín hiệu. Người thả thấy loại tín hiệu đã nhận, không thấy số đếm, không biết ai gửi.
- Báo cáo: đèn bị báo cáo ẩn ngay, quay lại hàng chờ, người duyệt nhận email kèm lý do.
- Đèn có từ ngữ khủng hoảng (muốn chết, tự tử, không muốn sống…) **không bao giờ được gửi lên**; người viết thấy lời chăm sóc và số 115.
- Máy chủ chặn số điện thoại, email, đường dẫn, @tài khoản, tên mạng xã hội và một số từ thô tục.
- Mỗi máy (theo IP băm, đổi mỗi ngày) thả tối đa 3 đèn chung một ngày.
- Đèn tự xóa khỏi máy chủ sau 30 ngày. Không lưu email, tên hay IP cùng đèn.

## Bật lên (chỉ làm khi Hằng duyệt: có người duyệt, có ý kiến luật sư)

1. Vercel → dự án aimind-website → Storage (hoặc Marketplace) → thêm **Upstash Redis** (gói miễn phí), nối vào môi trường Production. Vercel tự thêm `KV_REST_API_URL` và `KV_REST_API_TOKEN` (hoặc `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`).
2. Settings → Environment Variables (Production), thêm:
   - `DEN_NGUOI_DUYET` = email người duyệt
   - `DEN_SECRET` = một chuỗi ngẫu nhiên dài (ít nhất 16 ký tự, nên 32+)
   - `DEN_CHUNG_BAT` = `1`
3. Redeploy. Chính sách bảo mật mục 1, 2 và 6 tự đổi sang bản có bầu trời chung trong cùng lần triển khai.

Thiếu bất kỳ biến nào thì bầu trời chung tự tắt và web chạy như cũ.

## Tắt nhanh

Đổi `DEN_CHUNG_BAT` thành `0` (hoặc xóa) rồi Redeploy. Ô chia sẻ biến mất, đèn người khác không tải nữa, chính sách quay về bản cũ. Dữ liệu cũ vẫn tự hết hạn sau 30 ngày; muốn xóa ngay thì xóa trong Upstash.

## File

- `src/lib/den-chung.ts`: kiểm nội dung, chữ ký link duyệt, lưu Upstash qua REST
- `src/lib/den-chung-email.ts`: email gửi người duyệt
- `src/app/api/den/route.ts`: lấy danh sách, thả đèn, xóa đèn
- `src/app/api/den/duyet/route.ts`: trang duyệt (GET hiện nút, POST mới đổi trạng thái)
- `src/app/api/den/hanh-dong/route.ts`: tín hiệu, báo cáo, trạng thái đèn của tôi
- `src/data/vu-tru/den.ts` (`DEN_CHUNG_CHU`): mọi chữ khách thấy
- `src/components/vu-tru/scene.js`: phần "Bầu trời đèn chung"
- `tests/den-chung.test.mjs`
