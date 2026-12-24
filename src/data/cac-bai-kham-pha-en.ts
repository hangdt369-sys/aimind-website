// Bản tiếng Anh của danh mục "Các bài khám phá" (/en/explore). Hanna duyệt 24/12/2026.
// Bài nào đã có bản tiếng Anh thì khai báo ở DA_DICH; bài còn lại ghi rõ là tiếng Việt.
import { CAC_BAI, type BaiKhamPha, type CAC_BAI_TEXT, type Dao } from "@/data/cac-bai-kham-pha";
import { DUONG_M01 } from "@/data/m01-chu";

/** Đảo Tâm lên trước vì có bài đã dịch sang tiếng Anh. */
export const DAO_THU_TU_EN: Dao[] = ["Tâm", "Thân", "Trí"];

export const CAC_BAI_TEXT_EN: typeof CAC_BAI_TEXT = {
  metaTitle: "Explorations | AIMIND",
  metaDescription:
    "Six short self-observation pieces from AIMIND: free, no account, no diagnosis. Pick the one you want. You don't have to do them all.",
  title: "Explorations",
  lead:
    "Six short self-tests to help you observe yourself. Start with any of them. You don't have to do them all. Results appear right away and are not a diagnosis.",
  altDau: "The five AIMIND characters, of different ages, standing side by side",
  hinhMinhHoa: "Illustration",
  dao: {
    Thân: { ten: "Body", giaiThich: "Rest, energy and the signals your body sends." },
    Tâm: { ten: "Heart", giaiThich: "Your emotions and how you attach to others." },
    Trí: { ten: "Mind", giaiThich: "What you value, how you think and your personality." },
  },
  cuoiTrang: {
    manhGhep: "In the AIMIND universe, you have an asteroid of your own. Each time you finish a test, a piece from it opens there.",
    truoc: "Want to go slower?",
    vuTru: "Step into the universe",
    giua: "or",
    thuVien: "read in the Library (Vietnamese)",
  },
};

/** Ghi trên trang danh mục, vì 5 bài chưa có bản tiếng Anh. */
export const GHI_CHU_BAI_TIENG_VIET = "Inner Map is ready in English. The other five are in Vietnamese for now.";

type ChuBai = Pick<BaiKhamPha, "ten" | "manhGhep" | "meta" | "moTa" | "nut">;

const CHU: Record<string, ChuBai> = {
  "/kham-pha/thoi-tiet-cam-xuc": {
    ten: "Emotional Weather",
    manhGhep: "Emotions piece",
    meta: "12 questions · about 3 minutes",
    moTa: "Look back at how you noticed, made room for, paused with and adjusted your emotions over the last 7 days.",
    nut: "Open Emotional Weather",
  },
  "/kham-pha/la-ban-gia-tri": {
    ten: "Values Compass",
    manhGhep: "Values piece",
    meta: "10 cards · 2 optional questions · about 3–5 minutes",
    moTa: "Work out for yourself what matters to you and what you want to put first at this stage. No card is better than another.",
    nut: "Open Values Compass",
  },
  "/kham-pha/nhip-co-the": {
    ten: "Body Rhythm",
    manhGhep: "Body piece",
    meta: "12 questions · about 3–5 minutes",
    moTa: "Observe your rest, your energy, and how you listened and responded to what your body needed over the last 7 days.",
    nut: "Open Body Rhythm",
  },
  "/kham-pha/lang-kinh-tu-duy": {
    ten: "Thinking Lens",
    manhGhep: "Thinking piece",
    meta: "8 situations · about 6–8 minutes",
    moTa: "Everyday two-step situations for practising how to separate facts, look from several angles, check, and update what you think.",
    nut: "Open Thinking Lens",
  },
  "/kham-pha/chan-dung-tinh-cach": {
    ten: "Personality Portrait",
    manhGhep: "Personality piece",
    meta: "20 statements · about 4–6 minutes",
    moTa: "Describe your own tendencies across 5 dimensions of personality, based on the Mini-IPIP scale.",
    nut: "Open Personality Portrait",
  },
  "/kham-pha/ban-do-noi-tam": {
    ten: "Inner Map",
    manhGhep: "Attachment piece",
    meta: "12 questions · about 5 minutes",
    moTa: "The tendencies that stand out right now in how you attach and relate to others, in love, at work and in everyday decisions.",
    nut: "Open Inner Map",
  },
};

/** Bài đã có bản tiếng Anh: đường dẫn tiếng Việt → đường dẫn tiếng Anh. */
const DA_DICH: Record<string, string> = { [DUONG_M01.vi.bai]: DUONG_M01.en.bai };

/** Bài đã dịch xếp trước trong mỗi đảo. */
export const CAC_BAI_EN: BaiKhamPha[] = CAC_BAI.map((b) => {
  const chu = CHU[b.href];
  const en = DA_DICH[b.href];
  return { ...b, ...chu, href: en ?? b.href, meta: en ? chu.meta : `In Vietnamese · ${chu.meta}` };
}).sort((a, b) => Number(b.href.startsWith("/en/")) - Number(a.href.startsWith("/en/")));
