import type { StandardColoringPage } from "./types";

const scenes = [
  {
    number: 811, slug: "old-stone-street-corner", categorySlug: "architecture-landscapes",
    title: "Old Stone Street Corner",
    alt: "Stone houses with chimney pots and steep roofs at a quiet street corner",
    tip: "Try warm gray for the stone and rust red for the rooftops.",
  },
  {
    number: 812, slug: "two-people-on-park-benches", categorySlug: "anime-character-art",
    title: "Two People on Park Benches",
    alt: "Two people sitting back to back on neighboring wooden benches with a bag between them",
    tip: "Give each coat a different color and repeat one shade on the bag.",
  },
  {
    number: 813, slug: "glass-roof-atrium", categorySlug: "architecture-landscapes",
    title: "Glass Roof Atrium",
    alt: "Branching columns supporting a glass roof above an escalator",
    tip: "Alternate pale blue and white panes to suggest reflections.",
  },
  {
    number: 814, slug: "courtyard-with-a-dormer-window", categorySlug: "architecture-landscapes",
    title: "Courtyard with a Dormer Window",
    alt: "A sheltered courtyard with arched doors, a bench and a small dormer window",
    tip: "Shade the wall below the roof and leave the courtyard bright.",
  },
  {
    number: 815, slug: "sweeping-arch-building", categorySlug: "architecture-landscapes",
    title: "Sweeping Arch Building",
    alt: "A curved white building beneath a sweeping arch with trees in front",
    tip: "Follow the curve of the arch with a narrow band of shadow.",
  },
  {
    number: 816, slug: "garden-courtyard-path", categorySlug: "architecture-landscapes",
    title: "Garden Courtyard Path",
    alt: "A winding path past low stone walls and a garden pavilion",
    tip: "Vary the greens between the shrubs and the taller trees.",
  },
  {
    number: 817, slug: "curved-canal-walk", categorySlug: "architecture-landscapes",
    title: "Curved Canal Walk",
    alt: "A curving waterfront path with moored boats, old buildings and a distant tower",
    tip: "Repeat the colors of the boats in short strokes on the water.",
  },
  {
    number: 818, slug: "riverside-skyline-behind-a-tree", categorySlug: "architecture-landscapes",
    title: "Riverside Skyline Behind a Tree",
    alt: "A large tree beside a railing overlooking rooftops and a dome across the river",
    tip: "Keep the distant buildings lighter than the tree trunk.",
  },
  {
    number: 819, slug: "wooden-sailboat-at-the-quay", categorySlug: "vehicles",
    title: "Wooden Sailboat at the Quay",
    alt: "A moored wooden sailboat with a long boom, cabin windows and hanging fenders",
    tip: "Layer two shades of brown along the wooden hull.",
  },
  {
    number: 820, slug: "cabin-boat-close-up", categorySlug: "vehicles",
    title: "Cabin Boat Close-Up",
    alt: "A close view of a boat with round lights, cabin windows and coiled rope",
    tip: "Pick a bright trim color and leave a gleam on each window.",
  },
  {
    number: 821, slug: "city-street-with-rounded-buildings", categorySlug: "architecture-landscapes",
    title: "City Street with Rounded Buildings",
    alt: "Cars parked among tall buildings with rounded corners and an outdoor staircase",
    tip: "Color each building in a different shade and add bright accents to the cars.",
  },
  {
    number: 822, slug: "narrow-shopping-street", categorySlug: "architecture-landscapes",
    title: "Narrow Shopping Street",
    alt: "A narrow curving street lined with shop signs, lamps and bicycles",
    tip: "Choose a bold color for the hanging sign so it stands out.",
  },
  {
    number: 823, slug: "bare-tree-by-brick-buildings", categorySlug: "architecture-landscapes",
    title: "Bare Tree by Brick Buildings",
    alt: "A bare tree in front of tall brick buildings and a parked car",
    tip: "Trace the fine branches first and then fill in the brick walls.",
  },
];

export const december3Pages: StandardColoringPage[] = scenes.map(({ number, slug, categorySlug, title, alt, tip }) => ({
  slug: `december-3-${slug}`,
  categorySlug,
  title: `${title} Coloring Page`,
  shortIntroduction: `${alt}. Use the color reference or invent your own palette.`,
  coloringTips: [tip, "Start with the largest shapes, then use a sharp pencil for the fine lines."],
  lineArtImage: `/coloring-pages/december-3/${number}a.jfif`,
  colorImage: `/coloring-pages/december-3/${number}b.jfif`,
  imageAlt: alt,
  seo: {
    title: `${title} Coloring Page – Free Printable`,
    description: `${alt}. Print the free coloring sheet or download the line art with a color reference.`,
  },
  featured: false,
  status: "published",
}));
