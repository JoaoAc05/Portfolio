import {
  ArrowUpRight,
  Code2,
  Workflow,
  Lightbulb,
  GraduationCap,
  MapPin,
} from "lucide-react";
import {
  getArticles,
  getEducation,
  getProjects,
  tr,
  type Locale,
} from "../data/localized";
import { asset, href } from "../navigation";
import {
  Action,
  ArticleCard,
  ProjectCard,
  SectionHead,
} from "../components/Shared";

export default function Home({ locale }: { locale: Locale }) {
  const projects = getProjects(locale);
  const web = projects.filter(p => p.category === "web" && p.isFeatured);
  const technical = ["proj-001", "proj-003", "proj-004"].flatMap(id =>
    projects.filter(p => p.id === id)
  );
  // const featured = projects.filter(project => project.isFeatured);
  const education = getEducation(locale);
  const articles = getArticles(locale);
  const areas = [
    {
      icon: Code2,
      title: tr(locale, "Software development", "Desenvolvimento de software"),
      copy: tr(
        locale,
        "Backend, APIs, databases and software that fits real business needs.",
        "Backend, APIs, bancos de dados e sistemas alinhados às necessidades reais dos negócios."
      ),
    },
    {
      icon: Workflow,
      title: tr(locale, "Process improvement", "Melhoria de processos"),
      copy: tr(
        locale,
        "Understand workflows, remove friction and organize information more effectively.",
        "Compreender fluxos, reduzir dificuldades e organizar informações de forma mais eficiente."
      ),
    },
    {
      icon: Lightbulb,
      title: tr(locale, "Innovation", "Inovação"),
      copy: tr(
        locale,
        "Create new solutions and improve existing products through practical, informed decisions.",
        "Criar novas soluções e aperfeiçoar produtos existentes com decisões fundamentadas e práticas."
      ),
    },
  ];
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <p className="eyebrow hero-intro">
            <span className="accent-dot" />
            João A. Cordeiro
          </p>
          <h1>
            {tr(locale, "Technology that", "Tecnologia que")}{" "}
            <em>{tr(locale, "makes work better.", "melhora o trabalho.")}</em>
          </h1>
          <p className="hero-description">
            {tr(
              locale,
              "I connect software development, process improvement and innovation to turn real challenges into practical digital solutions.",
              "Conecto desenvolvimento de software, melhoria de processos e inovação para transformar desafios reais em soluções digitais práticas."
            )}
          </p>
          <div className="hero-actions">
            <Action to={href(locale, "projects")}>
              {tr(locale, "Explore my work", "Explore meus projetos")}
            </Action>
            <Action to={href(locale, "experience")} secondary>
              {tr(locale, "My journey", "Minha trajetória")}
            </Action>
          </div>
          <div className="hero-location">
            <MapPin size={16} />
            {tr(locale, "Based in Sinop, Brazil", "Sinop, Mato Grosso, Brasil")}
            <span className="small-divider" />{" "}
            {tr(
              locale,
              "Backend-focused developer",
              "Desenvolvedor com foco em backend"
            )}
          </div>
        </div>
        <div className="hero-portrait">
          <img
            src={asset("images/profile.webp")}
            alt="João Alves Cordeiro"
            width="1000"
            height="1000"
            fetchPriority="high"
          />
          <div className="portrait-caption">
            <span>
              {tr(
                locale,
                "Software development",
                "Desenvolvimento de software"
              )}
            </span>
            <span>
              {tr(locale, "Teaching · Innovation", "Docência · Inovação")}
            </span>
          </div>
        </div>
      </section>
      <section
        className="areas-section container"
        aria-label={tr(locale, "Areas of expertise", "Áreas de atuação")}
      >
        {areas.map(area => (
          <div className="area" key={area.title}>
            <area.icon className="area-icon" size={27} strokeWidth={1.5} />
            <div>
              <h2>{area.title}</h2>
              <p>{area.copy}</p>
            </div>
          </div>
        ))}
      </section>
      <section className="section work-section" id="selected-work">
        <div className="container">
          <SectionHead
            eyebrow={tr(locale, "Portfolio", "Portfólio")}
            title={tr(locale, "Selected work", "Projetos selecionados")}
            description={tr(
              locale,
              "Different challenges, one approach: understand the problem and build a solution that creates value.",
              "Desafios diferentes, uma mesma abordagem: compreender o problema e construir uma solução que gere valor."
            )}
          >
            <Action to={href(locale, "projects")} secondary>
              {tr(locale, "All projects", "Todos os projetos")}
            </Action>
          </SectionHead>
          <div className="work-subhead">
            <h3>
              {tr(locale, "Digital experiences", "Experiências digitais")}
            </h3>
            <span>
              {tr(
                locale,
                "Websites · Interactive 3D · Digital presence",
                "Sites · 3D interativo · Presença digital"
              )}
            </span>
            
          </div>
          <div className="project-grid">
            {web.map(p => (
              <ProjectCard key={p.id} project={p} locale={locale} />
            ))}
          </div>
          <div className="work-subhead second">
            <h3>{tr(locale, "Software & education", "Software e educação")}</h3>
            <span>
              {tr(
                locale,
                "Backend · Automation · Teaching tools",
                "Backend · Automação · Ferramentas educacionais"
              )}
            </span>
          </div>
          <div className="project-grid">
            {technical.map(p => (
              <ProjectCard key={p.id} project={p} locale={locale} />
            ))}
          </div>
        </div>
      </section>
      <section className="section container journey-section">
        <div className="journey-intro">
          <p className="eyebrow">
            {tr(locale, "My journey", "Minha trajetória")}
          </p>
          <h2>
            {tr(
              locale,
              "From understanding processes to building solutions.",
              "De compreender processos a construir soluções."
            )}
          </h2>
          <p>
            {tr(
              locale,
              "Working close to users and business operations shaped how I approach software. Today, development, teaching and research bring different perspectives to the same goal.",
              "A proximidade com usuários e rotinas empresariais formou minha maneira de pensar software. Hoje, desenvolvimento, docência e pesquisa trazem perspectivas diferentes para o mesmo objetivo."
            )}
          </p>
          <Action to={href(locale, "experience")} secondary>
            {tr(locale, "Professional experience", "Experiência profissional")}
          </Action>
        </div>
        <ol className="journey-list">
          <li>
            <span>2020–2023</span>
            <div>
              <h3>
                {tr(locale, "Business operations", "Operações empresariais")}
              </h3>
              <p>
                {tr(
                  locale,
                  "A practical understanding of administrative routines, inventory and organization.",
                  "Compreensão prática de rotinas administrativas, estoque e organização."
                )}
              </p>
            </div>
          </li>
          <li>
            <span>2023–2026</span>
            <div>
              <h3>
                {tr(
                  locale,
                  "Systems & technical support",
                  "Sistemas e suporte técnico"
                )}
              </h3>
              <p>
                {tr(
                  locale,
                  "Working directly with users, business rules, training and support processes.",
                  "Atuação direta com usuários, regras de negócio, treinamentos e processos de suporte."
                )}
              </p>
            </div>
          </li>
          <li>
            <span>2026 – {tr(locale, "Present", "Atual")}</span>
            <div>
              <h3>
                {tr(
                  locale,
                  "Software, teaching & innovation",
                  "Software, docência e inovação"
                )}
              </h3>
              <p>
                {tr(
                  locale,
                  "Developing ERP solutions, teaching higher education and studying innovation at graduate level.",
                  "Desenvolvimento de sistemas ERP, docência no ensino superior e estudos de pós-graduação em inovação."
                )}
              </p>
            </div>
          </li>
        </ol>
      </section>
      <section className="education-band">
        <div className="container education-band-inner">
          <div>
            <GraduationCap size={30} strokeWidth={1.5} />
            <h2>
              {tr(
                locale,
                "Learning, teaching & research",
                "Aprendizado, docência e pesquisa"
              )}
            </h2>
            <p>
              {tr(
                locale,
                "Connecting technical foundations and innovation with applied problem-solving.",
                "Conectando fundamentos técnicos e inovação à resolução de problemas reais."
              )}
            </p>
            <Action to={href(locale, "education")} secondary>
              {tr(locale, "Explore education", "Conheça minha formação")}
            </Action>
          </div>
          <div className="education-teasers">
            {education.map(e => (
              <article key={e.id}>
                <div className="simple-meta">
                  {e.type} · {e.startDate} – {e.endDate}
                </div>
                <h3>{e.name}</h3>
                <p>{e.institution}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionHead
          title={tr(locale, "Articles & insights", "Artigos e reflexões")}
          description={tr(
            locale,
            "Thoughts on software engineering, innovation and the value of improving what already exists.",
            "Reflexões sobre engenharia de software, inovação e o valor de melhorar o que já existe."
          )}
        >
          <Action to={href(locale, "articles")} secondary>
            {tr(locale, "All articles", "Todos os artigos")}
          </Action>
        </SectionHead>
        <div className="article-grid">
          {[...articles]
            .reverse()
            .slice(0, 2)
            .map(a => (
              <ArticleCard key={a.id} article={a} locale={locale} />
            ))}
        </div>
      </section>
      <section className="contact-band">
        <div className="container contact-band-inner">
          <div>
            <p className="eyebrow">
              {tr(locale, "Let's connect", "Vamos conversar")}
            </p>
            <h2>
              {tr(
                locale,
                "Have a challenge worth solving?",
                "Tem um desafio que vale a pena resolver?"
              )}
            </h2>
            <p>
              {tr(
                locale,
                "I'm open to professional opportunities, collaborations and meaningful conversations about technology.",
                "Estou aberto a oportunidades profissionais, colaborações e conversas relevantes sobre tecnologia."
              )}
            </p>
          </div>
          <a className="button button-light" href={href(locale, "contact")}>
            {tr(locale, "Get in touch", "Entre em contato")}
            <ArrowUpRight size={20} />
          </a>
        </div>
      </section>
    </>
  );
}
