import Link from "next/link";
import { neo, type KhoiChamSoc } from "@/lib/cham-soc";
import { CHAM_SOC_CHU } from "@/data/cham-soc-chu";
import type { NgonNgu } from "@/data/ngon-ngu";
import b from "@/components/blog/blog.module.css";
import c from "./cham-soc.module.css";

/** Đổi [chữ](/duong-dan) thành liên kết trong trang. */
function LienKet({ t }: { t: string }) {
  return <>{t.split(/\[([^\]]+)\]\((\/[^)]*)\)/).map((x, i, ds) => (i % 3 === 0 ? x : i % 3 === 1 ? <Link key={i} href={ds[i + 1]}>{x}</Link> : null))}</>;
}

/** Đổi **chữ** thành chữ đậm. */
function Chu({ t }: { t: string }) {
  return <>{t.split("**").map((x, i) => (i % 2 ? <strong key={i}>{x}</strong> : <LienKet key={i} t={x} />))}</>;
}

const MucDs = ({ y }: { y: string[] }) => <>{y.map((x) => <li key={x}><Chu t={x} /></li>)}</>;

/** Một khối nội dung của bài chăm sóc cơ thể. `muc` là mục lục, chỉ khối "Ý chính" dùng tới. */
export default function Khoi({ k, muc = [], lang = "vi" }: { k: KhoiChamSoc; muc?: { id: string; ten: string }[]; lang?: NgonNgu }) {
  const T = CHAM_SOC_CHU[lang];
  switch (k.loai) {
    case "h":
      return <h2 id={neo(k.text)}>{k.text}</h2>;
    case "h3":
      return <h3 id={neo(k.text)}>{k.text}</h3>;
    case "nhan":
      return <p className={`${b.nhan} ${c.nhan}`}>{k.text}</p>;
    case "y-chinh":
      return (
        <>
          <div className={c.yc}>
            <b>{T.yChinh}</b>
            <ul><MucDs y={k.y} /></ul>
          </div>
          <details className={c.ml}>
            <summary>{T.trongBai}</summary>
            {muc.map((m) => <a key={m.id} href={`#${m.id}`}>{m.ten}</a>)}
          </details>
        </>
      );
    case "ds":
      return <ul className={c.ds}><MucDs y={k.y} /></ul>;
    case "gap":
      return (
        <details className={c.gap}>
          <summary>{k.ten}</summary>
          <ul><MucDs y={k.y} /></ul>
        </details>
      );
    case "buoc":
      return <ol className={c.bc}><MucDs y={k.y} /></ol>;
    case "bang":
      return (
        <table className={c.bang}>
          <thead><tr>{k.cot.map((x, i) => <th key={i} scope="col">{x}</th>)}</tr></thead>
          <tbody>
            {k.hang.map((h) => (
              <tr key={h.join()}>{h.map((x, i) => <td key={i} data-l={i ? k.cot[i] : undefined}><Chu t={x} /></td>)}</tr>
            ))}
          </tbody>
        </table>
      );
    case "dong-tay":
      return (
        <div className={c.dtay}>
          <div><h3>{k.tenDong ?? T.dong}</h3><ul><MucDs y={k.dong} /></ul></div>
          <div><h3>{k.tenTay ?? T.tay}</h3><ul><MucDs y={k.tay} /></ul></div>
        </div>
      );
    case "anh":
      return (
        <figure className={`${b.hinh} ${c.hinh}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={k.src} alt={k.alt} loading="lazy" width={1600} height={1067} />
          <figcaption className={b.chuHinh}>{T.hinhMinhHoa}</figcaption>
        </figure>
      );
    case "bieu-do":
      return (
        <figure className={`${c.info} ${c.bieuDo}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={k.src} alt={k.alt} loading="lazy" width={1200} height={k.cao} />
          <figcaption className={b.chuHinh}>{k.nguon}</figcaption>
        </figure>
      );
    case "tom-tat":
      return (
        <figure className={c.info}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={k.src} alt={k.alt} loading="lazy" width={1200} height={1500} />
        </figure>
      );
    default:
      return <p><Chu t={k.text} /></p>;
  }
}
