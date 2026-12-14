import "./services.css";

// Root <html> for the restaurant services pages. Used by the Finnish
// (services) and English (services-en) layouts, so each page carries the
// right lang. Separate from the photography site: no portfolio footer,
// no photography styles or web fonts.
export function ServicesRoot({
  lang,
  children,
}: {
  lang: "fi" | "en";
  children: React.ReactNode;
}) {
  return (
    <html lang={lang}>
      <head>
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon/favicon-16x16.png"
        />
        <link rel="apple-touch-icon" href="/favicon/apple-touch-icon.png" />
        <link rel="icon" href="/favicon/favicon.ico" />
      </head>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
