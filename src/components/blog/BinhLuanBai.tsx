"use client";
import { useCallback, useEffect, useState } from "react";
import s from "./blog.module.css";
import { BL_DAI_TOI_DA, BL_TEN_TOI_DA, CAM_XUC_BAI, type BinhLuan } from "@/lib/blog-binh-luan";

const LOI: Record<string, string> = {
  ngan: "Bạn viết thêm một chút nhé.",
  dai: `Bình luận dài quá ${BL_DAI_TOI_DA} ký tự, bạn rút gọn giúp nhé.`,
  "lien-he": "Để giữ an toàn cho mọi người, bình luận không kèm số điện thoại, email hay đường link.",
  ten: "Tên hiển thị chưa dùng được, bạn đổi tên khác nhé.",
  nhanh: "Bạn vừa gửi xong, đợi vài giây rồi gửi tiếp nhé.",
  nhieu: "Hôm nay bạn đã gửi khá nhiều, nghỉ một chút rồi quay lại nhé.",
  tat: "Khung bình luận đang tạm nghỉ.",
  loi: "Chưa gửi được, bạn thử lại sau ít phút nhé.",
};
const CHAM_SOC =
  "Bình luận này không hiện công khai. Nếu bạn đang thấy quá sức, hãy gọi ngay 115 hoặc nói với một người bạn tin tưởng ở gần. Bạn không phải một mình đi qua chuyện này.";

const KHOA_TEN = "aimind_blog_ten";
const KHOA_CX = (bai: string) => `aimind_blog_cx_${bai}`;

function ngayGio(t: number): string {
  const d = new Date(t);
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

export default function BinhLuanBai({ bai }: { bai: string }) {
  const [bat, setBat] = useState<boolean | null>(null);
  const [ds, setDs] = useState<BinhLuan[]>([]);
  const [cx, setCx] = useState<number[]>(CAM_XUC_BAI.map(() => 0));
  const [daChon, setDaChon] = useState<number[]>([]);
  const [ten, setTen] = useState("");
  const [text, setText] = useState("");
  const [tl, setTl] = useState<BinhLuan | null>(null);
  const [dangGui, setDangGui] = useState(false);
  const [bao, setBao] = useState("");

  const tai = useCallback(async () => {
    try {
      const r = await fetch(`/api/blog/binh-luan?bai=${encodeURIComponent(bai)}`, { cache: "no-store" });
      const d = (await r.json()) as { bat: boolean; binhLuan: BinhLuan[]; camXuc: number[] };
      setBat(d.bat);
      setDs(d.binhLuan || []);
      if (d.camXuc?.length) setCx(d.camXuc);
    } catch {
      setBat(false);
    }
  }, [bai]);

  useEffect(() => {
    tai();
    try {
      setTen(localStorage.getItem(KHOA_TEN) || "");
      setDaChon(JSON.parse(localStorage.getItem(KHOA_CX(bai)) || "[]"));
    } catch {}
  }, [bai, tai]);

  const gui = async (body: Record<string, unknown>) => {
    const r = await fetch("/api/blog/binh-luan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ bai, ...body }) });
    return { ok: r.ok, data: (await r.json().catch(() => ({}))) as Record<string, unknown> };
  };

  const chonCx = async (k: number) => {
    if (daChon.includes(k)) return;
    const moi = [...daChon, k];
    setDaChon(moi);
    setCx((c) => c.map((n, i) => (i === k ? n + 1 : n)));
    try { localStorage.setItem(KHOA_CX(bai), JSON.stringify(moi)); } catch {}
    await gui({ loai: "cam-xuc", k }).catch(() => {});
  };

  const dang = async (e: React.FormEvent) => {
    e.preventDefault();
    if (dangGui) return;
    setDangGui(true);
    setBao("");
    try { localStorage.setItem(KHOA_TEN, ten.trim()); } catch {}
    try {
      const { ok, data } = await gui({ text, ten, tl: tl?.id });
      if (ok) {
        setDs((d) => [...d, data as unknown as BinhLuan]);
        setText("");
        setTl(null);
        setBao("Cảm ơn bạn đã để lại đôi dòng.");
      } else {
        setBao(data.loi === "cham-soc" ? CHAM_SOC : LOI[String(data.loi)] || LOI.loi);
      }
    } catch {
      setBao(LOI.loi);
    }
    setDangGui(false);
  };

  const baoCao = async (id: string) => {
    if (!window.confirm("Ẩn bình luận này vì không phù hợp?")) return;
    setDs((d) => d.filter((b) => b.id !== id));
    await gui({ loai: "bao-cao", id }).catch(() => {});
  };

  const timBl = (id?: string) => (id ? ds.find((b) => b.id === id) : undefined);

  return (
    <>
      <section className={s.khoi} aria-labelledby="cam-xuc">
        <p className={s.nhanNho} id="cam-xuc">Đọc xong, bạn thấy</p>
        <div className={s.camXuc}>
          {CAM_XUC_BAI.map((ten, k) => (
            <button key={k} type="button" className={s.nutCx} aria-pressed={daChon.includes(k)} onClick={() => chonCx(k)} disabled={bat === false}>
              {ten}
              {cx[k] > 0 && <b>{cx[k]}</b>}
            </button>
          ))}
        </div>
      </section>

      <section className={s.khoi} aria-labelledby="binh-luan" id="binh-luan-khung">
        <p className={s.nhanNho} id="binh-luan">Trò chuyện cùng Hanna {ds.length > 0 && `· ${ds.length}`}</p>
        {bat === false ? (
          <p className={s.thongBao}>Khung bình luận đang tạm nghỉ. Bạn vẫn có thể chia sẻ bài cho một người bạn.</p>
        ) : (
          <form className={s.form} onSubmit={dang}>
            {tl && (
              <p className={s.blTl}>
                Trả lời {tl.ten}: “{tl.text.slice(0, 80)}{tl.text.length > 80 ? "…" : ""}”{" "}
                <button type="button" onClick={() => setTl(null)} style={{ background: "none", border: "none", color: "#192B43", cursor: "pointer", textDecoration: "underline" }}>bỏ</button>
              </p>
            )}
            <textarea className={s.o} value={text} onChange={(e) => setText(e.target.value)} maxLength={BL_DAI_TOI_DA} placeholder="Bạn có một quán quen như thế không? Hay một người như bà Gái?" aria-label="Nội dung bình luận" required />
            <div className={s.hangForm}>
              <input className={s.o} style={{ maxWidth: 260 }} value={ten} onChange={(e) => setTen(e.target.value)} maxLength={BL_TEN_TOI_DA} placeholder="Tên hiển thị (không bắt buộc)" aria-label="Tên hiển thị" />
              <button className={s.nutChinh} type="submit" disabled={dangGui || text.trim().length < 2}>{dangGui ? "Đang gửi…" : "Gửi bình luận"}</button>
            </div>
            <p className={s.goiY}>Bình luận hiện ngay cho mọi người cùng đọc. Đừng ghi số điện thoại, email hay tên thật của người khác.</p>
            {bao && <p className={s.thongBao} role="status">{bao}</p>}
          </form>
        )}
        {ds.length > 0 && (
          <ul className={s.dsBl}>
            {ds.map((b) => {
              const goc = timBl(b.tl);
              return (
                <li key={b.id} className={s.bl}>
                  <div className={s.blDau}>
                    <span className={s.blTen}>{b.ten}</span>
                    <span className={s.blNgay}>{ngayGio(b.t)}</span>
                  </div>
                  {goc && <p className={s.blTl}>Trả lời {goc.ten}: “{goc.text.slice(0, 80)}{goc.text.length > 80 ? "…" : ""}”</p>}
                  <p className={s.blText}>{b.text}</p>
                  <div className={s.blNut}>
                    <button type="button" onClick={() => { setTl(b); document.getElementById("binh-luan-khung")?.scrollIntoView({ behavior: "smooth" }); }}>Trả lời</button>
                    <button type="button" onClick={() => baoCao(b.id)}>Báo không phù hợp</button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
