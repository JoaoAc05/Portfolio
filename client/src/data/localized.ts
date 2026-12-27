import {
  articlesData,
  complementaryEducationData,
  educationData,
  professionalExperienceData,
  professionalPhilosophy,
  projectsData,
  technologiesData,
  type Article,
  type Project,
} from "./content";
import {
  articlesEnglish,
  educationEnglish,
  experienceEnglish,
  philosophyEnglish,
  projectsEnglish,
} from "./content.en";

export type Locale = "en" | "pt";
export const tr = (locale: Locale, en: string, pt: string) =>
  locale === "pt" ? pt : en;
export const identity = {
  name: "João A. Cordeiro",
  fullName: "João Alves Cordeiro",
  email: "joaoalvescordeiro2005@gmail.com",
  github: "https://github.com/JoaoAc05",
  linkedin: "https://www.linkedin.com/in/joao-a-cordeiro/",
  site: "https://joaoac.com.br",
};
export const categories = [
  "backend",
  "web",
  "education",
  "innovation",
] as const;
export const categoryName = (locale: Locale, category: Project["category"]) =>
  ({
    backend: tr(locale, "Backend & APIs", "Backend e APIs"),
    web: tr(
      locale,
      "Landing Pages & Digital Experiences",
      "Landing Pages e Experiências Digitais"
    ),
    education: tr(locale, "Education & EdTech", "Educação e EdTech"),
    innovation: tr(
      locale,
      "Innovation & Process Improvement",
      "Inovação e Melhoria de Processos"
    ),
  })[category];
export const statusName = (locale: Locale, status: Project["status"]) =>
  status === "completed"
    ? tr(locale, "Completed", "Concluído")
    : tr(locale, "In development", "Em desenvolvimento");

export const getProjects = (locale: Locale) =>
  projectsData.map(p =>
    locale === "en" ? { ...p, ...projectsEnglish[p.id] } : p
  );
export const getEducation = (locale: Locale) =>
  educationData.map(e =>
    locale === "en" ? { ...e, ...educationEnglish[e.id] } : e
  );
export const getExperience = (locale: Locale) =>
  professionalExperienceData.map(e =>
    locale === "en"
      ? { ...e, ...experienceEnglish[e.id] }
      : {
          ...e,
          period: {
            ...e.period,
            end: e.period.end === "Present" ? "Atual" : e.period.end,
          },
        }
  );
export const getComplementary = (locale: Locale) =>
  complementaryEducationData.map(e =>
    locale === "en" && e.id === "comp-001"
      ? { ...e, name: "HTML, CSS and JavaScript certification" }
      : e
  );
export const getPhilosophy = (locale: Locale) =>
  locale === "en" ? philosophyEnglish : professionalPhilosophy;
export const getTechnologies = () => technologiesData;
export function getArticles(locale: Locale): Article[] {
  return articlesData.map(article => {
    if (locale === "pt") return article;
    const translation = articlesEnglish[article.id];
    if (!translation)
      return article.type === "article" && article.englishAbstract
        ? { ...article, summary: article.englishAbstract }
        : article;
    // Scientific articles keep the exact original text and references; their title and abstract can be localized.
    if (article.type === "article") {
      const { title, summary, tags, category } = translation;
      return {
        ...article,
        title,
        summary: article.englishAbstract ?? summary,
        tags,
        category,
      };
    }
    return { ...article, ...translation };
  });
}
export const articleLanguage = (locale: Locale, article: Article): Locale =>
  article.type === "article"
    ? (article.originalLanguage ?? "pt")
    : locale === "en" && !!articlesEnglish[article.id]?.content
      ? "en"
      : (article.originalLanguage ?? "pt");

export const technologyCategory = (locale: Locale, category: string) =>
  ({
    backend: "Backend",
    database: tr(locale, "Databases", "Bancos de dados"),
    api: tr(locale, "APIs & protocols", "APIs e protocolos"),
    devops: "DevOps",
    tools: tr(locale, "Tools", "Ferramentas"),
  })[category] || category;
