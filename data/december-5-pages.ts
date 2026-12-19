import type { StandardColoringPage } from "./types";

const scenes = [
  {
    number: 854, slug: "villa-and-garden-lake", categorySlug: "architecture-landscapes",
    title: "Villa and Garden Lake",
    alt: "A lakeside villa seen from above with winding paths and clusters of trees",
    tip: "Reflect the roof colors in the lake.",
  },
  {
    number: 855, slug: "courtyard-pool-and-garden-steps", categorySlug: "architecture-landscapes",
    title: "Courtyard Pool and Garden Steps",
    alt: "A narrow pool beside garden steps leading to modern houses",
    tip: "Shade the water more deeply beside the walls.",
  },
  {
    number: 856, slug: "twin-towers-and-a-dome", categorySlug: "architecture-landscapes",
    title: "Twin Towers and a Dome",
    alt: "Two curved towers behind a domed building and a sweeping ramp",
    tip: "Alternate shades of blue across the tall windows.",
  },
  {
    number: 857, slug: "garden-border-with-lanterns", categorySlug: "architecture-landscapes",
    title: "Garden Border with Lanterns",
    alt: "Small lanterns lining a curved path beside dense tropical foliage",
    tip: "Pick a warm yellow for the lanterns among the leaves.",
  },
  {
    number: 858, slug: "tree-walk-beside-a-pergola", categorySlug: "architecture-landscapes",
    title: "Tree Walk beside a Pergola",
    alt: "A straight walkway with evenly spaced trees and an open pergola",
    tip: "Draw bands of shade across the paving.",
  },
  {
    number: 859, slug: "terraced-garden-entrance", categorySlug: "architecture-landscapes",
    title: "Terraced Garden Entrance",
    alt: "A stepped path between raised beds leading to a glass entrance",
    tip: "Give each terrace a different shade of green.",
  },
  {
    number: 860, slug: "plaza-with-a-rounded-pavilion", categorySlug: "architecture-landscapes",
    title: "Plaza with a Rounded Pavilion",
    alt: "A tiled plaza lined with trees facing a rounded pavilion",
    tip: "Repeat two colors along the diagonal tiles.",
  },
  {
    number: 861, slug: "stepped-decks-by-a-pond", categorySlug: "architecture-landscapes",
    title: "Stepped Decks by a Pond",
    alt: "Low decks and crossing paths beside a pond with lily pads",
    tip: "Contrast warm wood with cool water.",
  },
  {
    number: 862, slug: "bedroom-with-a-round-rug", categorySlug: "architecture-landscapes",
    title: "Bedroom with a Round Rug",
    alt: "A chandelier above a bed with a round rug and tall potted plants",
    tip: "Match the rug to the curtain ties.",
  },
  {
    number: 863, slug: "living-room-with-twin-ottomans", categorySlug: "architecture-landscapes",
    title: "Living Room with Twin Ottomans",
    alt: "Two square ottomans beside a long sofa facing a wall screen",
    tip: "Repeat one cushion color on the ottomans.",
  },
  {
    number: 864, slug: "lounge-with-a-framed-painting", categorySlug: "architecture-landscapes",
    title: "Lounge with a Framed Painting",
    alt: "A large framed painting over a sofa facing a low table and a cabinet",
    tip: "Choose the painting colors first and reuse them on the rug.",
  },
  {
    number: 865, slug: "two-story-living-room", categorySlug: "architecture-landscapes",
    title: "Two-Story Living Room",
    alt: "A tall living room with a fireplace and an upper gallery overlooking the sofas",
    tip: "Use pale shades on the high walls.",
  },
  {
    number: 866, slug: "chandelier-lounge-with-arched-panels", categorySlug: "architecture-landscapes",
    title: "Chandelier Lounge with Arched Panels",
    alt: "Rows of chairs and potted plants beneath chandeliers beside patterned arches",
    tip: "Color the arches with a repeating pattern.",
  },
  {
    number: 867, slug: "long-sitting-room-with-leafy-plants", categorySlug: "architecture-landscapes",
    title: "Long Sitting Room with Leafy Plants",
    alt: "A tall plant beside a long sitting room with sofas and framed art",
    tip: "Try several greens along the long leaves.",
  },
  {
    number: 868, slug: "tree-lined-sidewalk-and-globe-lamp", categorySlug: "architecture-landscapes",
    title: "Tree-Lined Sidewalk and Globe Lamp",
    alt: "A globe lamp between a planted path and a curving roadside sidewalk",
    tip: "Use soft gray for the paving beneath the trees.",
  },
  {
    number: 869, slug: "corner-lounge-with-patterned-arches", categorySlug: "architecture-landscapes",
    title: "Corner Lounge with Patterned Arches",
    alt: "A corner sofa and two stools beneath decorative arches beside window blinds",
    tip: "Outline the arch patterns with a fine pencil.",
  },
  {
    number: 870, slug: "dining-hall-with-a-geometric-ceiling", categorySlug: "architecture-landscapes",
    title: "Dining Hall with a Geometric Ceiling",
    alt: "Rows of dining tables beneath a large geometric ceiling with hanging lights",
    tip: "Alternate warm and cool ceiling panels.",
  },
  {
    number: 871, slug: "four-poster-bed-and-bedside-lamps", categorySlug: "architecture-landscapes",
    title: "Four-Poster Bed and Bedside Lamps",
    alt: "A curtained four-poster bed flanked by small tables and lamps",
    tip: "Leave the curtain edges light and darken the folds.",
  },
  {
    number: 872, slug: "modern-lounge-with-a-slatted-wall", categorySlug: "architecture-landscapes",
    title: "Modern Lounge with a Slatted Wall",
    alt: "A sofa facing a television on a slatted wall beneath a recessed ceiling",
    tip: "Vary the browns on the wood slats.",
  },
  {
    number: 873, slug: "bedroom-with-draped-ceiling", categorySlug: "architecture-landscapes",
    title: "Bedroom with Draped Ceiling",
    alt: "Fabric sweeping across the ceiling above a bed beside a wide garden window",
    tip: "Follow the long curves of the fabric with soft strokes.",
  },
  {
    number: 874, slug: "garden-view-reading-room", categorySlug: "architecture-landscapes",
    title: "Garden View Reading Room",
    alt: "A reading room with tall shelves and curtains framing a garden view",
    tip: "Group the book spines into small clusters of color.",
  },
  {
    number: 875, slug: "bamboo-garden-and-waterfall", categorySlug: "architecture-landscapes",
    title: "Bamboo Garden and Waterfall",
    alt: "Bamboo rising beside a rocky waterfall below a house with arched windows",
    tip: "Leave white streaks in the falling water.",
  },
];

export const december5Pages: StandardColoringPage[] = scenes.map(({ number, slug, categorySlug, title, alt, tip }) => ({
  slug: `december-5-${slug}`,
  categorySlug,
  title: `${title} Coloring Page`,
  shortIntroduction: `${alt}. Use the color reference or invent your own palette.`,
  coloringTips: [tip, "Start with the largest shapes, then use a sharp pencil for the fine lines."],
  lineArtImage: `/coloring-pages/december-5/${number}a.png`,
  colorImage: `/coloring-pages/december-5/${number}b.png`,
  imageAlt: alt,
  seo: {
    title: `${title} Coloring Page – Free Printable`,
    description: `${alt}. Print the free coloring sheet or download the line art with a color reference.`,
  },
  featured: false,
  status: "published",
}));
