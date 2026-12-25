import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

/** The one product card: the pack on a sand tile, its kitchen photograph on hover. */
export function ProductCard({
  product,
  priority = false,
  className,
}: {
  product: Product;
  priority?: boolean;
  className?: string;
}) {
  const hasScene = Boolean(
    product.imageSecondary && product.imageSecondary !== product.image,
  );

  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn(
        "group card card-link zoom-host flex flex-col overflow-hidden p-2",
        className,
      )}
    >
      <div className="photo relative aspect-[4/5] !rounded-[14px] !bg-bone-2">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 300px, (min-width: 768px) 30vw, 50vw"
          className="object-contain p-[9%]"
        />
        {hasScene ? (
          <Image
            src={product.imageSecondary as string}
            alt=""
            fill
            sizes="(min-width: 1280px) 300px, (min-width: 768px) 30vw, 50vw"
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1 px-2 pb-3 pt-4">
        <p className="text-[0.8rem] font-medium text-muted-foreground">
          {product.category} · {product.size}
        </p>
        <h3 className="font-sans text-[1.02rem] font-semibold leading-snug tracking-normal text-ink">
          {product.name}
        </h3>
      </div>
    </Link>
  );
}
