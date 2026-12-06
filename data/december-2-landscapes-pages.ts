import type { StandardColoringPage } from "./types";

type Category = "anime-character-art" | "architecture-landscapes" | "flowers-plants";
type Seed = { number: number; slug: string; title: string; categorySlug: Category };

const extension = (number: number) => number === 798 || number === 803 ? "jpg" : "jfif";
const image = (number: number, kind: "line" | "color") =>
  `/coloring-pages/december-2/${number}${kind === "line" ? "a" : "b"}.${extension(number)}`;

const seeds: Seed[] = [
  { number: 766, slug: "purple-haired-anime-girl", title: "Purple-Haired Anime Girl", categorySlug: "anime-character-art" },
  { number: 767, slug: "ornate-decorative-screen", title: "Ornate Decorative Screen", categorySlug: "architecture-landscapes" },
  { number: 768, slug: "leafy-forest-tree", title: "Leafy Forest Tree", categorySlug: "flowers-plants" },
  { number: 769, slug: "small-leafy-tree", title: "Small Leafy Tree", categorySlug: "flowers-plants" },
  { number: 770, slug: "tall-pine-trees", title: "Tall Pine Trees", categorySlug: "flowers-plants" },
  { number: 771, slug: "colorful-garden-trees", title: "Colorful Garden Trees", categorySlug: "flowers-plants" },
  { number: 772, slug: "riverside-garden-landscape", title: "Riverside Garden Landscape", categorySlug: "architecture-landscapes" },
  { number: 773, slug: "circular-garden-fountain", title: "Circular Garden Fountain", categorySlug: "architecture-landscapes" },
  { number: 774, slug: "colorful-flowering-tree", title: "Colorful Flowering Tree", categorySlug: "flowers-plants" },
  { number: 775, slug: "bright-foliage-tree", title: "Bright Foliage Tree", categorySlug: "flowers-plants" },
  { number: 776, slug: "riverside-trees", title: "Riverside Trees", categorySlug: "flowers-plants" },
  { number: 777, slug: "tall-garden-shrub", title: "Tall Garden Shrub", categorySlug: "flowers-plants" },
  { number: 778, slug: "sunflower-garden", title: "Sunflower Garden", categorySlug: "flowers-plants" },
  { number: 779, slug: "tropical-flowering-tree", title: "Tropical Flowering Tree", categorySlug: "flowers-plants" },
  { number: 780, slug: "colorful-tropical-shrub", title: "Colorful Tropical Shrub", categorySlug: "flowers-plants" },
  { number: 781, slug: "layered-garden-shrub", title: "Layered Garden Shrub", categorySlug: "flowers-plants" },
  { number: 782, slug: "tropical-leaf-cluster", title: "Tropical Leaf Cluster", categorySlug: "flowers-plants" },
  { number: 783, slug: "dense-leafy-shrub", title: "Dense Leafy Shrub", categorySlug: "flowers-plants" },
  { number: 784, slug: "bamboo-grove", title: "Bamboo Grove", categorySlug: "flowers-plants" },
  { number: 785, slug: "leafy-garden-tree", title: "Leafy Garden Tree", categorySlug: "flowers-plants" },
  { number: 786, slug: "palm-tree", title: "Palm Tree", categorySlug: "flowers-plants" },
  { number: 787, slug: "flowering-palm-tree", title: "Flowering Palm Tree", categorySlug: "flowers-plants" },
  { number: 788, slug: "broad-leaf-tree", title: "Broad Leaf Tree", categorySlug: "flowers-plants" },
  { number: 789, slug: "terrace-garden", title: "Terrace Garden", categorySlug: "architecture-landscapes" },
  { number: 790, slug: "hillside-town-scene", title: "Hillside Town Scene", categorySlug: "architecture-landscapes" },
  { number: 791, slug: "city-highway-interchange", title: "City Highway Interchange", categorySlug: "architecture-landscapes" },
  { number: 792, slug: "waterfront-city-block", title: "Waterfront City Block", categorySlug: "architecture-landscapes" },
  { number: 793, slug: "coastal-city-skyline", title: "Coastal City Skyline", categorySlug: "architecture-landscapes" },
  { number: 794, slug: "isometric-city-district", title: "Isometric City District", categorySlug: "architecture-landscapes" },
  { number: 795, slug: "waterfront-city-park", title: "Waterfront City Park", categorySlug: "architecture-landscapes" },
  { number: 796, slug: "modern-plaza", title: "Modern Plaza", categorySlug: "architecture-landscapes" },
  { number: 797, slug: "city-neighborhood-scene", title: "City Neighborhood Scene", categorySlug: "architecture-landscapes" },
  { number: 798, slug: "residential-site-plan", title: "Residential Site Plan", categorySlug: "architecture-landscapes" },
  { number: 799, slug: "circular-garden-plan", title: "Circular Garden Plan", categorySlug: "architecture-landscapes" },
  { number: 800, slug: "formal-garden-plan", title: "Formal Garden Plan", categorySlug: "architecture-landscapes" },
  { number: 801, slug: "modern-living-room", title: "Modern Living Room", categorySlug: "architecture-landscapes" },
  { number: 802, slug: "sunlit-living-room", title: "Sunlit Living Room", categorySlug: "architecture-landscapes" },
  { number: 803, slug: "modern-building-facade", title: "Modern Building Facade", categorySlug: "architecture-landscapes" },
  { number: 804, slug: "school-uniform-friends", title: "School Uniform Friends", categorySlug: "anime-character-art" },
  { number: 805, slug: "open-air-atrium", title: "Open-Air Atrium", categorySlug: "architecture-landscapes" },
  { number: 806, slug: "traditional-dress-anime-girl", title: "Traditional Dress Anime Girl", categorySlug: "anime-character-art" },
  { number: 807, slug: "long-haired-fantasy-girl", title: "Long-Haired Fantasy Girl", categorySlug: "anime-character-art" },
  { number: 808, slug: "young-martial-arts-character", title: "Young Martial Arts Character", categorySlug: "anime-character-art" },
  { number: 809, slug: "seated-traditional-dress-girl", title: "Seated Traditional Dress Girl", categorySlug: "anime-character-art" },
  { number: 810, slug: "traditional-gown-character", title: "Traditional Gown Character", categorySlug: "anime-character-art" },
];

const tips = [
  "Use the color reference as inspiration, then choose a palette that suits the subject.",
  "Add a slightly darker shade near outlines and small details for depth.",
  "Leave a few highlights light to keep the finished picture crisp and clear.",
];

export const december2LandscapesPages: StandardColoringPage[] = seeds.map((seed, index) => ({
  slug: `december-2-${seed.slug}`,
  categorySlug: seed.categorySlug,
  title: `${seed.title} Coloring Page`,
  shortIntroduction: `Color this ${seed.title.toLowerCase()} illustration with printable line art and a matching color reference.`,
  coloringTips: tips,
  lineArtImage: image(seed.number, "line"),
  colorImage: image(seed.number, "color"),
  imageAlt: `${seed.title} printable coloring page with line art and color reference`,
  seo: {
    title: `${seed.title} Coloring Page – Free Printable`,
    description: `Download a free printable ${seed.title.toLowerCase()} coloring page with clean line art and a matching color reference.`,
  },
  featured: index < 8,
  status: "published",
}));
