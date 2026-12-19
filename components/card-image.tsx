"use client";

import type { ImgHTMLAttributes } from "react";
import { cardImageSrc, displayImageSrc } from "../lib/display-image";

export function CardImage({ src, ...props }: ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  return <img {...props} src={cardImageSrc(src)} onError={({ currentTarget }) => {
    if (currentTarget.getAttribute("src") === cardImageSrc(src)) {
      const original = displayImageSrc(src);
      if (original !== cardImageSrc(src)) currentTarget.src = original;
    }
  }} />;
}
