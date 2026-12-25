"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** Pack shot first (contained on sand), then the in-use photographs (full bleed). */
export function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const unique = Array.from(new Set(images));
  const [active, setActive] = useState(0);
  const isPack = (i: number) => i === 0;

  return (
    <div className="flex flex-col gap-3">
      <div className="photo relative aspect-square !bg-bone-2">
        {unique.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={i === 0 ? name : `${name} in use`}
            fill
            priority={i === 0}
            sizes="(min-width: 1024px) 56vw, 100vw"
            className={cn(
              "transition-opacity duration-500",
              isPack(i) ? "object-contain p-[10%]" : "object-cover",
              i === active ? "opacity-100" : "opacity-0",
            )}
            aria-hidden={i !== active}
          />
        ))}
      </div>
      {unique.length > 1 ? (
        <div
          className="grid grid-cols-4 gap-3 sm:grid-cols-5"
          role="group"
          aria-label="Product photographs"
        >
          {unique.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              aria-label={
                i === 0 ? "Show the pack" : `Show photograph ${i + 1}`
              }
              className={cn(
                "photo relative aspect-square !rounded-[12px] !bg-bone-2 outline-offset-2 transition-[box-shadow] duration-200",
                i === active
                  ? "ring-2 ring-ink"
                  : "ring-1 ring-line hover:ring-[#b5ac97]",
              )}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="120px"
                className={isPack(i) ? "object-contain p-2" : "object-cover"}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
