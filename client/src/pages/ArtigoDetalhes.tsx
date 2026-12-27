import { ArrowLeft, ArrowUpRight, Clock3, Globe2 } from "lucide-react";
import { articleLanguage, tr, type Locale } from "../data/localized";
import type { Article } from "../data/content";
import { href } from "../navigation";
const headings = new Set([
  "Por que uma linguagem de baixo nível?",
  "O que é inovação incremental?",
  "Onde a inovação incremental aparece no software?",
  "Minha perspectiva: desenvolvimento e pesquisa em inovação",
  "Conclusão: Melhorar também é inovar",
  "Why a low-level language?",
  "What is incremental innovation?",
  "Where does incremental innovation appear in software?",
  "My perspective: software development and innovation research",
  "Conclusion: improving is also innovating",
]);
export default function ArtigoDetalhes({
  article,
  locale,
}: {
  article: Article;
  locale: Locale;
}) {
  const language = articleLanguage(locale, article);
  return (
    <article className="container article-detail">
      <a className="back-link" href={href(locale, "articles")}>
        <ArrowLeft size={18} />
        {tr(locale, "All articles", "Todos os artigos")}
      </a>
      <header className="article-header">
        <p className="eyebrow">
          {article.category} ·{" "}
          {article.type === "article"
            ? tr(locale, "Scientific article", "Artigo científico")
            : tr(locale, "Technical discussion", "Discussão técnica")}
        </p>
        <h1>{article.title}</h1>
        <p className="detail-lead">{article.summary}</p>
        <div className="article-byline">
          {article.author && <span>{article.author}</span>}
          {article.date && <span>{article.date}</span>}
          {article.readingTime && (
            <span>
              <Clock3 size={16} /> {article.readingTime}
            </span>
          )}
          <a href={href(locale === "en" ? "pt" : "en", "article", article.id)}>
            <Globe2 size={16} />
            {locale === "en" ? "Português" : "English"}
          </a>
        </div>
        <div className="tags">
          {article.tags.map(t => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </header>
      {article.type === "article" &&
        article.englishAbstract &&
        locale === "pt" && (
          <section className="article-points" lang="en">
            <h2>Abstract (English)</h2>
            <p>{article.englishAbstract}</p>
          </section>
        )}
      {language !== locale && (
        <div className="language-notice">
          <Globe2 size={19} />
          {tr(
            locale,
            "The manuscript below is presented in its original language.",
            "O manuscrito abaixo é apresentado em seu idioma original."
          )}
        </div>
      )}
      <div className="article-body" lang={language === "pt" ? "pt-BR" : "en"}>
        {article.content.map((p, i) =>
          headings.has(p) ? <h2 key={i}>{p}</h2> : <p key={i}>{p}</p>
        )}
      </div>
      {article.keyPoints?.length && (
        <section className="article-points">
          <h2>{tr(locale, "Key takeaways", "Pontos principais")}</h2>
          <ul>
            {article.keyPoints.map(p => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      )}
      {(article.references?.length || article.externalUrl) && (
        <section className="references">
          <h2>
            {tr(locale, "References & materials", "Referências e materiais")}
          </h2>
          {article.externalUrl && (
            <a
              href={article.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {tr(locale, "Original publication", "Publicação original")}
              <ArrowUpRight size={17} />
            </a>
          )}
          {article.references?.map(r =>
            r.url ? (
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                key={r.title}
              >
                {r.title}
                <ArrowUpRight size={17} />
              </a>
            ) : (
              <p key={r.title}>{r.title}</p>
            )
          )}
        </section>
      )}
      <a className="back-link article-end" href={href(locale, "articles")}>
        <ArrowLeft size={18} />
        {tr(locale, "Back to articles", "Voltar aos artigos")}
      </a>
    </article>
  );
}
