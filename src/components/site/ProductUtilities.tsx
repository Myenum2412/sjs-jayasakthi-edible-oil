"use client";

import { Heart, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const KEY = "wishlist";
const read = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
};

/** Save to the shortlist (stored on this device) and share. */
export function ProductUtilities({ id, name }: { id: number; name: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(read().includes(String(id)));
  }, [id]);

  const toggle = () => {
    const list = read();
    const next = list.includes(String(id))
      ? list.filter((x) => x !== String(id))
      : [...list, String(id)];
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("wishlist-updated"));
    setSaved(next.includes(String(id)));
    toast(
      next.includes(String(id))
        ? "Added to your shortlist"
        : "Removed from your shortlist",
    );
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: name, url });
      else {
        await navigator.clipboard.writeText(url);
        toast("Link copied");
      }
    } catch {
      /* the visitor closed the share sheet */
    }
  };

  const cls =
    "inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-[0.95rem] font-medium text-ink-2 transition-colors hover:bg-bone-2 hover:text-ink";

  return (
    <div className="flex flex-wrap gap-1">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={saved}
        className={cls}
      >
        <Heart
          className={saved ? "size-4 fill-leaf text-leaf" : "size-4"}
          aria-hidden
        />
        {saved ? "Saved to shortlist" : "Save to shortlist"}
      </button>
      <button type="button" onClick={share} className={cls}>
        <Share2 className="size-4" aria-hidden />
        Share
      </button>
    </div>
  );
}
