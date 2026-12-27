import { BriefcaseBusiness, GraduationCap, ArrowUpRight } from "lucide-react";
import {
  getExperience,
  getPhilosophy,
  getTechnologies,
  technologyCategory,
  tr,
  type Locale,
} from "../data/localized";
import { Action, PageIntro, SectionHead } from "../components/Shared";
import { href } from "../navigation";

export default function Profissional({ locale }: { locale: Locale }) {
  const experience = getExperience(locale),
    philosophy = getPhilosophy(locale),
    tech = getTechnologies();
  return (
    <>
      <PageIntro
        label={tr(locale, "Experience", "Experiência")}
        title={tr(
          locale,
          "A journey through people, processes and technology.",
          "Uma trajetória entre pessoas, processos e tecnologia."
        )}
        summary={tr(
          locale,
          "From operational experience to technical support, software development and teaching. Each stage helps me understand problems from more than one perspective.",
          "Da experiência operacional ao suporte técnico, desenvolvimento de software e docência. Cada etapa contribui para compreender problemas por diferentes perspectivas."
        )}
      />
      <section className="container section experience-section">
        <div className="experience-aside">
          <h2>
            {tr(locale, "Professional experience", "Experiência profissional")}
          </h2>
          <p>{philosophy.focus}</p>
          <Action to={href(locale, "education")} secondary>
            {tr(locale, "Academic background", "Formação acadêmica")}
          </Action>
        </div>
        <div className="experience-list">
          {experience.map(e => (
            <article key={e.id}>
              <span className="timeline-icon">
                {e.id === "prof-002" ? (
                  <GraduationCap size={21} />
                ) : (
                  <BriefcaseBusiness size={21} />
                )}
              </span>
              <div>
                <p className="simple-meta">
                  {e.period.start} — {e.period.end}
                </p>
                <h3>{e.role}</h3>
                <p className="company">{e.company}</p>
                <p>{e.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section work-section">
        <div className="container">
          <SectionHead
            title={tr(locale, "How I work", "Como trabalho")}
            description={philosophy.philosophy}
          />
          <div className="strength-grid">
            {philosophy.strengths.map(x => (
              <div key={x}>
                <ArrowUpRight size={19} />
                {x}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionHead
          title={tr(locale, "Technical toolkit", "Tecnologias e ferramentas")}
          description={tr(
            locale,
            "Tools and technologies I work with or have explored through practice, study and projects.",
            "Ferramentas e tecnologias com as quais trabalho ou que explorei na prática, em estudos e projetos."
          )}
        />
        <div className="tech-grid">
          {["backend", "database", "api", "devops", "tools"].map(cat => (
            <article key={cat}>
              <h3>{technologyCategory(locale, cat)}</h3>
              <div className="tags">
                {tech
                  .filter(t => t.category === cat)
                  .map(t => (
                    <span key={t.id}>{t.name}</span>
                  ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
