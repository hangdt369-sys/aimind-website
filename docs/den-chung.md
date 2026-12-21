# Bầu trời đèn chung

## Bản thử nghiệm tự do (Hằng chọn 20/12/2026, mở cho mọi người)

Lời Hằng: "giờ tôi cần mở tin nhắn cộng động và thả đèn tự do để thử nghiệm chưa cần duyệt hay khoá gì, hoàn toàn tự do". Trên thẻ chọn: "Mọi người trên web thật".

Bật bằng `DEN_CHUNG_CHE_DO=tu-do` (cùng `DEN_CHUNG_BAT=1`, Upstash và `DEN_SECRET`; không cần `DEN_NGUOI_DUYET`):

- Đèn tích "Thả lên bầu trời chung" bay ngay, không chờ duyệt. Mặc định đèn vẫn riêng tư.
- Có **Góc trò chuyện chung** (nút bong bóng chat): tin thật, hiện ngay, biệt danh ngẫu nhiên từ 24 tên có sẵn. Không tin mẫu, không số người online.
- Giữ 3 chốt tự động, không ai phải duyệt: đèn/tin có từ ngữ khủng hoảng không hiện công khai (người viết thấy lời chăm sóc và số 115); chặn số điện thoại, email, link, @tài khoản; ai cũng báo cáo được, nội dung bị báo cáo ẩn ngay với mọi người.
- Không lọc từ thô tục ở chế độ này. Giới hạn chống spam: 20 đèn chung/ngày, 1 tin mỗi 4 giây, 60 tin/giờ mỗi máy.
- Chat chỉ giữ 200 tin gần nhất, không hiện tin cũ hơn 7 ngày.
- Chính sách bảo mật và mục Hướng dẫn tự đổi sang bản "thử nghiệm, chưa có người duyệt".
- Muốn chỉ cho nhóm thử: thêm `DEN_CHUNG_MA=mã`, gửi link `https://www.aimind.com.vn/vu-tru?thu=mã`. Không đặt thì mọi người đều thấy (lựa chọn hiện tại).
- Xong thử nghiệm: xóa `DEN_CHUNG_CHE_DO` và thêm `DEN_NGUOI_DUYET` để về Bước 1 (duyệt trước, không chat).

## Bước 1 (duyệt trước)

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

## Tắt nhanh (cả hai chế độ)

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

## Tin nhắn riêng theo đèn (21/12/2026, chỉ ở chế độ tự do)

- Người nhận một chiếc đèn của mọi người bấm "Nhắn riêng cho người thả đèn". Tin đầu tiên tạo một cuộc trò chuyện riêng (`/api/den/rieng`, `loai: "mo"`); máy người nhắn giữ khóa của cuộc trò chuyện (`vu_tru_rieng_v1`), người thả đèn trả lời bằng khóa của chiếc đèn.
- Cả hai bên ẩn danh: người thả đèn thấy biệt danh ngẫu nhiên của người nhắn, người nhắn chỉ thấy "Người thả đèn".
- Báo tin mới: nút trò chuyện sáng viền vàng + số tin mới, thanh "🔔 … tin mới" ở đầu phòng chung, tab "Tin nhắn riêng" có số, và một dòng thông báo bấm được. Trang hỏi tin mới 20 giây/lần (6 giây khi đang mở khung trò chuyện).
- Chốt an toàn như phòng chung: tin có từ ngữ khủng hoảng không được gửi đi (người viết thấy lời chăm sóc + 115), chặn số điện thoại/email/link; người thả đèn bấm "Chặn người này", người nhắn bấm "Báo cáo và dừng trò chuyện". Bị chặn thì tin không đến, người kia không biết.
- Redis: `tr:<cid>` (thông tin cuộc), `tr:<cid>:tin` (tối đa 100 tin), `tr:den:<id>` (các cuộc của một đèn). Hết hạn cùng chiếc đèn.
- Đèn mới của người khác tự bay lên khi đang xem (trang hỏi lại 45 giây/lần) kèm dòng "Một chiếc đèn mới vừa bay lên".
