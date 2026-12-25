import { cn } from "@/lib/utils";

/**
 * Official brand marks in their own colours (from svgl.app, stored in /public/icons).
 * Decorative: the link or button they sit in carries the accessible name.
 */
const icons = {
  whatsapp: { src: "/icons/whatsapp.svg", ratio: 360 / 362 },
  "google-maps": { src: "/icons/google-maps.svg", ratio: 92.3 / 132.3 },
} as const;

export function BrandIcon({
  name,
  size = 20,
  className,
}: {
  name: keyof typeof icons;
  size?: number;
  className?: string;
}) {
  const icon = icons[name];
  return (
    // biome-ignore lint/performance/noImgElement: tiny static SVG, no optimisation needed
    <img
      src={icon.src}
      alt=""
      aria-hidden
      width={Math.round(size * icon.ratio)}
      height={size}
      decoding="async"
      className={cn("inline-block shrink-0", className)}
    />
  );
}
