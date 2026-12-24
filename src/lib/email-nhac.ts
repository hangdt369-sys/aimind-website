import { khungEmail } from "@/lib/email-khung";
import { nhacLamLaiText } from "@/data/nhac-lam-lai";
import { DUONG_M01 } from "@/data/m01-chu";
import type { NgonNgu } from "@/data/ngon-ngu";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Email nhắc làm lại Bản đồ nội tâm sau 30 ngày, trong khung email chung. */
export function emailNhacM01(appUrl: string, linkHuy: string, lang: NgonNgu = "vi"): string {
  const T = nhacLamLaiText(lang);
  const noiDung = `
  <div style="background:white;border:1px solid #E7E2D6;border-radius:16px;padding:26px 24px;margin-bottom:20px">
    <p style="color:#192B43;font-size:15px;line-height:1.75;margin:0 0 12px">${esc(T.chao)}</p>
    ${T.than.map((p) => `<p style="color:#192B43;font-size:15px;line-height:1.75;margin:0 0 12px">${esc(p)}</p>`).join("")}
    <div style="text-align:center;margin:20px 0 8px">
      <a href="${appUrl}${DUONG_M01[lang].bai}?nguon=nhac-30-ngay" style="display:inline-block;background:#192B43;color:white;padding:12px 26px;border-radius:999px;text-decoration:none;font-weight:700;font-size:15px">${esc(T.nut)}</a>
    </div>
    <p style="color:#64748B;font-size:13px;line-height:1.7;margin:12px 0 0;text-align:center">${esc(T.ghiChu)}</p>
  </div>
  <p style="color:#94A3B8;font-size:12px;line-height:1.7;text-align:center;margin:0 0 6px">${esc(T.chiMotLan)}</p>
  <p style="text-align:center;margin:0 0 12px"><a href="${linkHuy}" style="color:#94A3B8;font-size:12px">${esc(T.linkHuy)}</a></p>
`;
  return khungEmail({ appUrl, manh: "t1", noiDung, xemTruoc: T.xemTruoc, lang });
}
