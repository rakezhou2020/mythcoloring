"use client";

import { useEffect, useState } from "react";
import { StandardCard, type CardItem } from "./standard-card";
import { weeklyStableOrder } from "../lib/stable-order";

type Props = {
  items: CardItem[];
  limit?: number;
  randomize?: boolean;
};

/** Visual cards for ordinary coloring pages. Kept separate from the creature grid. */
export function StandardColoringGrid({ items, limit, randomize = false }: Props) {
  const [displayedItems, setDisplayedItems] = useState(() => items.slice(0, limit));

  useEffect(() => {
    const ordered = randomize ? weeklyStableOrder(items) : items;
    setDisplayedItems(typeof limit === "number" ? ordered.slice(0, limit) : ordered);
  }, [items, limit, randomize]);

  return (
    <div className="standard-related-grid">
      {displayedItems.map(item => (
        <StandardCard key={item.slug} item={item} className="standard-related-card" />
      ))}
    </div>
  );
}
