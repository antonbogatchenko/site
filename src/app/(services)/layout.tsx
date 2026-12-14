import type { Metadata } from "next";
import { ServicesRoot } from "../_services/ServicesRoot";

// Finnish restaurant services pages: /ravintolapalvelut/ and /tietosuoja/.
// Noindex until launch week (7–13 Jan 2027).
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function ServicesFiLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <ServicesRoot lang="fi">{children}</ServicesRoot>;
}
