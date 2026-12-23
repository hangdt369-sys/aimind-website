import type { NextRequest } from "next/server";
import { isSameOrigin } from "@/lib/rate-limit";
import { getBlogPosts } from "@/lib/blog";
import { bamIp, cauHinh, ipCua, kiemNoiDung, loaiHopLe, redis, taoId, vuotGioiHan } from "@/lib/den-chung";
import {
  BL_DAI_TOI_DA,
  BL_GIU,
  CAM_XUC_BAI,
  KHOA_BL,
  KHOA_BL_AN,
  KHOA_BL_CX,
  demCamXuc,
  docBinhLuan,
  slugHopLe,
  tenHienThi,
  type BinhLuan,
} from "@/lib/blog-binh-luan";

export const dynamic = "force-dynamic";

const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { "cache-control": "no-store" } });
const idHopLe = (s: unknown): s is string => typeof s === "string" && /^[A-Za-z0-9_-]{12}$/.test(s);
const baiCo = (slug: string) => getBlogPosts().some((p) => p.slug === slug);

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("bai");
  const cfg = cauHinh();
  if (!cfg || !cfg.tuDo || !slugHopLe(slug)) return json({ bat: false, binhLuan: [], camXuc: [] });
  try {
    const [raws, an, cx] = await redis(cfg, [["LRANGE", KHOA_BL(slug), 0, BL_GIU - 1], ["SMEMBERS", KHOA_BL_AN(slug)], ["HGETALL", KHOA_BL_CX(slug)]]);
    const daAn = new Set(Array.isArray(an) ? (an as string[]) : []);
    const binhLuan = (Array.isArray(raws) ? raws : [])
      .map(docBinhLuan)
      .filter((b): b is BinhLuan => !!b && !daAn.has(b.id))
      .reverse();
    return Response.json(
      { bat: true, binhLuan, camXuc: demCamXuc(cx) },
      { headers: { "cache-control": "no-store", "vercel-cdn-cache-control": "public, max-age=5, stale-while-revalidate=5" } },
    );
  } catch {
    return json({ bat: false, binhLuan: [], camXuc: [] });
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request.headers, request.nextUrl.host)) return json({ loi: "nguon" }, 403);
  const cfg = cauHinh();
  if (!cfg || !cfg.tuDo) return json({ loi: "tat" }, 503);
  const body = (await request.json().catch(() => null)) as { loai?: unknown; bai?: unknown; text?: unknown; ten?: unknown; id?: unknown; k?: unknown; tl?: unknown } | null;
  if (!body || !slugHopLe(body.bai) || !baiCo(body.bai)) return json({ loi: "sai" }, 400);
  const slug = body.bai;
  const ip = bamIp(ipCua(request.headers), cfg.secret);
  try {
    if (body.loai === "bao-cao") {
      if (!idHopLe(body.id)) return json({ loi: "sai" }, 400);
      if (await vuotGioiHan(cfg, `bbc:${ip}`, 20, 24 * 60 * 60)) return json({ loi: "nhieu" }, 429);
      await redis(cfg, [["SADD", KHOA_BL_AN(slug), body.id]]);
      return json({ ok: true });
    }
    if (body.loai === "cam-xuc") {
      if (!loaiHopLe(body.k, CAM_XUC_BAI.length)) return json({ loi: "sai" }, 400);
      if (await vuotGioiHan(cfg, `bcx:${ip}`, 60, 60 * 60)) return json({ loi: "nhieu" }, 429);
      // Mỗi người (theo IP đã băm trong ngày) chỉ tính một lần cho mỗi loại cảm xúc của một bài.
      const [moi] = await redis(cfg, [["SET", `bcxd:${ip}:${slug}:${body.k}`, "1", "NX", "EX", 24 * 60 * 60]]);
      if (moi === "OK") await redis(cfg, [["HINCRBY", KHOA_BL_CX(slug), String(body.k), 1]]);
      return json({ ok: true, moi: moi === "OK" });
    }
    const kiem = kiemNoiDung(body.text, { min: 2, max: BL_DAI_TOI_DA, tuDo: true });
    if (!kiem.ok) return json({ loi: kiem.loi }, 422);
    const tenKiem = kiemNoiDung(tenHienThi(body.ten), { min: 1, max: 40, tuDo: true });
    if (!tenKiem.ok) return json({ loi: tenKiem.loi === "cham-soc" ? "cham-soc" : "ten" }, 422);
    if (await vuotGioiHan(cfg, `bl20s:${ip}`, 1, 20)) return json({ loi: "nhanh" }, 429);
    if (await vuotGioiHan(cfg, `blgio:${ip}`, 20, 60 * 60)) return json({ loi: "nhieu" }, 429);
    const bl: BinhLuan = { id: taoId(), t: Date.now(), ten: tenKiem.text, text: kiem.text };
    if (idHopLe(body.tl)) bl.tl = body.tl;
    await redis(cfg, [["LPUSH", KHOA_BL(slug), JSON.stringify(bl)], ["LTRIM", KHOA_BL(slug), 0, BL_GIU - 1]]);
    return json(bl);
  } catch {
    return json({ loi: "loi" }, 502);
  }
}
