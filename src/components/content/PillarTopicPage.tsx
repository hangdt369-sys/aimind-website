import Link from "next/link";
import { DanhSach } from "@/components/trang/NganSach";
import c from "@/components/trang/danh-sach-bai.module.css";
import t from "@/components/trang/than-tam-tri.module.css";
import { choCuaChuDe } from "@/data/ke-sach";
import { PILLAR_META, getRelatedTopics, getTopicArticles, type PillarTopic } from "@/lib/pillar-topics";
import { getTatCaBai } from "@/lib/tat-ca-bai";

// Trang một chủ đề nhỏ của Thân, Tâm, Trí: lời giới thiệu, bài để đọc, rồi cách bắt đầu.

export default function PillarTopicPage({ topic }: { topic: PillarTopic }) {
  const cho = choCuaChuDe(`/${topic.pillar}/${topic.slug}`);
  const meta = PILLAR_META[cho?.ke.khoa ?? topic.pillar];
  const moiBai = getTatCaBai();
  const bai = getTopicArticles(topic).flatMap((s) => moiBai.filter((b) => b.slug === s));
  const cungNgan = cho?.ngan.chuDe.filter((x) => x.href !== `/${topic.pillar}/${topic.slug}`) ?? [];
  const khac = [
    ...cungNgan,
    ...getRelatedTopics(topic).map((x) => ({ ten: x.label, href: `/${x.pillar}/${x.slug}` })),
  ].filter((x, i, ds) => ds.findIndex((y) => y.href === x.href) === i);

  return (
    <main className={c.trang}>
      <header className={t.dauChuDe}>
        <div className="container-main">
          <nav className={t.duong} aria-label="Bạn đang ở">
            <Link href={meta.href}>{meta.label}</Link>
            {cho && <Link href={`${meta.href}#${cho.ngan.id}`}>{cho.ngan.ten}</Link>}
          </nav>
          <h1>{topic.title}</h1>
          <p>{topic.description}</p>
        </div>
      </header>

      <div className={`container-main ${c.than}`}>
        <section>
          <h2 className={t.h2}>Bài để đọc</h2>
          <div className={t.haiCot}><DanhSach bai={bai} /></div>
        </section>

        <section className={t.batDau}>
          <div>
            <h2 className={t.h2}>Bắt đầu từ đâu?</h2>
            <p>{topic.guidance}</p>
            {topic.ctaHref && <Link href={topic.ctaHref} className={t.lienKet}>{topic.ctaLabel}</Link>}
          </div>
          <ul>
            {topic.insights.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </section>

        <section className={t.khoi}>
          <h2 className={t.h2}>Chủ đề cùng mạch</h2>
          <nav className={t.nhay} aria-label="Chủ đề cùng mạch">
            {khac.map((x) => <Link key={x.href} href={x.href}>{x.ten}</Link>)}
            <Link href="/thu-vien">Cả Thư viện</Link>
          </nav>
        </section>
      </div>
    </main>
  );
}
