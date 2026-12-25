import { Plus } from "lucide-react";
import { site } from "@/lib/site";

export type FaqItem = { q: string; a: string };

export const homeFaq: FaqItem[] = [
  {
    q: "Which oils do you make?",
    a: "Coconut oil (Arun Gold), groundnut oil (Gem), refined sunflower oil (Jayasakthi's Gold), rice bran, palm and cotton seed oils (Surya, Suriya, Nawin Gold), castor oil (Three Roses), and vanaspati and bakery shortening (Baker's Day, Baker's Choice).",
  },
  {
    q: "What pack sizes can I order?",
    a: "500 ml and 1 L pouches, 1 L bottles, 5 kg tins and 13 to 15 kg tins. Bakery fats come in 15 kg commercial packs.",
  },
  {
    q: "Do you supply in bulk outside Salem?",
    a: "Yes. We deliver across Tamil Nadu, including Salem, Namakkal, Erode and Coimbatore, and supply to wholesalers in other southern states.",
  },
  {
    q: "How do I get a price?",
    a: `Send the bulk quote form with the product, pack and quantity, or call ${site.phones[0].display}. Our sales desk replies on working days.`,
  },
  {
    q: "How do you keep the quality the same?",
    a: "Every batch is refined, filtered and packed in our own plant under ISO 9001:2015 manufacturing, and checked by our quality team before it is sealed.",
  },
];

export const companyFaq: FaqItem[] = [
  {
    q: "When was Sri Jayasakthi Edible Oils established?",
    a: `The company has made and supplied edible oils since ${site.since}, growing from a family oil shop into a refinery serving wholesalers, retailers and industrial buyers across South India.`,
  },
  {
    q: "What is your production capacity?",
    a: "3,000 tonnes a month of refined palm olein and other edible oils, plus 200 tonnes a month each of coconut oil and castor oil.",
  },
  {
    q: "Where are your products sold?",
    a: "Across Southern India through our distributor network, and directly to hotels, caterers, bakeries and retailers in and around Salem.",
  },
  {
    q: "Can I become a distributor?",
    a: "Yes. Send us your business name, district and the brands you want to carry through the contact form, and our sales team will call you.",
  },
  ...homeFaq.slice(1, 4),
];

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="rule-list">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex min-h-16 items-center justify-between gap-6 py-5 text-left">
            <h3 className="font-sans text-[1.075rem] font-semibold tracking-normal text-ink">
              {item.q}
            </h3>
            <span className="faq-icon inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors group-hover:border-ink">
              <Plus className="size-4" aria-hidden />
            </span>
          </summary>
          <p className="t-muted max-w-[46rem] pb-6 pr-12">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
