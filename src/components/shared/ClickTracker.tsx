"use client";

import { useEffect } from "react";
import { track, type TrackEvent } from "@/lib/track";

// Gom việc đếm bấm vào các liên kết chủ chốt ở một chỗ, để không phải sửa từng trang.
const RULES: { prefix: string; event: TrackEvent }[] = [
  { prefix: "/en/explore/inner-map", event: "click_test_cta" },
  { prefix: "/en/explore", event: "click_kham_pha" },
  { prefix: "/kham-pha/ban-do-noi-tam", event: "click_test_cta" },
  { prefix: "/hanh-trinh/ban-do-noi-tam-chuyen-sau", event: "click_deep_course" },
  { prefix: "/kham-pha", event: "click_kham_pha" },
  { prefix: "/coaching", event: "click_coaching" },
  { prefix: "/dong-hanh", event: "click_companion" },
  { prefix: "/en/articles/", event: "click_library_article" },
  { prefix: "/kien-thuc/bai-viet/", event: "click_library_article" },
  { prefix: "/khoang-troi-chung", event: "click_sky" },
  { prefix: "/vu-tru", event: "click_sky" },
];

export default function ClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      // Nút "Chọn bài khám phá" ở đầu trang chủ chỉ cuộn xuống trong trang, nên nhận ra qua dấu #.
      if (url.hash === "#bat-dau") return track("home_chon_bai");
      const rule = RULES.find((r) => url.pathname.startsWith(r.prefix));
      if (rule) track(rule.event);
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
