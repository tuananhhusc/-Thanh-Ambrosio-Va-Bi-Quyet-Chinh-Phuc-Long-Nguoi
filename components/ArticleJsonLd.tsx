import { getSiteUrl } from "@/lib/site";

const PUBLISHED = "2026-03-01";
const MODIFIED = "2026-03-28";

export default function ArticleJsonLd() {
  const base = getSiteUrl();

  const data = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: "Thánh Ambrôsiô Thành Milan — Báo cáo nghiên cứu học thuật",
    description:
      "Nghiên cứu về Thánh Ambrôsiô Thành Milan và nghệ thuật chinh phục lòng người trong kỷ nguyên chuyển giao của Đế quốc La Mã thế kỷ IV.",
    inLanguage: "vi",
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    author: {
      "@type": "Organization",
      name: "Báo Cáo Nghiên Cứu",
    },
    publisher: {
      "@type": "Organization",
      name: "Saint Ambrose Research",
    },
    image: `${base}/st-ambrose-portrait.png`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": base,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
