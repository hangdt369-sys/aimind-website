#!/usr/bin/env bash
# Bước "Ignored Build Step" của Vercel: thoát 0 = bỏ qua bản dựng, thoát 1 = dựng bình thường.
#
# Kho mã này đang được hai dự án Vercel tự dựng: dự án chính (hangdt369-sys-projects,
# phục vụ www.aimind.com.vn) và một dự án thừa ở tài khoản "hanna19" mà hiện không ai
# đăng nhập được. Bản dựng của hanna19 có địa chỉ dạng *-hanna19.vercel.app, nên ta
# bỏ qua mọi bản dựng có địa chỉ đó. Nếu thiếu biến (không xác định được), ta vẫn dựng,
# để dự án chính không bao giờ bị chặn nhầm.
set -u
for url in "${VERCEL_URL:-}" "${VERCEL_BRANCH_URL:-}"; do
  case "$url" in
    *-hanna19.vercel.app)
      echo "Bỏ qua: đây là dự án thừa của tài khoản hanna19 ($url)."
      exit 0
      ;;
  esac
done
echo "Dựng bình thường (${VERCEL_URL:-không rõ địa chỉ})."
exit 1
