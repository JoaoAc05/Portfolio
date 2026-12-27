import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import { identity, tr, type Locale } from "../data/localized";
import { PageIntro } from "../components/Shared";

export default function Contato({ locale }: { locale: Locale }) {
  const [copied, setCopied] = useState(false);
  const [opened, setOpened] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim(),
      email = String(form.get("email") || "").trim(),
      message = String(form.get("message") || "").trim();
    if (!name || !email || !message) return;
    const subject =
      tr(locale, "Portfolio contact — ", "Contato pelo portfólio — ") + name;
    const body =
      tr(locale, "Name: ", "Nome: ") +
      name +
      "\nEmail: " +
      email +
      "\n\n" +
      message;
    window.location.href =
      "mailto:" +
      identity.email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    setOpened(true);
  };
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <>
      <PageIntro
        label={tr(locale, "Contact", "Contato")}
        title={tr(
          locale,
          "Let's build something meaningful.",
          "Vamos construir algo que faça sentido."
        )}
        summary={tr(
          locale,
          "For software development opportunities, innovation projects, collaborations and professional conversations, feel free to reach out.",
          "Para oportunidades de desenvolvimento, projetos de inovação, colaborações e conversas profissionais, fique à vontade para entrar em contato."
        )}
      />
      <section className="container section contact-grid">
        <div className="contact-info">
          <h2>{tr(locale, "Find me online", "Onde me encontrar")}</h2>
          <a
            className="social-card"
            href={identity.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={25} />
            <div>
              <strong>LinkedIn</strong>
              <span>
                {tr(locale, "Professional profile", "Perfil profissional")}
              </span>
            </div>
            <ArrowUpRight size={20} />
          </a>
          <a
            className="social-card"
            href={identity.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={25} />
            <div>
              <strong>GitHub</strong>
              <span>
                {tr(locale, "Repositories and code", "Repositórios e código")}
              </span>
            </div>
            <ArrowUpRight size={20} />
          </a>
          <div className="email-card">
            <a className="social-card" href={"mailto:" + identity.email}>
              <Mail size={25} />
              <div>
                <strong>Email</strong>
                <span>{identity.email}</span>
              </div>
              <ArrowUpRight size={20} />
            </a>
            <button className="text-link" onClick={copyEmail}>
              {copied ? <Check size={17} /> : <Copy size={17} />}{" "}
              {copied
                ? tr(locale, "Copied", "Copiado")
                : tr(locale, "Copy email", "Copiar e-mail")}
            </button>
            {copyError && (
              <p role="status">
                {tr(
                  locale,
                  "Copy the address above manually.",
                  "Copie o endereço acima manualmente."
                )}
              </p>
            )}
          </div>
        </div>
        <form className="contact-form" onSubmit={send}>
          <h2>{tr(locale, "Write a message", "Escreva uma mensagem")}</h2>
          <p>
            {tr(
              locale,
              "This form prepares an email in your email application. No information is sent or stored by this website.",
              "Este formulário prepara um e-mail no seu aplicativo de e-mail. Nenhuma informação é enviada ou armazenada por este site."
            )}
          </p>
          <label htmlFor="contact-name">{tr(locale, "Name", "Nome")}</label>
          <input
            id="contact-name"
            name="name"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
          />
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
          />
          <label htmlFor="contact-message">
            {tr(locale, "Message", "Mensagem")}
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            maxLength={3000}
            rows={6}
          />
          <button type="submit" className="button button-primary">
            {tr(locale, "Open email draft", "Abrir rascunho de e-mail")}
            <ArrowUpRight size={18} />
          </button>
          {opened && (
            <p className="form-status" role="status">
              {tr(
                locale,
                "Your email app should open with the draft. Review it and send it there; the message has not been sent yet.",
                "Seu aplicativo de e-mail deve abrir com o rascunho. Revise e envie por lá; a mensagem ainda não foi enviada."
              )}
            </p>
          )}
        </form>
      </section>
    </>
  );
}
