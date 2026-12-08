import Link from "next/link";
import type { ReactNode } from "react";
import type { LegalBlock, LegalContent } from "@/lib/legal";

/** Inline text: `name` becomes bold, email addresses become mail links and web addresses become links. */
function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  text.split(/(`[^`]+`)/).forEach((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      const v = part.slice(1, -1);
      out.push(v.includes("@") ? <a key={i} href={`mailto:${v}`}>{v}</a> : <strong key={i}>{v}</strong>);
      return;
    }
    part.split(/(https?:\/\/[^\s),]+[^\s),.])/).forEach((bit, j) => {
      if (/^https?:\/\//.test(bit)) out.push(<a key={`${i}-${j}`} href={bit} rel="noopener">{bit.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>);
      else
        bit.split(/([\w.+-]+@[\w-]+\.[\w.]+)/).forEach((x, k) => {
          if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(x)) out.push(<a key={`${i}-${j}-${k}`} href={`mailto:${x}`}>{x}</a>);
          else if (x) out.push(x);
        });
    });
  });
  return <>{out}</>;
}

function Block({ b }: { b: LegalBlock }) {
  if (b.type === "paragraph") return <p><Inline text={b.text} /></p>;
  if (b.type === "subheading") return <h3><Inline text={b.text} /></h3>;
  if (b.type === "list")
    return (
      <ul>
        {b.items.map((x) => (
          <li key={x}><Inline text={x} /></li>
        ))}
      </ul>
    );
  return (
    <div className="legal__table">
      <table>
        <thead>
          <tr>{b.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {b.rows.map((r) => (
            <tr key={r.join("|")}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}><Inline text={c} /></td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Toc({ doc }: { doc: LegalContent }) {
  return (
    <ol>
      {doc.sections.map((s) => (
        <li key={s.id}>
          <Link href={`#${s.id}`}>{s.title.replace(/^\d+\.\s*/, "")}</Link>
        </li>
      ))}
    </ol>
  );
}

/** A legal document: contents on the left (sticky on desktop), numbered sections on the right. */
export function LegalBody({ doc }: { doc: LegalContent }) {
  return (
    <div className="legal">
      <nav className="legal__toc" aria-label="On this page">
        <p>On this page</p>
        <Toc doc={doc} />
      </nav>
      <details className="legal__jump">
        <summary>On this page</summary>
        <Toc doc={doc} />
      </details>
      <div className="legal__body">
        {doc.intro.slice(1).map((p) => (
          <p key={p} className="legal__intro"><Inline text={p} /></p>
        ))}
        {doc.sections.map((s) => (
          <section key={s.id} id={s.id} className="legal__sec" aria-labelledby={`${s.id}-h`}>
            <h2 id={`${s.id}-h`}>{s.title}</h2>
            {s.blocks.map((b, i) => (
              <Block key={i} b={b} />
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

export { Inline };
