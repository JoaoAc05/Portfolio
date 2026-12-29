import { useState } from "react";
import {
  categories,
  categoryName,
  getProjects,
  tr,
  type Locale,
} from "../data/localized";
import { PageIntro, ProjectCard } from "../components/Shared";
import DigitalProjectsCarousel from "../components/DigitalProjectsCarousel";
import type { ProjectCategory, Project } from "../data/content";

export default function Projetos({ locale }: { locale: Locale }) {
  const projects = getProjects(locale);
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const [status, setStatus] = useState<Project["status"] | "all">("all");
  const available = categories.filter(cat =>
    projects.some(p => p.category === cat)
  );
  const visible = projects.filter(
    p =>
      (category === "all" || p.category === category) &&
      (status === "all" || p.status === status)
  );
  return (
    <>
      <PageIntro
        label={tr(locale, "Selected portfolio", "Portfólio")}
        title={tr(
          locale,
          "Work that solves real problems.",
          "Projetos que resolvem problemas reais."
        )}
        summary={tr(
          locale,
          "Explore software, digital experiences and educational tools. Each case study explains the problem, implementation and what I learned.",
          "Explore sistemas, experiências digitais e ferramentas educacionais. Cada estudo de caso apresenta o problema, a implementação e os aprendizados."
        )}
      />
      <div className="container project-page">
        <div className="filter-bar">
          <div
            className="filter-list"
            role="group"
            aria-label={tr(locale, "Project category", "Categoria do projeto")}
          >
            <button
              className={category === "all" ? "selected" : ""}
              aria-pressed={category === "all"}
              onClick={() => setCategory("all")}
            >
              {tr(locale, "All work", "Todos")}
            </button>
            {available.map(c => (
              <button
                key={c}
                className={category === c ? "selected" : ""}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {categoryName(locale, c)}
              </button>
            ))}
          </div>
          <label className="status-filter">
            {tr(locale, "Status", "Status")}{" "}
            <select
              value={status}
              onChange={e => setStatus(e.target.value as typeof status)}
            >
              <option value="all">{tr(locale, "All", "Todos")}</option>
              <option value="completed">
                {tr(locale, "Completed", "Concluídos")}
              </option>
              <option value="in-development">
                {tr(locale, "In development", "Em desenvolvimento")}
              </option>
            </select>
          </label>
        </div>
        <div className="filter-count" aria-live="polite">
          {visible.length}{" "}
          {tr(
            locale,
            visible.length === 1 ? "project" : "projects",
            visible.length === 1 ? "projeto" : "projetos"
          )}
        </div>
        {!visible.length && (
          <div className="empty-state">
            {tr(
              locale,
              "No projects match these filters.",
              "Nenhum projeto corresponde aos filtros."
            )}
            <button
              className="text-link"
              onClick={() => {
                setStatus("all");
                setCategory("all");
              }}
            >
              {tr(locale, "Reset filters", "Limpar filtros")}
            </button>
          </div>
        )}
        {available.map(cat => {
          const items = visible.filter(p => p.category === cat);
          return (
            items.length > 0 && (
              <section className="project-category" key={cat}>
                <div className="work-subhead">
                  <h2>{categoryName(locale, cat)}</h2>
                </div>
                {cat === "web" ? (
                  <DigitalProjectsCarousel
                    key={items.map(project => project.id).join("|")}
                    projects={items}
                    locale={locale}
                  />
                ) : (
                  <div className="project-grid">
                    {items.map(p => (
                      <ProjectCard key={p.id} project={p} locale={locale} />
                    ))}
                  </div>
                )}
              </section>
            )
          );
        })}
      </div>
    </>
  );
}
