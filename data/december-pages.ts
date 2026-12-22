import type { StandardColoringPage } from "./types";

const tips: Record<string, string> = {
  "anime-character-art": "Leave a narrow highlight in the hair and echo one outfit color in the accessories.",
  "fantasy-warriors": "Use a light edge and a darker center to give metal and leather different textures.",
  "architecture-landscapes": "Choose one direction for the sunlight and shade the opposite sides of each shape.",
  "chinese-folklore-characters": "Use a contrasting border along the fabric and follow the folds with your pencil.",
  "monster-creatures": "Alternate shades along the shell and leave a highlight on each claw.",
  "sci-fi-robots": "Try cool grays for the equipment and one bright accent for the small details.",
  "vehicles": "Use a contrasting shade for the moving parts so they stand out from the background.",
};

type Scene = [slug: string, category: string, title: string, alt: string, line: string, color: string];

export function decemberPages(day: number, scenes: Scene[]): StandardColoringPage[] {
  const path = `/coloring-pages/december-${day}/`;
  return scenes.map(([slug, categorySlug, title, alt, line, color]) => ({
    slug: `december-${day}-${slug}`,
    categorySlug,
    title: `${title} Coloring Page`,
    shortIntroduction: `${alt}. Use the color reference or invent your own palette.`,
    coloringTips: [tips[categorySlug] ?? "Choose a bold main color and a lighter shade for the small details.", "Start with the largest shapes, then use a sharp pencil for the fine lines."],
    lineArtImage: path + line,
    colorImage: path + color,
    imageAlt: alt,
    seo: {
      title: `${title} Coloring Page – Free Printable`,
      description: `${alt}. Print the free coloring sheet or download the line art with a color reference.`,
    },
    featured: false,
    status: "published",
  }));
}
