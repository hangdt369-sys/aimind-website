// Nút ở bất kỳ trang nào cũng mở được khung chat bằng sự kiện này, không cần truyền trạng thái qua layout.
export const SU_KIEN_MO_CHAT = "aimind:mo-chat";

/** sanPham: slug sản phẩm khi khách bấm Đặt hàng. */
export function moChat(sanPham?: string) {
  window.dispatchEvent(new CustomEvent(SU_KIEN_MO_CHAT, { detail: { sanPham: sanPham ?? null } }));
}
