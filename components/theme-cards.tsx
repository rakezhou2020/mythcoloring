import { publishedThemes } from "../data/themes";
import { cardImageSrc } from "../lib/display-image";
export function ThemeCards() {
  return (
    <div className="theme-grid">
      {publishedThemes.map((t) => (
        <a
          className="theme-card"
          href={"/themes/" + t.slug + "/"}
          key={t.slug}
        >
          {t.heroImage && (
            <img
              src={cardImageSrc(t.heroImage)}
              loading="lazy"
              alt={t.name + " collection artwork"}
              width={600}
              height={300}
            />
          )}
          <p className="eyebrow">Coloring collection</p>
          <h3>{t.name}</h3>
          <p>{t.shortDescription}</p>
          <span className="text-link">Browse the collection →</span>
        </a>
      ))}
    </div>
  );
}
