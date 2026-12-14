import type { Metadata } from "next";
import { ServicesRoot } from "../_services/ServicesRoot";

// English restaurant services pages: /en/restaurant-services/ and /en/privacy/.
// Noindex until launch week (7–13 Jan 2027).
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function ServicesEnLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <ServicesRoot lang="en">{children}</ServicesRoot>;
}
