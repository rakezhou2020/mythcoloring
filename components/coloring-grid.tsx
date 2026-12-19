"use client";
import { useEffect, useRef, useState } from "react";
import type { ColoringPage } from "../data/types";
import { Artwork } from "./artwork";
import { weeklyStableOrder } from "../lib/stable-order";
import { trackColoringEvent } from "../lib/analytics";
type ColoringGridProps = {
  items: ColoringPage[];
  randomize?: boolean;
  limit?: number;
};

function shuffledItems(items: ColoringPage[], limit?: number) {
  const ordered = weeklyStableOrder(items);
  return typeof limit === "number" ? ordered.slice(0, limit) : ordered;
}

export function ColoringGrid({ items, randomize = false, limit }: ColoringGridProps) {
  const [displayedItems, setDisplayedItems] = useState(() =>
    typeof limit === "number" ? items.slice(0, limit) : items,
  );

  useEffect(() => {
    setDisplayedItems(
      randomize ? shuffledItems(items, limit) : typeof limit === "number" ? items.slice(0, limit) : items,
    );
  }, [items, limit, randomize]);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<ColoringPage | null>(null);
  const [view, setView] = useState<"lineArtImage" | "colorGuideImage" | "finishedImage">("lineArtImage");
  const viewLabels = {
    lineArtImage: "Line Art",
    colorGuideImage: "Color",
    finishedImage: "Poster",
  } as const;
  function open(item: ColoringPage) {
    setSelected(item);
    setView("lineArtImage");
    dialog.current?.showModal();
  }
  return (
    <>
      <div className="coloring-grid">
        {displayedItems.map((item) => (
          <article className="coloring-card" id={item.slug} key={item.id}>
            <button
              className="preview-button"
              onClick={() => open(item)}
              aria-label={"Preview " + item.title + " " + item.type}
            >
              <div className="art-layer">
                <Artwork card name={item.title} src={item.lineArtImage} />
              </div>
              <div className="art-layer color-layer" aria-hidden="true">
                <Artwork card name={item.title} src={item.colorGuideImage ?? item.finishedImage} colored />
              </div>
              <span className="preview-hint" aria-hidden="true">View color artwork</span>
            </button>
            <div className="card-body">
              <p className="eyebrow">{item.type}</p>
              <h3>{item.title}</h3>
              <p className="card-detail">
                {item.colorCount ? item.colorCount + " colors · " : ""}
                {item.difficulty}
              </p>
              <div className="card-actions">
                {item.printPdf ? (
                  <a href={item.printPdf} target="_blank" rel="noreferrer" onClick={() => trackColoringEvent("print_coloring_page", { slug: item.slug, title: item.title })}>
                    Print
                  </a>
                ) : (
                  <button disabled aria-label={item.title + " print unavailable"}>
                    Print
                  </button>
                )}
                {item.printPdf ? (
                  <a href={item.printPdf} download onClick={() => trackColoringEvent("download_coloring_page", { slug: item.slug, title: item.title })}>
                    Download
                  </a>
                ) : (
                  <button
                    disabled
                    aria-label={item.title + " download unavailable"}
                  >
                    Download
                  </button>
                )}
              </div>
              {!item.printPdf && (
                <p className="availability">
                  Sample preview · printable coming soon
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="print-dialog"
        aria-label="Coloring page preview"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        {selected && (
          <>
            <div className="dialog-toolbar">
              <span>{viewLabels[view]}</span>
              <button autoFocus onClick={() => dialog.current?.close()} aria-label="Close preview">
                ×
              </button>
            </div>
            {selected.colorGuideImage && selected.finishedImage && (
              <div className="artwork-views screen-only" aria-label="Artwork views">
                {([["lineArtImage", "Line Art"], ["colorGuideImage", "Color"], ["finishedImage", "Poster"]] as const).map(([key, label]) =>
                  <button key={key} aria-pressed={view === key} onClick={() => { setView(key); if (key === "colorGuideImage") trackColoringEvent("color_reference_view", { slug: selected.slug, title: selected.title }); }}>{label}</button>)}
              </div>
            )}
            <div className="screen-sheet screen-only">
              {selected[view] ? (
                view === "finishedImage" ? (
                  <a
                    className="artwork-action"
                    href={selected.amazonPosterUrl ?? `/creatures/${selected.creatureSlug}/#finished-artwork`}
                    target={selected.amazonPosterUrl ? "_blank" : undefined}
                    rel={selected.amazonPosterUrl ? "noreferrer" : undefined}
                    aria-label={`View ${selected.title} poster details`}
                  >
                    <Artwork name={selected.title} src={selected.finishedImage} colored alt={`${selected.title} poster artwork`} />
                  </a>
                ) : selected.printPdf ? (
                  <a className="artwork-action" href={selected.printPdf} target="_blank" rel="noreferrer" aria-label={`Print ${selected.title}`}>
                    <Artwork name={selected.title} src={selected[view]} colored={view === "colorGuideImage"} alt={`${selected.title} ${viewLabels[view]}`} />
                  </a>
                ) : (
                  <Artwork name={selected.title} src={selected[view]} colored={view === "colorGuideImage"} alt={`${selected.title} ${viewLabels[view]}`} />
                )
              ) : <Artwork name={selected.title} src={selected.lineArtImage} />}
            </div>
            <div className="print-sheet print-only">
              <h2>{selected.title}</h2>
              {selected.lineArtImage ? (
                <img
                  key={selected.id}
                  src={selected.lineArtImage}
                  alt={selected.title + " printable coloring artwork"}
                  width={600}
                  height={750}
                />
              ) : (
                <Artwork name={selected.title} src={selected.lineArtImage} />
              )}
              <p className="print-brand">Myth Coloring · mythcoloring.com</p>
            </div>
            <div className="dialog-actions">
              <p>
                {selected.lineArtImage
                  ? "Printing always uses the clean black-and-white Line Art."
                  : "This is a layout sample. Printable artwork is being prepared."}
              </p>
              {selected.printPdf ? (
                <a
                  className="button primary"
                  href={selected.printPdf}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackColoringEvent("print_coloring_page", { slug: selected.slug, title: selected.title })}
                >
                  Print this page
                </a>
              ) : (
                <button className="button primary" disabled>
                  Print unavailable
                </button>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
