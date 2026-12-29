// Lời kết quả M05 La bàn giá trị (chị Hằng duyệt 29/12): mười đoạn ngắn, mỗi thẻ một đoạn.
// Người đọc chỉ thấy đoạn của thẻ mình ưu tiên. Không phải giá trị "thật" hay cố định của một người.
import { M05_CARDS } from "./m05.ts";
import type { ResultProfile } from "./profile-types";

export interface M05LoiThe {
  /** Phần sau "Lúc này, bạn muốn …". */
  muon: string;
  /** Việc nhỏ hôm nay. */
  viec: string;
  articles: string[];
}

const MO = ["biet-minh-va-hieu-minh", "hanh-phuc-that-su-den-tu-dau", "thiet-lap-muc-tieu-bang-khoa-hoc-nao"];
const KHANG_DINH = ["hoi-chung-ke-mao-danh-imposter-syndrome", "khi-cau-toan-tro-thanh-cai-bay", "thiet-lap-muc-tieu-bang-khoa-hoc-nao"];
const GIU = ["con-ngoan-va-cai-gia-phai-tra", "biet-minh-va-hieu-minh", "trauma-the-he-nhung-gi-cha-me-chua-chua-lanh"];
const VUOT = ["hanh-phuc-that-su-den-tu-dau", "tai-sao-ban-khong-the-noi-khong", "ranh-gioi-khong-phai-lanh-lung"];

export const M05_LOI_THE: Record<string, M05LoiThe> = {
  SD: { muon: "được tự quyết cách sống của mình", viec: "Chọn một việc nhỏ và tự quyết, không hỏi ý ai.", articles: MO },
  ST: { muon: "gặp điều mới và thử sức mình", viec: "Đi về nhà bằng một con đường khác.", articles: MO },
  HE: { muon: "ngày của mình có niềm vui", viec: "Dành 10 phút cho một điều bạn thích, không làm thêm việc gì khác.", articles: MO },
  AC: { muon: "làm được điều mình đã đặt ra", viec: "Viết ra một việc bạn đã làm được trong tuần.", articles: KHANG_DINH },
  PO: { muon: "tiếng nói của mình được lắng nghe", viec: "Nói ra một ý kiến bạn vẫn giữ trong lòng.", articles: KHANG_DINH },
  SE: { muon: "mình và người thân được yên ổn", viec: "Chuẩn bị trước một thứ cho ngày mai để bớt lo.", articles: GIU },
  CO: { muon: "cư xử phải phép và không làm phiền người khác", viec: "Nghĩ về một quy tắc bạn đang giữ, và nhớ lại vì sao mình giữ nó.", articles: GIU },
  TR: { muon: "giữ những nếp mình trân trọng", viec: "Hỏi một người lớn trong nhà về một nếp cũ họ còn giữ.", articles: GIU },
  BE: { muon: "những người gần mình được bình an", viec: "Nhắn hỏi thăm một người bạn đang nghĩ tới.", articles: VUOT },
  UN: { muon: "mọi người và thiên nhiên được đối xử tử tế", viec: "Làm một việc nhỏ cho nơi mình sống, như nhặt một mẩu rác.", articles: VUOT },
};

/** Khi hai thẻ ưu tiên dễ kéo về hai phía. */
export const M05_HAI_PHIA: { ben: [string[], string[]]; loi: string }[] = [
  {
    ben: [["SD", "ST"], ["SE", "CO", "TR"]],
    loi: "Có lúc hai điều này kéo bạn về hai phía, một bên muốn thử, một bên muốn giữ. Bạn không cần bỏ bên nào, chỉ cần biết lúc này bên nào đi trước.",
  },
  {
    ben: [["AC", "PO"], ["BE", "UN"]],
    loi: "Có lúc lo cho mục tiêu của mình thì bớt phần cho người khác, và ngược lại. Biết hôm nay mình đang nghiêng về bên nào cũng đã giúp dễ chọn hơn.",
  },
];

export const M05_CHUA_CHON = "chưa chọn thẻ nào";

const tenThe = (id: string) => M05_CARDS.find((c) => c.id === id)!.name;
const noi = (ds: string[]) => (ds.length < 2 ? ds.join("") : `${ds.slice(0, -1).join(", ")} và ${ds[ds.length - 1]}`);

/** "Lúc này, bạn muốn A, muốn B, và muốn C." */
function cauMuon(ids: string[]): string {
  const m = ids.map((id) => M05_LOI_THE[id].muon);
  const dau = `Lúc này, bạn muốn ${m[0]}`;
  if (m.length === 1) return `${dau}.`;
  return `${dau}${m.slice(1, -1).map((x) => `, muốn ${x}`).join("")}, và muốn ${m[m.length - 1]}.`;
}

/** Tên và lời kết quả ghép từ chính các thẻ. Chưa ưu tiên thẻ nào thì dùng các thẻ đã chọn. */
export function hoSoLaBan(selected: string[], priorities: string[]): ResultProfile | null {
  const uuTien = priorities.length > 0;
  const ids = uuTien ? priorities : selected;
  if (ids.length === 0) return null;
  const gon = ids.length <= 3;
  const haiPhia = uuTien
    ? M05_HAI_PHIA.flatMap(({ ben, loi }) => {
        const [a, b] = ben.map((nhom) => ids.filter((id) => nhom.includes(id)));
        return a.length && b.length ? [{ title: `Khi ${noi(a.map(tenThe))} đi cùng ${noi(b.map(tenThe))}`, body: loi }] : [];
      })
    : [];
  return {
    key: ids.join("-"),
    // Trên 3 thẻ (chỉ khi chưa ưu tiên thẻ nào): tên gọn, các thẻ nằm ở dòng ngay dưới.
    name: gon ? `${uuTien ? "Bạn đang ưu tiên" : "Bạn đang coi trọng"} ${noi(ids.map((id) => tenThe(id).replace(/ /g, "\u00a0")))}` : "Bạn đang coi trọng nhiều điều cùng lúc",
    icon: "🧭", color: "#B99A61",
    tagline: gon ? cauMuon(ids) : "",
    description: "",
    behaviors: [],
    // Nhiều hơn 3 thẻ thì lời từng thẻ nằm ở phần đọc thêm, để đầu trang không quá dài.
    understanding: [...(gon ? [] : ids.map((id) => ({ title: tenThe(id), body: cauMuon([id]) }))), ...haiPhia],
    strengths: [],
    observe: "",
    practice: ids.slice(0, 3).map((id) => M05_LOI_THE[id].viec),
    articles: [...new Set([0, 1, 2].flatMap((i) => ids.map((id) => M05_LOI_THE[id].articles[i])))].slice(0, 3),
  };
}
