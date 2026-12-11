// Trải nghiệm 03 "Cuộc gặp tình cờ" (chị Hằng duyệt khung ngày 11/12/2026: loại 1 và 2, loại 3 hoãn).
// Chữ hiển thị cho người xem nằm ở đây để sau này dịch được. BẢN NHÁP, chờ chị Hằng duyệt từng câu.
// Nguyên tắc: khoa học viết giản dị, không tuyệt đối, có nguồn; lời nhắn trên thuyền do AIMIND viết,
// không khen rỗng, không gán đặc điểm thiên thể lên con người.

export type CauHoiSaoBang = {
  id: string;
  hoi: string;
  dap: string;
  nguon: { ten: string; url: string };
};

export type LoiNhanThuyen = { id: string; loi: string };

export const SAO_BANG: CauHoiSaoBang[] = [
  {
    id: "sao-bang-la-gi",
    hoi: "Sao băng thật ra là gì?",
    dap: "Không phải một ngôi sao. Đó là những mẩu đá và bụi nhỏ từ không gian lao vào bầu khí quyển rồi bốc cháy thành vệt sáng. Trong các trận mưa sao băng, phần lớn mảnh vụn chỉ cỡ hạt cát đến hạt đậu. Các nhà khoa học ước tính mỗi ngày có khoảng 44 tấn vật chất như vậy rơi về Trái Đất.",
    nguon: { ten: "NASA Science: Meteors and Meteorites, Facts", url: "https://science.nasa.gov/solar-system/meteors-meteorites/facts/" },
  },
  {
    id: "troi-xanh",
    hoi: "Vì sao bầu trời ban ngày có màu xanh?",
    dap: "Ánh sáng Mặt Trời trông trắng nhưng chứa đủ các màu của cầu vồng. Khi đi qua không khí, ánh sáng xanh có sóng ngắn hơn nên bị các phân tử khí hắt ra mọi hướng nhiều hơn các màu khác. Vì vậy nhìn về phía nào ta cũng thấy màu xanh.",
    nguon: { ten: "NASA Space Place: Why Is the Sky Blue?", url: "https://spaceplace.nasa.gov/blue-sky/en/" },
  },
  {
    id: "hoang-hon-sao-hoa",
    hoi: "Hoàng hôn trên Sao Hỏa có màu gì?",
    dap: "Xanh xám. Ban ngày, bầu trời Sao Hỏa ngả màu cam vì không khí ở đó loãng và nhiều bụi. Lúc Mặt Trời lặn thì ngược với Trái Đất: quanh chỗ Mặt Trời lặn hiện lên sắc xanh xám.",
    nguon: { ten: "NASA Space Place: Why Is the Sky Blue?", url: "https://spaceplace.nasa.gov/blue-sky/en/" },
  },
  {
    id: "bui-sao",
    hoi: "Carbon trong cơ thể bạn được tạo ra ở đâu?",
    dap: "Trong lòng các ngôi sao. Carbon trong cơ thể bạn, cùng với oxygen, được tạo ra bởi phản ứng tổng hợp hạt nhân bên trong các ngôi sao, từ rất lâu và ở rất xa. Một phần sắt và canxi của bạn còn đến từ những vụ nổ sao (siêu tân tinh).",
    nguon: { ten: "NASA Chandra X-ray Center: Periodic Table", url: "https://chandra.cfa.harvard.edu/chemistry/" },
  },
  {
    id: "andromeda",
    hoi: "Khi nhìn thiên hà Andromeda, bạn đang thấy nó vào lúc nào?",
    dap: "Vào khoảng 2,5 triệu năm trước. Andromeda là thiên hà lớn gần chúng ta nhất, cách khoảng 2,5 triệu năm ánh sáng. Ánh sáng tới mắt bạn đêm nay đã rời nó từ chừng ấy năm. Nhìn càng xa trong vũ trụ, ta càng nhìn về quá khứ.",
    nguon: { ten: "NASA Space Place: What Is a Light-Year?", url: "https://spaceplace.nasa.gov/light-year/en/" },
  },
  {
    id: "lap-lanh",
    hoi: "Vì sao các ngôi sao trông như đang lấp lánh?",
    dap: "Ngôi sao không tự nhấp nháy. Bầu khí quyển Trái Đất có nhiều lớp khí chuyển động không đều, làm ánh sáng sao bị bẻ cong và xê dịch liên tục trên đường tới mắt ta. Mắt ta thấy điều đó thành ánh lấp lánh.",
    nguon: { ten: "NASA APOD: Why Stars Twinkle (25/7/2000)", url: "https://science.nasa.gov/image-article/apod-2000-july-25-why-stars-twinkle/" },
  },
  {
    id: "mat-trang-xa-dan",
    hoi: "Mặt Trăng có luôn ở cách chúng ta một khoảng như bây giờ không?",
    dap: "Không. Mặt Trăng đang dần rời xa Trái Đất, mỗi năm xa thêm khoảng 3,8 cm. Các nhà khoa học đo được điều này bằng cách bắn tia laser tới những tấm gương mà các phi hành gia Apollo để lại trên Mặt Trăng.",
    nguon: { ten: "NASA JPL: Apollo 11 Experiment Continues to Return Valuable Data", url: "https://www.jpl.nasa.gov/news/apollo-11-experiment-continues-to-return-valuable-data/" },
  },
  {
    id: "toc-do-trai-dat",
    hoi: "Trong lúc bạn đọc câu này, Trái Đất đã đi được bao xa?",
    dap: "Trái Đất bay quanh Mặt Trời với tốc độ khoảng 30 km mỗi giây. Chừng năm giây bạn đọc câu hỏi, nó đã đi thêm khoảng 150 km, vậy mà ta không cảm thấy gì.",
    nguon: { ten: "NASA Science: Basics of Space Flight, Chapter 2", url: "https://science.nasa.gov/learn/basics-of-space-flight/chapter2-1/" },
  },
];

export const THUYEN_GIAY: LoiNhanThuyen[] = [
  { id: "anh-sao-di-lau", loi: "Ánh sáng của ngôi sao bạn thấy đêm nay đã đi rất lâu mới tới đây. Có những điều cũng cần thời gian như thế mới chạm được tới mình." },
  { id: "mat-trang-phan-chieu", loi: "Mặt Trăng không tự phát sáng. Nó sáng nhờ ánh Mặt Trời chiếu vào. Hôm nay, có ánh sáng nào đã chiếu vào bạn, từ một ai đó?" },
  { id: "trai-dat-lang-le", loi: "Trái Đất đang bay rất nhanh mà ta không hề cảm thấy. Có những thay đổi trong mình cũng diễn ra lặng lẽ như vậy." },
  { id: "cham-sang-nho", loi: "Nhìn từ thật xa, Trái Đất chỉ là một chấm sáng nhỏ. Mọi điều bạn đang bận tâm hôm nay nằm trong chấm sáng ấy, cùng với tất cả những gì bạn thương." },
  { id: "may-va-sao", loi: "Có những đêm trời nhiều mây, ta không thấy ngôi sao nào. Nhưng các vì sao vẫn ở đó." },
  { id: "khong-voi", loi: "Một ngôi sao cần rất, rất lâu mới hình thành. Ở đây không ai vội. Bạn có thể đi chậm lại một chút." },
  { id: "hat-bui", loi: "Một hạt bụi nhỏ như hạt cát cũng vẽ được một vệt sáng ngang trời, đủ để ai đó dừng lại ngước nhìn." },
  { id: "quay-ve", loi: "Chiếc thuyền giấy này không đi đâu xa. Nó chỉ đi một vòng quanh nơi bạn đang chăm, rồi ghé lại." },
];

export const GAP_GO_CHU = {
  goiY: "Chạm vào",
  saoNhan: "Một ngôi sao băng mang theo câu hỏi",
  saoNutDap: "Xem lời đáp",
  nguon: "Nguồn",
  thuyenNhan: "Thuyền giấy vừa ghé bờ",
  thuyenKy: "Lời nhắn từ AIMIND",
  thuyenGhiChu: "AIMIND viết, mang tính biểu tượng.",
  diTiep: "Đi tiếp",
};

// Nhịp: chỉ một cuộc gặp mỗi lần ghé, sau ít nhất 45 giây tự do dạo chơi.
export const GAP_GO_NHIP = { choGiay: 45, themNgauNhienGiay: 30 };

export const GAP_GO_BAT = process.env.NEXT_PUBLIC_VU_TRU_GAP_GO !== "tat";

export const GAP_GO = { sao: SAO_BANG, thuyen: THUYEN_GIAY, chu: GAP_GO_CHU, nhip: GAP_GO_NHIP };
