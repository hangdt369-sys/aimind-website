import Link from "next/link";
import { anhCuaBai } from "@/data/anh-bai-viet";
import { articles } from "@/lib/articles";
import { getBlogPosts, phutDoc, tacGiaCua } from "@/lib/blog";
import { duongDanChamSoc, getBaiChamSoc } from "@/lib/cham-soc";
import { CAC_BAI } from "@/data/cac-bai-kham-pha";
import { CAC_BAI_EN } from "@/data/cac-bai-kham-pha-en";
import { trangTuongUng, type NgonNgu } from "@/data/ngon-ngu";
import { TRANG_CHU, type ChuTrangChu } from "@/data/trang-chu";
import FormThaDen from "./FormThaDen";
import HomNay from "./HomNay";
import KinhVuTru from "./KinhVuTru";
import c from "./trang-chu.module.css";

// Trang chủ dùng chung cho tiếng Việt (/) và tiếng Anh (/en). Chữ nằm ở src/data/trang-chu.ts.
// Mạch trang: đêm trên sân thượng, vũ trụ trong ống kính, bình minh, ban ngày chọn bài và đọc, rồi đêm thả đèn.

const ANH = "/anh/trang-chu/";
/** Bài Blog và ba bài Thư viện giới thiệu ở trang chủ. */
const BLOG_NOI_BAT = "my-vi-nhan-gian";
const BAI_NOI_BAT = [
  { slug: "cam-xuc-bi-kim-nen-di-dau", anh: anhCuaBai("cam-xuc-bi-kim-nen-di-dau")!.nho },
  { slug: "tai-sao-ban-khong-the-noi-khong", anh: anhCuaBai("tai-sao-ban-khong-the-noi-khong")!.nho },
];

export default function TrangChu({ lang }: { lang: NgonNgu }) {
  const T = TRANG_CHU[lang];
  return (
    <main className={c.trang}>
      <DauTrang T={T} />
      <TrongKinh chu={T.kinh} />
      <div className={c.binhMinh} aria-hidden="true" />
      <HomNay chu={T.homNay} />
      <BatDau T={T} lang={lang} />
      {T.doc && <DocCham chu={T.doc} hinhMinhHoa={T.hinhMinhHoa} />}
      <ThaDen T={T} />
    </main>
  );
}

function DauTrang({ T }: { T: ChuTrangChu }) {
  return (
    <section className={c.dau}>
      <picture>
        <source media="(max-width: 900px)" srcSet={ANH + "tr-03_dau-trang_dien-thoai_v1.jpg"} />
        <img src={ANH + "tr-03_dau-trang_16x9_v1.jpg"} alt={T.altDau} width={2000} height={1125} fetchPriority="high" />
      </picture>
      <div className={c.chu}>
        <div className="container-main">
          <div className={c.khoi}>
            <h1>{T.title}</h1>
            <p>{T.lead}</p>
            <div className={`${c.hang} ${c.haiNut}`}>
              <a href="/vu-tru" className={c.nutVang}>{T.nutVuTru}</a>
              <a href="#bat-dau" className={c.nutVien}>{T.nutChonBai}</a>
            </div>
            {T.ghiChuNgonNgu && <p className={c.ghiChu}>{T.ghiChuNgonNgu}</p>}
          </div>
        </div>
      </div>
      <span className={c.nhanHinh}>{T.hinhMinhHoa}</span>
    </section>
  );
}

function TrongKinh({ chu }: { chu: ChuTrangChu["kinh"] }) {
  return (
    <section className={c.kinh}>
      <div className={`container-main ${c.kinhLuoi}`}>
        <div>
          <h2>{chu.title}</h2>
          <p>{chu.lead}</p>
        </div>
        <KinhVuTru aria={chu.aria} dung={chu.dung} chay={chu.chay} />
      </div>
    </section>
  );
}

function BatDau({ T, lang }: { T: ChuTrangChu; lang: NgonNgu }) {
  const danhMuc = lang === "en" ? CAC_BAI_EN : CAC_BAI;
  return (
    <section id="bat-dau" className={c.batDau}>
      <div className="container-main">
        <div className={c.dauMuc}>
          <h2>{T.batDau.title}</h2>
          <p className={c.phu}>{T.batDau.lead}</p>
        </div>
        <ul className={c.bai}>
          {T.batDau.bai.map(({ href, can, anh }) => {
            const bai = danhMuc.find((b) => b.href === href);
            if (!bai) return null;
            return (
              <li key={href}>
                <Link href={href}>
                  <span className={c.khungAnh}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={anh} alt="" loading="lazy" width={1200} height={800} />
                  </span>
                  <span>
                    <span className={c.can}>{can}</span>
                    <span className={c.ten}>{bai.ten}</span>
                    <span className={c.nho}>{bai.meta}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className={c.cuoiMuc}>
          <Link href={trangTuongUng("/kham-pha", lang)} className={c.lienKet}>{T.batDau.xemHet}</Link>
          <span className={c.nho}>{T.hinhMinhHoa}</span>
        </div>
      </div>
    </section>
  );
}

function DocCham({ chu, hinhMinhHoa }: { chu: NonNullable<ChuTrangChu["doc"]>; hinhMinhHoa: string }) {
  const posts = getBlogPosts();
  const post = posts.find((p) => p.slug === BLOG_NOI_BAT) ?? posts[0];
  const chamSoc = getBaiChamSoc()[0];
  const ds = BAI_NOI_BAT.flatMap(({ slug, anh }) => {
    const a = articles.find((x) => x.slug === slug);
    return a ? [{ href: "/kien-thuc/bai-viet/" + a.slug, title: a.title, nhom: a.tag, phut: parseInt(a.readTime, 10), anh }] : [];
  });
  if (chamSoc) ds.push({ href: duongDanChamSoc(chamSoc.slug), title: chamSoc.title, nhom: chamSoc.ten, phut: chamSoc.phut, anh: chamSoc.anhThe.src });

  return (
    <section className={c.doc}>
      <div className="container-main">
        <div className={c.dauMuc}>
          <h2>{chu.title}</h2>
          <p className={c.phu}>{chu.lead}</p>
        </div>
        <div className={c.docLuoi}>
          {post && (
            <article>
              <Link href={`/blog/${post.slug}`} className={c.baiLon}>
                {post.anhBia && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={post.anhBia.src} alt={post.anhBia.alt} loading="lazy" width={1600} height={900} />
                )}
                <h3>{post.title}</h3>
                <p className={c.phu}>{post.summary}</p>
                <p className={c.nho}>{chu.blog} · {tacGiaCua(post)} · {phutDoc(post)} {chu.phutDoc}</p>
              </Link>
              <Link href="/blog" className={c.lienKet}>{chu.nutBlog}</Link>
            </article>
          )}
          <div>
            <ul className={c.ds}>
              {ds.map((b) => (
                <li key={b.href}>
                  <Link href={b.href}>
                    <span>
                      <h3>{b.title}</h3>
                      <span className={c.nho}>{b.nhom} · {b.phut} {chu.phutDoc}</span>
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.anh} alt="" loading="lazy" width={360} height={240} />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/thu-vien" className={c.lienKet}>{chu.nutThuVien}</Link>
          </div>
        </div>
        <p className={`${c.nho} ${c.nhanDuoi}`}>{hinhMinhHoa}</p>
      </div>
    </section>
  );
}

function ThaDen({ T }: { T: ChuTrangChu }) {
  return (
    <section id="tha-den" className={c.den}>
      <picture>
        <source media="(max-width: 900px)" srcSet={ANH + "ht-05_tha-den_dien-thoai_v1.jpg"} />
        <img src={ANH + "ht-05_tha-den_16x9_v1.jpg"} alt={T.khoangTroi.alt} loading="lazy" width={1800} height={1012} />
      </picture>
      <div className={c.chu}>
        <div className="container-main">
          <div className={c.khoi}>
            <h2>{T.khoangTroi.title}</h2>
            <p>{T.khoangTroi.lead}</p>
            <FormThaDen chu={T.khoangTroi} />
          </div>
        </div>
      </div>
      <span className={c.nhanHinh}>{T.hinhMinhHoa}</span>
    </section>
  );
}
