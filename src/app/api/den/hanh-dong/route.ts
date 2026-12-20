import type { NextRequest } from "next/server";
import {
  KHOA_BAY,
  KHOA_DEN,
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

// Ba việc nhỏ quanh một chiếc đèn:
//   tin-hieu : người đọc gửi 1 trong 3 tín hiệu (chỉ lưu loại đã nhận, không đếm lượt)
//   bao-cao  : người đọc báo cáo, đèn tạm ẩn và quay lại hàng chờ duyệt
//   cua-toi  : người thả hỏi trạng thái và tín hiệu của đèn mình (bằng khóa trên máy họ)

export const dynamic = "force-dynamic";

const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { "cache-control": "no-store" } });
const LY_DO = ["Có thể gây hại cho người viết hoặc người đọc", "Lộ thông tin cá nhân", "Quấy rối hoặc xúc phạm", "Khác"];

type Body = { loai?: unknown; id?: unknown; k?: unknown; lyDo?: unknown; ds?: unknown };

export async function POST(request: NextRequest) {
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
      const out = hop.map((x, i) => {
        const d = docDen((raws as unknown[])[i]);
        if (!d) return { id: x.id, st: "het" };
        if (!dungKhoa(d, x.khoa)) return { id: x.id, st: "het" };
        return { id: x.id, st: d.st, sig: d.sig };
      });
      return json({ den: out });
    }
  } catch {
    return json({ loi: "loi" }, 502);
  }
  return json({ loi: "sai" }, 400);
}
