// Gửi sự kiện tới Microsoft Clarity. Chỉ gửi tên sự kiện cố định, không bao giờ gửi email,
// số điện thoại, đáp án hay loại mô thức của người dùng.
// Nếu Clarity chưa tải (bản preview, dev, người chặn script) thì hàm không làm gì.
type ClarityFn = (command: "event", name: string) => void;

export type TrackEvent =
  | "test_start"
  | "test_q5_done"
  | "test_q10_done"
  | "test_q15_done"
  | "test_complete"
  | "result_view"
  | "practice_open"
  | "email_submitted"
  | "nhac_30_ngay_hen"
  | "nhac_30_ngay_loi"
  | "click_test_cta"
  | "click_kham_pha"
  | "click_deep_course"
  | "click_coaching"
  | "click_companion"
  | "click_library_article"
  | "click_sky"
  | "m02_start"
  | "m02_complete"
  | "m02_result_view"
  | "m02_email_submitted"
  | "m02_feedback"
  | "checkin_saved"
  | "m03_start"
  | "m03_complete"
  | "m03_result_view"
  | "m04_start"
  | "m04_complete"
  | "m04_result_view"
  | "m05_start"
  | "m05_complete"
  | "m05_result_view"
  | "m06_start"
  | "m06_complete"
  | "m06_result_view"
  /** "Điều này có đúng với bạn không?" ở khối Nhìn gần hơn (22/12): chỉ bài và lựa chọn, không gửi kết quả. */
  | `dung_khong_${"m01" | "m02" | "m03" | "m04" | "m05" | "m06"}_${"dung" | "chua_dung" | "khong_chac"}`;

export function track(name: TrackEvent): void {
  if (typeof window === "undefined") return;
  try {
    const clarity = (window as unknown as { clarity?: ClarityFn }).clarity;
    if (typeof clarity === "function") clarity("event", name);
  } catch {
    // Theo dõi không bao giờ được làm hỏng trải nghiệm.
  }
}
