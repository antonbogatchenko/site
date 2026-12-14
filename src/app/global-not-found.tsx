import type { Metadata } from "next";
import PhotoLayout from "./(photo)/layout";
import NotFound from "./(photo)/not-found";

// Site-wide 404 (out/404.html, which GitHub Pages serves for unknown URLs).
// Needed because the app has two root layouts: (photo) and (services).
// Renders the photography site's existing 404 inside its existing layout.
export const metadata: Metadata = {
  title: "Anton Bogatchenko – Portfolio",
  description: "About, Works, and Contacts",
};

export default function GlobalNotFound() {
  return (
    <PhotoLayout>
      <NotFound />
    </PhotoLayout>
  );
}
