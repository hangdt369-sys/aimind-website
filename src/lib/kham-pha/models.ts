// Mô hình kết quả chung cho các bài khám phá theo khuôn bài 20 câu.
// Dùng chung cho trang kết quả và email: cùng một mã câu trả lời cho ra cùng một kết quả.
import type { ResultProfile } from "@/data/modules/profile-types";
import type { ManhGhepId } from "@/data/manh-ghep";
import * as m03 from "@/data/modules/m03";
import * as m04 from "@/data/modules/m04";
import * as m05 from "@/data/modules/m05";
import * as m06 from "@/data/modules/m06";
import { M03_PROFILES } from "@/data/modules/m03-profiles";
import { M04_CUNG_MUC, M04_PROFILES, M04_POLES_NGAN, hoSoTheoChieu } from "@/data/modules/m04-profiles";
import { M05_CHUA_CHON, hoSoLaBan } from "@/data/modules/m05-profiles";
import { M06_PROFILES } from "@/data/modules/m06-profiles";

// M02 (Thời tiết cảm xúc) có trang và email riêng, xem nhánh m02-12-cau.
export type ModuleId = "M03" | "M04" | "M05" | "M06";
export const MODULE_IDS: ModuleId[] = ["M03", "M04", "M05", "M06"];

export interface BarItem {
  key: string; label: string;
  /** Độ dài thanh (0–100), chỉ để vẽ. 29/12 chị Hằng chốt "Giữ thanh, bỏ con số": không hiện số này ra ngoài. */
  value: number | null;
  /** Chữ cạnh thanh: mức ("thường", "nghiêng rõ", "ở giữa") hoặc tên các thẻ đã chọn. */
  display: string;
  /** Tên hiện ở dòng tóm tắt đầu trang khi khác label (Chân dung tính cách: phía đang nghiêng về). */
  tenTomTat?: string;
  /** Thanh hai đầu (Chân dung tính cách): chữ ở hai đầu, value = vị trí từ đầu trái (0) tới đầu phải (100), vẽ bằng một chấm. */
  ends?: { lo: string; hi: string };
}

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
  /** Dòng tóm tắt dưới tên kết quả. */
  tomTat: { label: string; items: { name: string; muc?: string }[] };
  /** Tên kết quả sát bên (đổi một câu một mức là ra tên này), hiện ở phần đọc thêm. */
  satBen?: string;
  barTitle: string;
  barGroups: { label?: string; bars: BarItem[] }[];
  barNote: string;
  disclaimer: string;
  healthNote?: string;
  emailTitle: string;
  shareText: string;
  emailTag: string;
}

/** Chữ chỉ mức từ độ dài thanh, cùng ngưỡng 1,5 và 2,5 trên thang 0–4 của Thời tiết cảm xúc. */
export function mucTuThanh(v: number | null): string {
  return v === null ? "chưa đủ thông tin" : v < 38 ? "ít khi" : v <= 63 ? "lúc có lúc không" : "thường";
}

const tomTatThanh = (label: string, bars: BarItem[]) => ({
  label, items: bars.filter((b) => b.value !== null).map((b) => ({ name: b.tenTomTat ?? b.label, muc: b.display })),
});

function m03Model(code: string): ResultModel | null {
  const r = m03.decodeResponses(code);
  if (!r) return null;
  const s = m03.computeScores(r);
  const key = m03.profileFor(s, r);
  const hl = m03.highlights(s);
  const label = (k: string | null) => m03.M03_DIMENSIONS.find((d) => d.key === k)?.label ?? "";
  const barGroups = m03.M03_LAYERS.map((l) => ({
    label: l.label,
    bars: l.dimensions.map((d): BarItem => ({ key: d, label: label(d), value: s.dimensions[d], display: mucTuThanh(s.dimensions[d]) })),
  }));
  const ben = m03.tenSatBen(r);
  return {
    moduleId: "M03", manh: "th", code, testName: "Nhịp cơ thể", island: "Đảo Thân", path: "/kham-pha/nhip-co-the",
    heroLabel: "Nhịp cơ thể tuần này của bạn", fallbackIcon: "🌿",
    profile: key ? M03_PROFILES[key] : null,
    emptyTitle: "Chưa đủ câu trả lời để gọi tên",
    emptyTagline: "Mỗi chiều cần ít nhất 2 trên 3 câu được trả lời. Bạn vẫn xem được từng chiều bên dưới.",
    chips: hl.strongest && hl.watch ? [{ label: "Rõ nhất", value: label(hl.strongest) }, { label: "Cần để ý", value: label(hl.watch) }] : [],
    barTitle: "Bốn chiều của nhịp cơ thể",
    barGroups,
    tomTat: tomTatThanh("Bốn chiều của nhịp cơ thể:", barGroups.flatMap((g) => g.bars)),
    satBen: ben ? M03_PROFILES[ben].name : undefined,
    barNote: "Thanh dài hơn là phía dễ chịu hơn, tính từ mức trung bình câu trả lời của bạn trong chiều đó. Không phải điểm sức khỏe và không so bạn với ai.",
    disclaimer: "Kết quả phản ánh câu trả lời của bạn về 7 ngày vừa qua và có thể khác đi vào tuần sau. Hãy xem nó như một giả thuyết để tự quan sát.",
    healthNote: m03.M03_HEALTH_NOTE,
    emailTitle: "Giữ nhịp cơ thể tuần này", shareText: "12 câu để lắng nghe cơ thể mình tuần này", emailTag: "ket-qua-nhip-co-the",
  };
}

function m04Model(code: string): ResultModel | null {
  const r = m04.decodeResponses(code);
  if (!r) return null;
  const means = m04.traitMeans(r);
  const cungMuc = m04.cungMotMuc(r);
  const keys = cungMuc ? [] : m04.profilesFor(means);
  const l = m04.leans(means);
  const second = keys.length === 1 && keys[0] !== "o-giua" && l[1] && l[1].dev >= m04.M04_LEAN_MIN ? l[1] : null;
  const bars = m04.M04_TRAITS.map((t): BarItem => {
    const m = means[t.key];
    const ends = M04_POLES_NGAN[t.key];
    const phia = m === null || Math.abs(m - 3) < m04.M04_LEAN_MIN ? undefined : m > 3 ? ends.hi : ends.lo;
    return {
      key: t.key, label: t.label, value: m === null ? null : Math.round(((m - 1) / 4) * 100), ends, tenTomTat: phia,
      display: m === null ? "chưa đủ thông tin" : m04.mucNghieng(m),
    };
  });
  return {
    moduleId: "M04", manh: "t2", code, testName: "Chân dung tính cách", island: "Đảo Trí", path: "/kham-pha/chan-dung-tinh-cach",
    heroLabel: keys.length > 1 ? "Các chiều bạn nghiêng rõ nhất" : "Chiều bạn nghiêng rõ nhất", fallbackIcon: "🪞",
    profile: hoSoTheoChieu(keys),
    emptyTitle: cungMuc ? M04_CUNG_MUC.title : undefined,
    emptyTagline: cungMuc ? M04_CUNG_MUC.tagline : "Mỗi chiều cần đủ 4 câu trả lời. Bạn đã bỏ qua một vài câu nên mình chưa vẽ được chân dung.",
    chips: second ? [{ label: "Cũng khá rõ", value: M04_PROFILES[`${second.trait}-${second.dir}`].name }] : [],
    barTitle: "Năm chiều tính cách",
    barGroups: cungMuc ? [] : [{ bars }],
    tomTat: tomTatThanh("Năm chiều tính cách:", cungMuc ? [] : bars),
    barNote: "Chấm càng xa giữa thanh thì bạn càng nghiêng về phía đó, tính từ trung bình 4 câu. Câu nói ngược đã được đảo chiều. Các chiều độc lập với nhau, không cộng thành tổng và không so với chuẩn dân số. Nhạy cảm cảm xúc khác với cách bạn điều chỉnh cảm xúc trong Thời tiết cảm xúc; Trí tưởng tượng chỉ phản ánh 4 câu về tưởng tượng và ý tưởng trừu tượng.",
    disclaimer: "Đây không phải chẩn đoán hay kiểu người cố định. Kết quả phản ánh cách bạn tự mô tả mình hôm nay và có thể khác đi theo thời gian.",
    emailTitle: "Giữ chân dung tính cách của bạn", shareText: "20 câu để vẽ chân dung tính cách của mình", emailTag: "ket-qua-chan-dung-tinh-cach",
  };
}

function m05Model(code: string): ResultModel | null {
  const c = m05.decodeChoices(code);
  if (!c) return null;
  const s = m05.computeCompass(c.selected, c.priorities);
  const ten = (id: string) => m05.M05_CARDS.find((x) => x.id === id)!.name;
  // Thẻ chưa nằm trong tên kết quả: thẻ không ưu tiên, hoặc mọi thẻ khi chọn quá nhiều để ghi vào tên.
  const conLai = c.priorities.length ? c.selected.filter((id) => !c.priorities.includes(id)) : c.selected.length > 3 ? c.selected : [];
  const nhanConLai = c.priorities.length ? "Bạn cũng đã chọn" : "Các thẻ bạn đã chọn";
  return {
    moduleId: "M05", manh: "t3", code, testName: "La bàn giá trị", island: "Đảo Trí", path: "/kham-pha/la-ban-gia-tri",
    heroLabel: "La bàn giá trị của bạn lúc này", fallbackIcon: "🧭",
    profile: hoSoLaBan(c.selected, c.priorities),
    emptyTagline: "Bạn chưa chọn thẻ có sẵn nào nên la bàn chưa có hướng. Bạn có thể làm lại bất cứ lúc nào.",
    chips: conLai.length ? [{ label: nhanConLai, value: conLai.map(ten).join(", ") }] : [],
    barTitle: "Bốn hướng của la bàn",
    barGroups: [{
      bars: s.directions.map((d): BarItem => ({
        key: d.key, label: d.label, value: Math.round((d.doan / m05.M05_THANH_TOI_DA) * 100),
        display: d.chosen.length ? d.chosen.map(ten).join(", ") : M05_CHUA_CHON,
      })),
    }],
    tomTat: { label: `${nhanConLai}:`, items: conLai.map((id) => ({ name: ten(id) })) },
    barNote: "Mỗi thẻ bạn chọn thêm vào thanh một đoạn dài bằng nhau, ở hướng nào cũng vậy. Tận hưởng nằm giữa hai hướng nên mỗi hướng được nửa đoạn. Thẻ bạn tự đặt không được xếp vào hướng nào.",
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
  const bars = m06.M06_FOCUS.map((f): BarItem => ({ key: f.key, label: f.label, value: s.focus[f.key], display: mucTuThanh(s.focus[f.key]) }));
  return {
    moduleId: "M06", manh: "t5", code, testName: "Lăng kính tư duy", island: "Đảo Trí", path: "/kham-pha/lang-kinh-tu-duy",
    heroLabel: "Lăng kính bạn hay dùng", fallbackIcon: "🔍",
    profile: key ? M06_PROFILES[key] : null,
    emptyTagline: "Bạn đã bỏ qua nhiều bước nên mình chưa thấy rõ thói quen. Bỏ qua không phải là sai.",
    chips,
    barTitle: "Bốn thao tác tư duy",
    barGroups: [{ bars }],
    tomTat: tomTatThanh("Bốn thao tác tư duy:", bars),
    barNote: "Thanh dài hơn nghĩa là bạn thường chọn nhận định vừa với thông tin đang có hơn, trong 2 tình huống của thao tác đó. Bước bỏ qua không bị tính. Đây là thói quen trong 8 tình huống, không phải trí thông minh hay cấp độ tư duy.",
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
