import type { Metadata } from "next";
import { SalemLanding } from "@/components/site/SalemLanding";
import { generateMetadata as generateBaseMetadata } from "@/lib/meta";

export const metadata: Metadata = generateBaseMetadata({
  title:
    "Best Edible Oils in Salem | Sri Jayasakthi Edible Oils - Premium Cooking Oils",
  description:
    "Buy edible oils in Salem, Tamil Nadu, direct from the maker. Sri Jayasakthi offers coconut, groundnut, sunflower and rice bran oils, castor oil and vanaspati. Factory prices since 1985.",
  keywords:
    "best edible oils Salem, buy cooking oil Salem, coconut oil Salem Tamil Nadu, groundnut oil shop Salem, sunflower oil near me Salem, bulk oil suppliers Salem Tamil Nadu, edible oil manufacturer Salem, wholesale oils Salem",
  url: "/salem",
});

export default function SalemPage() {
  return <SalemLanding path="/salem" />;
}
