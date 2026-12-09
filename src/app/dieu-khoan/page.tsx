
const sections = [
  {
    title: "1. Chấp nhận điều khoản",
    content: `Bằng cách truy cập và sử dụng website aimind.com.vn, bạn đồng ý bị ràng buộc bởi các Điều khoản Dịch vụ này. Nếu bạn không đồng ý, vui lòng không sử dụng website.`,
  },
  {
    title: "2. Dịch vụ cung cấp",
    content: `AIMIND cung cấp:

• Bản đồ nội tâm miễn phí và kết quả phân tích.
• Khoảng trời chung: không gian thả và nhận đèn ẩn danh, cùng tiểu hành tinh cá nhân.
• Nội dung bài viết, video và tài liệu về tâm lý hành vi.
• Khóa học trực tuyến Bản Đồ Nội Tâm Chuyên Sâu.
• Dịch vụ coaching 1-1 với Hanna Dang.`,
  },
  {
    title: "3. Sử dụng hợp lệ",
    content: `Bạn đồng ý sử dụng website cho mục đích cá nhân, không thương mại. Bạn không được:

• Sao chép, phân phối hoặc bán nội dung của AIMIND mà không có sự cho phép bằng văn bản.
• Sử dụng website để gây hại, quấy rối hoặc lừa đảo người khác.
• Cố gắng xâm phạm bảo mật của hệ thống.
• Thu thập dữ liệu người dùng khác từ website.`,
  },
  {
    title: "4. Nội dung bạn đăng trong Khoảng trời chung",
    content: `• Bạn chịu trách nhiệm về nội dung đèn mình viết và chỉ nên chia sẻ điều bạn thấy an toàn khi để người lạ đọc.
• Không đăng nội dung quấy rối, thù ghét, đe dọa, quảng cáo, thông tin định danh của bạn hay của người khác, hoặc nội dung hướng dẫn tự hại.
• Khi bạn chọn chia sẻ đèn, bạn cho phép AIMIND hiển thị nội dung đó ẩn danh trong Khoảng trời chung. Bạn có thể xóa đèn của mình bất kỳ lúc nào.
• AIMIND có quyền ẩn, gỡ nội dung hoặc hạn chế truy cập khi nội dung vi phạm các quy định trên.
• Khoảng trời chung không phải dịch vụ khẩn cấp hay tư vấn tâm lý. Khi cần hỗ trợ khẩn cấp, hãy liên hệ người thân, cơ sở y tế hoặc số 113, 115.
• Website dành cho người từ 16 tuổi trở lên.`,
  },
  {
    title: "5. Thanh toán và hoàn tiền",
    content: `Khóa học và dịch vụ coaching có phí. Khi đăng ký:

• Học phí được thanh toán trước qua chuyển khoản ngân hàng.
• Sau khi xác nhận thanh toán, quyền truy cập sẽ được kích hoạt trong 24 giờ.

Chính sách hoàn tiền: Hoàn 100% trong vòng 7 ngày kể từ ngày mua nếu bạn chưa hoàn thành quá 2 module đầu tiên. Liên hệ aimind.hcm@gmail.com để yêu cầu hoàn tiền.`,
  },
  {
    title: "6. Quyền sở hữu trí tuệ",
    content: `Toàn bộ nội dung trên website — bao gồm văn bản, hình ảnh, video, thiết kế, framework Bản Đồ Nội Tâm — là tài sản của AIMIND và được bảo vệ bởi luật sở hữu trí tuệ Việt Nam.

Bạn được phép chia sẻ nội dung với điều kiện ghi rõ nguồn "AIMIND - aimind.com.vn".`,
  },
  {
    title: "7. Giới hạn trách nhiệm",
    content: `Nội dung trên AIMIND mang tính giáo dục và tham khảo, không thay thế tư vấn tâm lý lâm sàng hay điều trị y tế chuyên nghiệp.

AIMIND không chịu trách nhiệm cho:
• Các quyết định cá nhân bạn đưa ra dựa trên nội dung website.
• Gián đoạn dịch vụ do sự cố kỹ thuật ngoài tầm kiểm soát.`,
  },
  {
    title: "8. Thay đổi điều khoản",
    content: `AIMIND có quyền thay đổi các Điều khoản này bất kỳ lúc nào. Thay đổi quan trọng sẽ được thông báo qua email hoặc thông báo nổi bật trên website ít nhất 7 ngày trước khi có hiệu lực.`,
  },
  {
    title: "9. Luật áp dụng",
    content: `Các Điều khoản này chịu sự điều chỉnh của pháp luật Việt Nam. Mọi tranh chấp sẽ được giải quyết theo thẩm quyền của tòa án có thẩm quyền tại Việt Nam.`,
  },
];

export default function DieuKhoanPage() {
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
              Điều khoản Dịch vụ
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
                Vui lòng đọc kỹ các Điều khoản Dịch vụ này trước khi sử dụng website và dịch vụ của AIMIND.
                Chúng tôi cố gắng viết điều khoản bằng ngôn ngữ rõ ràng và dễ hiểu.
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
                  <strong style={{ color: "#192B43" }}>Câu hỏi?</strong> Liên hệ chúng tôi tại{" "}
                  <strong>aimind.hcm@gmail.com</strong>. Chúng tôi luôn sẵn sàng
                  giải thích rõ hơn về bất kỳ điều khoản nào.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
