// Danh sách nhắc lại từng câu trả lời, nhóm theo chiều.
export default function Observations({ views }: { views: { key: string; label: string; observations: { itemId: string; text: string; hasData: boolean }[] }[] }) {
  return (
    <div style={{ display: "grid", gap: "12px" }}>
      {views.map((v) => (
        <div key={v.key}>
          <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "4px" }}>{v.label}</p>
          <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "grid", gap: "4px" }}>
            {v.observations.map((o) => <li key={o.itemId} style={{ color: o.hasData ? "#1F3550" : "#94A3B8", fontSize: "14px", lineHeight: 1.6 }}>{o.text}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
