import { vpsPages } from "./vps-pages";
import type {
  ContentTheme,
  StandardColoringCategory,
  StandardColoringPage,
} from "./types";
import { septemberAnimalPages } from "./september-animal-pages";
import { septemberObjectPages } from "./september-objects-pages";
import { septemberAnimePages } from "./september-anime-pages";
import { septemberArchitecturePages } from "./september-architecture-pages";
import { sciFiActionPages } from "./sci-fi-action-pages";
import { octoberCreaturePages } from "./october-creature-pages";
import { chineseFolklorePages } from "./chinese-folklore-pages";
import { octoberAnimeCharacterPages } from "./october-anime-character-pages";
import { octoberAnimalsDinosaursPages } from "./october-animals-dinosaurs-pages";
import { octoberAnimeHalloweenPages } from "./october-anime-halloween-pages";
import { octoberHalloweenCharacterPages } from "./october-halloween-characters-pages";
import { octoberHalloweenMiniPages } from "./october-halloween-mini-pages";
import { october29Pages } from "./october-29-pages";
import { november1ThanksgivingPages } from "./november-1-thanksgiving-pages";
import { november2ChristmasPages } from "./november-2-christmas-pages";
import { november3ChristmasPages } from "./november-3-christmas-pages";
import { november22ObjectsVehiclesPages } from "./november-22-objects-vehicles-pages";
import { december1AnimePages } from "./december-1-anime-pages";
import { december2LandscapesPages } from "./december-2-landscapes-pages";
import { december3Pages } from "./december-3-pages";
import { december4Pages } from "./december-4-pages";
import { december5Part1Pages } from "./december-5-1-pages";
import { december5Pages } from "./december-5-pages";
import { december7Pages } from "./december-7-pages";
import { december8Pages } from "./december-8-pages";
import { december9Pages } from "./december-9-pages";
import { december10Pages } from "./december-10-pages";
import { december12Pages } from "./december-12-pages";
import { december13Pages } from "./december-13-pages";
import { december14Pages } from "./december-14-pages";
import { december15Pages } from "./december-15-pages";
import { december16Pages } from "./december-16-pages";
import { december18Pages } from "./december-18-pages";
import { december19Pages } from "./december-19-pages";
import { december20Pages } from "./december-20-pages";
import { december22Pages } from "./december-22-pages";
import { december23Pages } from "./december-23-pages";
import { december24Pages } from "./december-24-pages";
import { december25Pages } from "./december-25-pages";
import { december26Pages } from "./december-26-pages";

// This catalog is intentionally independent from data/coloring-pages.ts.
// Add ordinary printable content here; mythology creatures remain in their
// existing Creature + ColoringPage data pipeline.
export const standardColoringCategories: StandardColoringCategory[] = [
  {
    slug: "flowers-plants",
    name: "Flowers & Plants",
    description: "Printable flowers, leaves, houseplants, and garden-inspired coloring pages.",
    status: "published",
  },
  { slug: "animals", name: "Animals", description: "Sweet, everyday animal coloring pages for quiet creative time.", status: "published" },
  { slug: "dinosaurs", name: "Dinosaurs", description: "Friendly dinosaur coloring pages, from playful cartoons to detailed prehistoric favorites.", status: "published" },
  { slug: "halloween", name: "Halloween", description: "Friendly ghosts, bats, vampires, and other spooky-season coloring pages.", status: "published" },
  { slug: "bags-travel", name: "Bags & Travel", description: "Handbags, satchels, suitcases, and other everyday travel accessories to color.", status: "published" },
  { slug: "road-safety", name: "Road Safety", description: "Traffic signs, signals, and road-safety objects to color and explore.", status: "published" },
  { slug: "anime-character-art", name: "Anime & Character Art", description: "Anime-style characters, costumes, and expressive portraits ready to color.", status: "published" },
  { slug: "architecture-landscapes", name: "Architecture & Landscapes", description: "Homes, gardens, city scenes, and beautiful natural places to color.", status: "published" },
  { slug: "sci-fi-robots", name: "Sci-Fi & Robots", description: "Robots, cyborgs, mechs, and imaginative space-age machines to color.", status: "published" },
  { slug: "action-adventure", name: "Action & Adventure", description: "Bold explorers, armored heroes, and action-packed scenes to color.", status: "published" },
  { slug: "fantasy-warriors", name: "Fantasy Warriors", description: "Armored knights, enchanted fighters, and heroic fantasy scenes to color.", status: "published" },
  { slug: "fantasy-creatures", name: "Fantasy Creatures", description: "Whimsical goblins, magical beasts, riders, and imaginative beings to color.", status: "published" },
  { slug: "monster-creatures", name: "Monster Creatures", description: "Detailed alien, insectoid, and otherworldly creature coloring pages.", status: "published" },
  { slug: "chinese-folklore-characters", name: "Chinese Folklore Characters", description: "Traditional-inspired scholars, travelers, musicians, warriors, and folk characters to color.", status: "published" },
  { slug: "buildings", name: "Buildings", description: "Homes, landmarks, and architectural coloring pages.", status: "draft" },
  { slug: "food", name: "Food", description: "Delicious, playful food coloring pages.", status: "published" },
  { slug: "mushrooms", name: "Mushrooms", description: "Whimsical mushroom coloring pages inspired by the woodland floor.", status: "published" },
  { slug: "toys-games", name: "Toys & Games", description: "Playful toys, games, and familiar objects to color.", status: "published" },
  { slug: "thanksgiving", name: "Thanksgiving", description: "Turkeys, harvest scenes, thankful moments, and autumn holiday coloring pages.", status: "published" },
  { slug: "christmas", name: "Christmas", description: "Santa, stockings, snow globes, reindeer, and cozy Christmas coloring pages.", status: "published" },
  { slug: "vehicles", name: "Vehicles", description: "Things that move, ready to color.", status: "published" },
  { slug: "nature", name: "Nature", description: "Landscapes and the natural world to color.", status: "draft" },
  { slug: "fantasy", name: "Fantasy", description: "Imaginative worlds beyond the creature stories.", status: "draft" },
];

const imageOrigin = "https://images.mythcoloring.com";

export const standardColoringPages: StandardColoringPage[] = [
  ...vpsPages,
  {
    slug: "capybara-hot-spring",
    categorySlug: "animals",
    title: "Capybara in a Hot Spring Coloring Page",
    shortIntroduction: "Two mandarins bob in the water. Can you spot the third? This sleepy capybara has found a way to keep one dry while it rests its paws on a smooth stone.",
    coloringTips: [
      "Start with light caramel fur, then press a little harder under the chin and around the paws.",
      "Give all three mandarins orange skins and small green leaves. Leave a dot of white on each fruit for shine.",
      "Follow the ripples with short turquoise strokes. Leave a narrow white ring around each floating mandarin.",
    ],
    lineArtImage: "/coloring-pages/animals/capybara-hot-spring/line-art.png",
    colorImage: "/coloring-pages/animals/capybara-hot-spring/color.png",
    imageAlt: "A capybara balancing a mandarin on its head in a hot spring beneath bamboo leaves",
    seo: { title: "Capybara in a Hot Spring Coloring Page – Free Printable", description: "Print a free capybara coloring page with three mandarins, bamboo and gentle ripples. Try the color guide or choose your own colors." },
    relatedSlugs: ["round-hen", "cheeky-duck", "happy-snail"],
    featured: true,
    status: "published",
  },
  ...october29Pages,
  ...november1ThanksgivingPages,
  ...november2ChristmasPages,
  ...november3ChristmasPages,
  ...november22ObjectsVehiclesPages,
  ...december1AnimePages,
  ...december2LandscapesPages,
  ...december3Pages,
  ...december4Pages,
  ...december5Part1Pages,
  ...december5Pages,
  ...december7Pages,
  ...december8Pages,
  ...december9Pages,
  ...december10Pages,
  ...december12Pages,
  ...december13Pages,
  ...december14Pages,
  ...december15Pages,
  ...december16Pages,
  ...december18Pages,
  ...december19Pages,
  ...december20Pages,
  ...december22Pages,
  ...december23Pages,
  ...december24Pages,
  ...december25Pages,
  ...december26Pages,
  ...octoberHalloweenMiniPages,
  ...octoberHalloweenCharacterPages,
  ...octoberAnimeHalloweenPages,
  ...octoberAnimalsDinosaursPages,
  ...octoberAnimeCharacterPages,
  ...chineseFolklorePages,
  ...octoberCreaturePages,
  {
    slug: "orchid",
    categorySlug: "flowers-plants",
    title: "Orchid Coloring Page",
    shortIntroduction:
      "Bring this graceful orchid spray to life with your favorite colors. The open blooms, buds, and long leaves offer an easygoing balance of broad areas and small details.",
    coloringTips: [
      "Try soft pinks, purples, or coral tones for the petals, then add a slightly deeper shade near each flower center.",
      "Use two greens on the leaves and stems to give the plant a little depth.",
      "Leave small areas of the petals white for a light, luminous finish.",
    ],
    lineArtImage: `${imageOrigin}/plants/orchid/line-art.png`,
    colorImage: `${imageOrigin}/plants/orchid/color.png`,
    imageAlt: "Orchid flowers and leaves printable coloring page",
    seo: {
      title: "Orchid Coloring Page – Free Printable",
      description: "Download a free printable orchid coloring page with clean line art, a color reference, and easy coloring ideas.",
    },
    relatedSlugs: ["calla-lily", "lily-of-the-valley"],
    featured: true,
    status: "published",
  },
  {
    slug: "calla-lily",
    categorySlug: "flowers-plants",
    title: "Calla Lily Coloring Page",
    shortIntroduction:
      "This calla lily coloring page features a tall group of elegant blooms and leafy stems. Its clear shapes make a calm, satisfying page for colored pencils, crayons, or markers.",
    coloringTips: [
      "Start with creamy white petals and add a pale yellow or soft green shadow near the base of each bloom.",
      "Color the spadix in warm gold or yellow for a small pop of contrast.",
      "Layer dark and light greens across the leaves to make the flowers stand out.",
    ],
    lineArtImage: `${imageOrigin}/plants/calla-lily/line-art.png`,
    colorImage: `${imageOrigin}/plants/calla-lily/color.png`,
    imageAlt: "Calla lily flowers and green leaves printable coloring page",
    seo: {
      title: "Calla Lily Coloring Page – Free Printable",
      description: "Download a free printable calla lily coloring page with crisp line art, a color reference, and simple coloring tips.",
    },
    relatedSlugs: ["orchid", "lily-of-the-valley"],
    featured: true,
    status: "published",
  },
  {
    slug: "lily-of-the-valley",
    categorySlug: "flowers-plants",
    title: "Lily of the Valley Coloring Page",
    shortIntroduction:
      "Color a gentle cluster of lily of the valley bells, curved stems, and fresh leaves. This printable is a lovely choice for a quiet spring-inspired coloring break.",
    coloringTips: [
      "Keep the bell-shaped flowers creamy white, then softly shade their bases with pale green or gray.",
      "Use a few shades of green from light to deep for the leaves and stems.",
      "A faint blue or warm gray background can make the white flowers feel brighter.",
    ],
    lineArtImage: `${imageOrigin}/plants/lily-of-the-valley/line-art.png`,
    colorImage: `${imageOrigin}/plants/lily-of-the-valley/color.png`,
    imageAlt: "Lily of the valley flowers and leaves printable coloring page",
    seo: {
      title: "Lily of the Valley Coloring Page – Free Printable",
      description: "Download a free printable lily of the valley coloring page with line art, a color reference, and relaxed coloring tips.",
    },
    relatedSlugs: ["orchid", "calla-lily"],
    featured: true,
    status: "published",
  },
  {
    slug: "peony",
    categorySlug: "flowers-plants",
    title: "Peony Coloring Page",
    shortIntroduction:
      "Color a full peony branch with ruffled petals, a large open bloom, and leafy stems. The layered petals make this printable especially satisfying for gentle shading.",
    coloringTips: [
      "Build the petals from pale pink outward, then add a deeper rose shade between the layers for depth.",
      "Use warm yellow or gold for the flower center to create a soft focal point.",
      "Mix a medium and dark green on the leaves so the blooms stay bright and prominent.",
    ],
    lineArtImage: `${imageOrigin}/plants/peony/line-art.png`,
    colorImage: `${imageOrigin}/plants/peony/color.png`,
    imageAlt: "Peony flowers and leafy stems printable coloring page",
    seo: {
      title: "Peony Coloring Page – Free Printable",
      description: "Download a free printable peony coloring page with layered flower line art, a color reference, and simple coloring tips.",
    },
    relatedSlugs: ["cosmos", "sunflower", "cherry-blossoms"],
    featured: false,
    status: "published",
  },
  {
    slug: "cosmos",
    categorySlug: "flowers-plants",
    title: "Cosmos Coloring Page",
    shortIntroduction:
      "This cosmos coloring page brings together cheerful open flowers, rounded centers, and fresh green leaves. Its wide petals are a relaxed place to experiment with pink, coral, or lavender.",
    coloringTips: [
      "Start with a light pink or coral base and softly deepen the color where each petal meets the center.",
      "Try golden yellow with tiny brown dots for the flower centers.",
      "Keep a few petal edges lighter to give the flowers an airy, sunlit look.",
    ],
    lineArtImage: `${imageOrigin}/plants/cosmos/line-art.png`,
    colorImage: `${imageOrigin}/plants/cosmos/color.png`,
    imageAlt: "Pink cosmos flowers and green leaves printable coloring page",
    seo: {
      title: "Cosmos Coloring Page – Free Printable",
      description: "Download a free printable cosmos coloring page with flower line art, a color reference, and easy coloring ideas.",
    },
    relatedSlugs: ["peony", "sunflower", "cherry-blossoms"],
    featured: false,
    status: "published",
  },
  {
    slug: "lotus-and-koi",
    categorySlug: "flowers-plants",
    title: "Lotus and Koi Coloring Page",
    shortIntroduction:
      "Bring a peaceful pond scene to life with lotus blossoms, broad floating leaves, seed pods, and two graceful koi. This page offers a lovely mix of flowers, water, and patterned fish.",
    coloringTips: [
      "Use pinks or whites for the lotus petals, keeping the inner petals slightly lighter.",
      "Layer light and deep greens across the leaves, then add a yellow-green center where the veins meet.",
      "Try orange, white, and black patches on the koi, then use a pale blue-gray for a hint of water.",
    ],
    lineArtImage: `${imageOrigin}/plants/lotus-and-koi/line-art.png`,
    colorImage: `${imageOrigin}/plants/lotus-and-koi/color.png`,
    imageAlt: "Lotus flowers, lily pads, and koi fish printable coloring page",
    seo: {
      title: "Lotus and Koi Coloring Page – Free Printable",
      description: "Download a free printable lotus and koi coloring page with pond line art, a color reference, and calming coloring tips.",
    },
    relatedSlugs: ["peony", "mixed-flower-bouquet", "sunflower"],
    featured: false,
    status: "published",
  },
  {
    slug: "mixed-flower-bouquet",
    categorySlug: "flowers-plants",
    title: "Mixed Flower Bouquet Coloring Page",
    shortIntroduction:
      "Color a generous mixed flower bouquet filled with roses, lilies, daisies, and leafy accents. The varied shapes invite you to create a one-of-a-kind arrangement.",
    coloringTips: [
      "Choose two or three main flower colors, then repeat them in small accents to make the bouquet feel cohesive.",
      "Use a warmer green for nearby leaves and a cooler green for leaves farther back.",
      "Color the smallest flowers last with a fine-point pencil or marker to keep their details crisp.",
    ],
    lineArtImage: `${imageOrigin}/plants/mixed-flower-bouquet/line-art.png`,
    colorImage: `${imageOrigin}/plants/mixed-flower-bouquet/color.png`,
    imageAlt: "Mixed flower bouquet with roses, lilies, and daisies printable coloring page",
    seo: {
      title: "Mixed Flower Bouquet Coloring Page – Free Printable",
      description: "Download a free printable mixed flower bouquet coloring page with detailed line art, a color reference, and creative coloring tips.",
    },
    relatedSlugs: ["peony", "lotus-and-koi", "cherry-blossoms"],
    featured: false,
    status: "published",
  },
  {
    slug: "sunflower",
    categorySlug: "flowers-plants",
    title: "Sunflower Coloring Page",
    shortIntroduction:
      "This sunny printable features a lively cluster of sunflowers, round textured centers, and leafy stems. It is a cheerful page for bold yellows and rich summer greens.",
    coloringTips: [
      "Use lemon yellow on the outer petals and a warmer golden yellow closer to the centers.",
      "Add brown, ochre, or tiny dots of black to give each flower center a natural seed texture.",
      "Use a deep green along the leaf veins, then blend toward a lighter green at the edges.",
    ],
    lineArtImage: `${imageOrigin}/plants/sunflower/line-art.png`,
    colorImage: `${imageOrigin}/plants/sunflower/color.png`,
    imageAlt: "Sunflowers with yellow petals and green leaves printable coloring page",
    seo: {
      title: "Sunflower Coloring Page – Free Printable",
      description: "Download a free printable sunflower coloring page with bright floral line art, a color reference, and easy tips for coloring petals and leaves.",
    },
    relatedSlugs: ["cosmos", "peony", "lotus-and-koi"],
    featured: false,
    status: "published",
  },
  {
    slug: "cherry-blossoms",
    categorySlug: "flowers-plants",
    title: "Cherry Blossoms Coloring Page",
    shortIntroduction:
      "Color a blooming cherry branch filled with soft five-petaled flowers, buds, and delicate leaves. This detailed spring page is perfect for building gentle layers of color.",
    coloringTips: [
      "Start with pale blush pink and add a slightly deeper shade near the center of each blossom.",
      "Use warm brown for the branches, leaving small lighter areas to suggest texture.",
      "Color the leaves in two greens and reserve a few blossoms for nearly white petals to add variety.",
    ],
    lineArtImage: `${imageOrigin}/plants/cherry-blossoms/line-art.png`,
    colorImage: `${imageOrigin}/plants/cherry-blossoms/color.png`,
    imageAlt: "Cherry blossom branch with pink flowers and leaves printable coloring page",
    seo: {
      title: "Cherry Blossoms Coloring Page – Free Printable",
      description: "Download a free printable cherry blossoms coloring page with detailed branch line art, a color reference, and spring coloring tips.",
    },
    relatedSlugs: ["cosmos", "peony", "mixed-flower-bouquet"],
    featured: false,
    status: "published",
  },
  {
    slug: "lotus",
    categorySlug: "flowers-plants",
    title: "Lotus Coloring Page",
    shortIntroduction: "Color a graceful lotus bloom with a curled leaf, a closed bud, and a distinctive seed pod. This clean botanical printable has open shapes that are easy to shade.",
    coloringTips: ["Try pale pink petals with a deeper rose tone near the center.", "Blend two greens across the leaf and stems for a natural finish.", "Use muted gold or olive for the seed pod."],
    lineArtImage: `${imageOrigin}/plants/lotus/line-art.png`,
    colorImage: `${imageOrigin}/plants/lotus/color.png`,
    imageAlt: "Pink lotus flower, bud, leaf, and seed pod printable coloring page",
    seo: { title: "Lotus Coloring Page – Free Printable", description: "Download a free printable lotus coloring page with botanical line art, a color reference, and easy coloring tips." },
    relatedSlugs: ["lotus-pond", "poppy", "peony-bouquet"],
    featured: false,
    status: "published",
  },
  {
    slug: "lotus-pond",
    categorySlug: "flowers-plants",
    title: "Lotus Pond Coloring Page",
    shortIntroduction: "Bring a peaceful pond to life with layered lotus flowers, broad leaves, lily pads, and gentle ripples. This detailed page is a relaxing choice for a nature-inspired color palette.",
    coloringTips: ["Use several shades of pink across the layered petals.", "Build the leaves with light green highlights and deeper green veins.", "Add a soft blue to the water ripples without filling every white space."],
    lineArtImage: `${imageOrigin}/plants/lotus-pond/line-art.png`,
    colorImage: `${imageOrigin}/plants/lotus-pond/color.png`,
    imageAlt: "Lotus flowers, lily pads, and pond water printable coloring page",
    seo: { title: "Lotus Pond Coloring Page – Free Printable", description: "Download a free printable lotus pond coloring page with flower line art, a color reference, and calming coloring ideas." },
    relatedSlugs: ["lotus", "lotus-and-koi", "poppy"],
    featured: false,
    status: "published",
  },
  {
    slug: "wild-rose",
    categorySlug: "flowers-plants",
    title: "Wild Rose Coloring Page",
    shortIntroduction: "This wild rose coloring page features open pink blooms, round rose hips, buds, and leafy stems. It offers a lovely balance of broad petals and smaller botanical details.",
    coloringTips: ["Start with blush pink petals and deepen the color around the centers.", "Use warm yellow and ochre for the stamens.", "Color the rose hips with olive green, coral, or red for variety."],
    lineArtImage: `${imageOrigin}/plants/wild-rose/line-art.png`,
    colorImage: `${imageOrigin}/plants/wild-rose/color.png`,
    imageAlt: "Wild rose flowers, buds, rose hips, and leaves printable coloring page",
    seo: { title: "Wild Rose Coloring Page – Free Printable", description: "Download a free printable wild rose coloring page with flower line art, a color reference, and simple botanical coloring tips." },
    relatedSlugs: ["camellia", "hibiscus", "peony-bouquet"],
    featured: false,
    status: "published",
  },
  {
    slug: "peony-hydrangea-bouquet",
    categorySlug: "flowers-plants",
    title: "Peony & Hydrangea Bouquet Coloring Page",
    shortIntroduction: "Color a garden bouquet with a large peony, a cluster of hydrangea blooms, and fresh leaves. The mix of petal shapes makes this printable feel full and festive.",
    coloringTips: ["Use pale peach or pink on the peony, with darker shades tucked between the petal layers.", "Choose two related tones for the hydrangea cluster to make individual blooms stand apart.", "Keep the leaves in a small range of greens for a cohesive bouquet."],
    lineArtImage: `${imageOrigin}/plants/peony-hydrangea-bouquet/line-art.png`,
    colorImage: `${imageOrigin}/plants/peony-hydrangea-bouquet/color.png`,
    imageAlt: "Peony and hydrangea flower bouquet printable coloring page",
    seo: { title: "Peony & Hydrangea Bouquet Coloring Page – Free Printable", description: "Download a free printable peony and hydrangea bouquet coloring page with detailed line art, a color reference, and flower coloring tips." },
    relatedSlugs: ["peony", "peony-bouquet", "mixed-flower-bouquet"],
    featured: false,
    status: "published",
  },
  {
    slug: "hibiscus",
    categorySlug: "flowers-plants",
    title: "Hibiscus Coloring Page",
    shortIntroduction: "Color a cheerful branch of hibiscus blossoms with large petals, long stamens, and glossy leaves. The simple, open flower shapes are perfect for bright tropical colors.",
    coloringTips: ["Try pink, red, orange, or yellow for the petals and leave a pale highlight near each center.", "Use a warm yellow or coral on the stamens for contrast.", "Layer dark green into the leaf veins, then blend toward lighter edges."],
    lineArtImage: `${imageOrigin}/plants/hibiscus/line-art.png`,
    colorImage: `${imageOrigin}/plants/hibiscus/color.png`,
    imageAlt: "Pink hibiscus flowers and green leaves printable coloring page",
    seo: { title: "Hibiscus Coloring Page – Free Printable", description: "Download a free printable hibiscus coloring page with floral line art, a color reference, and bright coloring ideas." },
    relatedSlugs: ["wild-rose", "cosmos", "poppy"],
    featured: false,
    status: "published",
  },
  {
    slug: "poppy",
    categorySlug: "flowers-plants",
    title: "Poppy Coloring Page",
    shortIntroduction: "This poppy coloring page features airy petals, round centers, unopened buds, and slender stems. It is a lovely page for trying bold red, coral, or pink flower colors.",
    coloringTips: ["Use a deep red at the inner petals and blend toward a lighter red or coral edge.", "Color the center olive green, then add tiny yellow accents around it.", "Keep the stems a fresh green and leave the background open for a clean look."],
    lineArtImage: `${imageOrigin}/plants/poppy/line-art.png`,
    colorImage: `${imageOrigin}/plants/poppy/color.png`,
    imageAlt: "Red poppy flowers, buds, and green stems printable coloring page",
    seo: { title: "Poppy Coloring Page – Free Printable", description: "Download a free printable poppy coloring page with flower line art, a color reference, and simple tips for vivid petals." },
    relatedSlugs: ["lotus", "lotus-pond", "hibiscus"],
    featured: false,
    status: "published",
  },
  {
    slug: "pink-orchid",
    categorySlug: "flowers-plants",
    title: "Pink Orchid Coloring Page",
    shortIntroduction: "Color an arching pink orchid stem with open blooms, small buds, and broad leaves. The repeated flowers make a graceful page for soft blends and precise details.",
    coloringTips: ["Begin with pale pink petals, then layer magenta near the centers and lower petals.", "Use a small touch of yellow or orange in each flower throat.", "Color the leaves with a medium green base and a lighter green center vein."],
    lineArtImage: `${imageOrigin}/plants/pink-orchid/line-art.png`,
    colorImage: `${imageOrigin}/plants/pink-orchid/color.png`,
    imageAlt: "Pink orchid flowers, buds, and green leaves printable coloring page",
    seo: { title: "Pink Orchid Coloring Page – Free Printable", description: "Download a free printable pink orchid coloring page with elegant line art, a color reference, and relaxed coloring tips." },
    relatedSlugs: ["orchid", "camellia", "wild-rose"],
    featured: false,
    status: "published",
  },
  {
    slug: "camellia",
    categorySlug: "flowers-plants",
    title: "Camellia Coloring Page",
    shortIntroduction: "Color a camellia branch with one full flower, unopened buds, and smooth glossy leaves. This printable has a peaceful, balanced composition for pencils or markers.",
    coloringTips: ["Use light pink on the petals and add a darker pink just inside each overlapping layer.", "Try soft gold for the central stamens.", "Use a deep evergreen tone near the leaf edges and a lighter green along the center veins."],
    lineArtImage: `${imageOrigin}/plants/camellia/line-art.png`,
    colorImage: `${imageOrigin}/plants/camellia/color.png`,
    imageAlt: "Pink camellia flower, buds, and leaves printable coloring page",
    seo: { title: "Camellia Coloring Page – Free Printable", description: "Download a free printable camellia coloring page with botanical line art, a color reference, and easy flower coloring tips." },
    relatedSlugs: ["wild-rose", "pink-orchid", "peony"],
    featured: false,
    status: "published",
  },
  {
    slug: "peony-bouquet",
    categorySlug: "flowers-plants",
    title: "Peony Bouquet Coloring Page",
    shortIntroduction: "Color a richly layered peony bouquet with open blooms, a soft bud, and leafy branches. This floral printable offers plenty of room for gentle shading and color blending.",
    coloringTips: ["Work from the inside out with pale pink, then deepen the petal folds with rose or coral.", "Use warm green and brown on the small buds and stems.", "Leave a few outer petals nearly white to make the bouquet feel luminous."],
    lineArtImage: `${imageOrigin}/plants/peony-bouquet/line-art.png`,
    colorImage: `${imageOrigin}/plants/peony-bouquet/color.png`,
    imageAlt: "Pink peony bouquet with leaves printable coloring page",
    seo: { title: "Peony Bouquet Coloring Page – Free Printable", description: "Download a free printable peony bouquet coloring page with layered floral line art, a color reference, and easy coloring tips." },
    relatedSlugs: ["peony", "peony-hydrangea-bouquet", "mixed-flower-bouquet"],
    featured: false,
    status: "published",
  },
  {
    slug: "round-hen",
    categorySlug: "animals",
    title: "Round Hen Coloring Page",
    shortIntroduction: "Color a cheerful, round little hen with fluffy tail feathers, a bright comb, and tiny golden feet. Its large open shapes make this a relaxed page for younger colorists.",
    coloringTips: [
      "Try creamy white or warm tan feathers, then add soft gray or beige shading beneath the wing.",
      "Use red for the comb and wattle, with sunny yellow or orange for the beak and feet.",
      "Leave a small white highlight in the eye to make the hen look especially lively.",
    ],
    lineArtImage: "/coloring-pages/animals/round-hen/line-art.png",
    colorImage: "/coloring-pages/animals/round-hen/color.png",
    imageAlt: "Round hen with a fluffy tail, comb, wing, and small feet printable coloring page",
    seo: { title: "Round Hen Coloring Page – Free Printable", description: "Download a free printable round hen coloring page with crisp line art, a color reference, and easy poultry coloring tips." },
    relatedSlugs: ["cheeky-duck", "scarf-duck", "hatching-chick"],
    featured: true,
    status: "published",
  },
  {
    slug: "cheeky-duck",
    categorySlug: "animals",
    title: "Cheeky Duck Coloring Page",
    shortIntroduction: "This close-up duck coloring page has a bold bill, expressive eyes, a little feather tuft, and folded wings. It is perfect for playful yellow and orange shades.",
    coloringTips: [
      "Start with a lemon-yellow body, leaving a few pale areas around the forehead and wings for highlights.",
      "Color the bill a warm orange, then deepen the nostrils and lower edge with a slightly darker orange.",
      "Use a pale cream or light yellow on the wing tips to keep the layers easy to see.",
    ],
    lineArtImage: "/coloring-pages/animals/cheeky-duck/line-art.png",
    colorImage: "/coloring-pages/animals/cheeky-duck/color.png",
    imageAlt: "Cheeky yellow duck with wide orange bill and folded wings printable coloring page",
    seo: { title: "Cheeky Duck Coloring Page – Free Printable", description: "Download a free printable cheeky duck coloring page with clean line art, a color reference, and simple duck coloring ideas." },
    relatedSlugs: ["round-hen", "scarf-duck", "hatching-chick"],
    featured: true,
    status: "published",
  },
  {
    slug: "scarf-duck",
    categorySlug: "animals",
    title: "Scarf Duck Coloring Page",
    shortIntroduction: "Color a sweet little duck on the move, wrapped in a flowing scarf. The friendly, open design gives crayons, pencils, and markers plenty of easy spaces to explore.",
    coloringTips: [
      "Choose a bright yellow for the duck, then add a little golden shading beneath the wing and scarf.",
      "Make the scarf stand out in red, blue, purple, or any favorite color.",
      "Use orange for the feet and bill, leaving a small light area on each foot for a shiny look.",
    ],
    lineArtImage: "/coloring-pages/animals/scarf-duck/line-art.png",
    colorImage: "/coloring-pages/animals/scarf-duck/color.png",
    imageAlt: "Little duck wearing a flowing scarf printable coloring page",
    seo: { title: "Scarf Duck Coloring Page – Free Printable", description: "Download a free printable scarf duck coloring page with line art, a color reference, and fun coloring tips." },
    relatedSlugs: ["round-hen", "cheeky-duck", "hatching-chick"],
    featured: false,
    status: "published",
  },
  {
    slug: "hatching-chick",
    categorySlug: "animals",
    title: "Hatching Chick Coloring Page",
    shortIntroduction: "A bright-eyed baby chick peeks from a cracked eggshell in this happy spring coloring page. The shell details and feather tuft add just enough variety without making the page feel busy.",
    coloringTips: [
      "Color the chick a soft yellow and add a slightly darker yellow below the feather tuft and wings.",
      "Use a warm orange for the small beak, leaving a tiny light highlight at its center.",
      "Try cream, pale blue, pink, or a pattern of your own for the eggshell.",
    ],
    lineArtImage: "/coloring-pages/animals/hatching-chick/line-art.png",
    colorImage: "/coloring-pages/animals/hatching-chick/color.png",
    imageAlt: "Baby chick hatching from a cracked eggshell printable coloring page",
    seo: { title: "Hatching Chick Coloring Page – Free Printable", description: "Download a free printable hatching chick coloring page with clean line art, a color reference, and easy spring coloring ideas." },
    relatedSlugs: ["round-hen", "cheeky-duck", "scarf-duck"],
    featured: false,
    status: "published",
  },
  ...septemberAnimalPages,
  ...septemberObjectPages,
  ...septemberAnimePages,
  ...septemberArchitecturePages,
  ...sciFiActionPages,
];

export const publishedStandardColoringCategories = standardColoringCategories.filter(
  (category) => category.status === "published",
);
export const publishedStandardColoringPages = standardColoringPages.filter(
  (page) => page.status === "published",
);

export const contentThemes: ContentTheme[] = [
  {
    slug: "nature",
    name: "Nature",
    description: "Flowers, plants, animals, birds, insects, and the outdoors in one creative world.",
    categorySlugs: ["flowers-plants", "animals", "mushrooms", "nature"],
    status: "published",
  },
  {
    slug: "architecture",
    name: "Architecture",
    description: "Houses, castles, temples, landmarks, and places to imagine.",
    categorySlugs: ["buildings"],
    status: "draft",
  },
  {
    slug: "everyday-objects",
    name: "Everyday Objects",
    description: "Practical objects, travel accessories, and road-safety symbols for creative play.",
    categorySlugs: ["bags-travel", "road-safety", "toys-games", "vehicles"],
    status: "published",
  },
  {
    slug: "character-art",
    name: "Character Art",
    description: "Anime-style characters, costumes, heroic poses, and imaginative scenes to color.",
    categorySlugs: ["anime-character-art"],
    status: "published",
  },
  {
    slug: "places-and-landscapes",
    name: "Places & Landscapes",
    description: "Gardens, buildings, village scenes, and scenic places to color.",
    categorySlugs: ["architecture-landscapes", "buildings", "nature"],
    status: "published",
  },
  {
    slug: "chinese-mythology",
    name: "Chinese Mythology",
    description: "Shan Hai Jing, mythical creatures, and legendary animals with stories to discover.",
    categorySlugs: [],
    status: "published",
  },
  {
    slug: "seasonal",
    name: "Seasonal",
    description: "Spring, Halloween, Christmas, and more moments to color through the year.",
    categorySlugs: ["halloween", "thanksgiving", "christmas"],
    status: "published",
  },
];
