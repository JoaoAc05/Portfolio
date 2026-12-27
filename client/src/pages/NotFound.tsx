import { Action } from "../components/Shared";
import { href } from "../navigation";
import { tr, type Locale } from "../data/localized";
export default function NotFound({ locale }: { locale: Locale }) {
  return (
    <div className="container not-found">
      <p className="eyebrow">404</p>
      <h1>
        {tr(locale, "This page doesn't exist.", "Esta página não existe.")}
      </h1>
      <p>
        {tr(
          locale,
          "The content may have moved or is no longer available.",
          "O conteúdo pode ter mudado de endereço ou não estar mais disponível."
        )}
      </p>
      <Action to={href(locale, "home")}>
        {tr(locale, "Back to the homepage", "Voltar ao início")}
      </Action>
    </div>
  );
}
