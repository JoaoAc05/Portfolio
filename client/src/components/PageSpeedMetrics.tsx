import { Monitor, Smartphone } from "lucide-react";
import type {
  PageSpeedDeviceScores,
  PageSpeedNumericMetric,
  PageSpeedPreviousScore,
  PageSpeedReport,
} from "../data/content";
import { tr, type Locale } from "../data/localized";

type PageSpeedMetricsProps = {
  report: PageSpeedReport;
  locale: Locale;
};

const scoreMetrics: { key: PageSpeedNumericMetric; en: string; pt: string }[] =
  [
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

function ComparisonRow({
  previous,
  report,
  locale,
}: {
  previous: PageSpeedPreviousScore;
  report: PageSpeedReport;
  locale: Locale;
}) {
  const { metric, device, score } = previous;
  const label = scoreMetrics.find(item => item.key === metric);
  const mobile = report.mobile[metric];
  const desktop = report.desktop[metric];
  const latestScore =
    device === "unspecified"
      ? mobile === desktop
        ? mobile
        : null
      : report[device][metric];
  const change = latestScore === null ? null : latestScore - score;
  const deviceLabel =
    device === "mobile"
      ? tr(locale, "Mobile", "Celular")
      : device === "desktop"
        ? tr(locale, "Desktop", "Computador")
        : tr(
            locale,
            "Previous device not recorded",
            "Dispositivo anterior não registrado"
          );

  return (
    <tr data-comparison-metric={metric} data-comparison-device={device}>
      <th scope="row">
        {label ? tr(locale, label.en, label.pt) : metric}
        <span className="pagespeed-comparison-device">{deviceLabel}</span>
      </th>
      <td data-comparison-value="before">{score}</td>
      <td data-comparison-value="after">
        {latestScore === null ? (
          <span className="pagespeed-comparison-device">
            {tr(locale, "Mobile", "Celular")}: {mobile}
            <br />
            {tr(locale, "Desktop", "Computador")}: {desktop}
          </span>
        ) : (
          <strong>{latestScore}</strong>
        )}
      </td>
      <td data-comparison-value="change">
        {change === null ? (
          <span
            title={tr(
              locale,
              "Not directly comparable",
              "Não comparável diretamente"
            )}
          >
            —
          </span>
        ) : (
          <strong
            className={
              change > 0
                ? "pagespeed-change--positive"
                : change < 0
                  ? "pagespeed-change--negative"
                  : undefined
            }
          >
            {change > 0 ? `+${change}` : change}
          </strong>
        )}
      </td>
    </tr>
  );
}

function PageSpeedComparison({ report, locale }: PageSpeedMetricsProps) {
  if (!report.previousScores?.length) return null;

  return (
    <section
      className="pagespeed-comparison"
      aria-labelledby="pagespeed-comparison-title"
    >
      <h3 id="pagespeed-comparison-title">
        {tr(
          locale,
          "Before and after the redesign",
          "Antes e depois do redesign"
        )}
      </h3>
      <p>
        {tr(
          locale,
          "Comparison between the previous website and the latest PageSpeed Insights report. Scores are out of 100, and changes are expressed in points.",
          "Comparativo entre o site anterior e o relatório mais recente do PageSpeed Insights. As notas variam de 0 a 100, e as diferenças são expressas em pontos."
        )}
      </p>

      <table
        className="pagespeed-table pagespeed-comparison-table"
        aria-describedby="pagespeed-comparison-note"
      >
        <thead>
          <tr>
            <th scope="col">{tr(locale, "Metric", "Métrica")}</th>
            <th scope="col">{tr(locale, "Before", "Antes")}</th>
            <th scope="col">{tr(locale, "After", "Depois")}</th>
            <th scope="col">{tr(locale, "Change", "Variação")}</th>
          </tr>
        </thead>
        <tbody>
          {report.previousScores.map(previous => (
            <ComparisonRow
              key={`${previous.metric}-${previous.device}`}
              previous={previous}
              report={report}
              locale={locale}
            />
          ))}
        </tbody>
      </table>

      <p id="pagespeed-comparison-note" className="pagespeed-note">
        {tr(
          locale,
          "The historical test date was not recorded. When the previous device profile is unknown, a change is shown only when the latest mobile and desktop scores match. Metrics without a recorded baseline are excluded from this comparison.",
          "A data do teste anterior não foi registrada. Quando o dispositivo da avaliação anterior é desconhecido, a variação só é apresentada se as notas atuais de celular e computador forem iguais. Métricas sem nota anterior registrada foram excluídas do comparativo."
        )}
      </p>
    </section>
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

      <PageSpeedComparison report={report} locale={locale} />
    </section>
  );
}
