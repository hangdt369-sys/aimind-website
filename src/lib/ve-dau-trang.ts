// Khách phải kéo xuống mới thấy nút "Bắt đầu". Không cuộn về đầu thì câu hỏi đầu tiên nằm ngoài màn hình.
// "instant" để bỏ qua scroll-behavior: smooth của cả trang.
export function veDauTrang() {
  window.scrollTo({ top: 0, behavior: "instant" });
}
