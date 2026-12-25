"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

/**
 * A still that becomes a film on click: nothing of the video downloads
 * until the visitor asks for it.
 */
export function VideoFrame({
  src,
  poster,
  title,
  duration,
}: {
  src: string;
  poster: string;
  title: string;
  duration: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="photo relative aspect-video !bg-black">
      {playing ? (
        // biome-ignore lint/a11y/useMediaCaption: client footage without a transcript yet
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
          className="absolute inset-0 size-full object-contain"
          aria-label={title}
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 size-full cursor-pointer"
          aria-label={`Play video: ${title} (${duration})`}
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 1340px) 1240px, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <span className="absolute bottom-5 left-5 flex items-center gap-4 md:bottom-8 md:left-8">
            <span className="inline-flex size-16 items-center justify-center rounded-full bg-gold text-ink shadow-lg transition-transform duration-300 group-hover:scale-105 group-active:scale-95 md:size-20">
              <Play
                className="ml-1 size-6 fill-current md:size-7"
                aria-hidden
              />
            </span>
            <span className="text-left text-bone">
              <span className="block font-display text-xl md:text-2xl">
                {title}
              </span>
              <span className="text-sm text-[#dfe5d6]">{duration}</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
