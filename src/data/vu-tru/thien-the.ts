// Nội dung các điểm khám phá của Vũ trụ AIMIND, tách khỏi phần hiển thị.
// Khung dữ liệu theo kế hoạch "AIMIND Universe – Exploration Chapter I" của chị Hằng (10/12/2026).
// Dùng chung cho cảnh 3D (/vu-tru), trang chữ (/vu-tru/<id>) và bản thay thế khi máy không chạy được 3D.
//
// Quy ước:
// - discoveryContent, deepExplanation, knownFacts: dữ kiện khoa học, chỉ ghi điều có trong nguồn kèm theo.
// - openQuestions: những câu hỏi khoa học còn mở (chưa điền, sẽ bổ sung ở Chương I).
// - artisticMetaphor, reflectionQuestion, warmNote: liên tưởng nghệ thuật và chiêm nghiệm, không phải khoa học.
// - reviewStatus "cho-duyet": chữ là bản nháp, chờ chị Hằng duyệt trước khi mở cho người xem.

export type Nguon = { label: string; url: string; usedFor: "discovery" | "deep" };

export type DiemKhamPha = {
  id: string;
  chapterId: string;
  slug: string;
  nameVi: string;
  nameEn: string;
  objectType: "star" | "planet" | "moon" | "asteroid" | "galaxy" | "region";
  scientificCategory: string;
  parentId: string | null;
  /** Lớp Khám phá */
  discoveryQuestion: string;
  discoveryContent: string;
  /** Lớp Hiểu sâu: đoạn đầu mở lại dữ kiện, các đoạn sau giải thích thêm */
  deepExplanation: string[];
  knownFacts: string[];
  openQuestions: string[];
  /** Lớp Chiêm nghiệm. Để trống ("") khi liên hệ với đời sống không tự nhiên: thẻ sẽ không có lớp này. */
  artisticMetaphor: string;
  reflectionQuestion: string;
  /** Dòng ấm áp cuối lớp Chiêm nghiệm (thêm ngoài khung, theo ý chị Hằng) */
  warmNote: string;
  relatedArticles: { slug: string; title: string }[];
  sources: Nguon[];
  visualAsset: string;
  assetLicense: string;
  contentVersion: number;
  reviewStatus: "cho-duyet" | "da-duyet";
  lastVerifiedAt: string;
};

const ANH_SSS = "Solar System Scope, CC BY 4.0 (dựa trên dữ liệu NASA)";

export const DIEM_KHAM_PHA: DiemKhamPha[] = [
  {
    id: "mat-troi",
    chapterId: "chuong-1",
    slug: "mat-troi",
    nameVi: "Mặt Trời",
    nameEn: "Sun",
    objectType: "star",
    scientificCategory: "Sao lùn vàng (loại G)",
    parentId: "he-mat-troi",
    discoveryQuestion: "Ánh nắng bạn đang thấy đã phải đi bao lâu mới tới được chỗ bạn?",
    discoveryContent: "Khoảng 8 phút. Mặt Trời ở rất xa, trung bình khoảng 150 triệu km, nên dù ánh sáng đi cực nhanh vẫn mất chừng 8 phút mới tới Trái Đất. Nghĩa là Mặt Trời bạn đang thấy là Mặt Trời của 8 phút trước.",
    deepExplanation: [
      "Khoảng 8 phút. Mặt Trời ở rất xa, trung bình khoảng 150 triệu km, nên dù ánh sáng đi cực nhanh vẫn mất chừng 8 phút mới tới Trái Đất. Nghĩa là Mặt Trời bạn đang thấy là Mặt Trời của 8 phút trước.",
      "Mặt Trời là một quả cầu khí rất nóng, chủ yếu là hydro và heli. Ở lõi, hydro liên tục kết hợp thành heli và tỏa ra năng lượng. Đó là nguồn của ánh nắng.",
      "Bề mặt Mặt Trời luôn sôi động như một nồi khí đang cuộn. Những vùng tối bạn thấy gọi là vết đen Mặt Trời: chúng mát hơn xung quanh một chút nên trông tối hơn.",
    ],
    knownFacts: [],
    openQuestions: [],
    artisticMetaphor: "Có những nguồn ấm đến với ta từ rất xa và đã đi một quãng dài mới tới: một người thương, một thói quen nhỏ, một điều mình tin.",
    reflectionQuestion: "Điều gì đang là nguồn sáng giữ bạn ấm lên mỗi ngày?",
    warmNote: "Bạn không cần lúc nào cũng rực rỡ. Có những ngày, còn giữ được chút ấm cho mình đã là đủ.",
    relatedArticles: [{ slug: "hanh-phuc-that-su-den-tu-dau", title: "Hạnh phúc đến từ đâu? Điều nghiên cứu mới nhất nói với người hay chờ đợi" }],
    sources: [
      { label: "NASA, Earth: Facts", url: "https://science.nasa.gov/earth/facts/", usedFor: "discovery" },
      { label: "NASA, Sun: Facts", url: "https://science.nasa.gov/sun/facts/", usedFor: "deep" },
    ],
    visualAsset: "/vu-tru/anh/mat-troi-1k.jpg",
    assetLicense: ANH_SSS,
    contentVersion: 1,
    reviewStatus: "cho-duyet",
    lastVerifiedAt: "2026-12-10",
  },
  {
    id: "trai-dat",
    chapterId: "chuong-1",
    slug: "trai-dat",
    nameVi: "Trái Đất",
    nameEn: "Earth",
    objectType: "planet",
    scientificCategory: "Hành tinh đá",
    parentId: "mat-troi",
    discoveryQuestion: "Trong cả Hệ Mặt Trời, ta biết bao nhiêu nơi có sự sống?",
    discoveryContent: "Chỉ một: Trái Đất. Theo NASA, đây là nơi duy nhất ta biết có sinh vật sống, và là hành tinh duy nhất trong Hệ Mặt Trời có nước lỏng trên bề mặt.",
    deepExplanation: [
      "Theo NASA, Trái Đất là nơi duy nhất mà chúng ta biết có sinh vật sống, và là hành tinh duy nhất trong Hệ Mặt Trời có nước lỏng trên bề mặt.",
      "Khoảng 71% bề mặt Trái Đất là nước. Bầu khí quyển, chủ yếu là nitơ và oxy, giữ ấm và che chắn sự sống khỏi phần lớn bức xạ có hại từ Mặt Trời.",
      "Trái Đất tự quay một vòng mất khoảng 24 giờ, nên mới có ngày và đêm. Trong vũ trụ này, bạn cũng thấy một nửa Trái Đất được nắng chiếu, nửa kia chìm trong đêm.",
    ],
    knownFacts: [],
    openQuestions: [],
    artisticMetaphor: "Cơ thể cũng là một Trái Đất nhỏ mà bạn đang sống trên đó mỗi ngày.",
    reflectionQuestion: "Hôm nay cơ thể bạn đang cần điều gì?",
    warmNote: "Giữa một khoảng không rộng lớn, sự sống đã tìm được cách tồn tại trên hành tinh này. Bạn cũng là một phần của sự sống ấy. Trước cả những điều bạn đã làm được hay chưa làm được, bạn đã có mặt ở đây.",
    relatedArticles: [{ slug: "ngon-ngu-co-the-khi-tam-tri-tu-choi", title: "Cơ thể báo gì khi bạn nói mình ổn? Lắng nghe cảm giác cơ thể" }],
    sources: [
      { label: "NASA, Earth: Facts", url: "https://science.nasa.gov/earth/facts/", usedFor: "discovery" },
      { label: "NASA, Earth: Facts", url: "https://science.nasa.gov/earth/facts/", usedFor: "deep" },
    ],
    visualAsset: "/vu-tru/anh/trai-dat-2k.jpg",
    assetLicense: ANH_SSS,
    contentVersion: 1,
    reviewStatus: "cho-duyet",
    lastVerifiedAt: "2026-12-10",
  },
  {
    id: "mat-trang",
    chapterId: "chuong-1",
    slug: "mat-trang",
    nameVi: "Mặt Trăng",
    nameEn: "Moon",
    objectType: "moon",
    scientificCategory: "Vệ tinh tự nhiên",
    parentId: "trai-dat",
    discoveryQuestion: "Vì sao ta luôn chỉ thấy một mặt của Mặt Trăng?",
    discoveryContent: "Vì Mặt Trăng tự quay một vòng mất đúng bằng thời gian nó đi một vòng quanh Trái Đất. Nhờ vậy, từ Trái Đất ta luôn thấy cùng một mặt, còn mặt kia luôn khuất.",
    deepExplanation: [
      "Vì Mặt Trăng tự quay một vòng mất đúng bằng thời gian nó đi một vòng quanh Trái Đất. Nhờ vậy, từ Trái Đất ta luôn thấy cùng một mặt, còn mặt kia luôn khuất.",
      "Mặt Trăng mất khoảng 27 ngày để đi một vòng quanh Trái Đất, và cũng mất chừng ấy để tự quay một vòng. Hai nhịp trùng nhau nên nó luôn hướng một mặt về phía ta. Hiện tượng này gọi là khóa thủy triều.",
      "Mặt bên kia không phải lúc nào cũng tối. Nó vẫn nhận nắng như mặt ta thấy, chỉ là từ Trái Đất ta không nhìn tới được.",
    ],
    knownFacts: [],
    openQuestions: [],
    artisticMetaphor: "Ai cũng có một mặt ít khi để người khác thấy. Mặt ấy không xấu, chỉ là chưa được nhìn tới.",
    reflectionQuestion: "Mặt ít người thấy của bạn là gì?",
    warmNote: "Phần ít ai thấy ở bạn cũng là bạn, và cũng xứng đáng được thương như phần ai cũng thấy.",
    relatedArticles: [{ slug: "cam-xuc-bi-kim-nen-di-dau", title: "Kìm nén cảm xúc có hại không? Vì sao trút giận cũng chưa chắc nhẹ lòng" }],
    sources: [
      { label: "NASA, Tidal Locking", url: "https://science.nasa.gov/moon/tidal-locking/", usedFor: "discovery" },
      { label: "NASA, Tidal Locking", url: "https://science.nasa.gov/moon/tidal-locking/", usedFor: "deep" },
    ],
    visualAsset: "/vu-tru/anh/mat-trang-1k.jpg",
    assetLicense: ANH_SSS,
    contentVersion: 1,
    reviewStatus: "cho-duyet",
    lastVerifiedAt: "2026-12-10",
  },
  {
    id: "sao-thuy",
    chapterId: "chuong-1",
    slug: "sao-thuy",
    nameVi: "Sao Thủy",
    nameEn: "Mercury",
    objectType: "planet",
    scientificCategory: "Hành tinh đá",
    parentId: "mat-troi",
    discoveryQuestion: "Có nơi nào mà một ngày dài hơn một năm không?",
    discoveryContent: "Có, trên Sao Thủy. Theo NASA, Sao Thủy đi hết một vòng quanh Mặt Trời chỉ mất 88 ngày Trái Đất. Nhưng từ lúc Mặt Trời mọc tới lần mọc tiếp theo phải mất 176 ngày Trái Đất, tức là một ngày ở đó dài bằng hai năm của nó.",
    deepExplanation: [
      "Theo NASA, Sao Thủy đi hết một vòng quanh Mặt Trời chỉ mất 88 ngày Trái Đất, nhanh nhất trong các hành tinh. Nhưng nó tự quay rất chậm, nên từ lúc Mặt Trời mọc tới lần mọc tiếp theo phải mất 176 ngày Trái Đất.",
      "Sao Thủy là hành tinh nhỏ nhất và gần Mặt Trời nhất, chỉ lớn hơn Mặt Trăng của chúng ta một chút. Đứng trên Sao Thủy, Mặt Trời trông to gấp hơn ba lần so với khi nhìn từ Trái Đất.",
      "Sao Thủy gần như không có khí quyển để giữ nhiệt. Ban ngày có thể nóng tới khoảng 430°C, ban đêm lạnh xuống khoảng −180°C. Dù vậy, NASA cho rằng có thể có băng trong những miệng hố sâu ở hai cực, nơi ánh nắng không bao giờ chiếu tới.",
    ],
    knownFacts: [],
    openQuestions: [],
    // Không có lớp Chiêm nghiệm: liên hệ với đời sống ở đây chưa tự nhiên (theo quy tắc Exploration Experience 1.0).
    artisticMetaphor: "",
    reflectionQuestion: "",
    warmNote: "",
    relatedArticles: [],
    sources: [
      { label: "NASA, Mercury: Facts", url: "https://science.nasa.gov/mercury/facts/", usedFor: "discovery" },
      { label: "NASA, Mercury: Facts", url: "https://science.nasa.gov/mercury/facts/", usedFor: "deep" },
    ],
    visualAsset: "/vu-tru/anh/sao-thuy.jpg",
    assetLicense: ANH_SSS,
    contentVersion: 1,
    reviewStatus: "da-duyet",
    lastVerifiedAt: "2026-12-10",
  },
  {
    id: "sao-kim",
    chapterId: "chuong-1",
    slug: "sao-kim",
    nameVi: "Sao Kim",
    nameEn: "Venus",
    objectType: "planet",
    scientificCategory: "Hành tinh đá",
    parentId: "mat-troi",
    discoveryQuestion: "Sao Thủy ở gần Mặt Trời nhất, vậy hành tinh nào nóng nhất?",
    discoveryContent: "Sao Kim. Theo NASA, bề mặt Sao Kim nóng khoảng 475°C, đủ để làm chảy chì, dù nó ở xa Mặt Trời hơn Sao Thủy. Lớp khí quyển rất dày giữ nhiệt lại, giống một tấm chăn quá dày.",
    deepExplanation: [
      "Sao Kim. Theo NASA, bề mặt Sao Kim nóng khoảng 475°C, đủ để làm chảy chì, dù nó ở xa Mặt Trời hơn Sao Thủy. Lớp khí quyển rất dày giữ nhiệt lại, giống một tấm chăn quá dày.",
      "Khí quyển Sao Kim chủ yếu là khí CO2, phủ những tầng mây chứa axit sunfuric. Nhiệt từ Mặt Trời vào được nhưng rất khó thoát ra. Hiện tượng này gọi là hiệu ứng nhà kính mất kiểm soát.",
      "Sao Kim tự quay ngược chiều với phần lớn các hành tinh, nên ở đó Mặt Trời mọc ở hướng tây. Nó tự quay rất chậm: một vòng mất khoảng 243 ngày Trái Đất, lâu hơn cả một năm của nó (khoảng 225 ngày).",
    ],
    knownFacts: [],
    openQuestions: [],
    artisticMetaphor: "Có những điều ta giữ lại bên trong quá lâu. Lâu dần, chúng làm mình nóng lên từ bên trong mà người ngoài khó thấy.",
    reflectionQuestion: "Hôm nay, có điều gì bạn đang giữ lại bên trong?",
    warmNote: "Bạn không phải giữ mọi thứ một mình. Để một chút hơi nóng thoát ra cũng là một cách chăm sóc mình.",
    relatedArticles: [{ slug: "burnout-khong-phai-do-lam-nhieu", title: "Burnout không chỉ do làm nhiều: định nghĩa, nguyên nhân và cách phân biệt" }],
    sources: [
      { label: "NASA, Venus: Facts", url: "https://science.nasa.gov/venus/facts/", usedFor: "discovery" },
      { label: "NASA, Venus: Facts", url: "https://science.nasa.gov/venus/facts/", usedFor: "deep" },
    ],
    visualAsset: "/vu-tru/anh/sao-kim.jpg",
    assetLicense: ANH_SSS,
    contentVersion: 1,
    reviewStatus: "cho-duyet",
    lastVerifiedAt: "2026-12-10",
  },
  {
    id: "sao-hoa",
    chapterId: "chuong-1",
    slug: "sao-hoa",
    nameVi: "Sao Hỏa",
    nameEn: "Mars",
    objectType: "planet",
    scientificCategory: "Hành tinh đá",
    parentId: "mat-troi",
    discoveryQuestion: "Vì sao Sao Hỏa có màu đỏ?",
    discoveryContent: "Theo NASA, đất đá và bụi trên Sao Hỏa chứa nhiều khoáng chất sắt. Sắt bị ôxy hóa, tức là gỉ, nên cả hành tinh phủ một lớp bụi màu đỏ cam.",
    deepExplanation: [
      "Theo NASA, đất đá và bụi trên Sao Hỏa chứa nhiều khoáng chất sắt. Sắt bị ôxy hóa, tức là gỉ, nên cả hành tinh phủ một lớp bụi màu đỏ cam.",
      "Sao Hỏa có Olympus Mons, ngọn núi lửa lớn nhất Hệ Mặt Trời, cao gấp khoảng ba lần đỉnh Everest.",
      "Khí quyển Sao Hỏa rất mỏng, chủ yếu là khí CO2. Sao Hỏa có hai mặt trăng nhỏ là Phobos và Deimos.",
    ],
    knownFacts: [],
    openQuestions: [],
    artisticMetaphor: "Màu đỏ của Sao Hỏa đến từ thời gian và những gì nó đã gặp. Ta cũng mang màu của những trải nghiệm đã đi qua.",
    reflectionQuestion: "Trải nghiệm nào đã để lại màu rõ nhất trong cách bạn nhìn thế giới?",
    warmNote: "Bạn không cần xóa đi mọi dấu vết. Chúng là một phần câu chuyện của bạn.",
    relatedArticles: [{ slug: "biet-minh-va-hieu-minh", title: "Biết mình và hiểu mình: vì sao biết rồi mà vẫn như cũ" }],
    sources: [
      { label: "NASA, Mars: Facts", url: "https://science.nasa.gov/mars/facts/", usedFor: "discovery" },
      { label: "NASA, Mars: Facts", url: "https://science.nasa.gov/mars/facts/", usedFor: "deep" },
    ],
    visualAsset: "/vu-tru/anh/sao-hoa.jpg",
    assetLicense: ANH_SSS,
    contentVersion: 1,
    reviewStatus: "cho-duyet",
    lastVerifiedAt: "2026-12-10",
  },
  {
    id: "sao-moc",
    chapterId: "chuong-1",
    slug: "sao-moc",
    nameVi: "Sao Mộc",
    nameEn: "Jupiter",
    objectType: "planet",
    scientificCategory: "Hành tinh khí khổng lồ",
    parentId: "mat-troi",
    discoveryQuestion: "Có cơn bão nào kéo dài hàng trăm năm không?",
    discoveryContent: "Có. Theo NASA, Vết Đỏ Lớn trên Sao Mộc là một cơn bão khổng lồ, lớn hơn cả Trái Đất, đã kéo dài hàng trăm năm.",
    deepExplanation: [
      "Có. Theo NASA, Vết Đỏ Lớn trên Sao Mộc là một cơn bão khổng lồ, lớn hơn cả Trái Đất, đã kéo dài hàng trăm năm.",
      "Sao Mộc là hành tinh lớn nhất Hệ Mặt Trời, nặng hơn gấp đôi tất cả các hành tinh khác cộng lại. Nó chủ yếu là khí hydro và heli, không có bề mặt rắn như Trái Đất.",
      "Một ngày trên Sao Mộc chỉ khoảng 10 giờ, ngắn nhất trong các hành tinh. Nó quay nhanh nên mây bị kéo thành những dải ngang mà bạn thấy.",
    ],
    knownFacts: [],
    openQuestions: [],
    artisticMetaphor: "Có những cơn bão trong lòng ta đã ở đó rất lâu. Chúng là một phần của ta, nhưng không phải toàn bộ con người ta.",
    reflectionQuestion: "Bên cạnh cơn bão, phần nào trong bạn vẫn đang yên?",
    warmNote: "Sao Mộc mang một cơn bão hàng trăm năm mà vẫn là một hành tinh trọn vẹn.",
    relatedArticles: [{ slug: "tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau", title: "Tách quan sát khỏi diễn giải: cách kiểm tra câu chuyện trong đầu" }],
    sources: [
      { label: "NASA, Jupiter: Facts", url: "https://science.nasa.gov/jupiter/facts/", usedFor: "discovery" },
      { label: "NASA, Jupiter: Facts", url: "https://science.nasa.gov/jupiter/facts/", usedFor: "deep" },
    ],
    visualAsset: "/vu-tru/anh/sao-moc.jpg",
    assetLicense: ANH_SSS,
    contentVersion: 1,
    reviewStatus: "cho-duyet",
    lastVerifiedAt: "2026-12-10",
  },
  {
    id: "sao-tho",
    chapterId: "chuong-1",
    slug: "sao-tho",
    nameVi: "Sao Thổ",
    nameEn: "Saturn",
    objectType: "planet",
    scientificCategory: "Hành tinh khí khổng lồ",
    parentId: "mat-troi",
    discoveryQuestion: "Vành đẹp quanh Sao Thổ thật ra làm bằng gì?",
    discoveryContent: "Theo NASA, vành Sao Thổ là hàng tỉ mảnh băng và đá nhỏ, phủ bụi, cùng bay quanh hành tinh. Phần lớn chỉ từ cỡ hạt bụi băng tới tảng to bằng ngôi nhà, một vài mảnh lớn như quả núi.",
    deepExplanation: [
      "Theo NASA, vành Sao Thổ là hàng tỉ mảnh băng và đá nhỏ, phủ bụi, cùng bay quanh hành tinh. Phần lớn chỉ từ cỡ hạt bụi băng tới tảng to bằng ngôi nhà, một vài mảnh lớn như quả núi.",
      "Vành trải rất rộng nhưng lại rất mỏng: ở các vành chính, bề dày thường chỉ khoảng 10 mét. Các nhà khoa học cho rằng vành có thể được tạo thành từ sao chổi, tiểu hành tinh hoặc mặt trăng bị lực hút của Sao Thổ xé vụn.",
      "Sao Thổ quay rất nhanh, một ngày chỉ khoảng 10,7 giờ, nhưng phải mất khoảng 29 năm Trái Đất mới đi hết một vòng quanh Mặt Trời. Trong phần \"Lùi ra xa\" ở thẻ Trái Đất, bức ảnh chụp Trái Đất thành một chấm sáng nhỏ được tàu Cassini chụp từ chỗ Sao Thổ.",
    ],
    knownFacts: [],
    openQuestions: [],
    artisticMetaphor: "Nhìn từ xa, vành Sao Thổ là một dải liền mạch. Lại gần mới thấy nó được làm từ vô số mảnh nhỏ.",
    reflectionQuestion: "Điều gì trong đời bạn, nhìn kỹ lại, cũng được làm từ nhiều việc nhỏ lặp lại mỗi ngày?",
    warmNote: "",
    relatedArticles: [{ slug: "vong-lap-thoi-quen", title: "Vòng lặp thói quen là gì? Vì sao bỏ rồi lại quay về" }],
    sources: [
      { label: "NASA, Saturn: Facts", url: "https://science.nasa.gov/saturn/facts/", usedFor: "discovery" },
      { label: "NASA, Saturn: Facts", url: "https://science.nasa.gov/saturn/facts/", usedFor: "deep" },
    ],
    visualAsset: "/vu-tru/anh/sao-tho.jpg",
    assetLicense: ANH_SSS,
    contentVersion: 1,
    reviewStatus: "da-duyet",
    lastVerifiedAt: "2026-12-10",
  },
  {
    id: "sao-thien-vuong",
    chapterId: "chuong-1",
    slug: "sao-thien-vuong",
    nameVi: "Sao Thiên Vương",
    nameEn: "Uranus",
    objectType: "planet",
    scientificCategory: "Hành tinh băng khổng lồ",
    parentId: "mat-troi",
    discoveryQuestion: "Có hành tinh nào nằm nghiêng mà lăn quanh Mặt Trời không?",
    discoveryContent: "Có, Sao Thiên Vương. Theo NASA, trục quay của nó nghiêng gần 98 độ, gần như nằm ngang, nên trông như đang lăn quanh Mặt Trời.",
    deepExplanation: [
      "Theo NASA, trục quay của Sao Thiên Vương nghiêng gần 98 độ, gần như nằm ngang, nên trông như đang lăn quanh Mặt Trời.",
      "Vì nằm nghiêng, mỗi vùng cực có một thời gian dài được Mặt Trời chiếu gần như thẳng xuống, rồi chìm vào một mùa đông tối kéo dài khoảng 21 năm. Một năm ở đó bằng khoảng 84 năm Trái Đất.",
      "Màu xanh lơ đến từ khí mêtan trong khí quyển: mêtan hút bớt ánh sáng đỏ, để lại màu xanh. Sao Thiên Vương là hành tinh đầu tiên được tìm thấy nhờ kính thiên văn, do William Herschel phát hiện năm 1781. Lúc đầu, ông tưởng đó là một sao chổi hoặc một ngôi sao.",
    ],
    knownFacts: [],
    openQuestions: [],
    // Không có lớp Chiêm nghiệm: liên hệ với đời sống ở đây chưa tự nhiên.
    artisticMetaphor: "",
    reflectionQuestion: "",
    warmNote: "",
    relatedArticles: [],
    sources: [
      { label: "NASA, Uranus: Facts", url: "https://science.nasa.gov/uranus/facts/", usedFor: "discovery" },
      { label: "NASA, Uranus: Facts", url: "https://science.nasa.gov/uranus/facts/", usedFor: "deep" },
    ],
    visualAsset: "/vu-tru/anh/sao-thien-vuong.jpg",
    assetLicense: ANH_SSS,
    contentVersion: 1,
    reviewStatus: "da-duyet",
    lastVerifiedAt: "2026-12-10",
  },
  {
    id: "sao-hai-vuong",
    chapterId: "chuong-1",
    slug: "sao-hai-vuong",
    nameVi: "Sao Hải Vương",
    nameEn: "Neptune",
    objectType: "planet",
    scientificCategory: "Hành tinh băng khổng lồ",
    parentId: "mat-troi",
    discoveryQuestion: "Có hành tinh nào được tìm ra bằng tính toán, trước khi có người nhìn thấy không?",
    discoveryContent: "Có, Sao Hải Vương. Theo NASA, các nhà thiên văn thấy Sao Thiên Vương không đi đúng đường như dự tính. Năm 1846, nhà toán học Le Verrier tính ra vị trí của một hành tinh chưa ai biết, và nhà thiên văn Galle tìm thấy nó bằng kính thiên văn.",
    deepExplanation: [
      "Theo NASA, Sao Hải Vương là hành tinh đầu tiên được tìm ra nhờ tính toán, chứ không phải nhờ ngắm trời như thường lệ. Các nhà thiên văn thấy Sao Thiên Vương không đi đúng đường như dự tính. Năm 1846, nhà toán học Le Verrier tính ra vị trí của một hành tinh chưa ai biết, và nhà thiên văn Galle tìm thấy nó bằng kính thiên văn.",
      "Sao Hải Vương ở xa Mặt Trời hơn Trái Đất hơn 30 lần. Ở đó, ánh nắng giữa trưa với mắt chúng ta chỉ mờ như lúc chạng vạng. Nó mất khoảng 165 năm để đi một vòng quanh Mặt Trời: tới năm 2011 mới đi hết vòng đầu tiên kể từ khi được tìm thấy.",
      "NASA gọi đây là nơi nhiều gió nhất Hệ Mặt Trời: gió có thể mạnh gấp ba lần gió trên Sao Mộc và gấp chín lần gió trên Trái Đất. Tàu Voyager 2 là tàu đầu tiên bay ngang qua Sao Hải Vương, vào năm 1989.",
    ],
    knownFacts: [],
    openQuestions: [],
    artisticMetaphor: "Người ta biết Sao Hải Vương ở đó trước khi nhìn thấy nó, nhờ để ý một chỗ lệch nhỏ trong đường đi của Sao Thiên Vương.",
    reflectionQuestion: "Gần đây, có dấu hiệu nhỏ nào bạn đã để ý nhưng chưa dừng lại tìm hiểu?",
    warmNote: "",
    relatedArticles: [{ slug: "tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu", title: "Tư duy phản biện là gì? Nghĩ kỹ mà không nghi ngờ mọi thứ" }],
    sources: [
      { label: "NASA, Neptune: Facts", url: "https://science.nasa.gov/neptune/neptune-facts/", usedFor: "discovery" },
      { label: "NASA, Neptune: Facts", url: "https://science.nasa.gov/neptune/neptune-facts/", usedFor: "deep" },
    ],
    visualAsset: "/vu-tru/anh/sao-hai-vuong.jpg",
    assetLicense: ANH_SSS,
    contentVersion: 1,
    reviewStatus: "da-duyet",
    lastVerifiedAt: "2026-12-10",
  },
];

/** Hình dạng gọn mà cảnh 3D và trang chữ đang dùng, suy ra từ DIEM_KHAM_PHA (giao diện không đổi). */
export type ThienThe = {
  id: string;
  ten: string;
  cauHoi: string;
  suThat: string;
  nguon: { ten: string; url: string };
  suThatSau?: string;
  hieuSau: string[];
  nguonSau: { ten: string; url: string };
  anDu: string;
  tuSoi: string;
  baiDoc?: { slug: string; tieuDe: string };
  loiAm: string;
};

function nguonCho(d: DiemKhamPha, lop: Nguon["usedFor"]) {
  const n = d.sources.find((s) => s.usedFor === lop) ?? d.sources[0];
  return { ten: n.label, url: n.url };
}

export const THIEN_THE: ThienThe[] = DIEM_KHAM_PHA.map((d) => ({
  id: d.id,
  ten: d.nameVi,
  cauHoi: d.discoveryQuestion,
  suThat: d.discoveryContent,
  nguon: nguonCho(d, "discovery"),
  suThatSau: d.deepExplanation[0],
  hieuSau: d.deepExplanation.slice(1),
  nguonSau: nguonCho(d, "deep"),
  anDu: d.artisticMetaphor,
  tuSoi: d.reflectionQuestion,
  baiDoc: d.relatedArticles[0] ? { slug: d.relatedArticles[0].slug, tieuDe: d.relatedArticles[0].title } : undefined,
  loiAm: d.warmNote,
}));

/** Thông báo chung, theo nguyên văn kế hoạch Chương I. */
export const LUU_Y_BIEU_TUONG =
  "Các liên hệ giữa thiên thể và thế giới nội tâm trong AIMIND là biểu tượng nghệ thuật, không phải chiêm tinh học hay những khẳng định về ảnh hưởng của thiên thể đối với tâm lý con người.";
export const LUU_Y_TI_LE =
  "Trong vũ trụ này, kích thước và khoảng cách của các thiên thể đã được điều chỉnh để dễ ngắm. Ngoài đời, chúng xa nhau hơn rất nhiều.";

/** Lời chào khi bước vào tiểu hành tinh, theo lời chị Hằng. */
export const LOI_CHAO = {
  tieuDe: "Bạn đã tới đây",
  than: "Đây là tiểu hành tinh của bạn, nơi cất giữ con người bạn và cách bạn nhìn thế giới.",
  am: "Dù bạn mang theo điều gì tới đây, nơi này luôn có chỗ cho bạn.",
  goiY: "Ngẩng lên nhé: Mặt Trời và các hành tinh đang ở trên bầu trời. Chạm vào để ghé thăm.",
};

/** Công tắc tắt nhanh: đặt NEXT_PUBLIC_VU_TRU_HE_MAT_TROI=tat trên Vercel rồi dựng lại là ẩn các thiên thể. */
export const HE_MAT_TROI_BAT = process.env.NEXT_PUBLIC_VU_TRU_HE_MAT_TROI !== "tat";

// Các hành tinh quay quanh Mặt Trời theo đúng tỉ lệ chu kỳ thật (NASA), nhưng thời gian đã tăng tốc
// (chị Hằng duyệt 11/12/2026). Tự quay quanh trục và khoảng cách không theo cùng tỉ lệ.
export const QUY_DAO = {
  namTraiDatGiay: 600,
  chuTongQuan: "Chạm vào một thiên thể · thời gian đã tăng tốc: 1 năm ≈ 10 phút",
  chuGan: "Hệ Mặt Trời · thời gian đã tăng tốc",
  huongDan:
    "Các hành tinh quay quanh Mặt Trời theo đúng tỉ lệ thời gian thật giữa chúng, nhưng đã tăng tốc: một năm Trái Đất ở đây chỉ khoảng 10 phút, Mặt Trăng đi một vòng khoảng 45 giây. Kích thước, khoảng cách và tốc độ tự quay không theo cùng tỉ lệ.",
};
