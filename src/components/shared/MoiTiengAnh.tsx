"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { MOI_TIENG_ANH as T, hienNutNgonNgu, nenMoiTiengAnh, ngonNguCua, trangTuongUng } from "@/data/ngon-ngu";
import { track } from "@/lib/track";
import c from "./navbar.module.css";

const KHOA = "aimind_giu_tieng_viet";
const DOI = "aimind-giu-tieng-viet";

/** Khách đã chọn ở lại tiếng Việt thì nhớ trên máy này, không mời nữa. */
export function giuTiengViet() {
  try {
    localStorage.setItem(KHOA, "1");
  } catch {
    // Trình duyệt chặn lưu thì lần sau mời lại.
  }
  window.dispatchEvent(new Event(DOI));
}

const theoDoi = (goi: () => void) => {
  addEventListener(DOI, goi);
  return () => removeEventListener(DOI, goi);
};

let daTat = false;
function canMoi(): boolean {
  if (daTat) return false;
  try {
    if (localStorage.getItem(KHOA)) return false;
  } catch {
    // Không đọc được thì coi như chưa chọn.
  }
  return nenMoiTiengAnh(navigator.languages ?? [], Intl.DateTimeFormat().resolvedOptions().timeZone);
}

/** Lời mời nhỏ dưới thanh menu cho khách ở nước ngoài đang xem trang tiếng Việt. Không tự chuyển trang. */
export default function MoiTiengAnh({ pathname }: { pathname: string }) {
  const moi = useSyncExternalStore(theoDoi, canMoi, () => false);
  if (!moi || ngonNguCua(pathname) === "en" || !hienNutNgonNgu(pathname)) return null;
  const href = trangTuongUng(pathname, "en");
  const chu = href === "/en" && pathname !== "/" ? T.chuaCo : T.coBan;
  return (
    <div className={c.moi} lang="en" role="region" aria-label="Language" data-nosnippet>
      <p>{chu.loi}</p>
      <div>
        <Link href={href} hrefLang="en" onClick={() => track("moi_tieng_anh_bam")}>{chu.nut}</Link>
        <button type="button" onClick={() => { daTat = true; giuTiengViet(); track("moi_tieng_anh_tat"); }}>{T.dong}</button>
      </div>
    </div>
  );
}
