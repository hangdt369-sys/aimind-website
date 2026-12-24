// Chữ của trang chủ, hai ngôn ngữ. Bản tiếng Anh do Hanna duyệt 24/12/2026.
import { BRAND_TAGLINE, BRAND_TAGLINE_EN } from "@/data/brand";
import type { NgonNgu } from "@/data/ngon-ngu";

export interface ChuTrangChu {
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  ogAlt: string;
  eyebrow: string;
  title: string;
  lead: string;
  nutVuTru: string;
  docDeHieu?: string;
  /** Chỉ có ở bản tiếng Anh: báo trước phần nào còn là tiếng Việt. */
  ghiChuNgonNgu?: string;
  diem: string[];
  tieuHanhTinh: { eyebrow: string; title: string; lead: string; aria: string; alt: string };
  khoangTroi: { eyebrow: string; title: string; lead: string; nut: string };
  triThuc?: { eyebrow: string; title: string; lead: string; nut: string };
  cuoi: { title: string; lead: string };
}

export const TRANG_CHU: Record<NgonNgu, ChuTrangChu> = {
  vi: {
    metaTitle: `AIMIND — ${BRAND_TAGLINE.replace(/\.$/, "")} | Các bài khám phá miễn phí`,
    metaDescription: "Mỗi người sống trên một hành tinh nhỏ của riêng mình. Khám phá chính mình qua các bài khám phá, đọc để hiểu và du hành trong vũ trụ AIMIND.",
    ogTitle: `AIMIND — ${BRAND_TAGLINE.replace(/\.$/, "")}`,
    ogDescription: "Khám phá chính mình. Lắng nghe người khác. Mở rộng thế giới của bạn.",
    ogAlt: "Tiểu hành tinh AIMIND giữa vũ trụ ban đêm, những hòn đảo nổi và đèn lồng sáng",
    eyebrow: "Vũ trụ AIMIND",
    title: "Mỗi người sống trên một hành tinh nhỏ của riêng mình.",
    lead: "Khám phá chính mình. Lắng nghe người khác. Mở rộng thế giới của bạn.",
    nutVuTru: "Du hành vũ trụ",
    docDeHieu: "Đọc để hiểu →",
    diem: ["Không cần tài khoản hay email", "Thả một chiếc đèn mang điều bạn muốn nói", "Không gán nhãn, không chẩn đoán"],
    tieuHanhTinh: {
      eyebrow: "Tiểu hành tinh của tôi",
      title: "Một vũ trụ, mỗi người một tiểu hành tinh",
      lead: "Tiểu hành tinh là nơi bạn quay về với chính mình. Trên đó có ba hòn đảo: Thân, Tâm, Trí. Chạm vào ảnh để bước vào.",
      aria: "Du hành vũ trụ AIMIND",
      alt: "Tiểu hành tinh của bạn giữa vũ trụ AIMIND, với những hòn đảo nổi và đèn lồng sáng",
    },
    // Đúng khi đèn chung đang bật (DEN_CHUNG_BAT=1). Tắt đèn chung thì sửa lại câu này ở cả hai ngôn ngữ.
    khoangTroi: {
      eyebrow: "Không gian chung",
      title: "Khoảng trời chung",
      lead: "Mỗi người có một tiểu hành tinh riêng. Bạn có thể thả một chiếc đèn mang điều mình muốn nói. Đèn mặc định chỉ mình bạn thấy. Khi muốn, bạn chia sẻ ẩn danh, như một lời tâm sự được gửi về vũ trụ. Trên trời có cả đèn mẫu AIMIND viết sẵn. Không cần làm gì trước để vào.",
      nut: "Đến khoảng trời chung",
    },
    triThuc: {
      eyebrow: "Tri thức AIMIND",
      title: "Đọc để hiểu mình hơn",
      lead: "Những bài viết về cảm xúc, mối quan hệ và cách ta nghĩ, viết bằng ngôn ngữ đời thường và dựa trên khoa học.",
      nut: "Vào thư viện",
    },
    cuoi: { title: BRAND_TAGLINE, lead: "Bắt đầu từ chính tiểu hành tinh của bạn." },
  },
  en: {
    metaTitle: `AIMIND — ${BRAND_TAGLINE_EN.replace(/\.$/, "")}`,
    metaDescription: "Each of us lives on a small planet of our own. Get to know yourself through short explorations and travel the AIMIND universe.",
    ogTitle: `AIMIND — ${BRAND_TAGLINE_EN.replace(/\.$/, "")}`,
    ogDescription: "Get to know yourself. Listen to others. Widen your world.",
    ogAlt: "The AIMIND asteroid in the night sky, with floating islands and glowing lanterns",
    eyebrow: "The AIMIND universe",
    title: "Each of us lives on a small planet of our own.",
    lead: "Get to know yourself. Listen to others. Widen your world.",
    nutVuTru: "Travel the universe",
    ghiChuNgonNgu: "Inner Map is ready in English. The universe and the other explorations are in Vietnamese for now.",
    diem: ["No account or email needed", "Release a lantern carrying what you want to say", "No labels, no diagnosis"],
    tieuHanhTinh: {
      eyebrow: "My asteroid",
      title: "One universe, an asteroid for each of us",
      lead: "Your asteroid is where you come back to yourself. It has three islands: Body, Heart and Mind. Tap the picture to step in.",
      aria: "Travel the AIMIND universe",
      alt: "Your asteroid in the AIMIND universe, with floating islands and glowing lanterns",
    },
    khoangTroi: {
      eyebrow: "A place we share",
      title: "The shared sky",
      lead: "Everyone has an asteroid of their own, and one sky above them all. Release a lantern carrying something you want to say. By default, only you can see it. When you want to, you can share it anonymously, like a quiet confession sent out to the universe. Some lanterns in the sky are samples written by AIMIND. There is nothing you need to do first.",
      nut: "Go to the shared sky",
    },
    cuoi: { title: BRAND_TAGLINE_EN, lead: "Start from your own asteroid." },
  },
};
