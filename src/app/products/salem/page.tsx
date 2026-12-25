import type { Metadata } from "next";
import { SalemLanding } from "@/components/site/SalemLanding";
import { generateMetadata as generateBaseMetadata } from "@/lib/meta";

export const metadata: Metadata = generateBaseMetadata({
  title: "Best Edible Oils in Salem | Sri Jayasakthi Edible Oils",
  description:
    "Salem's own edible oil maker. Sri Jayasakthi offers coconut, groundnut and sunflower oils, castor oil and more, factory direct since 1985, delivered across Salem.",
  keywords:
    "edible oils Salem, cooking oil Salem, coconut oil Salem, groundnut oil Salem, sunflower oil Salem, edible oil manufacturer Salem, bulk oil suppliers Salem",
  url: "/products/salem",
});

export default function SalemProductsPage() {
  return <SalemLanding path="/products/salem" />;
}
