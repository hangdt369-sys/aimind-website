import type { Metadata } from "next";

const TITLE = "Chính sách bảo mật | AIMIND";
const DESCRIPTION = "AIMIND thu thập thông tin gì, dùng để làm gì, lưu ở đâu và bạn có thể xem, sửa hoặc xóa như thế nào.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const sectionsGoc = [
  {
    title: "1. Thông tin chúng tôi thu thập",
    content: `Khi bạn sử dụng website AIMIND, chúng tôi có thể thu thập các thông tin sau:

• Thông tin bạn chủ động cung cấp: địa chỉ email, số điện thoại tùy chọn khi yêu cầu nhận kết quả hoặc khi liên hệ.
• Khi bạn yêu cầu nhận kết quả qua email, chúng tôi gửi kèm xu hướng nổi bật và số lần chọn của 6 xu hướng để viết thư và tạo link tiểu hành tinh. Câu trả lời từng câu không được gửi đi. Kết quả được lưu trong trình duyệt trên thiết bị của bạn.
• Thời tiết cảm xúc (12 câu): câu trả lời và kết quả được lưu trong trình duyệt trên thiết bị của bạn (localStorage), không gửi về máy chủ. Khi bạn yêu cầu nhận kết quả qua email, trình duyệt gửi email của bạn kèm một mã ngắn gồm 12 câu trả lời để máy chủ tính lại kết quả và viết thư; mã này cũng nằm trong link mở lại kết quả. Tấm bưu thiếp lúc 20:00 được hẹn giờ qua dịch vụ gửi thư Brevo và chỉ gửi một lần. Lựa chọn "Đúng / Chưa đúng / Không chắc" trên trang kết quả chỉ lưu trên máy của bạn.
• Khi bạn yêu cầu nhận kết quả qua email, hộp thư của AIMIND cũng nhận một thông báo gồm email của bạn, tên bài, tên kết quả, thời gian gửi và số điện thoại nếu bạn có nhập. Thông báo không kèm câu trả lời từng câu. Bạn có thể yêu cầu xóa thông báo này qua aimind.hcm@gmail.com.
• Cảm xúc hôm nay (ghi nhận nhanh): lựa chọn cảm xúc, mức độ và ghi chú chỉ được giữ tạm trong sessionStorage của trình duyệt ở phiên này, không gửi về máy chủ.
• Khung chat: câu thường gặp được trả lời ngay trên máy của bạn và không gửi về AIMIND. Khi bạn điền email và bấm gửi để người của AIMIND trả lời, lời nhắn và email, kèm số điện thoại, họ tên nếu bạn có ghi, được chuyển thành email tới hộp thư của AIMIND, qua nhà cung cấp gửi thư Brevo (Gmail làm dự phòng). Bạn nhận một email xác nhận. Website không lưu lại nội dung này.
• Khoảng trời chung: tên tiểu hành tinh (nếu bạn đặt), lựa chọn hiển thị và nội dung đèn bạn viết. Ở phiên bản hiện tại, các thông tin này chỉ lưu trong trình duyệt của bạn (localStorage) và không được gửi về máy chủ của AIMIND. Khi tính năng thả đèn công khai được mở chính thức, chúng tôi sẽ cập nhật chính sách này trước khi bắt đầu lưu nội dung đèn trên máy chủ.
• Link mở lại tiểu hành tinh trong email kết quả: link chứa tỷ lệ điểm của sáu xu hướng trong Bản đồ nội tâm, không chứa email hay tên của bạn. Ai có link đều xem được tiểu hành tinh đó, nên hãy cẩn thận khi chuyển tiếp email.
• Thông tin kỹ thuật tối thiểu có thể được nhà cung cấp hosting xử lý để vận hành và bảo vệ website.`,
  },
  {
    title: "2. Mục đích sử dụng thông tin",
    content: `Thông tin thu thập được sử dụng để:

• Gửi kết quả và gợi ý thực hành khi bạn chủ động yêu cầu.
• Gửi một email nhắc làm lại Bản đồ nội tâm sau 30 ngày, chỉ khi bạn tự đánh dấu ô "Nhắc mình làm lại sau 30 ngày". Khi đó AIMIND lưu email của bạn và ngày hẹn trong danh bạ Brevo (không lưu tên, kết quả hay câu trả lời, không thêm vào danh sách bản tin). Sau khi gửi lời nhắc, ngày hẹn được đánh dấu đã gửi; bạn có thể tắt lời nhắc bằng link trong email hoặc yêu cầu xóa email qua aimind.hcm@gmail.com.
• Phản hồi lời nhắn, yêu cầu hỗ trợ hoặc liên hệ của bạn. AIMIND không dùng thông tin này để gửi tiếp thị. Bạn có thể yêu cầu xóa qua aimind.hcm@gmail.com.
• Vận hành, bảo vệ và khắc phục sự cố của website.

• Hiển thị đèn bạn chọn chia sẻ trong Khoảng trời chung (khi tính năng này lưu trên máy chủ).

AIMIND chỉ gửi nội dung tiếp thị khi có sự đồng ý riêng của bạn. Email bạn nhập để nhận kết quả không tự động được thêm vào danh sách nhận bản tin; bạn cần đánh dấu đồng ý riêng, và mọi email tiếp thị đều có liên kết hủy đăng ký.`,
  },
  {
    title: "3. Chia sẻ thông tin",
    content: `AIMIND cam kết không bán, cho thuê hoặc chia sẻ thông tin cá nhân của bạn với bên thứ ba vì mục đích thương mại.

Chúng tôi chỉ chia sẻ thông tin trong các trường hợp:
• Với các đối tác cung cấp dịch vụ để vận hành website: Vercel (hosting, phân tích truy cập), Microsoft Clarity (phân tích hành vi trên trang) và nhà cung cấp dịch vụ gửi email (Brevo, Gmail làm dự phòng). Các bên này có thể xử lý dữ liệu ở nước ngoài.
• Khi có yêu cầu pháp lý từ cơ quan có thẩm quyền.`,
  },
  {
    title: "4. Bảo mật dữ liệu",
    content: `Chúng tôi áp dụng các biện pháp bảo mật phù hợp để bảo vệ thông tin của bạn, bao gồm kết nối HTTPS và giới hạn quyền truy cập.

Tuy nhiên, không có hệ thống nào hoàn toàn an toàn. Nếu phát hiện sự cố ảnh hưởng đến dữ liệu cá nhân, AIMIND sẽ xử lý và thông báo theo quy định áp dụng.`,
  },
  {
    title: "5. Quyền của bạn",
    content: `Bạn có quyền:

• Yêu cầu xem thông tin chúng tôi đang lưu trữ về bạn.
• Yêu cầu chỉnh sửa hoặc xóa thông tin của bạn.
• Yêu cầu ngừng nhận nội dung không thiết yếu bất kỳ lúc nào bằng cách liên hệ với AIMIND.
• Khiếu nại nếu bạn cho rằng quyền riêng tư của mình bị xâm phạm.

• Xóa đèn của chính bạn bất kỳ lúc nào (trong mục "Đèn của tôi" ở Khoảng trời chung); sau khi xóa, nội dung không còn hiển thị cho người khác.

Để thực hiện các quyền này, liên hệ: aimind.hcm@gmail.com. Chúng tôi sẽ phản hồi trong thời gian hợp lý.`,
  },
  {
    title: "6. Khoảng trời chung và đèn ẩn danh",
    content: `Khoảng trời chung là không gian để bạn thả và nhận đèn ẩn danh.

• Không cần tài khoản hay email để thả hoặc nhận đèn.
• Đừng viết thông tin định danh (họ tên đầy đủ, số điện thoại, địa chỉ, tài khoản mạng xã hội) hay thông tin của người khác trong đèn.
• Đèn chỉ hiển thị cho người khác khi bạn chủ động chọn chia sẻ. Bạn có thể giữ đèn ở chế độ riêng tư.
• AIMIND có quyền ẩn hoặc gỡ nội dung vi phạm (quấy rối, thù ghét, quảng cáo, thông tin cá nhân của người khác, nội dung gây hại).
• Khoảng trời chung là không gian chia sẻ cảm xúc, không phải dịch vụ hỗ trợ khẩn cấp hay tư vấn tâm lý. Nếu bạn hoặc ai đó đang gặp nguy hiểm, hãy liên hệ ngay người thân, cơ sở y tế hoặc số khẩn cấp tại địa phương (113, 115).
• Website dành cho người từ 16 tuổi trở lên. Nếu bạn dưới 16 tuổi, hãy dùng cùng người giám hộ.`,
  },
  {
    title: "7. Cookie",
    content: `Bản đồ nội tâm lưu kết quả lần này và lần làm trước trong trình duyệt (sessionStorage và localStorage) để bạn mở lại và so sánh trên thiết bị này; Nhật ký thực hành lưu câu trả lời của bạn trong localStorage, chỉ trên thiết bị này và không gửi đi đâu; Thời tiết cảm xúc lưu kết quả lần này và lần trước trong localStorage và bản làm dở trong sessionStorage; Cảm xúc hôm nay dùng sessionStorage; Khoảng trời chung dùng localStorage để nhớ tên tiểu hành tinh và lựa chọn của bạn trên thiết bị này; lời mời chat nhớ trong localStorage và sessionStorage rằng bạn đã thấy hoặc đã tắt, để không hiện lại nhiều lần. AIMIND không cài cookie quảng cáo. Website dùng Vercel Analytics để đếm lượt truy cập tổng hợp và Microsoft Clarity để hiểu cách người dùng lướt, bấm và cuộn trên trang (bản ghi phiên, bản đồ nhiệt). Clarity có thể đặt cookie phân tích. Chúng tôi ghi nhận một số hành động ẩn danh như bắt đầu hoặc hoàn thành bài test, không kèm email, số điện thoại, đáp án hay kết quả của bạn. Chúng tôi che phần nội dung kết quả bài test và các ô nhập liệu khỏi bản ghi; Clarity không dùng để nhận diện cá nhân. Bạn có thể chặn cookie phân tích trong cài đặt trình duyệt hoặc dùng chế độ ẩn danh. Chi tiết về Clarity: https://clarity.microsoft.com/terms.`,
  },
  {
    title: "8. Thay đổi chính sách",
    content: `AIMIND có thể cập nhật Chính sách Bảo mật này theo thời gian. Khi có thay đổi quan trọng, chúng tôi sẽ thông báo qua email hoặc thông báo nổi bật trên website. Ngày cập nhật gần nhất sẽ được hiển thị phía trên.`,
  },
];

// Bầu trời đèn chung (Bước 1). Khi DEN_CHUNG_BAT=1 trên Vercel, chính sách đổi cùng lần triển khai bật tính năng,
// để chữ trên trang này luôn khớp với việc web đang làm.
const DEN_CHUNG_BAT = process.env.DEN_CHUNG_BAT?.trim() === "1";
// Bản thử nghiệm tự do (Hằng chọn 20/12/2026): đèn bay ngay, có góc trò chuyện chung, chưa có người duyệt.
const TU_DO = DEN_CHUNG_BAT && process.env.DEN_CHUNG_CHE_DO?.trim() === "tu-do";
const DOI_KHI_BAT: [string, string][] = [
  [
    "Ở phiên bản hiện tại, các thông tin này chỉ lưu trong trình duyệt của bạn (localStorage) và không được gửi về máy chủ của AIMIND. Khi tính năng thả đèn công khai được mở chính thức, chúng tôi sẽ cập nhật chính sách này trước khi bắt đầu lưu nội dung đèn trên máy chủ.",
    "Đèn bạn giữ riêng tư chỉ lưu trong trình duyệt của bạn (localStorage) và không được gửi đi. Chỉ khi bạn tự tích ô \"Thả lên bầu trời chung\", AIMIND mới lưu trên máy chủ: lời đèn, loại đèn, giờ thả, trạng thái duyệt và các loại tín hiệu đèn nhận được. Không lưu kèm email, tên hay địa chỉ IP. Địa chỉ IP chỉ được dùng dưới dạng mã băm, đổi mỗi ngày, để giới hạn số đèn gửi đi. Đèn tự xóa khỏi máy chủ sau 30 ngày kể từ lúc thả. Dữ liệu được lưu hộ bởi nhà cung cấp hạ tầng Upstash (qua Vercel), chỉ để vận hành tính năng này.",
  ],
  [
    "• Hiển thị đèn bạn chọn chia sẻ trong Khoảng trời chung (khi tính năng này lưu trên máy chủ).",
    "• Hiển thị đèn bạn chọn thả lên bầu trời chung cho người khác đọc, sau khi người duyệt của AIMIND xem qua. Người duyệt nhận lời đèn qua email để duyệt. Đèn có dấu hiệu người viết đang gặp nguy hiểm không được lưu hay hiển thị.",
  ],
  [
    "• Đèn chỉ hiển thị cho người khác khi bạn chủ động chọn chia sẻ. Bạn có thể giữ đèn ở chế độ riêng tư.",
    "• Đèn chỉ hiển thị cho người khác khi bạn chủ động tích ô \"Thả lên bầu trời chung\" và người duyệt đã xem qua. Mặc định đèn ở chế độ riêng tư.\n• Nếu lời đèn nói về sức khỏe tinh thần của bạn, đó có thể là dữ liệu cá nhân nhạy cảm. Tích ô thả lên bầu trời chung là bạn đồng ý cho AIMIND lưu và hiển thị nội dung đó như trên. Bạn rút lại đồng ý bằng cách chuyển đèn về riêng tư hoặc xóa đèn.\n• Người đọc chỉ gửi được ba tín hiệu nhẹ; người thả chỉ biết loại tín hiệu đã nhận, không biết ai gửi và không có số đếm. Ai cũng có thể báo cáo một chiếc đèn; đèn bị báo cáo được ẩn ngay và chờ xem lại.",
  ],
];
const DOI_KHI_TU_DO: [string, string][] = [
  DOI_KHI_BAT[0],
  [
    DOI_KHI_BAT[1][0],
    "• Hiển thị đèn bạn chọn thả lên bầu trời chung và tin bạn gửi trong góc trò chuyện chung cho người khác đọc. Trong thời gian thử nghiệm, đèn và tin hiện ngay, chưa có người duyệt trước. Đèn và tin có dấu hiệu người viết đang gặp nguy hiểm không được lưu hay hiển thị.",
  ],
  [
    DOI_KHI_BAT[2][0],
    "• Đèn chỉ hiển thị cho người khác khi bạn chủ động tích ô \"Thả lên bầu trời chung\". Mặc định đèn ở chế độ riêng tư. Trong thời gian thử nghiệm, đèn chung hiện ngay, chưa có người duyệt trước.\n• Góc trò chuyện chung: tin nhắn hiện ngay cho mọi người đang xem, dưới một biệt danh ngẫu nhiên do AIMIND đặt. AIMIND lưu nội dung tin, giờ gửi và biệt danh, không lưu tên, email hay IP cùng tin; chỉ giữ 200 tin gần nhất và không hiện tin cũ hơn 7 ngày.\n• Tin nhắn riêng theo đèn: người nhận đèn có thể nhắn riêng cho người thả đèn, và người thả đèn có thể trả lời. Chỉ hai người đó đọc được, cả hai đều ẩn danh. AIMIND lưu nội dung tin và giờ gửi, không lưu tên, email hay IP cùng tin. Cuộc trò chuyện tự xóa khi chiếc đèn hết hạn (tối đa 30 ngày), trừ khi cả hai người cùng chọn \"Giữ liên lạc\": khi đó cuộc trò chuyện được giữ thêm 180 ngày tính từ tin cuối, và trở về hạn của đèn ngay khi một người bỏ chọn. Mỗi bên có thể chặn hoặc báo cáo để dừng cuộc trò chuyện.\n• Số người đọc và tín hiệu: khi có người mở đọc đèn chung hoặc gửi tín hiệu, AIMIND đếm số lượt (mỗi người tính một lần mỗi ngày, nhận biết bằng mã băm IP đổi mỗi ngày) và ghi giờ của tín hiệu. Chỉ người thả đèn thấy các con số này trong mục \"Hôm nay của bạn\", không biết ai đã đọc hay gửi. Số đếm xóa cùng chiếc đèn.\n• Lưu tiểu hành tinh qua email (khi bạn tự nhập email trong mục \"Hôm nay của bạn\"): AIMIND cất một bản sao dữ liệu vũ trụ trên máy bạn (tên tiểu hành tinh, đèn, biệt danh, khóa của các cuộc trò chuyện riêng) dưới một mã ngẫu nhiên, rồi gửi link chứa mã đó tới email bạn nhập, qua nhà cung cấp gửi thư Brevo. AIMIND không lưu địa chỉ email này, chỉ giữ dạng băm trong một ngày để giới hạn số thư. Kết quả các bài khám phá không nằm trong bản sao. Máy đã lưu tự cập nhật bản sao; bản sao tự xóa sau 180 ngày không dùng. Ai có link đều mở được, nên hãy giữ thư như một chiếc chìa khóa.\n• Nếu lời đèn hay tin nhắn nói về sức khỏe tinh thần của bạn, đó có thể là dữ liệu cá nhân nhạy cảm. Tích ô thả lên bầu trời chung, hoặc gửi tin trong góc trò chuyện, là bạn đồng ý cho AIMIND lưu và hiển thị nội dung đó như trên. Bạn rút lại đồng ý với đèn bằng cách chuyển đèn về riêng tư hoặc xóa đèn; với tin nhắn, liên hệ aimind.hcm@gmail.com để xóa.\n• Bình luận dưới bài Blog: bình luận hiện ngay cho mọi người đọc bài, dưới tên hiển thị bạn tự ghi (có thể để trống). AIMIND lưu nội dung, tên hiển thị và giờ gửi, không lưu email hay IP cùng bình luận; mỗi bài giữ 500 bình luận gần nhất. Muốn xóa bình luận của mình, liên hệ aimind.hcm@gmail.com.\n• Ai cũng có thể báo cáo một chiếc đèn, một tin nhắn hay một bình luận; nội dung bị báo cáo được ẩn ngay.",
  ],
];
const DOI = TU_DO ? DOI_KHI_TU_DO : DOI_KHI_BAT;
const sections = DEN_CHUNG_BAT
  ? sectionsGoc.map((sec) => ({ ...sec, content: DOI.reduce((c, [cu, moi]) => c.replace(cu, moi), sec.content) }))
  : sectionsGoc;

export default function ChinhSachBaoMatPage() {
  return (
    <>
      <main style={{ flex: 1, backgroundColor: "#FAF9F6", minHeight: "calc(100vh - 64px)" }}>
        {/* Header */}
        <section
          style={{
            background: "linear-gradient(135deg, #22384F 0%, #192B43 100%)",
            padding: "5rem 0 3rem",
            textAlign: "center",
          }}
        >
          <div className="container-main">
            <h1
              style={{
                color: "white",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                fontWeight: 800,
                marginBottom: "0.75rem",
              }}
            >
              Chính sách Bảo mật
            </h1>
            <p style={{ color: "#94A3B8", fontSize: "14px" }}>
              Cập nhật lần cuối: Tháng 12, 2026
            </p>
          </div>
        </section>

        {/* Content */}
        <section style={{ padding: "4rem 0" }}>
          <div className="container-main" style={{ maxWidth: "720px" }}>
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "20px",
                padding: "3rem",
                border: "1px solid #E7E2D6",
              }}
            >
              <p
                style={{
                  color: "#334155",
                  fontSize: "15px",
                  lineHeight: 1.85,
                  marginBottom: "2.5rem",
                  paddingBottom: "2rem",
                  borderBottom: "1px solid #E7E2D6",
                }}
              >
                AIMIND (vận hành bởi Hanna Dang) cam kết bảo vệ quyền riêng tư của bạn.
                Chính sách này giải thích cách chúng tôi thu thập, sử dụng và bảo vệ thông tin
                khi bạn sử dụng website aimind.com.vn.
              </p>

              {sections.map((section) => (
                <div key={section.title} style={{ marginBottom: "2.5rem" }}>
                  <h2
                    style={{
                      color: "#192B43",
                      fontFamily: "'Be Vietnam Pro', sans-serif",
                      fontWeight: 700,
                      fontSize: "17px",
                      marginBottom: "1rem",
                    }}
                  >
                    {section.title}
                  </h2>
                  <p
                    style={{
                      color: "#334155",
                      fontSize: "14px",
                      lineHeight: 1.9,
                      whiteSpace: "pre-line" as const,
                    }}
                  >
                    {section.content}
                  </p>
                </div>
              ))}

              <div
                style={{
                  backgroundColor: "#FAF9F6",
                  borderRadius: "12px",
                  padding: "1.5rem",
                  marginTop: "2rem",
                }}
              >
                <p style={{ color: "#64748B", fontSize: "13px", lineHeight: 1.75 }}>
                  <strong style={{ color: "#192B43" }}>Liên hệ:</strong> Mọi thắc mắc về chính sách bảo mật,
                  vui lòng gửi email đến <strong>aimind.hcm@gmail.com</strong>.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
