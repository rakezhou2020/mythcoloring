import type { StandardColoringPage } from "./types";

const scenes = [
  {
    number: 898, slug: "young-scholar-in-a-square-cap", categorySlug: "chinese-folklore-characters",
    title: "Young Scholar in a Square Cap",
    alt: "A young scholar in a square cap and a long robe with wide sleeves",
    tip: "Try a dark cap and repeat the sash color along the cuffs.",
  },
  {
    number: 899, slug: "child-in-a-patterned-court-robe", categorySlug: "chinese-folklore-characters",
    title: "Child in a Patterned Court Robe",
    alt: "A child in a round court hat and a long robe covered in curling patterns",
    tip: "Trace the curls in gold before filling the fabric around them.",
  },
  {
    number: 900, slug: "girl-twirling-in-hanfu", categorySlug: "chinese-folklore-characters",
    title: "Girl Twirling in Hanfu",
    alt: "A girl with ribboned hair buns spreading her sleeves as her skirt swings out",
    tip: "Blend peach into pink toward the hem of the skirt.",
  },
  {
    number: 901, slug: "child-carrying-a-tiger-doll", categorySlug: "chinese-folklore-characters",
    title: "Child Carrying a Tiger Doll",
    alt: "A running child with hair bows hugging a striped tiger doll",
    tip: "Alternate orange and dark brown along the tiger stripes.",
  },
  {
    number: 902, slug: "little-lion-dance-performer", categorySlug: "chinese-folklore-characters",
    title: "Little Lion Dance Performer",
    alt: "A child wearing a decorated lion dance headdress and holding a small lion figure",
    tip: "Match the colors around the eyes of both lions.",
  },
  {
    number: 903, slug: "kneeling-child-with-a-topknot", categorySlug: "chinese-folklore-characters",
    title: "Kneeling Child with a Topknot",
    alt: "A child with a high topknot kneeling in a robe with long sash ends",
    tip: "Use a bold color for the sash and a softer shade for the sleeves.",
  },
  {
    number: 904, slug: "cloud-fairy-with-flowing-sleeves", categorySlug: "chinese-folklore-characters",
    title: "Cloud Fairy with Flowing Sleeves",
    alt: "A fairy in flowing robes floating among curling clouds and tiny ornaments",
    tip: "Leave a white rim around each cloud and shade the centers pale blue.",
  },
  {
    number: 905, slug: "seated-girl-with-flower-clusters", categorySlug: "chinese-folklore-characters",
    title: "Seated Girl with Flower Clusters",
    alt: "A seated girl with blossoms in her hair and small flowers on her wide sleeves",
    tip: "Repeat the petal colors from the hair ornaments on the sleeves.",
  },
  {
    number: 906, slug: "young-traveler-in-a-headscarf", categorySlug: "chinese-folklore-characters",
    title: "Young Traveler in a Headscarf",
    alt: "A young traveler in a tied headscarf with hands tucked into wide sleeves",
    tip: "Use the same cool shade for the scarf and the inner robe.",
  },
  {
    number: 907, slug: "girl-in-a-floral-wrap-jacket", categorySlug: "chinese-folklore-characters",
    title: "Girl in a Floral Wrap Jacket",
    alt: "A girl wearing a flowered wrap jacket over a long pleated skirt",
    tip: "Shade every other pleat gently to give the skirt depth.",
  },
  {
    number: 908, slug: "girl-with-hairpins-and-a-tied-sash", categorySlug: "chinese-folklore-characters",
    title: "Girl with Hairpins and a Tied Sash",
    alt: "A girl with straight bangs and hairpins holding her sleeves together below a bow",
    tip: "Pick a bright sash color and repeat it on the tiny hairpins.",
  },
  {
    number: 909, slug: "girl-in-a-trailing-court-dress", categorySlug: "chinese-folklore-characters",
    title: "Girl in a Trailing Court Dress",
    alt: "A girl with ornate hair buns and dangling earrings wearing a gown with a long train",
    tip: "Follow the folds of the train with long curved strokes.",
  },
  {
    number: 910, slug: "crawling-baby-in-a-panda-hat", categorySlug: "anime-character-art",
    title: "Crawling Baby in a Panda Hat",
    alt: "A crawling baby with a pacifier and a panda hat with round ears",
    tip: "Use charcoal for the ears and a cheerful yellow for the pacifier.",
  },
  {
    number: 911, slug: "young-scholar-with-a-folded-fan", categorySlug: "chinese-folklore-characters",
    title: "Young Scholar with a Folded Fan",
    alt: "A young scholar holding a folded fan against a long sleeveless outer robe",
    tip: "Give the fan a warm wood tone against a cool blue robe.",
  },
  {
    number: 912, slug: "seated-child-in-a-tall-court-hat", categorySlug: "chinese-folklore-characters",
    title: "Seated Child in a Tall Court Hat",
    alt: "A child sitting cross-legged in a tall court hat and layered robes",
    tip: "Repeat the trim of the hat along the collar.",
  },
  {
    number: 913, slug: "dancer-with-fluttering-ribbons", categorySlug: "chinese-folklore-characters",
    title: "Dancer with Fluttering Ribbons",
    alt: "A dancer with curled hair ornaments and ribbons streaming over a flared skirt",
    tip: "Choose a different color for each ribbon and follow it to the tip.",
  },
  {
    number: 914, slug: "young-official-with-folded-hands", categorySlug: "chinese-folklore-characters",
    title: "Young Official with Folded Hands",
    alt: "A young official in a dark square hat with eyes closed and hands inside broad sleeves",
    tip: "Use a bright edge along the collar to frame the face.",
  },
  {
    number: 915, slug: "twin-ponytails-and-a-ruffled-skirt", categorySlug: "anime-character-art",
    title: "Twin Ponytails and a Ruffled Skirt",
    alt: "A girl with bows on her twin ponytails wearing a tiered ruffled skirt",
    tip: "Match the hair bows to the lower band of the skirt.",
  },
  {
    number: 916, slug: "girl-with-a-floral-hairpin", categorySlug: "chinese-folklore-characters",
    title: "Girl with a Floral Hairpin",
    alt: "A girl looking back over her shoulder in an embroidered robe with a flower in her hair",
    tip: "Use a fine pencil for the embroidery and leave the petals light.",
  },
  {
    number: 917, slug: "reader-in-flowing-robes", categorySlug: "anime-character-art",
    title: "Reader in Flowing Robes",
    alt: "A seated reader with glasses and long straight hair resting an open book on her lap",
    tip: "Leave the pages cream and shade the robe from pale blue to deep blue.",
  },
];

export const december5Part1Pages: StandardColoringPage[] = scenes.map(({ number, slug, categorySlug, title, alt, tip }) => ({
  slug: `december-5-1-${slug}`,
  categorySlug,
  title: `${title} Coloring Page`,
  shortIntroduction: `${alt}. Use the color reference or invent your own palette.`,
  coloringTips: [tip, "Start with the largest shapes, then use a sharp pencil for the fine lines."],
  lineArtImage: `/coloring-pages/december-5-1/${number}a.png`,
  colorImage: `/coloring-pages/december-5-1/${number}b.png`,
  imageAlt: alt,
  seo: {
    title: `${title} Coloring Page – Free Printable`,
    description: `${alt}. Print the free coloring sheet or download the line art with a color reference.`,
  },
  featured: false,
  status: "published",
}));
