import type { Locale } from "./data/localized";

export type Kind =
  | "home"
  | "projects"
  | "project"
  | "experience"
  | "education"
  | "articles"
  | "article"
  | "contact"
  | "notfound";
export type RouteInfo = { locale: Locale; kind: Kind; id?: string };
const slugs: Record<
  Locale,
  Record<Exclude<Kind, "home" | "project" | "article" | "notfound">, string>
> = {
  en: {
    projects: "projects",
    experience: "experience",
    education: "education",
    articles: "articles",
    contact: "contact",
  },
  pt: {
    projects: "projetos",
    experience: "profissional",
    education: "formacao",
    articles: "artigos",
    contact: "contato",
  },
};
export function routePath(route: RouteInfo): string {
  const prefix = "/" + route.locale + "/";
  if (route.kind === "notfound") return "/404.html";
  if (route.kind === "home") return prefix;
  if (route.kind === "project" || route.kind === "article") {
    const slug =
      slugs[route.locale][route.kind === "project" ? "projects" : "articles"];
    return prefix + slug + "/" + encodeURIComponent(route.id ?? "") + "/";
  }
  return prefix + slugs[route.locale][route.kind] + "/";
}
export function normalizeBase(base: string) {
  return (
    "/" +
    base.split("/").filter(Boolean).join("/") +
    (base.split("/").filter(Boolean).length ? "/" : "")
  );
}
export function withBase(path: string, base = "/") {
  return normalizeBase(base) + path.replace(/^\/+/, "");
}
export function parseRoute(pathname: string, base = "/"): RouteInfo {
  const prefix = normalizeBase(base);
  const path = pathname.startsWith(prefix)
    ? pathname.slice(prefix.length)
    : pathname.replace(/^\//, "");
  const parts = path.split("/").filter(Boolean);
  if (!parts.length || parts[0] === "index.html")
    return { locale: "en", kind: "home" };
  const locale: Locale = parts[0] === "pt" ? "pt" : "en";
  if (parts[0] !== "en" && parts[0] !== "pt") {
    const legacy = Object.entries(slugs.pt).find(
      ([, slug]) => slug === parts[0]
    )?.[0] as Kind | undefined;
    if (legacy && parts.length <= 2) {
      if (
        parts.length === 2 &&
        (legacy === "projects" || legacy === "articles")
      )
        return {
          locale: "pt",
          kind: legacy === "projects" ? "project" : "article",
          id: parts[1],
        };
      if (parts.length === 1) return { locale: "pt", kind: legacy };
    }
    return { locale, kind: "notfound" };
  }
  if (parts.length === 1 || parts[1] === "index.html")
    return { locale, kind: "home" };
  const found = Object.entries(slugs[locale]).find(
    ([, slug]) => slug === parts[1]
  );
  if (!found) return { locale, kind: "notfound" };
  const kind = found[0] as Kind;
  if (parts.length === 2) return { locale, kind };
  if (parts.length === 3 && (kind === "projects" || kind === "articles")) {
    try {
      return {
        locale,
        kind: kind === "projects" ? "project" : "article",
        id: decodeURIComponent(parts[2]),
      };
    } catch {
      return { locale, kind: "notfound" };
    }
  }
  return { locale, kind: "notfound" };
}
