import type { NextRequest } from "next/server";
import { isSameOrigin } from "@/lib/rate-limit";
import {
  KHOA_LUU,
  LUU_HET_HAN_GIAY,
  bam,
  bamIp,
  cauHinh,
  duocVao,
  emailHopLe,
  ipCua,
  khoaHopLe,
  locGoi,
  redis,
  taoKhoa,
  vuotGioiHan,
} from "@/lib/den-chung";
import { guiEmailLuu } from "@/lib/den-chung-email";
import { isEmailConfigured } from "@/lib/email";

// Lưu tiểu hành tinh qua email, không cần tài khoản (Bước 2 của kế hoạch "Kết nối và thông báo").
//   tao     : { email, goi } → cất gói dưới mã ngẫu nhiên, gửi link khôi phục tới email. Không lưu email.
//   capnhat : { token, goi } → máy đã lưu tự cập nhật gói, để link luôn mở ra bản mới nhất.
//   lay     : { token }      → trả gói để máy mới gộp vào.

export const dynamic = "force-dynamic";

const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { "cache-control": "no-store" } });

type Than = { loai?: unknown; email?: unknown; goi?: unknown; token?: unknown };

export async function POST(request: NextRequest) {
  // Chỉ nhận yêu cầu gửi từ chính trang web (trình duyệt luôn gửi Origin với fetch POST/DELETE).
  if (!isSameOrigin(request.headers, request.nextUrl.host)) return Response.json({ loi: "nguon" }, { status: 403, headers: { "cache-control": "no-store" } });
  const cfg = cauHinh();
  if (!cfg || !duocVao(cfg, request.headers)) return json({ loi: "tat" }, 503);
  const b = (await request.json().catch(() => null)) as Than | null;
  if (!b) return json({ loi: "sai" }, 400);
  const ip = bamIp(ipCua(request.headers), cfg.secret);
  try {
    if (b.loai === "tao") {
      if (!isEmailConfigured()) return json({ loi: "email" }, 503);
      if (!emailHopLe(b.email)) return json({ loi: "email-sai" }, 400);
      const goi = locGoi(b.goi);
      if (!goi) return json({ loi: "sai" }, 400);
      const email = b.email.trim();
      if (await vuotGioiHan(cfg, `luu:${ip}`, 5, 24 * 60 * 60)) return json({ loi: "nhieu" }, 429);
      // Giới hạn theo email nhưng chỉ giữ dạng băm, để không ai dùng web gửi thư hàng loạt tới một người.
      if (await vuotGioiHan(cfg, `luue:${bam(email.toLowerCase())}`, 3, 24 * 60 * 60)) return json({ loi: "nhieu" }, 429);
      const token = taoKhoa();
      await redis(cfg, [["SET", KHOA_LUU(token), JSON.stringify(goi), "EX", LUU_HET_HAN_GIAY]]);
      try {
        await guiEmailLuu(email, token, goi);
      } catch {
        await redis(cfg, [["DEL", KHOA_LUU(token)]]);
        return json({ loi: "gui" }, 502);
      }
      return json({ ok: true, token });
    }

    if (b.loai === "capnhat") {
      if (!khoaHopLe(b.token)) return json({ loi: "sai" }, 400);
      const goi = locGoi(b.goi);
      if (!goi) return json({ loi: "sai" }, 400);
      if (await vuotGioiHan(cfg, `luuc:${ip}`, 120, 60 * 60)) return json({ loi: "nhieu" }, 429);
      // XX: chỉ ghi đè gói đang có, không tạo gói mới từ một mã đoán bừa.
      const [r] = await redis(cfg, [["SET", KHOA_LUU(b.token), JSON.stringify(goi), "EX", LUU_HET_HAN_GIAY, "XX"]]);
      return r === "OK" ? json({ ok: true }) : json({ loi: "het" }, 404);
    }

    if (b.loai === "lay") {
      if (!khoaHopLe(b.token)) return json({ loi: "sai" }, 400);
      if (await vuotGioiHan(cfg, `luul:${ip}`, 30, 60 * 60)) return json({ loi: "nhieu" }, 429);
      const [raw] = await redis(cfg, [["GET", KHOA_LUU(b.token)]]);
      if (typeof raw !== "string") return json({ loi: "het" }, 404);
      const goi = locGoi(JSON.parse(raw));
      if (!goi) return json({ loi: "het" }, 404);
      await redis(cfg, [["EXPIRE", KHOA_LUU(b.token), LUU_HET_HAN_GIAY]]);
      return json({ goi });
    }
  } catch {
    return json({ loi: "loi" }, 502);
  }
  return json({ loi: "sai" }, 400);
}
