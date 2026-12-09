
const sections = [
  {
    title: "1. Thông tin chúng tôi thu thập",
    content: `Khi bạn sử dụng website AIMIND, chúng tôi có thể thu thập các thông tin sau:

• Thông tin bạn chủ động cung cấp: địa chỉ email, số điện thoại tùy chọn khi yêu cầu nhận kết quả hoặc khi liên hệ.
• Mô thức nổi bật được gửi cùng yêu cầu nhận kết quả. Câu trả lời và điểm chi tiết của Bản đồ nội tâm được giữ trong phiên của trình duyệt và không được gửi qua API email.
• Thông tin kỹ thuật tối thiểu có thể được nhà cung cấp hosting xử lý để vận hành và bảo vệ website.`,
  },
  {
    title: "2. Mục đích sử dụng thông tin",
    content: `Thông tin thu thập được sử dụng để:

• Gửi kết quả và gợi ý thực hành khi bạn chủ động yêu cầu.
• Phản hồi yêu cầu hỗ trợ hoặc liên hệ của bạn.
• Vận hành, bảo vệ và khắc phục sự cố của website.

AIMIND chỉ gửi nội dung tiếp thị khi có sự đồng ý riêng của bạn.`,
  },
  {
    title: "3. Chia sẻ thông tin",
    content: `AIMIND cam kết không bán, cho thuê hoặc chia sẻ thông tin cá nhân của bạn với bên thứ ba vì mục đích thương mại.

Chúng tôi chỉ chia sẻ thông tin trong các trường hợp:
• Với các đối tác cung cấp dịch vụ (email, lưu trữ) để vận hành website.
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

Để thực hiện các quyền này, liên hệ: aimind.hcm@gmail.com`,
  },
  {
    title: "6. Cookie",
    content: `Bản đồ nội tâm hiện sử dụng sessionStorage của trình duyệt để giữ kết quả hợp lệ trong phiên. AIMIND không cài cookie quảng cáo. Website dùng Vercel Analytics để đếm lượt truy cập tổng hợp và Microsoft Clarity để hiểu cách người dùng lướt, bấm và cuộn trên trang (bản ghi phiên, bản đồ nhiệt). Clarity có thể đặt cookie phân tích. Chúng tôi ghi nhận một số hành động ẩn danh như bắt đầu hoặc hoàn thành bài test, không kèm email, số điện thoại, đáp án hay kết quả của bạn. Chúng tôi che phần nội dung kết quả bài test và các ô nhập liệu khỏi bản ghi; Clarity không dùng để nhận diện cá nhân. Bạn có thể chặn cookie phân tích trong cài đặt trình duyệt hoặc dùng chế độ ẩn danh. Chi tiết về Clarity: https://clarity.microsoft.com/terms.`,
  },
  {
    title: "7. Thay đổi chính sách",
    content: `AIMIND có thể cập nhật Chính sách Bảo mật này theo thời gian. Khi có thay đổi quan trọng, chúng tôi sẽ thông báo qua email hoặc thông báo nổi bật trên website. Ngày cập nhật gần nhất sẽ được hiển thị phía trên.`,
  },
];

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
                  vui lòng gửi email đến <strong>aimind.hcm@gmail.com</strong> hoặc nhắn tin qua Zalo <strong>0848270819</strong>.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
