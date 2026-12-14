import type { Metadata } from "next";
import "./services.css";

// Root layout for the restaurant services pages (/ravintolapalvelut/, /tietosuoja/).
// Separate from the photography site: no portfolio footer, no photography
// styles or web fonts. Finnish comes first on these pages; English sections
// set lang="en" themselves.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function ServicesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fi">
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
