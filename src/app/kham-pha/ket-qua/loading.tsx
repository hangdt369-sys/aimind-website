// Next.js App Router: hiện khi ket-qua page đang load

export default function LoadingKetQua() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#FAF9F6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            width: "56px", height: "56px", borderRadius: "50%",
            border: "3px solid #E7E2D6", borderTopColor: "#192B43",
            margin: "0 auto 1.5rem",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <p style={{ color: "#94A3B8", fontSize: "15px" }}>Đang tải kết quả...</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}
