import type { NextRequest } from "next/server";
import { isSameOrigin } from "@/lib/rate-limit";
import {
  BAO_GIU,
  KHOA_BAY,
  KHOA_DEN,
  KHOA_DEN_BAO,
  KHOA_DEN_SO,
  docBao,
  docSo,
  TIN_HIEU_SO_LOAI,
  bamIp,
  cauHinh,
  duocVao,
  docDen,
  dungKhoa,
  ghiDen,
  idHopLe,
  ipCua,
  khoaHopLe,
  kyDuyet,
  layDen,
  loaiHopLe,
  redis,
  vuotGioiHan,
} from "@/lib/den-chung";
import { guiEmailDuyet } from "@/lib/den-chung-email";

// Các việc nhỏ quanh một chiếc đèn:
//   tin-hieu : người đọc gửi 1 trong 3 tín hiệu. Đếm số người gửi mỗi loại; chỉ người thả đèn thấy con số (Hằng duyệt 21/12/2026)
//   doc      : một người mở đọc đèn (đếm một lần mỗi người mỗi ngày)
//   bao-cao  : người đọc báo cáo, đèn tạm ẩn và quay lại hàng chờ duyệt
//   cua-toi  : người thả hỏi trạng thái và tín hiệu của đèn mình (bằng khóa trên máy họ)

export const dynamic = "force-dynamic";

const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { "cache-control": "no-store" } });
const LY_DO = ["Có thể gây hại cho người viết hoặc người đọc", "Lộ thông tin cá nhân", "Quấy rối hoặc xúc phạm", "Khác"];

type Body = { loai?: unknown; id?: unknown; k?: unknown; lyDo?: unknown; ds?: unknown };

export async function POST(request: NextRequest) {
  // Chỉ nhận yêu cầu gửi từ chính trang web (trình duyệt luôn gửi Origin với fetch POST/DELETE).
  if (!isSameOrigin(request.headers, request.nextUrl.host)) return Response.json({ loi: "nguon" }, { status: 403, headers: { "cache-control": "no-store" } });
  const cfg = cauHinh();
  if (!cfg || !duocVao(cfg, request.headers)) return json({ loi: "tat" }, 503);
  const body = (await request.json().catch(() => null)) as Body | null;
  if (!body) return json({ loi: "sai" }, 400);
  const ip = bamIp(ipCua(request.headers), cfg.secret);

  try {
    if (body.loai === "tin-hieu") {
      if (!idHopLe(body.id) || !loaiHopLe(body.k, TIN_HIEU_SO_LOAI)) return json({ loi: "sai" }, 400);
      if (await vuotGioiHan(cfg, `tin:${ip}`, 40, 60 * 60)) return json({ loi: "nhieu" }, 429);
      const { den, ttl } = await layDen(cfg, body.id);
      if (!den || den.st !== "bay") return json({ ok: true });
      if (!den.sig.includes(body.k)) {
        den.sig.push(body.k);
        await ghiDen(cfg, den, ttl);
      }
      // Mỗi người chỉ được tính một lần cho mỗi loại tín hiệu của một đèn.
      const [moi] = await redis(cfg, [["SET", `thd:${ip}:${den.id}:${body.k}`, "1", "EX", ttl, "NX"]]);
      if (moi === "OK") {
        await redis(cfg, [
          ["HINCRBY", KHOA_DEN_SO(den.id), `s${body.k}`, 1],
          ["EXPIRE", KHOA_DEN_SO(den.id), ttl],
          ["LPUSH", KHOA_DEN_BAO(den.id), JSON.stringify({ t: Date.now(), k: body.k })],
          ["LTRIM", KHOA_DEN_BAO(den.id), 0, BAO_GIU - 1],
          ["EXPIRE", KHOA_DEN_BAO(den.id), ttl],
        ]);
      }
      return json({ ok: true });
    }

    if (body.loai === "doc") {
      if (!idHopLe(body.id)) return json({ loi: "sai" }, 400);
      if (await vuotGioiHan(cfg, `doc:${ip}`, 300, 60 * 60)) return json({ ok: true });
      const { den, ttl } = await layDen(cfg, body.id);
      if (!den || den.st !== "bay") return json({ ok: true });
      const [moi] = await redis(cfg, [["SET", `dd:${ip}:${den.id}`, "1", "EX", 24 * 60 * 60, "NX"]]);
      if (moi === "OK") await redis(cfg, [["HINCRBY", KHOA_DEN_SO(den.id), "doc", 1], ["EXPIRE", KHOA_DEN_SO(den.id), ttl]]);
      return json({ ok: true });
    }

    if (body.loai === "bao-cao") {
      if (!idHopLe(body.id) || !loaiHopLe(body.lyDo, LY_DO.length)) return json({ loi: "sai" }, 400);
      if (await vuotGioiHan(cfg, `bc:${ip}`, 10, 24 * 60 * 60)) return json({ loi: "nhieu" }, 429);
      const { den, ttl } = await layDen(cfg, body.id);
      if (!den || den.st !== "bay") return json({ ok: true });
      den.st = "cho";
      await ghiDen(cfg, den, ttl);
      await redis(cfg, [["ZREM", KHOA_BAY, den.id]]);
      // Bị báo cáo thì rời bầu trời chung ngay. Có người duyệt thì báo qua email để xem lại.
      if (cfg.nguoiDuyet) await guiEmailDuyet(cfg.nguoiDuyet, den, kyDuyet(den.id, cfg.secret), LY_DO[body.lyDo]).catch(() => {});
      return json({ ok: true });
    }

    if (body.loai === "cua-toi") {
      const ds = Array.isArray(body.ds) ? (body.ds as { id?: unknown; khoa?: unknown }[]).slice(0, 60) : [];
      const hop = ds.filter((x) => x && idHopLe(x.id) && khoaHopLe(x.khoa)) as { id: string; khoa: string }[];
      if (!hop.length) return json({ den: [] });
      const [raws] = await redis(cfg, [["MGET", ...hop.map((x) => KHOA_DEN(x.id))]]);
      const dung = hop.map((x, i) => {
        const d = docDen((raws as unknown[])[i]);
        return d && dungKhoa(d, x.khoa) ? d : null;
      });
      const coDen = dung.filter((d): d is NonNullable<typeof d> => !!d);
      const them = coDen.length
        ? await redis(cfg, coDen.flatMap((d) => [["HGETALL", KHOA_DEN_SO(d.id)], ["LRANGE", KHOA_DEN_BAO(d.id), 0, 19]]))
        : [];
      const out = hop.map((x, i) => {
        const d = dung[i];
        if (!d) return { id: x.id, st: "het" };
        const j = coDen.indexOf(d);
        const so = docSo(them[j * 2]);
        const bao = (Array.isArray(them[j * 2 + 1]) ? (them[j * 2 + 1] as unknown[]) : []).map(docBao).filter((b) => !!b);
        return { id: x.id, st: d.st, sig: d.sig, so, bao };
      });
      return json({ den: out });
    }
  } catch {
    return json({ loi: "loi" }, 502);
  }
  return json({ loi: "sai" }, 400);
}
