import { renderToString } from "react-dom/server";
import App from "./App";
import { getArticles, getProjects, identity, tr } from "./data/localized";
import { type RouteInfo } from "./routes";

export function listRoutes(): RouteInfo[] {
  return (["en", "pt"] as const).flatMap(locale => [
    ...(
      [
        "home",
        "projects",
        "experience",
        "education",
        "articles",
        "contact",
      ] as const
    ).map(kind => ({ locale, kind })),
    ...getProjects(locale).map(p => ({
      locale,
      kind: "project" as const,
      id: p.id,
    })),
    ...getArticles(locale).map(a => ({
      locale,
      kind: "article" as const,
      id: a.id,
    })),
  ]);
}
export function render(route: RouteInfo) {
  return renderToString(<App route={route} />);
}
export function metadata(route: RouteInfo) {
  const l = route.locale;
  const defaults = {
    title: tr(
      l,
      "João A. Cordeiro — Technology, software and innovation",
      "João A. Cordeiro — Tecnologia, software e inovação"
    ),
    description: tr(
      l,
      "Portfolio of João Alves Cordeiro: software development, backend, innovation, process improvement and applied education.",
      "Portfólio de João Alves Cordeiro: desenvolvimento de software, backend, inovação, melhoria de processos e educação aplicada."
    ),
    image: "images/profile.webpg",
  };
  const names = {
    projects: tr(l, "Projects", "Projetos"),
    experience: tr(l, "Experience", "Experiência"),
    education: tr(l, "Education", "Formação"),
    articles: tr(l, "Articles & insights", "Artigos e reflexões"),
    contact: tr(l, "Contact", "Contato"),
    notfound: tr(l, "Page not found", "Página não encontrada"),
  };
  if (route.kind === "home") return defaults;
  if (route.kind === "project") {
    const p = getProjects(l).find(x => x.id === route.id);
    if (p)
      return {
        title: p.title + " | " + identity.name,
        description: p.shortDescription,
        image: p.previewImage || defaults.image,
      };
  }
  if (route.kind === "article") {
    const a = getArticles(l).find(x => x.id === route.id);
    if (a)
      return {
        title: a.title + " | " + identity.name,
        description: a.summary,
        image: defaults.image,
      };
  }
  return {
    ...defaults,
    title:
      (names[route.kind as keyof typeof names] || names.notfound) +
      " | " +
      identity.name,
  };
}
