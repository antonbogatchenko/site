import styles from "./services.module.css";

// FI | EN switch. Plain links, so it works without JavaScript; the page swap
// fades through the view transition in services.css.
export function LangToggle({
  current,
  fiHref,
  enHref,
}: {
  current: "fi" | "en";
  fiHref: string;
  enHref: string;
}) {
  const items = [
    { lang: "fi", label: "FI", name: "Suomeksi", href: fiHref },
    { lang: "en", label: "EN", name: "In English", href: enHref },
  ] as const;

  return (
    <nav aria-label={current === "fi" ? "Kieli" : "Language"}>
      <ul className={styles.langToggle}>
        {items.map((item) => (
          <li key={item.lang}>
            {item.lang === current ? (
              <span aria-current="page" title={item.name}>
                {item.label}
              </span>
            ) : (
              <a
                href={item.href}
                hrefLang={item.lang}
                lang={item.lang}
                aria-label={item.name}
              >
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
