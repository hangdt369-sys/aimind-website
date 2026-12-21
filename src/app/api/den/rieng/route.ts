import type { NextRequest } from "next/server";
import {
  BIET_DANH,
  KHOA_DEN,
  KHOA_RIENG,
  KHOA_RIENG_DEN,
  KHOA_RIENG_TIN,
  RIENG_DAI_TOI_DA,
  RIENG_GIU,
  bam,
  bamIp,
  cauHinh,
  docCuoc,
  docDen,
  docTinRieng,
  duocVao,
  dungKhoa,
  dungKhoaCuoc,
  idHopLe,
  ipCua,
  khoaHopLe,
  kiemNoiDung,
  layDen,
  loaiHopLe,
  redis,
  taoId,
  taoKhoa,
  vuotGioiHan,
  type CauHinh,
  type CuocRieng,
  type TinRieng,
} from "@/lib/den-chung";

// Trò chuyện riêng giữa người nhận đèn và người thả đèn (Hằng yêu cầu 21/12/2026, bản thử nghiệm tự do).
// Chỉ chạy khi DEN_CHUNG_CHE_DO=tu-do. Giữ các chốt như phòng chung: tin có từ ngữ khủng hoảng không được gửi đi
// (người viết thấy lời chăm sóc), chặn số điện thoại/email/link, mỗi bên chặn hoặc báo cáo được.
// Không lưu tên hay IP cùng tin. Cuộc trò chuyện hết hạn cùng chiếc đèn.

export const dynamic = "force-dynamic";

const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { "cache-control": "no-store" } });

type Than = { loai?: unknown; den?: unknown; text?: unknown; a?: unknown; cid?: unknown; khoa?: unknown; khoaDen?: unknown; chu?: unknown; khach?: unknown };

/** Ai đang nói: khách (khóa cuộc trò chuyện) hay chủ đèn (khóa của đèn). */
async function xacThuc(cfg: CauHinh, b: Than): Promise<{ cuoc: CuocRieng; vai: "k" | "c"; ttl: number } | null> {
  if (!idHopLe(b.cid)) return null;
  const [raw, ttl] = await redis(cfg, [["GET", KHOA_RIENG(b.cid)], ["TTL", KHOA_RIENG(b.cid)]]);
  const cuoc = docCuoc(raw);
  if (!cuoc) return null;
  const conLai = typeof ttl === "number" && ttl > 0 ? ttl : 60;
  if (khoaHopLe(b.khoa) && dungKhoaCuoc(cuoc, b.khoa)) return { cuoc, vai: "k", ttl: conLai };
  if (khoaHopLe(b.khoaDen)) {
    const { den } = await layDen(cfg, cuoc.den);
    if (den && dungKhoa(den, b.khoaDen)) return { cuoc, vai: "c", ttl: conLai };
  }
  return null;
}

async function ghiTin(cfg: CauHinh, cid: string, tin: TinRieng, ttl: number) {
  await redis(cfg, [
    ["RPUSH", KHOA_RIENG_TIN(cid), JSON.stringify(tin)],
    ["LTRIM", KHOA_RIENG_TIN(cid), -RIENG_GIU, -1],
    ["EXPIRE", KHOA_RIENG_TIN(cid), Math.max(60, ttl)],
  ]);
}

async function gioiHanGui(cfg: CauHinh, ip: string): Promise<string | null> {
  if (await vuotGioiHan(cfg, `rg3s:${ip}`, 1, 3)) return "nhanh";
  if (await vuotGioiHan(cfg, `rggio:${ip}`, 80, 60 * 60)) return "nhieu";
  return null;
}

export async function POST(request: NextRequest) {
  const cfg = cauHinh();
  if (!cfg || !cfg.tuDo || !duocVao(cfg, request.headers)) return json({ loi: "tat" }, 503);
  const b = (await request.json().catch(() => null)) as Than | null;
  if (!b) return json({ loi: "sai" }, 400);
  const ip = bamIp(ipCua(request.headers), cfg.secret);
  try {
    // Người nhận đèn mở cuộc trò chuyện bằng tin đầu tiên.
    if (b.loai === "mo") {
      if (!idHopLe(b.den) || !loaiHopLe(b.a, BIET_DANH.length)) return json({ loi: "sai" }, 400);
      const { den, ttl } = await layDen(cfg, b.den);
      if (!den || den.st !== "bay") return json({ loi: "het" }, 404);
      const kiem = kiemNoiDung(b.text, { min: 2, max: RIENG_DAI_TOI_DA, tuDo: true });
      if (!kiem.ok) return json({ loi: kiem.loi }, 422);
      const gh = await gioiHanGui(cfg, ip);
      if (gh) return json({ loi: gh }, 429);
      if (await vuotGioiHan(cfg, `rgmo:${ip}`, 20, 24 * 60 * 60)) return json({ loi: "nhieu" }, 429);
      const cid = taoId();
      const khoa = taoKhoa();
      const cuoc: CuocRieng = { cid, den: den.id, kh: bam(khoa), a: b.a, t: Date.now() };
      const tin: TinRieng = { id: taoId(), ai: "k", t: Date.now(), text: kiem.text };
      await redis(cfg, [
        ["SET", KHOA_RIENG(cid), JSON.stringify(cuoc), "EX", ttl],
        ["SADD", KHOA_RIENG_DEN(den.id), cid],
        ["EXPIRE", KHOA_RIENG_DEN(den.id), ttl],
      ]);
      await ghiTin(cfg, cid, tin, ttl);
      return json({ cid, khoa, tin });
    }

    // Gửi tiếp (cả hai phía).
    if (b.loai === "gui") {
      const ai = await xacThuc(cfg, b);
      if (!ai) return json({ loi: "sai" }, 403);
      const kiem = kiemNoiDung(b.text, { min: 1, max: RIENG_DAI_TOI_DA, tuDo: true });
      if (!kiem.ok) return json({ loi: kiem.loi }, 422);
      const gh = await gioiHanGui(cfg, ip);
      if (gh) return json({ loi: gh }, 429);
      const tin: TinRieng = { id: taoId(), ai: ai.vai, t: Date.now(), text: kiem.text };
      // Lần đầu người thả đèn trả lời: ghi biệt danh của họ để người nhắn thấy tên thay vì "Người thả đèn".
      if (ai.vai === "c" && ai.cuoc.ac === undefined && loaiHopLe(b.a, BIET_DANH.length)) {
        await redis(cfg, [["SET", KHOA_RIENG(ai.cuoc.cid), JSON.stringify({ ...ai.cuoc, ac: b.a }), "EX", Math.max(60, ai.ttl)]]);
      }
      // Đã bị chặn: người gửi không biết, tin không đến.
      if (!ai.cuoc.chan) await ghiTin(cfg, ai.cuoc.cid, tin, ai.ttl);
      return json({ tin });
    }

    // Chặn hoặc báo cáo: cuộc trò chuyện dừng hẳn.
    if (b.loai === "chan") {
      const ai = await xacThuc(cfg, b);
      if (!ai) return json({ loi: "sai" }, 403);
      await redis(cfg, [["SET", KHOA_RIENG(ai.cuoc.cid), JSON.stringify({ ...ai.cuoc, chan: true }), "EX", Math.max(60, ai.ttl)]]);
      return json({ ok: true });
    }

    // Đọc mọi cuộc trò chuyện của máy này: đèn mình thả (khóa đèn) và cuộc mình mở (khóa cuộc).
    if (b.loai === "doc") {
      const chu = (Array.isArray(b.chu) ? b.chu : []).slice(0, 20).filter((x) => x && idHopLe(x.id) && khoaHopLe(x.khoa)) as { id: string; khoa: string }[];
      const khach = (Array.isArray(b.khach) ? b.khach : []).slice(0, 40).filter((x) => x && idHopLe(x.cid) && khoaHopLe(x.khoa)) as { cid: string; khoa: string }[];
      const vai: Record<string, "k" | "c"> = {};
      const denCua: Record<string, ReturnType<typeof docDen>> = {};
      if (chu.length) {
        const [raws] = await redis(cfg, [["MGET", ...chu.map((x) => KHOA_DEN(x.id))]]);
        const dungs = chu.filter((x, i) => {
          const d = docDen((raws as unknown[])[i]);
          if (d && dungKhoa(d, x.khoa)) {
            denCua[d.id] = d;
            return true;
          }
          return false;
        });
        if (dungs.length) {
          const sets = await redis(cfg, dungs.map((x) => ["SMEMBERS", KHOA_RIENG_DEN(x.id)]));
          sets.forEach((s) => (Array.isArray(s) ? (s as string[]) : []).forEach((cid) => (vai[cid] = "c")));
        }
      }
      const cuocKhach: Record<string, string> = {};
      khach.forEach((x) => {
        if (!vai[x.cid]) cuocKhach[x.cid] = x.khoa;
      });
      const cids = [...Object.keys(vai), ...Object.keys(cuocKhach)].slice(0, 60);
      if (!cids.length) return json({ cuoc: [] });
      const [metas] = await redis(cfg, [["MGET", ...cids.map(KHOA_RIENG)]]);
      const hop: CuocRieng[] = [];
      cids.forEach((cid, i) => {
        const c = docCuoc((metas as unknown[])[i]);
        if (!c) return;
        if (vai[cid] === "c" || dungKhoaCuoc(c, cuocKhach[cid])) {
          if (!vai[cid]) vai[cid] = "k";
          hop.push(c);
        }
      });
      if (!hop.length) return json({ cuoc: [] });
      const thieuDen = [...new Set(hop.map((c) => c.den).filter((id) => !denCua[id]))];
      if (thieuDen.length) {
        const [raws] = await redis(cfg, [["MGET", ...thieuDen.map(KHOA_DEN)]]);
        (raws as unknown[]).forEach((r) => {
          const d = docDen(r);
          if (d) denCua[d.id] = d;
        });
      }
      const ds = await redis(cfg, hop.map((c) => ["LRANGE", KHOA_RIENG_TIN(c.cid), -50, -1]));
      const cuoc = hop.map((c, i) => {
        const d = denCua[c.den];
        const laChu = vai[c.cid] === "c";
        return {
          cid: c.cid,
          den: c.den,
          vai: laChu ? "chu" : "khach",
          ten: BIET_DANH[c.a] || BIET_DANH[0],
          tenChu: typeof c.ac === "number" ? BIET_DANH[c.ac] || null : null,
          denText: d ? d.text.slice(0, 90) : "",
          denType: d ? d.type : 0,
          // Người nhắn không biết mình đã bị chặn.
          chan: laChu ? !!c.chan : false,
          tin: (Array.isArray(ds[i]) ? (ds[i] as unknown[]) : []).map(docTinRieng).filter((m): m is TinRieng => !!m),
        };
      });
      return json({ cuoc });
    }
    return json({ loi: "sai" }, 400);
  } catch {
    return json({ loi: "loi" }, 502);
  }
}
