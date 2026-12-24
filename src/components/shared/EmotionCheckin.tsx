"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/track";
import { CHECKIN, EMOTIONS, LEVELS, nhanCheckin } from "@/data/checkin";
import type { NgonNgu } from "@/data/ngon-ngu";

// Cảm xúc hôm nay — check-in 15–30 giây, độc lập với bài Thời tiết cảm xúc.
// Không phải bài test: không tính điểm, không suy ra gì từ lựa chọn, không gửi đi đâu.
// Chỉ giữ tạm trong sessionStorage của trình duyệt, người dùng xóa được.

const KEY = "aimind_checkin";
const FONT = "'Be Vietnam Pro', sans-serif";

type Saved = { at: string; emotions: string[]; level: string | null; note: string };

export default function EmotionCheckin({ lang = "vi" }: { lang?: NgonNgu }) {
  const T = CHECKIN[lang];
  const nhan = (ma: string) => nhanCheckin(ma, lang);
  const [open, setOpen] = useState(false);
  const [emotions, setEmotions] = useState<string[]>([]);
  const [level, setLevel] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState<Saved | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw) as Saved;
        if (Array.isArray(s.emotions)) setSaved(s);
      }
    } catch {}
  }, []);

  function toggle(e: string) {
    setEmotions((cur) => (cur.includes(e) ? cur.filter((x) => x !== e) : [...cur, e]));
  }
  function save() {
    if (emotions.length === 0) return;
    const s: Saved = { at: new Date().toISOString(), emotions, level, note: note.trim().slice(0, 300) };
    try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch {}
    setSaved(s); setOpen(false);
    track("checkin_saved");
  }
  function clear() {
    try { sessionStorage.removeItem(KEY); } catch {}
    setSaved(null); setEmotions([]); setLevel(null); setNote("");
  }

  return (
    <section aria-labelledby="checkin-h" data-clarity-mask="true" style={{ background: "white", border: "1px solid #E7E2D6", borderRadius: "20px", padding: "1.5rem" }}>
      <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.4rem" }}>{T.eyebrow}</p>
      <h2 id="checkin-h" style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.15rem", fontWeight: 800, marginBottom: "0.4rem" }}>{T.title}</h2>
      <p style={{ color: "#475569", fontSize: "14px", lineHeight: 1.7, marginBottom: "1rem" }}>
        {T.lead}
      </p>

      {saved && !open && (
        <div role="status" style={{ background: "#F1EBDD", borderRadius: "12px", padding: "12px 14px", fontSize: "14px", color: "#192B43", marginBottom: "1rem", lineHeight: 1.6 }}>
          {T.daGhi} {new Date(saved.at).toLocaleTimeString(T.gio, { hour: "2-digit", minute: "2-digit" })}: {saved.emotions.map(nhan).join(", ").toLowerCase()}
          {saved.level ? ` (${nhan(saved.level).toLowerCase()})` : ""}. {T.camOn}
          <button type="button" onClick={clear} style={{ marginLeft: "10px", background: "none", border: "none", color: "#192B43", textDecoration: "underline", cursor: "pointer", fontSize: "13px", padding: 0 }}>{T.xoa}</button>
        </div>
      )}

      {!open && (
        <button type="button" onClick={() => setOpen(true)} style={primary}>{saved ? T.ghiLai : T.mo}</button>
      )}

      {open && (
        <div>
          <fieldset style={{ border: "none", padding: 0, margin: "0 0 1rem" }}>
            <legend style={{ color: "#192B43", fontWeight: 700, fontSize: "14px", marginBottom: "8px" }}>{T.hoiCamXuc}</legend>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {EMOTIONS.map((e) => {
                const on = emotions.includes(e);
                return (
                  <button key={e} type="button" aria-pressed={on} onClick={() => toggle(e)} style={chip(on)}>{nhan(e)}</button>
                );
              })}
            </div>
          </fieldset>
          <fieldset style={{ border: "none", padding: 0, margin: "0 0 1rem" }}>
            <legend style={{ color: "#192B43", fontWeight: 700, fontSize: "14px", marginBottom: "8px" }}>{T.hoiMucDo}</legend>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {LEVELS.map((l) => (
                <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(level === l ? null : l)} style={chip(level === l)}>{nhan(l)}</button>
              ))}
            </div>
          </fieldset>
          <label style={{ display: "block", color: "#192B43", fontWeight: 700, fontSize: "14px", marginBottom: "8px" }} htmlFor="checkin-note">{T.ghiChu}</label>
          <textarea id="checkin-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} rows={3}
            style={{ width: "100%", boxSizing: "border-box", border: "2px solid #E7E2D6", borderRadius: "12px", padding: "10px 12px", fontSize: "15px", fontFamily: "'Inter', sans-serif", resize: "vertical", marginBottom: "1rem" }} />
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button type="button" onClick={save} disabled={emotions.length === 0} style={{ ...primary, opacity: emotions.length === 0 ? 0.5 : 1, cursor: emotions.length === 0 ? "default" : "pointer" }}>{T.luu}</button>
            <button type="button" onClick={() => setOpen(false)} style={{ background: "none", border: "1px solid #CBD5E1", color: "#192B43", borderRadius: "999px", padding: "12px 22px", fontSize: "14px", cursor: "pointer", fontFamily: FONT }}>{T.boQua}</button>
          </div>
        </div>
      )}
      <p style={{ color: "#94A3B8", fontSize: "12px", lineHeight: 1.6, marginTop: "1rem", marginBottom: 0 }}>
        {T.riengTu}
      </p>
    </section>
  );
}

const primary: React.CSSProperties = { background: "linear-gradient(135deg,#D2B67F,#B99A61)", color: "#192B43", border: "none", borderRadius: "999px", padding: "12px 26px", fontSize: "15px", fontWeight: 700, cursor: "pointer", fontFamily: FONT };
function chip(on: boolean): React.CSSProperties {
  return { padding: "10px 16px", borderRadius: "999px", border: on ? "2px solid #192B43" : "2px solid #E7E2D6", background: on ? "#F1EBDD" : "white", color: "#192B43", fontSize: "14px", fontWeight: on ? 700 : 500, cursor: "pointer", fontFamily: "'Inter', sans-serif", minHeight: "44px" };
}
