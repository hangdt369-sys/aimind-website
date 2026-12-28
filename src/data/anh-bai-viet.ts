// Tranh cho bài viết Thư viện: mỗi bài một hoạt cảnh nhân vật đã duyệt, chọn cảnh gần với chuyện của bài.
// Bài Blog không dùng tranh này (Blog dùng ảnh thật, không người).

const CANH = {
  "ht-01": "An và bà Hòa ngồi trên toa tàu, bà chỉ ra cánh đồng ngoài cửa sổ",
  "ht-02": "Minh và Khải nhìn ra từ ô cửa đoàn tàu đang qua cầu đá",
  "ht-03": "Minh và Khải ngồi trên bờ đá cạnh ngọn hải đăng ban đêm",
  "ht-04": "Lan và Minh thả thuyền giấy bên bờ biển",
  "ht-05": "Năm nhân vật cùng thả một chiếc đèn lồng bên sông",
  "ta-04": "Bà Hòa cầm tách trà bên cửa sổ ngày mưa",
  "th-03": "Khải dang tay đón gió trên đỉnh núi buổi sớm",
  "tr-03": "Minh ngắm bầu trời đêm qua kính thiên văn",
  "tr-04": "An chống cằm nghĩ ngợi bên bàn học cạnh cửa sổ",
  "vu-03": "Lan chăm luống rau trong khu vườn trên sân thượng",
  "sh-01": "Lan tưới cây trong tiệm cây nhỏ đầy nắng",
  "sh-02": "Khải đạp xe trên con đường ven sông lúc mặt trời vừa lên",
  "sh-03": "Minh và bà Hòa đi chợ buổi sáng",
  "sh-04": "Năm nhân vật trong thư viện nhiều nắng, mỗi người chọn một cuốn sách",
  "sh-05": "Khải và Minh thả diều trên đồi lúc chiều xuống",
  "sh-06": "Năm nhân vật cùng nấu bữa tối trong căn bếp ấm",
  "sh-07": "Khải ngồi trước máy tính trong quán cà phê ngày mưa",
  "sh-08": "Lan và bà Hòa vươn vai bên hồ buổi sớm",
  "sh-09": "An vẽ bầu trời bằng màu nước bên khung cửa sổ mở",
  "sh-10": "Minh học bài buổi tối, bà Hòa ngồi bên cạnh",
  "sh-11": "An và Lan đi chung một chiếc ô vàng trên phố mưa",
  "sh-12": "Khải và Minh ngồi bên đống lửa dưới dải Ngân Hà",
  "sh-13": "Năm nhân vật ngồi chơi dưới gốc cây bên hồ",
  "sh-14": "Lan nhắm mắt ngồi yên trên ban công lúc hoàng hôn",
  "sh-21": "Lan và Minh cùng gói bánh chưng",
  "sh-22": "Khải ngồi trên chuyến tàu đêm, nhìn ngôi làng sáng đèn ngoài cửa sổ",
  "sh-23": "Khải đeo ba lô đứng trước cổng nhà cũ lúc chiều muộn",
  "sh-24": "Cuốn sổ trắng mở trên bàn học, một bàn tay đang cầm bút",
  "sh-25": "An và bà Hòa nắm tay nhau giữa cánh đồng lúa chín",
  "sh-26": "Những chiếc đèn lồng bay trên dòng sông đêm",
  "sh-27": "Minh vẫy tay trước màn hình, Lan ngồi bên cạnh",
  "sh-28": "Lan nhắm mắt nghỉ, chú mèo tam thể ngủ trong lòng",
  "sh-29": "Những bàn tay cầm bút viết lên đèn lồng giấy",
  "sh-30": "An ôm cuốn sổ đứng chờ tàu ở sân ga mờ sương",
} as const;

export type MaCanh = keyof typeof CANH;

export const CANH_CUA_BAI: Record<string, MaCanh> = {
  "mo-thuc-noi-tam-co-ban": "sh-13",
  "y-chi-khong-du-thay-doi-hanh-vi": "sh-02",
  "tai-sao-ban-cu-thu-hut-cung-mot-kieu-nguoi": "sh-11",
  "biet-minh-va-hieu-minh": "sh-30",
  "enneagram-type-2-cho-di-de-duoc-yeu": "sh-06",
  "vong-lap-thoi-quen": "sh-01",
  "he-than-kinh-dang-bao-ve-ban": "sh-08",
  "sang-chan-tam-ly-khong-chi-o-trong-ky-uc": "sh-29",
  "neuroplasticity-nao-bo-co-the-thay-doi": "vu-03",
  "4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he": "ht-01",
  "gan-bo-lo-lang-khi-yeu-dong-nghia-voi-so-mat": "sh-22",
  "gan-bo-ne-tranh-khi-gan-gui-cam-thay-nguy-hiem": "sh-23",
  "type-4-hay-type-2-cach-phan-biet": "sh-21",
  "huong-noi-hay-ne-tranh-su-khac-biet": "sh-14",
  "khi-ban-thay-minh-trong-nhieu-mo-thuc": "sh-04",
  "biet-type-van-khong-thay-doi-duoc": "ht-02",
  "dopamine-va-nhung-nguoi-gay-nghien": "ht-05",
  "tai-sao-ban-khong-chi-bi-thu-hut-ma-con-tai-tao": "sh-03",
  "bong-toi-noi-tam-dang-dieu-khien-ban": "ht-03",
  "tu-pha-hoai-va-khoa-hoc-dang-sau": "sh-05",
  "gan-bo-hon-loan-khi-yeu-la-chay-tron": "ht-04",
  "enneagram-va-shadow-khi-diem-manh-la-diem-mu": "sh-12",
  "trauma-the-he-nhung-gi-cha-me-chua-chua-lanh": "sh-25",
  "con-ngoan-va-cai-gia-phai-tra": "sh-10",
  "tai-sao-ban-yeu-theo-cach-ba-me-yeu-nhau": "sh-27",
  "ranh-gioi-khong-phai-lanh-lung": "sh-02",
  "tai-sao-ban-khong-the-noi-khong": "tr-04",
  "tu-trong-va-tu-ai-nguoi-viet-hay-nham": "sh-14",
  "cam-xuc-bi-kim-nen-di-dau": "vu-03",
  "tai-sao-khoc-khong-phai-yeu-duoi": "ta-04",
  "ngon-ngu-co-the-khi-tam-tri-tu-choi": "sh-28",
  "hoi-chung-ke-mao-danh-imposter-syndrome": "sh-09",
  "khi-cau-toan-tro-thanh-cai-bay": "sh-24",
  "burnout-khong-phai-do-lam-nhieu": "sh-07",
  "giac-ngu-va-suc-khoe-tam-than": "sh-26",
  "hanh-phuc-that-su-den-tu-dau": "sh-13",
  "thiet-lap-muc-tieu-bang-khoa-hoc-nao": "th-03",
  "tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu": "tr-03",
  "khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu": "sh-04",
  "tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau": "ht-01",
};

// Bài bản sâu dùng ảnh thật không người, đặt trong public/anh/bai-viet/<slug>/ với ba tệp:
// <ten>.jpg (bìa 1600x1067), <ten>-nho.jpg (thẻ 480x320), <ten>-chia-se.jpg (chia sẻ 1200x630).
// Lời tả ở đây trùng với anhBia.alt trong content/bai-viet/<slug>.json.
const ANH_THAT: Record<string, { ten: string; alt: string }> = {
  "burnout-khong-phai-do-lam-nhieu": { ten: "burnout-que-diem-chay-dan", alt: "Hàng que diêm cháy dần từ mới chớm cháy đến thành tro, gợi cảnh kiệt sức vì công việc" },
  "giac-ngu-va-suc-khoe-tam-than": { ten: "giac-ngu-giuong-nang-som", alt: "Giường ngủ gối trắng trong nắng sớm, gợi một giấc ngủ ngon" },
  "cam-xuc-bi-kim-nen-di-dau": { ten: "kim-nen-cam-xuc-mua-tren-kinh", alt: "Những giọt mưa đọng trên cửa kính mờ, gợi cảm xúc bị kìm nén" },
  "tai-sao-ban-khong-the-noi-khong": { ten: "noi-khong-canh-cong-vuon", alt: "Cánh cổng gỗ trắng khép lại giữa vườn xanh, gợi lời từ chối nhẹ nhàng" },
  "dopamine-va-nhung-nguoi-gay-nghien": { ten: "dopamine-hu-keo-nhieu-mau", alt: "Những hũ kẹo nhiều màu trên bàn, gợi cảm giác muốn mà dopamine tạo ra" },
  "ngon-ngu-co-the-khi-tam-tri-tu-choi": { ten: "cam-giac-co-the-vong-song-nuoc", alt: "Vòng sóng lan trên mặt nước từ một giọt rơi, gợi cảm giác cơ thể khi có cảm xúc" },
  "hoi-chung-ke-mao-danh-imposter-syndrome": { ten: "hoi-chung-ke-mao-danh-micro-san-khau", alt: "Micro dưới ánh đèn trên sân khấu vắng, gợi cảm giác sợ bị lộ của hội chứng kẻ mạo danh" },
  "tai-sao-khoc-khong-phai-yeu-duoi": { ten: "khoc-xong-nhe-long-nang-sau-mua", alt: "Nắng rọi qua mây sau cơn mưa trên đồi núi, gợi cảm giác nhẹ lòng sau khi khóc" },
  "vong-lap-thoi-quen": { ten: "vong-lap-thoi-quen-loi-di-lat-da", alt: "Lối đi lát đá uốn cong trong vườn, gợi thói quen được tạo nên từ từng bước nhỏ" },
  "y-chi-khong-du-thay-doi-hanh-vi": { ten: "y-chi-giay-dat-san-trong-nang", alt: "Chiếc giày trắng đặt sẵn trên sàn gỗ trong nắng, gợi cách thay đổi hành vi không cần dồn ý chí" },
  "khi-cau-toan-tro-thanh-cai-bay": { ten: "cau-toan-bat-gom-nan-tay", alt: "Những chiếc bát gốm nặn tay méo nhẹ trên bàn gỗ, gợi vẻ đẹp không cần cầu toàn" },
  "he-than-kinh-dang-bao-ve-ban": { ten: "he-than-kinh-khi-cang-thang-song-bien", alt: "Sóng vỗ quanh tảng đá lúc bình minh, gợi hệ thần kinh khi căng thẳng" },
  "con-ngoan-va-cai-gia-phai-tra": { ten: "con-ngoan-canh-dieu-do", alt: "Cánh diều đỏ bay trên trời xanh với sợi dây nối xuống đất, gợi con ngoan vừa gắn bó vừa có khoảng trời riêng" },
  "tu-pha-hoai-va-khoa-hoc-dang-sau": { ten: "tu-pha-hoai-ban-co-vua", alt: "Bàn cờ vua gỗ với các quân cờ, gợi việc tự phá hoại khi tự đi nước cờ chống lại mình" },
  "ranh-gioi-khong-phai-lanh-lung": { ten: "ranh-gioi-hang-rao-hoa", alt: "Hàng rào gỗ thấp với hoa nở phía sau trong vườn, gợi ranh giới rõ ràng mà vẫn ấm" },
  "tu-trong-va-tu-ai-nguoi-viet-hay-nham": { ten: "tu-trong-cay-xanh-giua-dong", alt: "Cây xanh đứng vững giữa đồng hoa vàng, gợi lòng tự trọng khác với tự ái" },
  "4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he": { ten: "4-kieu-gan-bo-bon-chau-cay", alt: "Bốn chậu cây nhỏ khác nhau bên cửa sổ, gợi bốn kiểu gắn bó trong tình yêu" },
  "gan-bo-ne-tranh-khi-gan-gui-cam-thay-nguy-hiem": { ten: "gan-bo-ne-tranh-hai-dang", alt: "Ngọn hải đăng trắng trên dải đảo nhỏ giữa biển xanh, gợi người gắn bó né tránh đứng một mình mà vẫn thắp đèn" },
  "neuroplasticity-nao-bo-co-the-thay-doi": { ten: "neuroplasticity-loi-mon-dong-co", alt: "Lối mòn nhỏ uốn qua cánh đồng cỏ xanh, gợi neuroplasticity: đường trong não rõ dần khi ta đi lại nhiều lần" },
  "hanh-phuc-that-su-den-tu-dau": { ten: "hanh-phuc-binh-hoa-ben-cua-so", alt: "Bình hoa tulip vàng cam bên cửa sổ đón nắng, gợi hạnh phúc đến từ những điều nhỏ gần mình" },
  "mo-thuc-noi-tam-co-ban": { ten: "mo-thuc-noi-tam-loi-di-trong-suong", alt: "Lối đi lát ván gỗ thẳng vào màn sương, gợi mô thức nội tâm là con đường quen ta bước mà chưa kịp nghĩ" },
  "tai-sao-ban-cu-thu-hut-cung-mot-kieu-nguoi": { ten: "yeu-cung-mot-kieu-nguoi-thuyen-giay", alt: "Thuyền giấy đỏ đi trước những thuyền giấy xanh giống nhau, gợi việc cứ yêu cùng một kiểu người" },
  "sang-chan-tam-ly-khong-chi-o-trong-ky-uc": { ten: "ton-thuong-tam-ly-vong-song-mat-ho", alt: "Vòng sóng lan trên mặt hồ lúc chiều muộn, gợi tổn thương tâm lý vẫn lan trong cơ thể sau khi chuyện đã qua" },
  "tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu": { ten: "tu-duy-phan-bien-kinh-lup", alt: "Kính lúp đặt trên trang mục lục của cuốn sách cũ, gợi tư duy phản biện là nhìn kỹ trước khi kết luận" },
  "thiet-lap-muc-tieu-bang-khoa-hoc-nao": { ten: "thiet-lap-muc-tieu-la-ban-tren-ban-do", alt: "La bàn nhỏ dựng trên tấm bản đồ, gợi việc thiết lập mục tiêu là chọn hướng rồi mới chọn bước" },
  "biet-minh-va-hieu-minh": { ten: "hieu-ban-than-nui-soi-bong-ho", alt: "Dãy núi soi bóng xuống mặt hồ lặng, gợi việc hiểu bản thân là nhìn rõ mình khi lòng yên" },
  "khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu": { ten: "thien-kien-xac-nhan-guong-chieu-hau", alt: "Gương chiếu hậu lúc chiều muộn chỉ soi thân xe và một góc trời, gợi điểm mù của thiên kiến xác nhận" },
  "tai-sao-ban-yeu-theo-cach-ba-me-yeu-nhau": { ten: "yeu-giong-ba-me-am-tra-hai-chen", alt: "Ấm trà cũ bên hai chén trà trên khay đen, gợi cách ba mẹ yêu nhau mà con cái lặng lẽ học theo" },
  "trauma-the-he-nhung-gi-cha-me-chua-chua-lanh": { ten: "ton-thuong-the-he-re-cay-co-thu", alt: "Gốc cây cổ thụ với bộ rễ lớn lan trên mặt đất, gợi tổn thương thế hệ nối từ ông bà tới con cháu" },
  "bong-toi-noi-tam-dang-dieu-khien-ban": { ten: "bong-toi-noi-tam-cay-va-bong", alt: "Chậu cây xanh cạnh bóng của chính nó in trên tường, gợi bóng tối nội tâm luôn đi cùng con người ta" },
  "gan-bo-hon-loan-khi-yeu-la-chay-tron": { ten: "gan-bo-hon-loan-song-va-dau-chan", alt: "Sóng tràn lên rồi rút khỏi bãi cát có dấu chân, gợi gắn bó hỗn loạn vừa muốn lại gần vừa muốn lùi xa" },
  "tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau": { ten: "quan-sat-va-dien-giai-may-anh", alt: "Máy ảnh dáng cổ điển đặt trên góc bàn gỗ, gợi việc quan sát như ống kính trước khi vội diễn giải" },
  "enneagram-type-2-cho-di-de-duoc-yeu": { ten: "enneagram-type-2-gio-trai-cay", alt: "Ba giỏ rau quả đầy đặt trên ghế gỗ trong vườn, gợi mô thức Cho Đi, Enneagram Type 2, luôn sẵn phần cho người khác" },
  "type-4-hay-type-2-cach-phan-biet": { ten: "type-4-hay-type-2-hai-loai-hoa", alt: "Hoa anh túc đỏ và hoa thanh cúc xanh nở cạnh nhau trong đồng cỏ, gợi sự khác nhau của Type 4 và Type 2" },
  "huong-noi-hay-ne-tranh-su-khac-biet": { ten: "huong-noi-hay-ne-tranh-goc-doc-sach", alt: "Góc đọc sách ấm với đèn bàn, chồng sách và ghế bành, gợi câu hỏi hướng nội hay né tránh khi chọn ở nhà một mình" },
  "khi-ban-thay-minh-trong-nhieu-mo-thuc": { ten: "nhieu-mo-thuc-enneagram-day-ao-khoac", alt: "Dãy áo khoác da nhiều sắc nâu treo trên giá, gợi việc thấy mình trong nhiều mô thức Enneagram như có nhiều chiếc áo" },
  "gan-bo-lo-lang-khi-yeu-dong-nghia-voi-so-mat": { ten: "gan-bo-lo-lang-cho-tin-nhan", alt: "Chiếc điện thoại tối màn hình nằm trên bàn gỗ, gợi cảm giác chờ tin nhắn của người có kiểu gắn bó lo lắng khi yêu" },
  "biet-type-van-khong-thay-doi-duoc": { ten: "hieu-ban-than-chua-thay-doi-doi-giay", alt: "Mấy đôi giày xếp ngay ngắn bên cửa sáng, gợi chuyện đã hiểu mình mà chưa bước ra để thay đổi" },
  "tai-sao-ban-khong-chi-bi-thu-hut-ma-con-tai-tao": { ten: "quan-he-lap-lai-kich-ban-dia-than", alt: "Đĩa than quay trên máy hát, gợi chuyện quan hệ lặp lại cùng một kịch bản như một bài hát cũ" },
  "enneagram-va-shadow-khi-diem-manh-la-diem-mu": { ten: "diem-mu-cua-ban-than-ngon-nen", alt: "Ngọn nến trong lọ thủy tinh sáng giữa căn phòng tối, gợi điểm mù của bản thân nằm ngay dưới chỗ sáng nhất" },
};

export type AnhBai = { src: string; nho: string; alt: string; chiaSe?: string };

export function anhCuaBai(slug: string): AnhBai | null {
  const that = ANH_THAT[slug];
  if (that) {
    const goc = `/anh/bai-viet/${slug}/${that.ten}`;
    return { src: `${goc}.jpg`, nho: `${goc}-nho.jpg`, alt: that.alt, chiaSe: `${goc}-chia-se.jpg` };
  }
  const ma = CANH_CUA_BAI[slug];
  return ma ? { src: `/anh/thu-vien/bai/${ma}.jpg`, nho: `/anh/thu-vien/nho/${ma}.jpg`, alt: CANH[ma] } : null;
}
