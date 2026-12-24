// Cửa hàng Thân: bốn sản phẩm đầu tiên. Bảy phần của trang chi tiết theo yêu cầu của Hằng, 24/12/2026.
//
// KHI ĐÃ CHỌN MẪU cho một sản phẩm: điền thongSo, gia, đổi `anh` sang ảnh chụp mẫu thật với that: true,
// rồi đổi trangThai thành "dang-ban". Khi còn "chon-mau", trang không cho Google lập chỉ mục
// và nút Đặt hàng chỉ nhận lời nhắn, chưa thành đơn.
//
// Cách dùng và lưu ý an toàn lấy thẳng từ bài viết chuyên sâu (content/cham-soc), để hai nơi luôn khớp nhau.

export type AnhSanPham = { src: string; alt: string; that?: boolean };

export type SanPham = {
  slug: string;
  ten: string;
  trangThai: "chon-mau" | "dang-ban";
  /** Giá bán, đồng. null khi chưa chọn mẫu. */
  gia: number | null;
  tomTat: string;
  moTa: string;
  anh: AnhSanPham[];
  cauChuyen: string[];
  congDung: string[];
  gioiHan: string[];
  /** Điều AIMIND tìm ở một mẫu tốt, hiện trong khi chưa có thông số thật. */
  tieuChi: string[];
  thongSo: { chatLieu: string | null; kichThuoc: string | null; khoiLuong: string | null; nhaSanXuat: string | null; xuatXu: string | null };
  baoQuan: string;
  /** slug bài chuyên sâu trong content/cham-soc */
  baiViet: string;
};

export const TEN_THONG_SO: Record<keyof SanPham["thongSo"], string> = {
  chatLieu: "Chất liệu",
  kichThuoc: "Kích thước",
  khoiLuong: "Khối lượng",
  nhaSanXuat: "Nhà sản xuất",
  xuatXu: "Xuất xứ",
};

const CHUA_CO = { chatLieu: null, kichThuoc: null, khoiLuong: null, nhaSanXuat: null, xuatXu: null };

export const CHU_CUA_HANG = {
  tieuDe: "Cửa hàng Thân",
  moDau: "Bốn món nhỏ để chăm cơ thể tại nhà. Mỗi món đi cùng câu chuyện, cách dùng và cả những điều nó không làm được.",
  dangChon: "AIMIND đang chọn mẫu",
  chuaCoThongSo: "Cập nhật khi đã chọn mẫu",
  chuaCoGia: "Giá cập nhật khi đã chọn mẫu",
  ghiChuDat: "Bạn để lại lời nhắn, chưa phải trả tiền. Khi có mẫu, AIMIND gửi ảnh thật và giá để bạn quyết định.",
  anhMinhHoa: "Hình minh họa, chưa phải ảnh sản phẩm",
  datHang: "Đặt hàng",
  chat: "Chat với AIMIND",
};

export const SAN_PHAM: SanPham[] = [
  {
    slug: "gua-sha",
    ten: "Miếng gua sha",
    trangThai: "chon-mau",
    gia: null,
    tomTat: "Miếng dẹt cạnh trơn để vuốt nhẹ gương mặt, dùng cùng dầu dưỡng.",
    moTa: "Miếng gua sha vuốt mặt: nguồn gốc, công dụng và giới hạn, cách dùng 6 bước, lưu ý an toàn và cách chọn mẫu.",
    anh: [
      { src: "/anh/than/mieng-gua-sha-thach-anh-hong-tren-da-den.jpg", alt: "Miếng gua sha thạch anh hồng trên phiến đá đen" },
      { src: "/anh/than/gua-sha-va-con-lan-mat-tren-khay-da.jpg", alt: "Miếng gua sha đặt cạnh con lăn mặt trên khay đá trắng" },
      { src: "/anh/than/gua-sha-va-con-lan-trong-nang.jpg", alt: "Miếng gua sha và con lăn mặt trong nắng" },
    ],
    cauChuyen: [
      "“Gua” là cạo, “sha” là vệt đỏ nổi lên sau khi cạo. Người Việt gọi gọn hơn: cạo gió. Trong tủ thuốc nhiều gia đình, đồng bạc vẫn nằm cạnh lọ dầu gió.",
      "Từ thế kỷ 7, danh y Tôn Tư Mạo đã dặn ăn xong lấy tay xoa mặt và bụng. Gua sha mặt là bản thì thầm của truyền thống ấy: cùng một ý, nhưng nhẹ đến mức da không đỏ lên.",
    ],
    congDung: ["Cho gương mặt vài phút được vuốt chậm và nghỉ ngơi.", "Giúp bạn nhận ra quai hàm, thái dương đang căng ở đâu.", "Giúp dầu dưỡng trải đều trên da."],
    gioiHan: ["Không thay việc khám và điều trị bệnh ngoài da.", "Chưa đủ dữ liệu để nói là làm mờ nếp nhăn.", "Thay đổi về đường nét mặt, nếu có, là nhỏ và cần làm đều."],
    tieuChi: ["Cạnh trơn, không mẻ, không có vết nứt.", "Vừa lòng bàn tay, đường cong khớp với quai hàm.", "Người bán nói rõ đó là đá, gốm hay thép."],
    thongSo: CHUA_CO,
    baoQuan: "Rửa bằng xà phòng dịu nhẹ sau mỗi lần dùng, lau khô, cất nơi tránh rơi vỡ. Dùng riêng.",
    baiViet: "gua-sha-co-tac-dung-gi",
  },
  {
    slug: "con-lan-massage",
    ten: "Con lăn massage",
    trangThai: "chon-mau",
    gia: null,
    tomTat: "Con lăn nhỏ cho gương mặt hoặc con lăn cơ cho đôi chân mỏi, lăn chậm và nhẹ.",
    moTa: "Con lăn massage mặt và con lăn cơ: nguồn gốc, công dụng và giới hạn, cách dùng từng bước, lưu ý an toàn và cách chọn mẫu.",
    anh: [
      { src: "/anh/than/con-lan-massage-mat-thach-anh-hong.jpg", alt: "Con lăn massage mặt bằng thạch anh hồng trên nền đá trắng" },
      { src: "/anh/than/con-lan-go-massage-co-the.jpg", alt: "Các loại con lăn gỗ massage cơ thể trên khăn" },
      { src: "/anh/than/ong-lan-xop-gian-co.jpg", alt: "Ống lăn xốp giãn cơ dựng trên ghế tập" },
    ],
    cauChuyen: [
      "Trong cung nhà Thanh, người ta gọi nó là thái bình xa, chiếc xe thái bình: một cán cầm, một đầu là những hạt ngọc, mã não hay pha lê biết xoay. Bảo tàng Cố Cung ở Bắc Kinh còn giữ nhiều chiếc.",
      "Con lăn hôm nay gần như giữ nguyên dáng ấy. Có thêm một người anh em to hơn, dành cho bắp chân và cái lưng ngồi cả ngày.",
    ],
    congDung: ["Con lăn mặt: má ấm lên, mặt được thư giãn vài phút.", "Con lăn cơ: giúp cơ thể dẻo hơn một chút khi khởi động.", "Con lăn cơ: có thể bớt cảm giác đau mỏi sau khi vận động."],
    gioiHan: ["Không chữa đau xương khớp hay chấn thương.", "Chưa thấy bằng chứng làm thon chân hay tan mỡ.", "Những thay đổi mà nghiên cứu ghi nhận đều nhỏ."],
    tieuChi: ["Trục lăn êm, không kêu, không kẹp da hay tóc.", "Khớp nối chắc, không có cạnh sắc.", "Dễ lau sạch cả phần khớp."],
    thongSo: CHUA_CO,
    baoQuan: "Lau sạch sau mỗi lần dùng, lau khô cả khớp kim loại. Con lăn gỗ thì tránh ngâm nước. Dùng riêng.",
    baiViet: "con-lan-massage-co-tac-dung-gi",
  },
  {
    slug: "ban-chai-kho",
    ten: "Bàn chải khô",
    trangThai: "chon-mau",
    gia: null,
    tomTat: "Bàn chải lông tự nhiên để chải nhẹ lên da khô, vài phút trước khi tắm.",
    moTa: "Bàn chải khô chải cơ thể: nguồn gốc, công dụng và giới hạn, cách dùng 6 bước trước khi tắm, lưu ý an toàn và cách chọn mẫu.",
    anh: [
      { src: "/anh/than/ban-chai-kho-chai-co-the.jpg", alt: "Bàn chải khô chải cơ thể thân gỗ, lông tự nhiên" },
      { src: "/anh/than/long-ban-chai-kho-tu-nhien.jpg", alt: "Cận cảnh lông tự nhiên của bàn chải khô có quai cầm" },
      { src: "/anh/than/ban-chai-kho-can-dai.jpg", alt: "Bàn chải khô cán gỗ dài trên nền sáng" },
    ],
    cauChuyen: [
      "Người Nhật có nếp kanpu masatsu, chà da bằng khăn khô, phổ biến trong trường tiểu học từ những năm 1940. Trước đó nhiều thế kỷ, y thư cổ Ấn Độ đã đưa việc xoa cơ thể bằng bột thảo mộc khô vào nếp sinh hoạt hằng ngày.",
      "Bàn chải khô là phiên bản của hôm nay. Động tác gần như chẳng đổi: da khô, tay chậm, đi từ ngoài vào trong.",
    ],
    congDung: ["Lấy bớt tế bào chết, da sờ mịn hơn.", "Làm người ấm lên và tỉnh táo trước khi tắm.", "Cho bạn vài phút để ý tới cơ thể mình."],
    gioiHan: ["Chưa có bằng chứng làm giảm da sần vỏ cam hay tan mỡ.", "Da khô, nhạy cảm hoặc dễ nổi mụn hợp với khăn mềm hơn là bàn chải.", "Da dễ thâm cần lông mềm nhất và tay nhẹ nhất."],
    tieuChi: ["Lông tự nhiên, dày và mềm, không rụng khi kéo nhẹ.", "Gỗ được mài nhẵn, không có dằm.", "Có quai hoặc cán dài để chải được lưng."],
    thongSo: CHUA_CO,
    baoQuan: "Rửa bằng nước ấm và xà phòng, úp lông xuống cho khô, để nơi thoáng ngoài buồng tắm. Dùng riêng, thay khi lông xơ hoặc có mùi.",
    baiViet: "chai-kho-co-tac-dung-gi",
  },
  {
    slug: "luoc-massage-da-dau",
    ten: "Lược massage da đầu",
    trangThai: "chon-mau",
    gia: null,
    tomTat: "Lược răng to, tròn, thưa để xoa da đầu từ trán ra sau gáy, vài phút trước khi ngủ.",
    moTa: "Lược massage da đầu: nguồn gốc, công dụng và giới hạn, cách dùng 6 bước, lưu ý an toàn và cách chọn mẫu.",
    anh: [
      { src: "/anh/than/luoc-massage-da-dau-bang-go.jpg", alt: "Lược massage da đầu bằng gỗ đỏ, răng to tròn, trên nền cát" },
      { src: "/anh/than/luoc-dem-hoi-than-go.jpg", alt: "Lược đệm hơi thân gỗ có răng tròn trong giỏ mây" },
      { src: "/anh/than/luoc-go-rang-day-va-canh-khuynh-diep.jpg", alt: "Chiếc lược gỗ hình bán nguyệt cạnh cành khuynh diệp khô" },
    ],
    cauChuyen: [
      "Năm 610, thầy thuốc Sào Nguyên Phương đã chép lời dặn chải đầu nhiều lượt để huyết mạch lưu thông. Ở Việt Nam, làng Vạc vùng Hải Dương xưa, nay thuộc Hải Phòng, làm lược tre hơn ba thế kỷ.",
      "Người làng tin rằng lược mài qua trấu thì chải mới “ăn da đầu”. Hóa ra cái thú được chải tới da đầu, ông bà mình cũng sành lắm.",
    ],
    congDung: ["Xoa dịu và thư giãn da đầu sau một ngày dài.", "Kích thích lưu thông ở da đầu.", "Thành một nếp nhỏ báo cho cơ thể biết sắp được nghỉ."],
    gioiHan: ["Chưa đủ bằng chứng để nói là mọc thêm tóc.", "Không chữa rụng tóc, gàu hay nấm da đầu.", "Không dùng để gỡ tóc rối."],
    tieuChi: ["Răng to, đầu tròn, không có dằm hay cạnh sắc.", "Cầm vừa tay, đưa ra sau gáy không mỏi.", "Gỗ hoặc nhựa không có mùi lạ."],
    thongSo: CHUA_CO,
    baoQuan: "Gỡ tóc vướng sau mỗi lần dùng. Lược gỗ lau khăn ẩm rồi để khô, đừng ngâm nước. Dùng riêng.",
    baiViet: "luoc-massage-da-dau-co-tac-dung-gi",
  },
];

export const duongDanSanPham = (slug: string) => `/than/cua-hang/${slug}`;
export const giaViet = (gia: number) => `${gia.toLocaleString("vi-VN")} đ`;
