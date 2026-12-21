import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

// Bầu trời đèn chung (Bước 1, Hằng chọn 20/12/2026).
// - Đèn chỉ lên máy chủ khi người thả tự tích "Thả lên bầu trời chung". Mặc định vẫn riêng tư trên máy.
// - Mỗi đèn chia sẻ chờ người duyệt (email có link) rồi mới bay cho người khác thấy.
// - Đèn có tín hiệu khủng hoảng không bao giờ được lưu. Không lưu email, tên hay IP cùng với đèn.
// - Đèn tự hết hạn sau 30 ngày. Chỉ có 3 tín hiệu, lưu loại đã nhận, không đếm lượt.
//
// Env trên Vercel (thiếu một cái thì bầu trời chung tự tắt, web chạy như cũ):
//   DEN_CHUNG_BAT=1                     công tắc
//   DEN_CHUNG_CHE_DO=tu-do              (tùy chọn) bản thử nghiệm: đèn bay ngay không cần duyệt, mở phòng chat chung
//   DEN_CHUNG_MA=mã                     (tùy chọn) chỉ người vào bằng link ?thu=mã mới thấy bầu trời chung và chat
//   DEN_NGUOI_DUYET=email               người nhận email duyệt đèn (bắt buộc khi không ở chế độ tự do)
//   DEN_SECRET=chuỗi ngẫu nhiên dài     ký link duyệt và băm IP
//   KV_REST_API_URL / KV_REST_API_TOKEN (hoặc UPSTASH_REDIS_REST_URL / _TOKEN) do Upstash trên Vercel tự thêm

export const DEN_HET_HAN_GIAY = 30 * 24 * 60 * 60;
export const DEN_DAI_TOI_DA = 240;
export const DEN_SO_LOAI = 5;
export const TIN_HIEU_SO_LOAI = 3;

export type TrangThai = "cho" | "bay" | "khong";
export type DenLuu = { id: string; type: number; text: string; t: number; st: TrangThai; kh: string; sig: number[] };

export type CauHinh = { url: string; token: string; nguoiDuyet: string; secret: string; tuDo: boolean; ma: string };

export function cauHinh(env: Record<string, string | undefined> = process.env): CauHinh | null {
  if (env.DEN_CHUNG_BAT?.trim() !== "1") return null;
  const url = (env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL || "").trim();
  const token = (env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN || "").trim();
  const nguoiDuyet = env.DEN_NGUOI_DUYET?.trim() || "";
  const secret = env.DEN_SECRET?.trim() || "";
  const tuDo = env.DEN_CHUNG_CHE_DO?.trim() === "tu-do";
  const ma = env.DEN_CHUNG_MA?.trim() || "";
  if (!url || !token || secret.length < 16) return null;
  if (!tuDo && !nguoiDuyet.includes("@")) return null;
  return { url: url.replace(/\/+$/, ""), token, nguoiDuyet: nguoiDuyet.includes("@") ? nguoiDuyet : "", secret, tuDo, ma };
}

/**
 * Đầu trả lời cho danh sách công khai (đèn đang bay, phòng chat chung): giống nhau cho mọi người,
 * nên CDN của Vercel giữ 5 giây rồi làm mới nền (tối đa 5 giây nữa). 1.000 người cùng mở vũ trụ vẫn chỉ
 * khiến máy chủ hỏi Redis khoảng 1 lần mỗi 5 giây ở mỗi vùng. Trình duyệt vẫn không lưu (no-store).
 * Khi có DEN_CHUNG_MA thì câu trả lời phụ thuộc người hỏi, nên không cho CDN giữ.
 */
export function dauCongKhai(cfg: CauHinh | null): Record<string, string> {
  const h: Record<string, string> = { "cache-control": "no-store" };
  if (!cfg?.ma) h["vercel-cdn-cache-control"] = "public, max-age=5, stale-while-revalidate=5";
  return h;
}

/** Khi có DEN_CHUNG_MA: chỉ yêu cầu mang đúng mã thử nghiệm mới được dùng bầu trời chung. */
export function duocVao(cfg: CauHinh, headers: Headers): boolean {
  if (!cfg.ma) return true;
  const got = headers.get("x-thu-nghiem") || "";
  return bang(got, cfg.ma);
}

// ─── Kiểm nội dung (máy chủ kiểm lại, không tin trình duyệt) ────────────────

const LIEN_HE = /https?:\/\/|www\.|\S+@\S+\.\S+|(\d[\s.\-]?){8,}|(^|\s)@[\p{L}\d_.]{3,}|\b(zalo|facebook|fb\.com|instagram|tiktok|telegram)\b/iu;
// Ranh giới chữ có dấu: \b của JavaScript không hiểu chữ tiếng Việt.
const TU = (s: string) => new RegExp(`(^|[^\\p{L}\\d])(${s})(?=$|[^\\p{L}\\d])`, "iu");
const THO_TUC = TU("địt|đụ|lồn|cặc|buồi|đéo|đĩ|đm|dm|đcm|dcm|vcl|vkl|clgt|óc chó|thằng chó|con chó cái");
const KHUNG_HOANG = TU(
  "tự tử|tự sát|muốn chết|không muốn sống|chán sống|kết thúc cuộc đời|kết thúc cuộc sống|làm hại bản thân|tự làm đau|tự làm hại|rạch tay|cắt tay|nhảy cầu|nhảy lầu|uống thuốc ngủ|tu sat|muon chet|chan song|khong muon song",
);

export type KetQuaKiem = { ok: true; text: string } | { ok: false; loi: "ngan" | "dai" | "lien-he" | "tu-ngu" | "cham-soc" };

/** tuDo: bản thử nghiệm tự do không lọc từ thô tục; vẫn giữ chặn liên lạc và tín hiệu khủng hoảng. */
export function kiemNoiDung(raw: unknown, opt: { min?: number; max?: number; tuDo?: boolean } = {}): KetQuaKiem {
  if (typeof raw !== "string") return { ok: false, loi: "ngan" };
  const text = raw.normalize("NFC").replace(/\s+/g, " ").trim();
  if (text.length < (opt.min ?? 10)) return { ok: false, loi: "ngan" };
  if (text.length > (opt.max ?? DEN_DAI_TOI_DA)) return { ok: false, loi: "dai" };
  if (KHUNG_HOANG.test(text)) return { ok: false, loi: "cham-soc" };
  if (LIEN_HE.test(text)) return { ok: false, loi: "lien-he" };
  if (!opt.tuDo && THO_TUC.test(text)) return { ok: false, loi: "tu-ngu" };
  return { ok: true, text };
}

export function loaiHopLe(n: unknown, soLoai: number): n is number {
  return typeof n === "number" && Number.isInteger(n) && n >= 0 && n < soLoai;
}

// ─── Mã, khóa, chữ ký ──────────────────────────────────────────────────────

export const taoId = () => randomBytes(9).toString("base64url");
export const taoKhoa = () => randomBytes(18).toString("base64url");
export const bam = (s: string) => createHash("sha256").update(s).digest("base64url");
export const idHopLe = (s: unknown): s is string => typeof s === "string" && /^[A-Za-z0-9_-]{12}$/.test(s);
export const khoaHopLe = (s: unknown): s is string => typeof s === "string" && /^[A-Za-z0-9_-]{24}$/.test(s);

function bang(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function dungKhoa(den: DenLuu, khoa: string): boolean {
  return bang(den.kh, bam(khoa));
}

export function kyDuyet(id: string, secret: string): string {
  return createHmac("sha256", secret).update(`den-duyet:${id}`).digest("base64url").slice(0, 32);
}

export function kiemKyDuyet(id: string, token: string, secret: string): boolean {
  return bang(kyDuyet(id, secret), String(token));
}

/** Băm IP để giới hạn số lần gửi, không lưu IP thật. Đổi theo ngày. */
export function bamIp(ip: string, secret: string, ngay = new Date().toISOString().slice(0, 10)): string {
  return createHmac("sha256", secret).update(`ip:${ngay}:${ip}`).digest("base64url").slice(0, 22);
}

// ─── Upstash Redis qua REST (không cần thư viện) ───────────────────────────

type Lenh = (string | number)[];

export async function redis(cfg: CauHinh, lenh: Lenh[]): Promise<unknown[]> {
  const res = await fetch(`${cfg.url}/pipeline`, {
    method: "POST",
    headers: { authorization: `Bearer ${cfg.token}`, "content-type": "application/json" },
    body: JSON.stringify(lenh),
    signal: AbortSignal.timeout(8_000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis ${res.status}`);
  const data = (await res.json()) as { result?: unknown; error?: string }[];
  return data.map((d) => {
    if (d.error) throw new Error("Redis lệnh lỗi");
    return d.result;
  });
}

export const KHOA_DEN = (id: string) => `den:${id}`;
export const KHOA_BAY = "den:bay";

export function docDen(raw: unknown): DenLuu | null {
  if (typeof raw !== "string") return null;
  try {
    const d = JSON.parse(raw) as DenLuu;
    return d && typeof d.id === "string" && typeof d.text === "string" ? d : null;
  } catch {
    return null;
  }
}

export async function layDen(cfg: CauHinh, id: string): Promise<{ den: DenLuu | null; ttl: number }> {
  const [raw, ttl] = await redis(cfg, [["GET", KHOA_DEN(id)], ["TTL", KHOA_DEN(id)]]);
  return { den: docDen(raw), ttl: typeof ttl === "number" && ttl > 0 ? ttl : DEN_HET_HAN_GIAY };
}

/** Ghi lại đèn, giữ nguyên hạn 30 ngày tính từ lúc thả. */
export async function ghiDen(cfg: CauHinh, den: DenLuu, ttl: number): Promise<void> {
  await redis(cfg, [["SET", KHOA_DEN(den.id), JSON.stringify(den), "EX", Math.max(60, ttl)]]);
}

/** Đếm số lần trong một khung giờ; true nếu đã vượt giới hạn. */
export async function vuotGioiHan(cfg: CauHinh, khoa: string, gioiHan: number, giay: number): Promise<boolean> {
  const [n] = await redis(cfg, [["INCR", `rl:${khoa}`], ["EXPIRE", `rl:${khoa}`, giay, "NX"]]);
  return typeof n === "number" && n > gioiHan;
}

export function ipCua(headers: Headers): string {
  const f = headers.get("x-forwarded-for");
  return (f ? f.split(",")[0] : headers.get("x-real-ip") || "khong-ro").trim();
}

// ─── Phòng chat chung (chỉ ở chế độ tự do) ─────────────────────────────────

export const CHAT_KHOA = "chat:tin";
export const CHAT_AN = "chat:an";
export const CHAT_GIU = 200;
export const CHAT_HET_HAN_MS = 7 * 24 * 60 * 60 * 1000;
export const CHAT_DAI_TOI_DA = 140;
/** Biệt danh có sẵn, khách chỉ gửi số thứ tự, để không ai gõ tên thật vào. */
export const BIET_DANH = [
  "Người giữ đèn", "Cánh chim đêm", "Hạt bụi sao", "Gió trên đồi", "Ngọn nến nhỏ", "Con thuyền giấy",
  "Đóm lửa nhỏ", "Người nhặt ánh trăng", "Lữ khách Hoàng Hôn", "Lữ khách Sương Mai", "Mây lang thang", "Giọt mưa đầu mùa",
  "Chiếc lá xanh", "Người ngắm sao", "Sóng biển xa", "Cánh diều giấy", "Hoa dại ven đường", "Ánh đèn khuya",
  "Người đi qua mùa hạ", "Ngôi sao lạc", "Hạt cát nhỏ", "Bông bồ công anh", "Tiếng chuông gió", "Vầng trăng khuyết",
];
/** tl: tin này trả lời tin nào (id, biệt danh và một đoạn ngắn của tin gốc). */
export type TinChat = { id: string; t: number; a: number; text: string; tl?: { id: string; a: number; text: string } };
/** Cảm xúc trong phòng chung (Hằng yêu cầu 21/12/2026): ❤️ 😊 👍 🤗. Mỗi người thả mỗi loại một lần cho một tin. */
export const CAM_XUC_SO_LOAI = 4;
export const CHAT_CAM_XUC = "chat:cx";

export function docTin(raw: unknown): TinChat | null {
  if (typeof raw !== "string") return null;
  try {
    const m = JSON.parse(raw) as TinChat;
    return m && typeof m.id === "string" && typeof m.text === "string" && typeof m.t === "number" ? m : null;
  } catch {
    return null;
  }
}

// ─── Trò chuyện riêng theo đèn (Hằng yêu cầu 21/12/2026, chỉ ở chế độ tự do) ──
// Người nhận đèn nhắn riêng cho người thả. Mỗi cuộc trò chuyện có một khóa riêng cho người nhắn (lưu trên máy họ);
// người thả đèn chứng minh bằng khóa của đèn. Không ai biết danh tính của ai. Hết hạn cùng chiếc đèn (tối đa 30 ngày).

export const RIENG_DAI_TOI_DA = 300;
export const RIENG_GIU = 100;
export const KHOA_RIENG = (cid: string) => `tr:${cid}`;
export const KHOA_RIENG_TIN = (cid: string) => `tr:${cid}:tin`;
export const KHOA_RIENG_DEN = (id: string) => `tr:den:${id}`;
/** Ai gửi: k = người nhận đèn (khách), c = chủ đèn. */
export type TinRieng = { id: string; ai: "k" | "c"; t: number; text: string };
/** ac: biệt danh của người thả đèn, có từ lần đầu họ trả lời. */
/** dt/dty: đoạn đầu lời đèn và loại đèn, để cuộc trò chuyện vẫn hiện đúng khi đèn đã bay đi.
 *  giu: mỗi bên có muốn "Giữ liên lạc" không; cả hai cùng muốn thì cuộc trò chuyện sống tiếp sau khi đèn hết hạn. */
export type CuocRieng = {
  cid: string; den: string; kh: string; a: number; ac?: number; t: number; chan?: boolean;
  dt?: string; dty?: number; giu?: { k?: boolean; c?: boolean };
};

export function docJson<T>(raw: unknown, kiem: (x: T) => boolean): T | null {
  if (typeof raw !== "string") return null;
  try {
    const x = JSON.parse(raw) as T;
    return x && kiem(x) ? x : null;
  } catch {
    return null;
  }
}
export const docCuoc = (raw: unknown) => docJson<CuocRieng>(raw, (x) => typeof x.cid === "string" && typeof x.den === "string" && typeof x.kh === "string");
export const docTinRieng = (raw: unknown) => docJson<TinRieng>(raw, (x) => typeof x.id === "string" && typeof x.text === "string" && (x.ai === "k" || x.ai === "c"));
export const dungKhoaCuoc = (c: CuocRieng, khoa: string) => bang(c.kh, bam(khoa));

/** Cả hai cùng chọn "Giữ liên lạc" (Hằng duyệt 21/12/2026): cuộc trò chuyện được giữ thêm 180 ngày tính từ tin cuối. */
export const GIU_LIEN_LAC_GIAY = 180 * 24 * 60 * 60;
export const dangGiu = (c: CuocRieng) => !!(c.giu && c.giu.k && c.giu.c);

/** Khóa của chủ đèn cho một cuộc trò chuyện, để họ vẫn vào được khi đèn đã bay đi. Tính lại từ DEN_SECRET, không cần lưu. */
export function khoaChuCuoc(cid: string, secret: string): string {
  return createHmac("sha256", secret).update(`tr-chu:${cid}`).digest("base64url").slice(0, 24);
}
export const dungKhoaChuCuoc = (cid: string, khoa: string, secret: string) => bang(khoaChuCuoc(cid, secret), khoa);

// ─── Số lượt đọc và tín hiệu của một đèn (Hằng duyệt 21/12/2026: chỉ người thả đèn thấy con số) ──
// den:<id>:so  hash { doc, s0, s1, s2 }   den:<id>:bao  danh sách { t, k } gần nhất (k = -1 là lượt đọc không ghi vào đây)
export const KHOA_DEN_SO = (id: string) => `den:${id}:so`;
export const KHOA_DEN_BAO = (id: string) => `den:${id}:bao`;
export const BAO_GIU = 40;
export type BaoDen = { t: number; k: number };
export function docSo(raw: unknown): { doc: number; s: number[] } {
  const o: Record<string, number> = {};
  if (Array.isArray(raw)) for (let i = 0; i + 1 < raw.length; i += 2) o[String(raw[i])] = Number(raw[i + 1]) || 0;
  else if (raw && typeof raw === "object") for (const [k, v] of Object.entries(raw as Record<string, unknown>)) o[k] = Number(v) || 0;
  return { doc: o.doc || 0, s: Array.from({ length: TIN_HIEU_SO_LOAI }, (_, k) => o[`s${k}`] || 0) };
}
export const docBao = (raw: unknown) => docJson<BaoDen>(raw, (x) => typeof x.t === "number" && typeof x.k === "number");

// ─── Lưu tiểu hành tinh qua email (Bước 2, Hằng: "tiếp tục làm cho những kế hoạch tiếp theo" 21/12/2026) ──
// Không có tài khoản. Máy gửi lên một gói dữ liệu của vũ trụ (tên tiểu hành tinh, đèn, khóa tin nhắn riêng...),
// máy chủ cất dưới một mã ngẫu nhiên và gửi link chứa mã đó tới email người dùng. AIMIND không lưu email.
// Ai có link là mở lại được, nên link được giữ như mật khẩu. Gói tự xóa sau 180 ngày không dùng.
export const LUU_HET_HAN_GIAY = 180 * 24 * 60 * 60;
export const LUU_TOI_DA_BYTE = 64 * 1024;
export const KHOA_LUU = (token: string) => `luu:${bam(token)}`;
/** Chỉ những ô localStorage này được lưu và khôi phục. Không gồm kết quả bài khám phá. */
export const LUU_O = [
  "sky_planet_v1", "vu_tru_den_v1", "vu_tru_so_v1", "vu_tru_biet_danh", "vu_tru_chat_cua_toi",
  "vu_tru_rieng_v1", "vu_tru_rieng_chu", "vu_tru_rieng_doc", "vu_tru_cam_xuc",
] as const;
export const emailHopLe = (s: unknown): s is string =>
  typeof s === "string" && s.length <= 120 && /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(s.trim());

/** Giữ lại đúng các ô được phép, mỗi ô là chuỗi. Trả null nếu sai hoặc quá lớn. */
export function locGoi(raw: unknown): Record<string, string> | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const out: Record<string, string> = {};
  for (const k of LUU_O) {
    const v = (raw as Record<string, unknown>)[k];
    if (typeof v === "string" && v.length) out[k] = v;
  }
  if (!Object.keys(out).length) return null;
  return JSON.stringify(out).length <= LUU_TOI_DA_BYTE ? out : null;
}
