"use client";

import { usePathname } from "next/navigation";
import { ngonNguCua, type NgonNgu } from "@/data/ngon-ngu";

/** Ngôn ngữ của trang đang mở, theo đường dẫn (/en/... là tiếng Anh). */
export function useNgonNgu(): NgonNgu {
  return ngonNguCua(usePathname() ?? "/");
}
