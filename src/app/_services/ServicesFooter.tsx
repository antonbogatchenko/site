import styles from "./services.module.css";

const EMAIL = "anton@antonbogatchenko.com";
const LINKEDIN = "https://www.linkedin.com/in/antonbogatchenko/";

export function ServicesFooter({ lang }: { lang: "fi" | "en" }) {
  const privacy =
    lang === "fi"
      ? { href: "/tietosuoja/", label: "Tietosuojaseloste" }
      : { href: "/en/privacy/", label: "Privacy notice" };

  return (
    <footer className={styles.footer}>
      Anton Bogatchenko · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> ·{" "}
      <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
        LinkedIn
      </a>{" "}
      · <a href={privacy.href}>{privacy.label}</a>
    </footer>
  );
}
