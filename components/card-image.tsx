"use client";

import type { ImgHTMLAttributes } from "react";
import { cardImageSrc, displayImageSrc } from "../lib/display-image";

export function CardImage({ src, ...props }: ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  const preview = cardImageSrc(src);
  function useOriginal(image: HTMLImageElement) {
    const original = displayImageSrc(src);
    if (original !== preview && image.getAttribute("src") === preview) image.src = original;
  }
  return <img {...props} src={preview} onError={event => useOriginal(event.currentTarget)}
    ref={image => {
      // A cached error can arrive before React attaches its error listener.
      if (image?.complete && !image.naturalWidth) useOriginal(image);
    }} />;
}
