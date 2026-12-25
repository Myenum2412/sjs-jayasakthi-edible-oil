import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { ShortlistView } from "./ShortlistView";

export const metadata: Metadata = {
  title: "Your shortlist | Sri Jayasakthi Edible Oils",
  robots: { index: false, follow: true },
};

export default function WishlistPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Shortlist" }]}
        title="Your shortlist"
        lead="The packs you saved while browsing. Send them to our sales desk in one request."
      />
      <section className="pb-[var(--section-y)]" aria-label="Saved products">
        <div className="wrap">
          <ShortlistView />
        </div>
      </section>
    </>
  );
}
