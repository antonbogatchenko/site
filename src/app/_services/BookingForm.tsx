import styles from "./services.module.css";

// Google Form for booking the free admin walkthrough. Used in both language sections.
const FORM_ID =
  "1FAIpQLScqjPvCY4qIUlCZ-FCW4Pa2Og-Z2hE0hgbqOUgaKcvENAI2JA";
const EMBED_URL = `https://docs.google.com/forms/d/e/${FORM_ID}/viewform?embedded=true`;
const FORM_URL = `https://docs.google.com/forms/d/e/${FORM_ID}/viewform`;

const text = {
  fi: {
    title: "Varauslomake: maksuton hallintotöiden läpikäynti",
    fallback: "Eikö lomake näy?",
    link: "Avaa lomake uudessa välilehdessä",
  },
  en: {
    title: "Booking form: free admin walkthrough",
    fallback: "Can't see the form?",
    link: "Open the form in a new tab",
  },
};

export function BookingForm({ lang }: { lang: "fi" | "en" }) {
  const t = text[lang];
  return (
    <div className={styles.formSlot}>
      {/* ===== GOOGLE FORM EMBED (same form in both languages) ===== */}
      <p className={styles.formFallback}>
        {t.fallback}{" "}
        <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
          {t.link}
        </a>
      </p>
      <iframe
        className={styles.formFrame}
        src={EMBED_URL}
        title={t.title}
        loading="lazy"
      />
      {/* Always-visible fallback above covers blocked or failed embeds:
          an iframe can't report that it was blocked, and content placed
          inside <iframe> is parsed as plain text, so it can't hold a link. */}
      {/* ===== END GOOGLE FORM EMBED ===== */}
    </div>
  );
}
