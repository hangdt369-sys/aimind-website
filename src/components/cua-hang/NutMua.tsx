"use client";

import { CHU_CUA_HANG as T } from "@/data/cua-hang";
import { moChat } from "@/components/chat/mo-chat";
import s from "./cua-hang.module.css";

export default function NutMua({ slug }: { slug: string }) {
  return (
    <div className={s.nutHang}>
      <button type="button" className={s.datHang} onClick={() => moChat(slug)}>{T.datHang}</button>
      <button type="button" className={s.chat} onClick={() => moChat()}>{T.chat}</button>
    </div>
  );
}
