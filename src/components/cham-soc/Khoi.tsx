import { neo, type KhoiChamSoc } from "@/lib/cham-soc";
import b from "@/components/blog/blog.module.css";
import c from "./cham-soc.module.css";

/** Đổi **chữ** thành chữ đậm. */
function Chu({ t }: { t: string }) {
  return <>{t.split("**").map((x, i) => (i % 2 ? <strong key={i}>{x}</strong> : x))}</>;
}

const MucDs = ({ y }: { y: string[] }) => <>{y.map((x) => <li key={x}><Chu t={x} /></li>)}</>;

/** Một khối nội dung của bài chăm sóc cơ thể. `muc` là mục lục, chỉ khối "Ý chính" dùng tới. */
export default function Khoi({ k, muc = [] }: { k: KhoiChamSoc; muc?: { id: string; ten: string }[] }) {
  switch (k.loai) {
    case "h":
      return <h2 id={neo(k.text)}>{k.text}</h2>;
    case "nhan":
      return <p className={`${b.nhan} ${c.nhan}`}>{k.text}</p>;
    case "y-chinh":
      return (
        <>
          <div className={c.yc}>
            <b>Ý chính</b>
            <ul><MucDs y={k.y} /></ul>
          </div>
          <details className={c.ml}>
            <summary>Trong bài này</summary>
            {muc.map((m) => <a key={m.id} href={`#${m.id}`}>{m.ten}</a>)}
          </details>
        </>
      );
    case "ds":
      return <ul className={c.ds}><MucDs y={k.y} /></ul>;
    case "buoc":
      return <ol className={c.bc}><MucDs y={k.y} /></ol>;
    case "bang":
      return (
        <table className={c.bang}>
          <thead><tr>{k.cot.map((x, i) => <th key={i} scope="col">{x}</th>)}</tr></thead>
          <tbody>
            {k.hang.map((h) => (
              <tr key={h[0]}>{h.map((x, i) => <td key={i} data-l={i ? k.cot[i] : undefined}><Chu t={x} /></td>)}</tr>
            ))}
          </tbody>
        </table>
      );
    case "dong-tay":
      return (
        <div className={c.dtay}>
          <div><h3>Phương Đông gìn giữ</h3><ul><MucDs y={k.dong} /></ul></div>
          <div><h3>Khoa học ghi nhận</h3><ul><MucDs y={k.tay} /></ul></div>
        </div>
      );
    case "anh":
      return (
        <figure className={`${b.hinh} ${c.hinh}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={k.src} alt={k.alt} loading="lazy" width={1600} height={1067} />
          <figcaption className={b.chuHinh}>Hình minh họa</figcaption>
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
