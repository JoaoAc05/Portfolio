import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
  Globe2,
} from "lucide-react";
import { identity, tr, type Locale } from "../data/localized";
import { alternateHref, href } from "../navigation";
import type { Kind, RouteInfo } from "../routes";

type NavItem = { kind: Kind; en: string; pt: string };
const nav: NavItem[] = [
  { kind: "home", en: "Home", pt: "Início" },
  { kind: "projects", en: "Projects", pt: "Projetos" },
  { kind: "experience", en: "Experience", pt: "Experiência" },
  { kind: "education", en: "Education", pt: "Formação" },
  { kind: "articles", en: "Articles", pt: "Artigos" },
  { kind: "contact", en: "Contact", pt: "Contato" },
];
function rememberLocale(locale: Locale) {
  try {
    localStorage.setItem("portfolio-language", locale);
  } catch {
    /* preference optional */
  }
}

export default function MainLayout({
  route,
  children,
}: {
  route: RouteInfo;
  children: ReactNode;
}) {
  const { locale } = route;
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);
  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem("portfolio-theme", next ? "dark" : "light");
    } catch {
      /* optional */
    }
  }
  const isActive = (kind: Kind) =>
    route.kind === kind ||
    (kind === "projects" && route.kind === "project") ||
    (kind === "articles" && route.kind === "article");
  function navLinks() {
    return nav.map(item => (
      <a
        key={item.kind}
        href={href(locale, item.kind)}
        className={isActive(item.kind) ? "active" : ""}
        aria-current={isActive(item.kind) ? "page" : undefined}
        onClick={() => setMenu(false)}
      >
        {tr(locale, item.en, item.pt)}
      </a>
    ));
  }
  return (
    <>
      <a className="skip-link" href="#main">
        {tr(locale, "Skip to content", "Ir para o conteúdo")}
      </a>
      <header className="site-header">
        <div className="header-inner container">
          <a
            href={href(locale, "home")}
            className="wordmark"
            aria-label={identity.name + " — " + tr(locale, "Home", "Início")}
          >
            João <span>Cordeiro.</span>
          </a>
          <nav
            className="nav-desktop"
            aria-label={tr(locale, "Main navigation", "Navegação principal")}
          >
            {navLinks()}
          </nav>
          <div className="header-controls">
            <div
              className="locale-switch"
              aria-label={tr(locale, "Language", "Idioma")}
            >
              <Globe2 size={15} aria-hidden />
              <a
                href={alternateHref(route, "en")}
                lang="en"
                onClick={() => rememberLocale("en")}
                aria-current={locale === "en" ? "true" : undefined}
                title="English"
              >
                EN
              </a>
              <span>/</span>
              <a
                href={alternateHref(route, "pt")}
                lang="pt-BR"
                onClick={() => rememberLocale("pt")}
                aria-current={locale === "pt" ? "true" : undefined}
                title="Português"
              >
                PT
              </a>
            </div>
            <button
              className="icon-button"
              onClick={toggleTheme}
              aria-label={
                dark
                  ? tr(locale, "Use light theme", "Usar tema claro")
                  : tr(locale, "Use dark theme", "Usar tema escuro")
              }
              title={
                dark
                  ? tr(locale, "Light theme", "Tema claro")
                  : tr(locale, "Dark theme", "Tema escuro")
              }
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              id="menu-toggle"
              className="icon-button mobile-toggle"
              aria-expanded={menu}
              aria-controls="mobile-nav"
              aria-label={
                menu
                  ? tr(locale, "Close menu", "Fechar menu")
                  : tr(locale, "Open menu", "Abrir menu")
              }
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {menu && (
          <nav
            id="mobile-nav"
            className="nav-mobile container"
            aria-label={tr(locale, "Mobile navigation", "Navegação móvel")}
          >
            {navLinks()}
          </nav>
        )}
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="container footer-main">
          <div>
            <a className="wordmark footer-brand" href={href(locale, "home")}>
              João <span>Cordeiro.</span>
            </a>
            <p>
              {tr(
                locale,
                "Technology, software and innovation.",
                "Tecnologia, software e inovação."
              )}
            </p>
            <p className="footer-location">
              Sinop, Mato Grosso · {tr(locale, "Brazil", "Brasil")}
            </p>
          </div>
          <div className="footer-links">
            <a href={identity.github} target="_blank" rel="noopener noreferrer">
              <Github size={17} />
              GitHub
              <ArrowUpRight size={14} />
            </a>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={17} />
              LinkedIn
              <ArrowUpRight size={14} />
            </a>
            <a href={"mailto:" + identity.email}>
              <Mail size={17} />
              Email
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© João A. Cordeiro</span>
        </div>
      </footer>
    </>
  );
}
