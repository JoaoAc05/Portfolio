import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Formacao from "./pages/Formacao";
import Profissional from "./pages/Profissional";
import Projetos from "./pages/Projetos";
import ProjetoDetalhes from "./pages/ProjetoDetalhes";
import Artigos from "./pages/Artigos";
import ArtigoDetalhes from "./pages/ArtigoDetalhes";
import Contato from "./pages/contato";
import NotFound from "./pages/NotFound";
import { getProjects, getArticles } from "./data/localized";
import type { RouteInfo } from "./routes";

export default function App({ route }: { route: RouteInfo }) {
  const locale = route.locale;
  let content;
  switch (route.kind) {
    case "home":
      content = <Home locale={locale} />;
      break;
    case "projects":
      content = <Projetos locale={locale} />;
      break;
    case "project": {
      const project = getProjects(locale).find(p => p.id === route.id);
      content = project ? (
        <ProjetoDetalhes project={project} locale={locale} />
      ) : (
        <NotFound locale={locale} />
      );
      break;
    }
    case "education":
      content = <Formacao locale={locale} />;
      break;
    case "experience":
      content = <Profissional locale={locale} />;
      break;
    case "articles":
      content = <Artigos locale={locale} />;
      break;
    case "article": {
      const article = getArticles(locale).find(a => a.id === route.id);
      content = article ? (
        <ArtigoDetalhes article={article} locale={locale} />
      ) : (
        <NotFound locale={locale} />
      );
      break;
    }
    case "contact":
      content = <Contato locale={locale} />;
      break;
    default:
      content = <NotFound locale={locale} />;
  }
  return <MainLayout route={route}>{content}</MainLayout>;
}
