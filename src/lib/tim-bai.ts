// Tìm bài trong Thư viện. Khách gõ lời đời thường, có dấu hay không dấu đều được.

export interface BaiTim {
  href: string;
  title: string;
  tag: string;
  doc: string;
  tomTat: string;
  /** Tranh nhỏ cạnh tên bài. */
  anh?: string;
}

/** Nhóm chủ đề ở Thư viện, gom từ nhãn sẵn có của bài. */
export const CHU_DE: { ten: string; tag: string[] }[] = [
  { ten: "Yêu thương và gia đình", tag: ["Gắn bó", "Quan hệ", "Gia đình", "Ranh giới"] },
  { ten: "Cảm xúc", tag: ["Cảm xúc"] },
  { ten: "Hiểu mình", tag: ["Tự nhận thức", "Mô thức", "Phân biệt mô thức"] },
  { ten: "Thói quen và công việc", tag: ["Hành vi", "Sự nghiệp"] },
  { ten: "Não và cơ thể", tag: ["Khoa học thần kinh", "Chăm sóc cơ thể"] },
  { ten: "Cách suy nghĩ", tag: ["Tư duy phản biện"] },
];

const NHOM: { loi: string[]; bai: string[]; kham?: string[] }[] = [
  {
    loi: ["ngủ", "mất ngủ", "khó ngủ", "thức khuya", "mệt", "kiệt sức", "nghỉ ngơi"],
    bai: ["giac-ngu", "burnout", "he-than-kinh"],
    kham: ["nhip-co-the"],
  },
  {
    loi: ["stress", "căng thẳng", "áp lực", "lo lắng", "lo âu", "bồn chồn", "hồi hộp", "sợ"],
    bai: ["he-than-kinh", "gan-bo-lo-lang", "ngon-ngu-co-the", "giac-ngu"],
    kham: ["thoi-tiet-cam-xuc", "nhip-co-the"],
  },
  {
    loi: ["trì hoãn", "lười", "kỷ luật", "động lực", "thói quen", "mục tiêu"],
    bai: ["y-chi", "vong-lap", "tu-pha-hoai", "cau-toan", "muc-tieu"],
    kham: ["la-ban-gia-tri"],
  },
  {
    loi: ["mẹ", "cha", "ba", "ba mẹ", "bố mẹ", "cha mẹ", "bố", "con cái", "gia đình", "tuổi thơ", "con cả", "gánh vác", "trụ cột"],
    bai: ["cau-voi-nguoi-than", "con-nha-nguoi-ta", "nguoi-ganh-ca-nha", "trauma-the-he", "con-ngoan", "ba-me-yeu"],
    kham: ["ban-do-noi-tam"],
  },
  {
    loi: ["yêu", "người yêu", "chia tay", "ghen", "vợ", "chồng", "vợ chồng", "hôn nhân", "hẹn hò"],
    bai: ["4-kieu", "gan-bo", "ba-me-yeu", "cung-mot-kieu", "tai-tao"],
    kham: ["ban-do-noi-tam"],
  },
  {
    loi: ["công việc", "sếp", "đồng nghiệp", "đi làm", "nghỉ việc", "nghề", "deadline"],
    bai: ["burnout", "mao-danh", "cau-toan", "muc-tieu"],
    kham: ["la-ban-gia-tri"],
  },
  {
    loi: ["buồn", "khóc", "tủi thân", "trầm cảm", "chán"],
    bai: ["khoc-khong", "cam-xuc-bi", "giac-ngu", "ngon-ngu-co-the"],
    kham: ["thoi-tiet-cam-xuc"],
  },
  {
    loi: ["tức giận", "giận", "nóng giận", "bực", "cáu", "cáu gắt", "cãi nhau"],
    bai: ["cau-voi-nguoi-than", "cam-xuc-bi", "he-than-kinh", "tach-quan-sat", "tu-trong"],
    kham: ["thoi-tiet-cam-xuc"],
  },
  { loi: ["cô đơn", "một mình", "bạn bè"], bai: ["hanh-phuc", "gan-bo-ne-tranh", "huong-noi", "4-kieu"], kham: ["ban-do-noi-tam"] },
  { loi: ["tự ti", "so sánh", "mặc cảm", "không đủ giỏi", "thua kém"], bai: ["con-nha-nguoi-ta", "mao-danh", "tu-trong", "cau-toan"], kham: ["chan-dung-tinh-cach"] },
  { loi: ["tuyến ức", "miễn dịch", "đề kháng", "hay ốm", "tuyến giáp", "kẽm"], bai: ["tuyen-uc", "nhin-an", "kinh-nguyet", "he-than-kinh", "giac-ngu"], kham: ["nhip-co-the"] },
  { loi: ["khó thở", "hụt hơi", "thiếu hơi", "hít sâu", "thở", "tập thở", "cơ hoành", "ngộp thở", "đầy bụng", "ợ nóng"], bai: ["co-hoanh", "he-than-kinh", "giac-ngu"], kham: ["nhip-co-the"] },
  { loi: ["gù lưng", "lưng gù", "tư thế", "đau lưng", "đau cổ", "cổ vai gáy", "mỏi vai", "ngồi thẳng", "nhóm cơ"], bai: ["ngoi-thang", "ngon-ngu-co-the", "he-than-kinh"], kham: ["nhip-co-the"] },
  { loi: ["tiểu đường", "đái tháo đường", "đường huyết", "huyết áp", "insulin", "võng mạc", "cầu thận", "suy thận", "cơm trắng", "ăn uống", "bữa ăn", "mạch máu"], bai: ["benh-tat", "nhin-an", "dich-mat"], kham: ["nhip-co-the"] },
  { loi: ["dịch mật", "túi mật", "sỏi mật", "thải độc gan", "cholesterol", "vàng da", "tuyến giáp", "suy giáp", "lão hóa", "vitamin K", "vitamin D", "chất béo"], bai: ["dich-mat", "kinh-nguyet", "nhin-an"], kham: ["nhip-co-the"] },
  { loi: ["dây phế vị", "phế vị", "acetylcholine", "cholinergic", "đầy bụng", "khó tiêu", "trào ngược", "đường ruột", "hay quên", "trí nhớ", "thuốc say xe", "choline"], bai: ["day-phe-vi", "co-hoanh", "giac-ngu"], kham: ["nhip-co-the"] },
  { loi: ["thì là đen", "mè đen", "bách bệnh", "nigella", "kalonji", "black seed", "viêm", "đau khớp", "dị ứng", "hen", "tiểu đường", "đường huyết", "huyết áp", "mỡ máu", "gan nhiễm mỡ", "dạ dày", "sỏi thận", "thảo dược", "gia vị"], bai: ["thi-la-den", "tuyen-uc", "nhin-an"], kham: ["nhip-co-the"] },
  { loi: ["kinh nguyệt", "nội tiết", "hormone", "rụng trứng", "estrogen", "progesterone", "mất kinh", "đau bụng kinh", "đa nang", "mãn kinh", "tiền mãn kinh"], bai: ["kinh-nguyet", "nhin-an", "cang-tap"], kham: ["nhip-co-the"] },
  { loi: ["nhịn ăn", "ăn kiêng", "giảm cân", "detox", "thải độc", "thiếu sắt", "thiếu máu", "ăn uống", "rụng tóc", "bỏ bữa", "dinh dưỡng"], bai: ["nhin-an", "kinh-nguyet", "cang-tap"], kham: ["nhip-co-the"] },
  { loi: ["tập thể dục", "tập luyện", "vận động", "tập gym", "phòng tập", "tập quá sức", "đau cơ", "giữ cơ", "chạy bộ"], bai: ["cang-tap", "kinh-nguyet", "nhin-an"], kham: ["nhip-co-the"] },
  { loi: ["phim kinh dị", "kinh dị", "phim ma", "cảm giác mạnh", "sợ ma", "adrenaline"], bai: ["phim-kinh-di", "he-than-kinh", "giac-ngu"], kham: ["nhip-co-the"] },
  { loi: ["niềm tin", "giả dược", "placebo", "nocebo", "sợ bệnh", "tự tra bệnh", "tâm lý thôi"], bai: ["moi-nghi", "he-than-kinh", "ngon-ngu-co-the"], kham: ["nhip-co-the"] },
  { loi: ["điện thoại", "mạng xã hội", "nghiện"], bai: ["dopamine", "vong-lap"] },
  { loi: ["tin giả", "tin tức", "quyết định", "lựa chọn"], bai: ["tu-duy-phan-bien-la", "khi-ly-le", "tach-quan-sat"], kham: ["lang-kinh-tu-duy", "la-ban-gia-tri"] },
  { loi: ["từ chối", "cả nể", "nhờ vả"], bai: ["noi-khong", "ranh-gioi", "cho-di"], kham: ["ban-do-noi-tam"] },
  { loi: ["tính cách", "hướng nội", "hướng ngoại"], bai: ["huong-noi", "mo-thuc-noi-tam", "biet-minh"], kham: ["chan-dung-tinh-cach"] },
  { loi: ["đau vai", "vai gáy", "da mặt", "da đầu", "tóc", "massage", "thư giãn"], bai: ["gua-sha", "con-lan", "luoc-massage", "chai-kho"], kham: ["nhip-co-the"] },
];

/** "Giấc  Ngủ" thành "giấc ngủ". */
const gon = (s: string) => s.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
/** "giấc ngủ" thành "giac ngu". */
export const boDau = (s: string) => gon(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

/** Từ ngắn phải trùng cả từ, để "me" không kéo theo "mệt". Từ dài cho phép gõ dở. */
function coTu(cau: string, tu: string): boolean {
  return ` ${cau} `.includes(tu.length < 4 ? ` ${tu} ` : ` ${tu}`);
}

/** Lời khách gõ khớp một lời trong nhóm: trùng, gõ dở, hoặc nằm trong cả câu dài. */
function khopLoi(k: string, loi: string): boolean {
  return k === loi || (k.length >= 4 && loi.startsWith(k)) || ` ${k} `.includes(` ${loi} `);
}

export interface KetQuaTim {
  bai: BaiTim[];
  /** Phần cuối đường dẫn của bài trắc nghiệm hợp với lời đang tìm. */
  kham: string[];
}

export function timBai(ds: BaiTim[], loiGo: string): KetQuaTim {
  if (boDau(loiGo).length < 2) return { bai: ds, kham: [] };
  // Khách gõ có dấu thì so có dấu trước: "mẹ" khác "mê". Không ra bài nào mới bỏ dấu.
  const coDau = gon(loiGo) !== boDau(loiGo);
  const lanDau = tim(ds, gon(loiGo), coDau ? gon : boDau);
  return lanDau.bai.length || !coDau ? lanDau : tim(ds, boDau(loiGo), boDau);
}

function tim(ds: BaiTim[], k: string, doi: (s: string) => string): KetQuaTim {
  const nhom = NHOM.filter((n) => n.loi.some((l) => khopLoi(k, doi(l))));
  const goiY = nhom.flatMap((n) => n.bai);
  const bai = ds
    .map((b) => {
      const slug = b.href.split("/").pop() ?? "";
      const viTri = goiY.findIndex((g) => slug.includes(g));
      const diem =
        (coTu(doi(b.title), k) ? 100 : 0) +
        (viTri >= 0 ? 60 - viTri : 0) +
        (coTu(doi(b.tag), k) ? 20 : 0) +
        (coTu(doi(b.tomTat), k) ? 10 : 0);
      return { b, diem };
    })
    .filter((x) => x.diem > 0)
    .sort((a, b) => b.diem - a.diem)
    .map((x) => x.b);
  return { bai, kham: [...new Set(nhom.flatMap((n) => n.kham ?? []))].slice(0, 2) };
}
