import { sources } from "@/data/sources";

export default function Footnotes() {
  return (
    <section id="nguon-trich-dan" className="footnotes-section">
      <h2 style={{ fontFamily: "var(--font-display)", letterSpacing: "0.2em", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
        DANH MỤC TÀI LIỆU THAM KHẢO
      </h2>
      <ol>
        {sources.map((src, i) => (
          <li key={i}>
            <span className="source-index">{i + 1}.</span>
            <div className="source-content">
              <a href={src.url} target="_blank" rel="noopener noreferrer">
                {src.text}
              </a>
              <span className="source-url"> [{src.url}]</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
