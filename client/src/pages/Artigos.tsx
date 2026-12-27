import { ArticleCard, PageIntro } from "../components/Shared";
import { getArticles, tr, type Locale } from "../data/localized";
export default function Artigos({ locale }: { locale: Locale }) {
  const items = [...getArticles(locale)].reverse();
  return (
    <>
      <PageIntro
        label={tr(locale, "Writing", "Publicações")}
        title={tr(locale, "Articles & insights.", "Artigos e reflexões.")}
        summary={tr(
          locale,
          "Reflections on software development, innovation and technology. Scientific publications remain in their original language, with English abstracts where available.",
          "Reflexões sobre desenvolvimento de software, inovação e tecnologia. Publicações científicas permanecem em seu idioma original, com resumo em inglês quando disponível."
        )}
      />
      <section className="container section articles-page">
        {items.filter(a => a.type === "discussion").length > 0 && (
          <>
            <h2 className="article-section-title">
              {tr(locale, "Technical discussions", "Discussões técnicas")}
            </h2>
            <div className="article-grid">
              {items
                .filter(a => a.type === "discussion")
                .map(a => (
                  <ArticleCard key={a.id} article={a} locale={locale} />
                ))}
            </div>
          </>
        )}
        {items.some(a => a.type === "article") && (
          <>
            <h2 className="article-section-title">
              {tr(locale, "Scientific publications", "Publicações científicas")}
            </h2>
            <div className="article-grid">
              {items
                .filter(a => a.type === "article")
                .map(a => (
                  <ArticleCard key={a.id} article={a} locale={locale} />
                ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
