import { cardData } from "../../../lib/card-data";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "../../../components/breadcrumbs";
import { StandardCategoryGrid } from "../../../components/standard-category-grid";
import { publishedStandardColoringCategories, publishedStandardColoringPages } from "../../../data/standard-coloring-pages";
import { JsonLd } from "../../../components/json-ld";
import { pageMetadata, siteUrl } from "../../../lib/seo";
import { halloweenThemeGroups } from "../../../lib/halloween";
import { christmasThemeGroups } from "../../../lib/christmas";

type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedStandardColoringCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { category: slug } = await params;
  const category = publishedStandardColoringCategories.find((item) => item.slug === slug);
  if (!category) notFound();
  if (slug === "halloween") return pageMetadata(
    "Halloween Coloring Pages – Free Printable Spooky & Cute Designs",
    "Free printable Halloween coloring pages featuring pumpkins, ghosts, witches, bats, haunted houses, trick-or-treat scenes, and cute spooky designs for creative Halloween fun.",
    "/coloring-pages/halloween/",
  );
  if (slug === "christmas") return pageMetadata(
    "Christmas Coloring Pages – Free Printable Holiday Coloring Sheets",
    "Free printable Christmas coloring pages with Santa Claus, Christmas trees, snowmen, reindeer, gingerbread, stockings, ornaments, and winter scenes.",
    "/coloring-pages/christmas/",
  );
  return pageMetadata(`${category.name} Coloring Pages`, `Browse free printable ${category.name.toLowerCase()} coloring pages with line art, color inspiration, and PNG downloads.`, `/coloring-pages/${slug}/`);
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = publishedStandardColoringCategories.find((item) => item.slug === slug);
  if (!category) notFound();
  const pages = publishedStandardColoringPages.filter((page) => page.categorySlug === slug);
  const flowerIntroduction = slug === "flowers-plants" ? "Flower and plant coloring pages are a calm way to explore petals, leaves, stems, and garden scenes. Browse free printable flower coloring sheets for a quick creative break, a classroom activity, or a quiet afternoon at home. Each page includes clean line art to print, a PNG download option, and a color reference for inspiration. Choose delicate tones for a botanical study, make a bright bouquet, or use any colors that suit your style. Start with individual blossoms such as calla lilies and cosmos, then continue through our real collection of roses, sunflowers, orchids, lotuses, peonies, and more." : null;
  const flowerAnswer = slug === "flowers-plants" ? "Flowers and plants are useful coloring subjects because their petals, leaves, stems, and centers create clear areas for simple color choices or detailed shading. The pages in this collection focus on real plant features without requiring botanical knowledge: use the color reference when it helps, or choose an imaginative palette of your own." : null;
  const halloweenIntroduction = slug === "halloween" ? "Welcome to our collection of Halloween coloring pages: a printable mix of cute, spooky, and classic seasonal designs. Browse free printable Halloween coloring pages with pumpkins, jack-o'-lanterns, ghosts, witches, bats, a haunted house, and friendly costumed creatures. Each page includes clean line art to print, a PNG download option, and a matching color reference for inspiration. Choose a gentle palette for cute Halloween coloring pages, or add deeper shades for a more dramatic spooky look. These printable Halloween coloring sheets are useful for creative time at home, a classroom activity, a Halloween party table, or a quiet autumn afternoon. Start with a pumpkin coloring page, ghost coloring page, or witch coloring page, then explore the collection by theme below." : null;
  const halloweenAnswer = slug === "halloween" ? "Halloween coloring pages are printable drawings based on familiar seasonal subjects such as pumpkins, ghosts, witches, bats, and haunted houses. They give children and families a simple creative activity for home, classrooms, parties, or any autumn day." : null;
  const halloweenGroups = slug === "halloween" ? halloweenThemeGroups(pages) : [];
  const christmasIntroduction = slug === "christmas" ? "Celebrate the season with free printable Christmas coloring pages for creative time at home, in classrooms, or at holiday gatherings. Browse real Santa, tree, snowman, reindeer, gingerbread, stocking, decoration, and winter designs. Every page includes clean line art to print, a PNG download option, and a matching color reference for inspiration." : null;
  const christmasGroups = slug === "christmas" ? christmasThemeGroups(pages) : [];
  const url = `${siteUrl}/coloring-pages/${slug}/`;
  return (
    <div className="wrap page-content">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [{ "@type": "WebPage", name: `${category.name} Coloring Pages`, url }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl + "/" }, { "@type": "ListItem", position: 2, name: "Coloring Pages", item: siteUrl + "/coloring-pages/" }, { "@type": "ListItem", position: 3, name: category.name, item: url }] }] }} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Coloring Pages", href: "/coloring-pages/" }, { label: category.name }]} />
      <header className="page-heading">
        <p className="eyebrow">Coloring Pages</p>
        <h1>{category.name} Coloring Pages</h1>
        <p>{category.description}</p>
      </header>
      {flowerIntroduction && <section className="prose category-introduction"><p>{flowerIntroduction}</p></section>}
      {flowerAnswer && <section className="prose entity-summary"><h2>About Flower and Plant Coloring Pages</h2><p>{flowerAnswer}</p></section>}
      {halloweenIntroduction && <section className="prose category-introduction"><p>{halloweenIntroduction}</p></section>}
      {christmasIntroduction && <section className="prose category-introduction"><p>{christmasIntroduction}</p></section>}
      {halloweenAnswer && <section className="prose entity-summary"><h2>What are Halloween coloring pages?</h2><p>{halloweenAnswer}</p></section>}
      {halloweenGroups.length ? (
        <div className="halloween-theme-groups">
          {halloweenGroups.map((group) => <section key={group.title} aria-labelledby={group.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}><div className="halloween-theme-heading"><h2 id={group.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}>{group.title}</h2><p>{group.description}</p></div><StandardCategoryGrid items={group.pages.map(cardData)} /></section>)}
        </div>
      ) : christmasGroups.length ? (
        <div className="halloween-theme-groups">
          {christmasGroups.map((group) => <section key={group.title} aria-labelledby={group.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}><div className="halloween-theme-heading"><h2 id={group.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}>{group.title}</h2></div><StandardCategoryGrid items={group.pages.map(cardData)} /></section>)}
        </div>
      ) : pages.length ? (
        <StandardCategoryGrid items={pages.map(cardData)} />
      ) : (
        <section className="empty-state">
          <h2>New pages are growing here.</h2>
          <p>We are preparing the first Flowers &amp; Plants printables. Orchid, Calla Lily, and Lily of the Valley are planned next.</p>
          <a className="text-link" href="/coloring-pages/">Browse coloring page categories →</a>
        </section>
      )}
    </div>
  );
}
