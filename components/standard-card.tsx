import { useState } from "react";
import type { StandardColoringPage } from "../data/types";
import { CardImage } from "./card-image";

export type CardItem = Pick<StandardColoringPage, "slug" | "categorySlug" | "title" | "lineArtImage" | "colorImage" | "imageAlt">;

export function StandardCard({ item, className }: { item: CardItem; className: string }) {
  const [preview, setPreview] = useState(false);
  return (
    <a className={className} href={`/coloring-pages/${item.categorySlug}/${item.slug}/`}
      onPointerEnter={event => { if (event.pointerType === "mouse") setPreview(true); }}
      onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setPreview(true); }}>
      <div className="standard-card-art">
        <CardImage src={item.lineArtImage} alt={item.imageAlt} width={600} height={750} loading="lazy" decoding="async" />
        {preview && <CardImage className="standard-card-color" src={item.colorImage} alt="" width={600} height={750} fetchPriority="low" aria-hidden="true" />}
        <span className="preview-hint" aria-hidden="true">View color artwork</span>
      </div>
      <span>{item.title}</span>
    </a>
  );
}
