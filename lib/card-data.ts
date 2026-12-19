import type { StandardColoringPage } from "../data/types";

// Keep descriptions, tips and SEO fields out of the client-side catalog.
export function cardData({ slug, categorySlug, title, lineArtImage, colorImage, imageAlt }: StandardColoringPage) {
  return { slug, categorySlug, title, lineArtImage, colorImage, imageAlt };
}
