import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, Github, Play, X } from "lucide-react";
import { categoryName, statusName, tr, type Locale } from "../data/localized";
import type { Project } from "../data/content";
import { Action, ProjectVisual } from "../components/Shared";
import PageSpeedMetrics from "../components/PageSpeedMetrics";
import { href } from "../navigation";

export default function ProjetoDetalhes({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const [showPreview, setShowPreview] = useState(false);
  const isWeb = project.category === "web";
  return (
    <div className="container detail-page">
      <a className="back-link" href={href(locale, "projects")}>
        <ArrowLeft size={18} />
        {tr(locale, "All projects", "Todos os projetos")}
      </a>
      <header className="detail-header">
        <div>
          <div className="card-meta">
            <span>{categoryName(locale, project.category)}</span>
            <span className={"status " + project.status}>
              <i />
              {statusName(locale, project.status)}
            </span>
          </div>
          <h1>{project.title}</h1>
          <p className="detail-lead">{project.description}</p>
          <div className="detail-actions">
            {project.demoUrl && (
              <Action to={project.demoUrl} external>
                {isWeb
                  ? tr(locale, "Visit live website", "Acessar site publicado")
                  : tr(locale, "Open demo", "Acessar demonstração")}
              </Action>
            )}
            {project.repositoryUrl && (
              <a
                className="button button-secondary"
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={18} />
                {tr(locale, "Source code", "Código-fonte")}
                <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </div>
        <aside className="detail-stack">
          <h2>{tr(locale, "Technologies", "Tecnologias")}</h2>
          <div className="tags">
            {project.technologies.map(t => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </aside>
      </header>
      <section
        aria-label={tr(locale, "Project preview", "Prévia do projeto")}
        className="detail-preview"
      >
        <ProjectVisual project={project} locale={locale} large />
        {isWeb && (
          <p className="image-caption">
            {tr(
              locale,
              "Screenshot of the published website, December 2026.",
              "Captura do site publicado, dezembro de 2026."
            )}
          </p>
        )}
      </section>
      {project.interactive && project.demoUrl && (
        <section className="live-preview">
          <div className="live-preview-head">
            <div>
              <h2>
                {tr(
                  locale,
                  "Explore the live experience",
                  "Explore a experiência ao vivo"
                )}
              </h2>
              <p>
                {tr(
                  locale,
                  "Load the original website on demand to explore its interactions, 3D and product features. Content is in Portuguese.",
                  "Carregue o site original sob demanda para explorar as interações, os elementos 3D e funcionalidades. O conteúdo está em português."
                )}
              </p>
            </div>
            <button
              className="button button-primary"
              onClick={() => setShowPreview(s => !s)}
              aria-expanded={showPreview}
              aria-controls={showPreview ? "live-site" : undefined}
            >
              {showPreview ? <X size={17} /> : <Play size={17} />}{" "}
              {showPreview
                ? tr(locale, "Close preview", "Fechar prévia")
                : tr(locale, "Launch live preview", "Abrir prévia interativa")}
            </button>
          </div>
          {showPreview && (
            <div id="live-site" className="iframe-container">
              <iframe
                src={project.demoUrl}
                title={
                  tr(locale, "Live website: ", "Site ao vivo: ") + project.title
                }
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <p className="image-caption">
                {tr(
                  locale,
                  "If the embedded website is unavailable or an interaction is limited, ",
                  "Se o site incorporado não estiver disponível ou alguma interação estiver limitada, "
                )}
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tr(
                    locale,
                    "open the original in a new tab.",
                    "abra o original em uma nova aba."
                  )}
                </a>
              </p>
            </div>
          )}
        </section>
      )}
      <section className="case-context">
        <div>
          <p className="eyebrow">{tr(locale, "The challenge", "O desafio")}</p>
          <h2>{tr(locale, "Problem to solve", "Problema identificado")}</h2>
          <p>{project.problemSolved}</p>
        </div>
        <div>
          <p className="eyebrow">{tr(locale, "The approach", "A abordagem")}</p>
          <h2>{tr(locale, "Solution", "Solução implementada")}</h2>
          <p>{project.solution}</p>
        </div>
      </section>
      {project.pageSpeed && (
        <PageSpeedMetrics report={project.pageSpeed} locale={locale} />
      )}
      <section className="case-context">
        <div>
          <h2>{tr(locale, "Technical challenges", "Desafios técnicos")}</h2>
          <ul className="check-list">
            {project.technicalChallenges.map(x => (
              <li key={x}>
                <span className="list-dot" />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{tr(locale, "What I learned", "Aprendizados")}</h2>
          <ul className="check-list">
            {project.learnings.map(x => (
              <li key={x}>
                <Check size={18} />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="detail-next">
        <Action to={href(locale, "projects")} secondary>
          {tr(locale, "Explore other projects", "Explorar outros projetos")}
        </Action>
        <Action to={href(locale, "contact")}>
          {tr(locale, "Let's talk", "Vamos conversar")}
        </Action>
      </div>
    </div>
  );
}
