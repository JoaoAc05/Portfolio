import { ArrowUpRight, GraduationCap, BookOpen, Award } from "lucide-react";
import {
  getComplementary,
  getEducation,
  tr,
  type Locale,
} from "../data/localized";
import { Action, PageIntro, SectionHead } from "../components/Shared";
import { href } from "../navigation";

export default function Formacao({ locale }: { locale: Locale }) {
  const education = getEducation(locale),
    complementary = getComplementary(locale);
  return (
    <>
      <PageIntro
        label={tr(locale, "Education", "Formação")}
        title={tr(
          locale,
          "Continuous learning, applied to real challenges.",
          "Aprendizado contínuo, aplicado a desafios reais."
        )}
        summary={tr(
          locale,
          "Software engineering foundations, intellectual property and technology transfer, alongside experience sharing knowledge in higher education.",
          "Fundamentos de engenharia de software, propriedade intelectual e transferência de tecnologia, aliados à experiência de compartilhar conhecimento no ensino superior."
        )}
      />
      <section className="container section education-section">
        <SectionHead
          title={tr(locale, "Academic education", "Formação acadêmica")}
        />
        <div className="education-grid">
          {education.map(e => (
            <article className="education-card" key={e.id}>
              <GraduationCap size={35} strokeWidth={1.6} />
              <p className="simple-meta">
                {e.type} · {e.startDate} – {e.endDate}
              </p>
              <h2>{e.name}</h2>
              <p className="company">{e.institution}</p>
              <p>{e.description}</p>
              <div className="education-meta">
                <span>{e.focus}</span>
                <span>
                  {e.city}, {tr(locale, "Brazil", "Brasil")}
                </span>
              </div>
            </article>
          ))}
        </div>
        <p className="muted small">
          {tr(
            locale,
            "* Expected completion date for the ongoing programme.",
            "* Previsão de conclusão do programa em andamento."
          )}
        </p>
      </section>
      <section className="container section">
        <SectionHead
          title={tr(
            locale,
            "Complementary education",
            "Formações complementares"
          )}
        />
        <div className="credential-grid">
          {complementary.map(c => (
            <article key={c.id}>
              <Award size={25} />
              <div>
                <h3>{c.name}</h3>
                <p>
                  {c.institution} · {c.completionDate}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="education-band">
        <div className="container education-band-inner">
          <div>
            <BookOpen size={32} strokeWidth={1.5} />
            <h2>
              {tr(
                locale,
                "Teaching and knowledge sharing",
                "Docência e compartilhamento de conhecimento"
              )}
            </h2>
            <p>
              {tr(
                locale,
                "Education extends beyond formal programmes: I teach foundational computing topics and develop resources for academic activities.",
                "A educação vai além da formação formal: ministro conteúdos fundamentais de computação e desenvolvo recursos para atividades acadêmicas."
              )}
            </p>
            <Action to={href(locale, "experience")} secondary>
              {tr(
                locale,
                "Professional experience",
                "Experiência profissional"
              )}
            </Action>
          </div>
          <div className="education-teasers">
            <article>
              <h3>
                {tr(
                  locale,
                  "Academic and technical writing",
                  "Produção acadêmica e técnica"
                )}
              </h3>
              <p>
                {tr(
                  locale,
                  "Read my discussions on technology and innovation. Scientific articles will retain their original language, with an English abstract when available.",
                  "Leia minhas discussões sobre tecnologia e inovação. Os artigos científicos serão mantidos no idioma original, com resumo em inglês quando disponível."
                )}
              </p>
              <a className="text-link" href={href(locale, "articles")}>
                {tr(locale, "Explore articles", "Explore os artigos")}
                <ArrowUpRight size={17} />
              </a>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
