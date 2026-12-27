import { Monitor, Smartphone } from "lucide-react";
import type { PageSpeedDeviceScores, PageSpeedReport } from "../data/content";
import { tr, type Locale } from "../data/localized";

type PageSpeedMetricsProps = {
  report: PageSpeedReport;
  locale: Locale;
};

type ScoreKey = Exclude<keyof PageSpeedDeviceScores, "agenticNavigation">;

const scoreMetrics: { key: ScoreKey; en: string; pt: string }[] = [
  { key: "performance", en: "Performance", pt: "Desempenho" },
  { key: "accessibility", en: "Accessibility", pt: "Acessibilidade" },
  { key: "bestPractices", en: "Best practices", pt: "Práticas recomendadas" },
  { key: "seo", en: "SEO", pt: "SEO" },
];

function Score({ value }: { value: number }) {
  const rating = value >= 90 ? "good" : value >= 50 ? "average" : "poor";

  return (
    <span className={`pagespeed-score pagespeed-score--${rating}`}>
      <strong>{value}</strong>
      <span>/100</span>
    </span>
  );
}

function NavigationScore({
  result,
}: {
  result: PageSpeedDeviceScores["agenticNavigation"];
}) {
  const rating = result.passed === result.total ? "good" : "average";

  return (
    <span className={`pagespeed-score pagespeed-score--${rating}`}>
      <strong>{result.passed}</strong>
      <span>/{result.total}</span>
    </span>
  );
}

export default function PageSpeedMetrics({
  report,
  locale,
}: PageSpeedMetricsProps) {
  // Use UTC to keep the report date consistent across all visitor time zones.
  const formattedDate = new Intl.DateTimeFormat(
    locale === "pt" ? "pt-BR" : "en-US",
    { dateStyle: "long", timeZone: "UTC" }
  ).format(new Date(`${report.testedAt}T00:00:00Z`));

  return (
    <section className="metrics-section" aria-labelledby="pagespeed-title">
      <h2 id="pagespeed-title">
        {tr(
          locale,
          "PageSpeed Insights results",
          "Resultados do PageSpeed Insights"
        )}
      </h2>
      <p className="pagespeed-date">
        {tr(locale, "Test date:", "Data dos testes:")}{" "}
        <time dateTime={report.testedAt}>{formattedDate}</time>
      </p>

      <table className="pagespeed-table" aria-describedby="pagespeed-note">
        <thead>
          <tr>
            <th scope="col">{tr(locale, "Metric", "Métrica")}</th>
            <th scope="col">
              <span className="pagespeed-device">
                <Smartphone size={16} aria-hidden="true" />
                {tr(locale, "Mobile", "Celular")}
              </span>
            </th>
            <th scope="col">
              <span className="pagespeed-device">
                <Monitor size={16} aria-hidden="true" />
                {tr(locale, "Desktop", "Computador")}
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {scoreMetrics.map(({ key, en, pt }) => (
            <tr key={key} data-metric={key}>
              <th scope="row">{tr(locale, en, pt)}</th>
              <td data-device="mobile">
                <Score value={report.mobile[key]} />
              </td>
              <td data-device="desktop">
                <Score value={report.desktop[key]} />
              </td>
            </tr>
          ))}
          <tr data-metric="agenticNavigation">
            <th scope="row">
              {tr(locale, "Agentic navigation", "Navegação agêntica")}
            </th>
            <td data-device="mobile">
              <NavigationScore result={report.mobile.agenticNavigation} />
            </td>
            <td data-device="desktop">
              <NavigationScore result={report.desktop.agenticNavigation} />
            </td>
          </tr>
        </tbody>
      </table>

      <p id="pagespeed-note" className="pagespeed-note">
        {tr(
          locale,
          "Results from Google PageSpeed Insights diagnostic tests shared by the portfolio owner. No real-user experience data was available in the supplied reports. Scores may vary between test runs.",
          "Resultados dos testes de diagnóstico do Google PageSpeed Insights fornecidos pelo autor do portfólio. Os relatórios disponibilizados não apresentavam dados de experiência de usuários reais. As pontuações podem variar entre novas medições."
        )}
      </p>
    </section>
  );
}
