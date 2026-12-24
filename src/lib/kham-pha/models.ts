// Mô hình kết quả chung cho các bài khám phá theo khuôn bài 20 câu.
// Dùng chung cho trang kết quả và email: cùng một mã câu trả lời cho ra cùng một kết quả.
import type { ResultProfile } from "@/data/modules/profile-types";
import type { ManhGhepId } from "@/data/manh-ghep";
import * as m03 from "@/data/modules/m03";
import * as m04 from "@/data/modules/m04";
import * as m05 from "@/data/modules/m05";
import * as m06 from "@/data/modules/m06";
import { M03_PROFILES } from "@/data/modules/m03-profiles";
import { M04_PROFILES, M04_POLES, M04_POLES_NGAN } from "@/data/modules/m04-profiles";
import { M05_PROFILES } from "@/data/modules/m05-profiles";
import { M06_PROFILES } from "@/data/modules/m06-profiles";

// M02 (Thời tiết cảm xúc) có trang và email riêng, xem nhánh m02-12-cau.
export type ModuleId = "M03" | "M04" | "M05" | "M06";
export const MODULE_IDS: ModuleId[] = ["M03", "M04", "M05", "M06"];

export interface BarItem {
  key: string; label: string; value: number | null; display: string;
  /** Dòng chữ nhỏ dưới thanh %. 15/12 chị Hằng bỏ dòng này ở mọi bài, kể cả Chân dung tính cách ("Bỏ dòng hai đầu"). */
  hint?: string;
  /** Thanh hai đầu (Chân dung tính cách): chữ ở hai đầu, value = vị trí từ đầu trái (0) tới đầu phải (100), vẽ bằng một chấm. */
  ends?: { lo: string; hi: string };
  /** % hiện ở các chỗ tóm tắt khi value là vị trí trên thanh hai đầu (ví dụ % nghiêng). Mặc định = value. */
  percent?: number | null;
  /** Dùng khi so "lần trước và lần này" nếu khác value (M04: luôn so theo cùng một phía). */
  compareLabel?: string; compareValue?: number | null;
}

/** % nổi bật cạnh tên kết quả (chị Hằng duyệt 14/12: giữ % ở cả 6 bài). null = kết quả ghép từ hai trục, không có một % đại diện. */
export interface HeroPercent { label: string; value: number; key?: string }

export interface ResultModel {
  moduleId: ModuleId;
  /** Mảnh ghép trên tiểu hành tinh mà bài này mở (xem src/data/manh-ghep.ts). */
  manh: ManhGhepId;
  code: string;
  testName: string;
  island: string;
  path: string;
  heroLabel: string;
  fallbackIcon: string;
  profile: ResultProfile | null;
  emptyTagline: string;
  /** Tên hiện khi chưa đủ câu trả lời để gọi tên (mặc định "Chưa đủ thông tin"). */
  emptyTitle?: string;
  chips: { label: string; value: string }[];
  barTitle: string;
  barGroups: { label?: string; bars: BarItem[] }[];
  barNote: string;
  heroPercent: HeroPercent | null;
  disclaimer: string;
  healthNote?: string;
  emailTitle: string;
  shareText: string;
  emailTag: string;
}

const pct = (v: number | null) => (v === null ? "Chưa đủ thông tin" : `${v}%`);

/**
 * % cạnh tên kết quả M03 lấy từ chiều làm nên tên (chị Hằng duyệt 15/12):
 * Cần thêm dầu → chiều thấp hơn của lớp trạng thái (Nghỉ ngơi, Sức lực);
 * Đôi chân quen đường và Tiếng thì thầm → chiều thấp hơn của lớp tương tác (Lắng nghe, Chăm sóc);
 * Nhịp đều → chiều cao nhất. Bằng nhau thì lấy chiều đứng trước.
 */
function m03HeroPercent(s: ReturnType<typeof m03.computeScores>, key: string | null): HeroPercent | null {
  if (!key || key === "lung-chung") return null;
  const layer = key === "can-them-dau" ? m03.M03_LAYERS[0].dimensions : key === "nhip-deu" ? null : m03.M03_LAYERS[1].dimensions;
  const pool = m03.M03_DIMENSIONS.filter((d) => (layer ? layer.includes(d.key) : true));
  let best: HeroPercent | null = null;
  for (const d of pool) {
    const v = s.dimensions[d.key];
    if (v === null) continue;
    if (best === null || (layer ? v < best.value : v > best.value)) best = { label: d.label, value: v };
  }
  return best;
}

function m03Model(code: string): ResultModel | null {
  const r = m03.decodeResponses(code);
  if (!r) return null;
  const s = m03.computeScores(r);
  const key = m03.profileFor(s, r);
  const hl = m03.highlights(s);
  const label = (k: string | null) => m03.M03_DIMENSIONS.find((d) => d.key === k)?.label ?? "";
  return {
    moduleId: "M03", manh: "th", code, testName: "Nhịp cơ thể", island: "Đảo Thân", path: "/kham-pha/nhip-co-the",
    heroLabel: "Nhịp cơ thể tuần này của bạn", fallbackIcon: "🌿",
    profile: key ? M03_PROFILES[key] : null,
    emptyTitle: "Chưa đủ câu trả lời để gọi tên",
    emptyTagline: "Mỗi chiều cần ít nhất 2 trên 3 câu được trả lời. Bạn vẫn xem được % của từng chiều bên dưới.",
    chips: hl.strongest && hl.watch ? [{ label: "Rõ nhất", value: label(hl.strongest) }, { label: "Cần để ý", value: label(hl.watch) }] : [],
    barTitle: "Bốn chiều của nhịp cơ thể",
    barGroups: m03.M03_LAYERS.map((l) => ({
      label: l.label,
      bars: l.dimensions.map((d) => ({ key: d, label: label(d), value: s.dimensions[d], display: pct(s.dimensions[d]) })),
    })),
    heroPercent: m03HeroPercent(s, key),
    barNote: "Mỗi % là mức trung bình câu trả lời của bạn trong chiều đó; % cao hơn là phía dễ chịu hơn. Không phải điểm sức khỏe và không so bạn với ai.",
    disclaimer: "Kết quả phản ánh câu trả lời của bạn về 7 ngày vừa qua và có thể khác đi vào tuần sau. Hãy xem nó như một giả thuyết để tự quan sát.",
    healthNote: m03.M03_HEALTH_NOTE,
    emailTitle: "Giữ nhịp cơ thể tuần này", shareText: "12 câu để lắng nghe cơ thể mình tuần này", emailTag: "ket-qua-nhip-co-the",
  };
}

/** % về phía người đó nghiêng của một chiều M04, ví dụ "Hướng nội 75%". 50% = ở giữa. */
function m04LeanPercent(trait: string, mean: number | null): HeroPercent | null {
  if (mean === null) return null;
  const hi = Math.round(((mean - 1) / 4) * 100);
  const poles = M04_POLES[trait as keyof typeof M04_POLES];
  if (hi === 50) return { label: `${poles.lo} / ${poles.hi}`, value: 50, key: trait };
  return hi > 50 ? { label: poles.hi, value: hi, key: trait } : { label: poles.lo, value: 100 - hi, key: trait };
}

/** Chữ % ngắn cạnh tên chiều ở thanh hai đầu, ví dụ "Một mình 75%"; đúng giữa thì "Ở giữa". */
function m04NganDisplay(trait: string, mean: number): string {
  const hi = Math.round(((mean - 1) / 4) * 100);
  const ends = M04_POLES_NGAN[trait];
  if (hi === 50) return "Ở giữa";
  return hi > 50 ? `${ends.hi} ${hi}%` : `${ends.lo} ${100 - hi}%`;
}

function m04Model(code: string): ResultModel | null {
  const r = m04.decodeResponses(code);
  if (!r) return null;
  const means = m04.traitMeans(r);
  const key = m04.profileFor(means);
  const l = m04.leans(means);
  const second = key && key !== "o-giua" && l[1] && l[1].dev >= m04.M04_LEAN_MIN ? l[1] : null;
  return {
    moduleId: "M04", manh: "t2", code, testName: "Chân dung tính cách", island: "Đảo Trí", path: "/kham-pha/chan-dung-tinh-cach",
    heroLabel: "Chiều bạn nghiêng rõ nhất", fallbackIcon: "🪞",
    profile: key ? M04_PROFILES[key] : null,
    emptyTagline: "Mỗi chiều cần đủ 4 câu trả lời. Bạn đã bỏ qua một vài câu nên mình chưa vẽ được chân dung.",
    chips: second ? [{ label: "Cũng khá rõ", value: M04_POLES[second.trait][second.dir] }] : [],
    barTitle: "Năm chiều tính cách",
    barGroups: [{
      bars: m04.M04_TRAITS.map((t) => {
        const m = means[t.key];
        const lean = m04LeanPercent(t.key, m);
        return {
          key: t.key, label: t.label, value: m === null ? null : Math.round(((m - 1) / 4) * 100), ends: M04_POLES_NGAN[t.key], percent: lean ? lean.value : null, display: m === null ? "Chưa đủ dữ liệu" : m04NganDisplay(t.key, m),
          compareLabel: `${t.label} (phía ${M04_POLES[t.key].hi})`, compareValue: m === null ? null : Math.round(((m - 1) / 4) * 100),
        };
      }),
    }],
    heroPercent: key && key !== "o-giua" && l[0] ? m04LeanPercent(l[0].trait, means[l[0].trait]) : null,
    barNote: "Mỗi % cho biết bạn nghiêng về phía nào của chiều đó và nghiêng bao nhiêu, tính từ trung bình 4 câu (50% là ở giữa). Câu nói ngược đã được đảo chiều. Các chiều độc lập với nhau, không cộng thành tổng và không so với chuẩn dân số. Nhạy cảm cảm xúc khác với cách bạn điều chỉnh cảm xúc trong Thời tiết cảm xúc; Trí tưởng tượng chỉ phản ánh 4 câu về tưởng tượng và ý tưởng trừu tượng.",
    disclaimer: "Đây không phải chẩn đoán hay kiểu người cố định. Kết quả phản ánh cách bạn tự mô tả mình hôm nay và có thể khác đi theo thời gian.",
    emailTitle: "Giữ chân dung tính cách của bạn", shareText: "20 câu để vẽ chân dung tính cách của mình", emailTag: "ket-qua-chan-dung-tinh-cach",
  };
}

/** % của hướng la bàn chỉ tới (hướng có nhiều thẻ ưu tiên nhất). */
function m05HeroPercent(s: ReturnType<typeof m05.computeCompass>): HeroPercent | null {
  const d = s.directions.find((x) => x.key === s.profile);
  return d ? { label: d.label, value: Math.round((d.chosen / d.total) * 100) } : null;
}

function m05Model(code: string): ResultModel | null {
  const c = m05.decodeChoices(code);
  if (!c) return null;
  const s = m05.computeCompass(c.selected, c.priorities);
  const names = (ids: string[]) => ids.map((id) => m05.M05_CARDS.find((x) => x.id === id)?.name).filter(Boolean).join(", ");
  return {
    moduleId: "M05", manh: "t3", code, testName: "La bàn giá trị", island: "Đảo Trí", path: "/kham-pha/la-ban-gia-tri",
    heroLabel: "La bàn giá trị của bạn lúc này", fallbackIcon: "🧭",
    profile: s.profile ? M05_PROFILES[s.profile] : null,
    emptyTagline: "Bạn chưa chọn thẻ có sẵn nào nên la bàn chưa có hướng. Bạn có thể làm lại bất cứ lúc nào.",
    chips: c.priorities.length ? [{ label: "Ưu tiên", value: names(c.priorities) }] : c.selected.length ? [{ label: "Đã chọn", value: names(c.selected) }] : [],
    barTitle: "Bốn hướng của la bàn",
    barGroups: [{
      bars: s.directions.map((d) => ({
        key: d.key, label: d.label, value: Math.round((d.chosen / d.total) * 100),
        display: `${Math.round((d.chosen / d.total) * 100)}%`,
      })),
    }],
    heroPercent: m05HeroPercent(s),
    barNote: "Mỗi % là phần thẻ bạn đã chọn trong hướng đó. Tận hưởng nằm giữa hai hướng nên được tính cho cả hai. La bàn chỉ về hướng có nhiều thẻ ưu tiên nhất. Thẻ bạn tự đặt không được xếp vào hướng nào.",
    disclaimer: "Đây không phải bài đo giá trị “thật” của bạn. Kết quả chỉ ghi lại điều bạn chọn hôm nay và có thể đổi theo giai đoạn sống.",
    emailTitle: "Giữ la bàn giá trị của bạn", shareText: "10 thẻ để xem điều gì đang dẫn hướng mình", emailTag: "ket-qua-la-ban-gia-tri",
  };
}

function m06Model(code: string): ResultModel | null {
  const r = m06.decodeResponses(code);
  if (!r) return null;
  const s = m06.computeScores(r);
  const key = m06.profileFor(s);
  const entries = m06.M06_FOCUS.map((f) => [f, s.focus[f.key]] as const).filter(([, v]) => v !== null) as [typeof m06.M06_FOCUS[number], number][];
  const sorted = [...entries].sort((a, b) => b[1] - a[1]);
  const chips = sorted.length >= 2 && sorted[0][1] !== sorted[sorted.length - 1][1]
    ? [{ label: "Rõ nhất", value: sorted[0][0].label }, { label: "Luyện thêm", value: sorted[sorted.length - 1][0].label }] : [];
  return {
    moduleId: "M06", manh: "t5", code, testName: "Lăng kính tư duy", island: "Đảo Trí", path: "/kham-pha/lang-kinh-tu-duy",
    heroLabel: "Lăng kính bạn hay dùng", fallbackIcon: "🔍",
    profile: key ? M06_PROFILES[key] : null,
    emptyTagline: "Bạn đã bỏ qua nhiều bước nên mình chưa thấy rõ thói quen. Bỏ qua không phải là sai.",
    chips,
    barTitle: "Bốn thao tác tư duy",
    barGroups: [{
      bars: m06.M06_FOCUS.map((f) => {
        const c = s.focusCounts[f.key];
        return { key: f.key, label: f.label, value: s.focus[f.key], display: c.answered ? `${Math.round((c.fit / c.answered) * 100)}%` : "Chưa đủ thông tin" };
      }),
    }],
    heroPercent: null,
    barNote: "Mỗi % là phần bước bạn chọn nhận định nằm trong giới hạn thông tin đã có, trong số bước bạn đã trả lời ở 2 tình huống của thao tác đó. Bước bỏ qua không bị tính. Đây là thói quen trong 8 tình huống, không phải trí thông minh hay cấp độ tư duy.",
    disclaimer: "Đây không phải bài đo trí thông minh. Kết quả mô tả lựa chọn của bạn trong 8 tình huống hôm nay, và thói quen tư duy thay đổi được khi luyện.",
    emailTitle: "Giữ lăng kính tư duy của bạn", shareText: "8 tình huống để xem mình hay nghĩ theo lăng kính nào", emailTag: "ket-qua-lang-kinh-tu-duy",
  };
}

export function buildModel(moduleId: unknown, code: unknown): ResultModel | null {
  if (typeof code !== "string") return null;
  switch (moduleId) {
    case "M03": return m03Model(code);
    case "M04": return m04Model(code);
    case "M05": return m05Model(code);
    case "M06": return m06Model(code);
    default: return null;
  }
}
