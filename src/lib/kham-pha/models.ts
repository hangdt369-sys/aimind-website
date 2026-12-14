// Mô hình kết quả chung cho các bài khám phá theo khuôn bài 20 câu.
// Dùng chung cho trang kết quả và email: cùng một mã câu trả lời cho ra cùng một kết quả.
import type { ResultProfile } from "@/data/modules/profile-types";
import * as m02 from "@/data/modules/m02";
import * as m03 from "@/data/modules/m03";
import * as m04 from "@/data/modules/m04";
import * as m05 from "@/data/modules/m05";
import * as m06 from "@/data/modules/m06";
import { M02_PROFILES, M02_DIMENSION_HINTS } from "@/data/modules/m02-profiles";
import { M03_PROFILES, M03_DIMENSION_HINTS } from "@/data/modules/m03-profiles";
import { M04_PROFILES, M04_POLES } from "@/data/modules/m04-profiles";
import { M05_PROFILES, M05_DIRECTION_HINTS } from "@/data/modules/m05-profiles";
import { M06_PROFILES, M06_FOCUS_HINTS } from "@/data/modules/m06-profiles";

export type ModuleId = "M02" | "M03" | "M04" | "M05" | "M06";
export const MODULE_IDS: ModuleId[] = ["M02", "M03", "M04", "M05", "M06"];

export interface BarItem {
  key: string; label: string; value: number | null; display: string; hint?: string;
  /** Dùng khi so "lần trước và lần này" nếu khác value (M04: luôn so theo cùng một phía). */
  compareLabel?: string; compareValue?: number | null;
}

/** % nổi bật cạnh tên kết quả (chị Hằng duyệt 14/12: giữ % ở cả 6 bài). null = kết quả ghép từ hai trục, không có một % đại diện. */
export interface HeroPercent { label: string; value: number }

export interface ResultModel {
  moduleId: ModuleId;
  code: string;
  testName: string;
  island: string;
  path: string;
  heroLabel: string;
  fallbackIcon: string;
  profile: ResultProfile | null;
  emptyTagline: string;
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

function m02Model(code: string): ResultModel | null {
  const r = m02.decodeResponses(code);
  if (!r) return null;
  const s = m02.computeScores(r);
  const key = m02.profileFor(s);
  const hl = m02.highlights(s);
  const label = (k: string | null) => m02.M02_DIMENSIONS.find((d) => d.key === k)?.label ?? "";
  const bar = (k: m02.M02Dimension): BarItem => ({ key: k, label: label(k), value: s.dimensions[k], display: pct(s.dimensions[k]), hint: M02_DIMENSION_HINTS[k] });
  return {
    moduleId: "M02", code, testName: "Thời tiết cảm xúc", island: "Đảo Tâm", path: "/kham-pha/thoi-tiet-cam-xuc",
    heroLabel: "Thời tiết cảm xúc của bạn 4 tuần qua", fallbackIcon: "🌤️",
    profile: key ? M02_PROFILES[key] : null,
    emptyTagline: "Bạn đã bỏ qua hoặc chưa gặp đủ các câu để mình vẽ được bầu trời cảm xúc.",
    chips: hl.strongest && hl.watch ? [{ label: "Rõ nhất", value: label(hl.strongest) }, { label: "Cần để ý", value: label(hl.watch) }] : [],
    barTitle: "Bốn chiều của thời tiết cảm xúc",
    barGroups: [
      { label: "Thấy cảm xúc", bars: [bar("nhan-dien"), bar("chap-nhan")] },
      { label: "Xoay xở với cảm xúc", bars: [bar("phan-ung"), bar("dieu-chinh")] },
    ],
    heroPercent: null,
    barNote: "Mỗi thanh là mức trung bình câu trả lời của bạn trong chiều đó, quy về thang 0–100. Với câu nói về phản ứng vội hay tự trách, mình đã đảo chiều để thanh dài hơn luôn là phía dễ chịu hơn. Con số không so bạn với ai.",
    disclaimer: "Đây không phải chẩn đoán tâm lý. Kết quả phản ánh câu trả lời của bạn về 4 tuần gần đây và có thể khác đi về sau. Hãy xem nó như một giả thuyết để tự quan sát.",
    emailTitle: "Giữ bầu trời cảm xúc của bạn", shareText: "12 câu để xem thời tiết cảm xúc của mình", emailTag: "ket-qua-thoi-tiet-cam-xuc",
  };
}

function m03Model(code: string): ResultModel | null {
  const r = m03.decodeResponses(code);
  if (!r) return null;
  const s = m03.computeScores(r);
  const key = m03.profileFor(s);
  const hl = m03.highlights(s);
  const label = (k: string | null) => m03.M03_DIMENSIONS.find((d) => d.key === k)?.label ?? "";
  return {
    moduleId: "M03", code, testName: "Nhịp cơ thể", island: "Đảo Thân", path: "/kham-pha/nhip-co-the",
    heroLabel: "Nhịp cơ thể tuần này của bạn", fallbackIcon: "🌿",
    profile: key ? M03_PROFILES[key] : null,
    emptyTagline: "Bạn đã bỏ qua hoặc chưa gặp đủ các câu để mình vẽ được nhịp tuần này.",
    chips: hl.strongest && hl.watch ? [{ label: "Rõ nhất", value: label(hl.strongest) }, { label: "Cần để ý", value: label(hl.watch) }] : [],
    barTitle: "Bốn chiều của nhịp cơ thể",
    barGroups: m03.M03_LAYERS.map((l) => ({
      label: l.label,
      bars: l.dimensions.map((d) => ({ key: d, label: label(d), value: s.dimensions[d], display: pct(s.dimensions[d]), hint: M03_DIMENSION_HINTS[d] })),
    })),
    heroPercent: null,
    barNote: "Mỗi % là mức trung bình câu trả lời của bạn trong chiều đó. Với câu nói về khó ngủ, ngủ gián đoạn hay mệt, mình đã đảo chiều để % cao hơn luôn là phía dễ chịu hơn. Không phải điểm sức khỏe và không so bạn với ai.",
    disclaimer: "Đây không phải đánh giá sức khỏe. Kết quả phản ánh câu trả lời của bạn về 7 ngày vừa qua và có thể khác đi vào tuần sau. Hãy xem nó như một giả thuyết để tự quan sát.",
    healthNote: m03.M03_HEALTH_NOTE,
    emailTitle: "Giữ nhịp cơ thể tuần này", shareText: "12 câu để lắng nghe cơ thể mình tuần này", emailTag: "ket-qua-nhip-co-the",
  };
}

/** % về phía người đó nghiêng của một chiều M04, ví dụ "Hướng nội 75%". 50% = ở giữa. */
function m04LeanPercent(trait: string, mean: number | null): HeroPercent | null {
  if (mean === null) return null;
  const hi = Math.round(((mean - 1) / 4) * 100);
  const poles = M04_POLES[trait as keyof typeof M04_POLES];
  if (hi === 50) return { label: `${poles.lo} / ${poles.hi}`, value: 50 };
  return hi > 50 ? { label: poles.hi, value: hi } : { label: poles.lo, value: 100 - hi };
}

function m04Model(code: string): ResultModel | null {
  const r = m04.decodeResponses(code);
  if (!r) return null;
  const means = m04.traitMeans(r);
  const key = m04.profileFor(means);
  const l = m04.leans(means);
  const second = key && key !== "o-giua" && l[1] && l[1].dev >= m04.M04_LEAN_MIN ? l[1] : null;
  return {
    moduleId: "M04", code, testName: "Chân dung tính cách", island: "Đảo Trí", path: "/kham-pha/chan-dung-tinh-cach",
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
          key: t.key, label: t.label, value: lean ? lean.value : null, display: lean ? `${lean.label} ${lean.value}%` : "Chưa đủ dữ liệu",
          hint: `${M04_POLES[t.key].lo} ↔ ${M04_POLES[t.key].hi}`,
          compareLabel: `${t.label} (phía ${M04_POLES[t.key].hi})`, compareValue: m === null ? null : Math.round(((m - 1) / 4) * 100),
        };
      }),
    }],
    heroPercent: key && key !== "o-giua" && l[0] ? m04LeanPercent(l[0].trait, means[l[0].trait]) : null,
    barNote: "Mỗi % cho biết bạn nghiêng về phía nào của chiều đó và nghiêng bao nhiêu, tính từ trung bình 4 câu (50% là ở giữa). Câu nói ngược đã được đảo chiều. Các chiều độc lập với nhau, không cộng thành tổng và không so với chuẩn dân số. Nhạy cảm cảm xúc khác với cách bạn điều chỉnh cảm xúc trong Thời tiết cảm xúc; Trí tưởng tượng chỉ phản ánh 4 câu về tưởng tượng và ý tưởng trừu tượng.",
    disclaimer: "Đây không phải chẩn đoán hay kiểu người cố định. Kết quả phản ánh cách bạn tự mô tả mình hôm nay và có thể khác đi theo thời gian. Bản tiếng Việt của bộ câu hỏi chưa được kiểm định.",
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
    moduleId: "M05", code, testName: "La bàn giá trị", island: "Đảo Trí", path: "/kham-pha/la-ban-gia-tri",
    heroLabel: "La bàn giá trị của bạn lúc này", fallbackIcon: "🧭",
    profile: s.profile ? M05_PROFILES[s.profile] : null,
    emptyTagline: "Bạn chưa chọn thẻ có sẵn nào nên la bàn chưa có hướng. Bạn có thể làm lại bất cứ lúc nào.",
    chips: c.priorities.length ? [{ label: "Ưu tiên", value: names(c.priorities) }] : c.selected.length ? [{ label: "Đã chọn", value: names(c.selected) }] : [],
    barTitle: "Bốn hướng của la bàn",
    barGroups: [{
      bars: s.directions.map((d) => ({
        key: d.key, label: d.label, value: Math.round((d.chosen / d.total) * 100),
        display: `${Math.round((d.chosen / d.total) * 100)}%`, hint: M05_DIRECTION_HINTS[d.key],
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
    moduleId: "M06", code, testName: "Lăng kính tư duy", island: "Đảo Trí", path: "/kham-pha/lang-kinh-tu-duy",
    heroLabel: "Lăng kính bạn hay dùng", fallbackIcon: "🔍",
    profile: key ? M06_PROFILES[key] : null,
    emptyTagline: "Bạn đã bỏ qua nhiều bước nên mình chưa thấy rõ thói quen. Bỏ qua không phải là sai.",
    chips,
    barTitle: "Bốn thao tác tư duy",
    barGroups: [{
      bars: m06.M06_FOCUS.map((f) => {
        const c = s.focusCounts[f.key];
        return { key: f.key, label: f.label, value: s.focus[f.key], display: c.answered ? `${Math.round((c.fit / c.answered) * 100)}%` : "Chưa đủ thông tin", hint: M06_FOCUS_HINTS[f.key] };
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
    case "M02": return m02Model(code);
    case "M03": return m03Model(code);
    case "M04": return m04Model(code);
    case "M05": return m05Model(code);
    case "M06": return m06Model(code);
    default: return null;
  }
}
