import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Workflow,
  GraduationCap,
  Database,
  QrCode,
  Mail,
  MessageSquare,
  FileText,
  Globe2,
} from "lucide-react";
import type { ReactNode } from "react";
import type { Article, Project } from "../data/content";
import { categoryName, statusName, tr, type Locale } from "../data/localized";
import { asset, href } from "../navigation";

export function Action({
  children,
  to,
  external = false,
  secondary = false,
  className = "",
}: {
  children: ReactNode;
  to: string;
  external?: boolean;
  secondary?: boolean;
  className?: string;
}) {
  return (
    <a
      className={
        "button " +
        (secondary ? "button-secondary " : "button-primary ") +
        className
      }
      href={to}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external ? (
        <ArrowUpRight size={17} aria-hidden />
      ) : (
        <ArrowRight size={17} aria-hidden />
      )}
    </a>
  );
}
export function SectionHead({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {children && <div className="section-actions">{children}</div>}
    </div>
  );
}
export function PageIntro({
  label,
  title,
  summary,
}: {
  label?: string;
  title: string;
  summary: string;
}) {
  return (
    <header className="page-intro container">
      {label && <p className="eyebrow">{label}</p>}
      <h1>{title}</h1>
      <p>{summary}</p>
    </header>
  );
}
const flowMap: Record<
  string,
  { icons: (typeof Code2)[]; labels: string[]; pt: string[]; tone: string }
> = {
  "proj-001": {
    icons: [QrCode, Code2, Database],
    labels: ["QR scan", "REST API", "PostgreSQL"],
    pt: ["Leitura QR", "API REST", "PostgreSQL"],
    tone: "blue",
  },
  "proj-002": {
    icons: [Globe2, Workflow, Mail],
    labels: ["Rate APIs", "Daily check", "Email alert"],
    pt: ["APIs de câmbio", "Consulta diária", "Alerta por e-mail"],
    tone: "green",
  },
  "proj-003": {
    icons: [MessageSquare, Workflow, Code2],
    labels: ["Discord", "n8n", "AI response"],
    pt: ["Discord", "n8n", "Resposta IA"],
    tone: "violet",
  },
  "proj-004": {
    icons: [GraduationCap, Code2, Database],
    labels: ["Teams", "Activity", "IndexedDB"],
    pt: ["Equipes", "Atividade", "IndexedDB"],
    tone: "amber",
  },
  minhadoc: {
    icons: [BookOpen, FileText, GraduationCap],
    labels: ["Guidance", "Documentation", "Students"],
    pt: ["Orientações", "Documentação", "Alunos"],
    tone: "violet",
  },
};
export function ProjectVisual({
  project,
  locale,
  large = false,
}: {
  project: Project;
  locale: Locale;
  large?: boolean;
}) {
  if (project.previewImage)
    return (
      <div
        className={"project-visual screenshot " + (large ? "large-visual" : "")}
      >
        <img
          src={asset(project.previewImage)}
          alt={tr(
            locale,
            "Screenshot of " + project.title + " website",
            "Captura do site " + project.title
          )}
          loading={large ? "eager" : "lazy"}
          decoding="async"
          width="1200"
          height="730"
        />
      </div>
    );
  const flow = flowMap[project.id] || {
    icons: [Code2, Workflow, Database],
    labels: ["Input", "Process", "Output"],
    pt: ["Entrada", "Processo", "Saída"],
    tone: "blue",
  };
  return (
    <div
      className={
        "project-visual diagram " + flow.tone + (large ? " large-visual" : "")
      }
      role="img"
      aria-label={(locale === "pt" ? flow.pt : flow.labels).join(" → ")}
    >
      <div className="diagram-inner">
        {flow.icons.map((Icon, i) => (
          <div className="flow-step" key={i}>
            <div className="flow-icon">
              <Icon size={25} strokeWidth={1.6} />
            </div>
            <span>{(locale === "pt" ? flow.pt : flow.labels)[i]}</span>
            {i < 2 && <ArrowRight className="flow-arrow" size={17} />}
          </div>
        ))}
      </div>
    </div>
  );
}
export function ProjectCard({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  return (
    <article className="project-card" data-project-id={project.id}>
      <a
        className="project-card-image"
        href={href(locale, "project", project.id)}
        aria-label={
          tr(locale, "View project: ", "Ver projeto: ") + project.title
        }
      >
        <ProjectVisual project={project} locale={locale} />
      </a>
      <div className="project-card-body">
        <div className="card-meta">
          <span>{categoryName(locale, project.category)}</span>
          <span className={"status " + project.status}>
            <i />
            {statusName(locale, project.status)}
          </span>
        </div>
        <a
          className="card-title-link"
          href={href(locale, "project", project.id)}
        >
          <h3>{project.title}</h3>
          <ArrowUpRight size={23} strokeWidth={1.6} />
        </a>
        <p>{project.shortDescription}</p>
        <div className="tags">
          {project.technologies.slice(0, 4).map(t => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="card-links">
          <a href={href(locale, "project", project.id)}>
            {tr(locale, "Case study", "Estudo de caso")}
            <ArrowRight size={15} />
          </a>
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              {tr(
                locale,
                project.category === "web" ? "Live website" : "Demo",
                project.category === "web" ? "Acessar site" : "Demo"
              )}
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
export function ArticleCard({
  article,
  locale,
}: {
  article: Article;
  locale: Locale;
}) {
  return (
    <article className="article-card">
      <div className="article-card-meta">
        <span>{article.category}</span>
        <span>{article.readingTime}</span>
      </div>
      <a href={href(locale, "article", article.id)}>
        <h3>{article.title}</h3>
        <ArrowDownRight size={24} strokeWidth={1.5} />
      </a>
      <p>{article.summary}</p>
      <a className="text-link" href={href(locale, "article", article.id)}>
        {tr(locale, "Read article", "Ler conteúdo")}
        <ArrowRight size={16} />
      </a>
    </article>
  );
}
