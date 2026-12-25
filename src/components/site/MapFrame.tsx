"use client";

import Image from "next/image";
import { useState } from "react";
import { BrandIcon } from "./BrandIcon";

/** A photograph of the plant that becomes the Google map on click, so Maps' scripts load only when wanted. */
export function MapFrame({
  src,
  title,
  poster,
}: {
  src: string;
  title: string;
  poster: string;
}) {
  const [live, setLive] = useState(false);

  return (
    <div className="photo relative aspect-[4/3] md:aspect-[16/10]">
      {live ? (
        <iframe
          src={src}
          title={title}
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setLive(true)}
          className="group absolute inset-0 size-full cursor-pointer"
          aria-label="Show the map of the plant location"
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <span className="absolute bottom-5 left-5 inline-flex min-h-12 items-center gap-3 rounded-full bg-bone px-5 font-semibold text-ink shadow-lg transition-transform duration-200 group-hover:-translate-y-0.5 group-active:scale-95 md:bottom-8 md:left-8">
            <BrandIcon name="google-maps" size={20} />
            Show the map
          </span>
        </button>
      )}
    </div>
  );
}
