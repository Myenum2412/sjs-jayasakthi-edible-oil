import type { Product } from "@/data/products";

/** One source for every contact detail, link and grouping on the site. */
export const site = {
  name: "Sri Jayasakthi Edible Oils Pvt. Ltd.",
  shortName: "Sri Jayasakthi",
  since: 1985,
  email: "info@srijayasaktiedibileoils.com",
  phones: [
    { label: "Sales", display: "+91 94432 34992", tel: "+919443234992" },
    { label: "Office", display: "+91 94493 33991", tel: "+919449333991" },
    { label: "Dispatch", display: "+91 99446 34299", tel: "+919944634299" },
  ],
  whatsapp: "https://wa.me/919443234992",
  address: {
    lines: [
      "383/9, Pillayar Nagar, near Moola Pillaiyar Kovil",
      "Kandhampatty, Salem, Tamil Nadu 636005",
    ],
    street: "383/9, Pillayar Nagar, near Moola Pillaiyar Kovil, Kandhampatty",
    city: "Salem",
    region: "Tamil Nadu",
    postalCode: "636005",
    country: "IN",
    short: "Kandhampatty, Salem",
    maps: "https://maps.google.com/?q=Sri+Jayasakthi+Edible+Oils+Pvt+Ltd+Salem",
  },
  hours: "Monday to Saturday, 9 am to 6 pm",
  capacity: "3,000 tonnes a month",
} as const;

export const primaryAction = {
  label: "Request a bulk quote",
  href: "/bulk-order#quote",
} as const;

export const navItems = [
  { name: "Products", href: "/products" },
  { name: "Bulk orders", href: "/bulk-order" },
  { name: "Blog", href: "/blog" },
  { name: "About", href: "/about-us" },
  { name: "Contact", href: "/contact" },
] as const;

/** Customer-facing groups over the raw product categories. */
export const productGroups = [
  {
    id: "cooking-oils",
    name: "Cooking oils",
    blurb:
      "Coconut, groundnut, sunflower, rice bran, cotton seed and palm oils in pouches, bottles and tins.",
    categories: [
      "Coconut Oil",
      "Groundnut Oil",
      "Sunflower Oil",
      "Rice Bran Oil",
      "Cotton Seed Oil",
      "Refined Vegetable Oil",
      "Vegetable Oil",
    ],
    image: "/products/jayasakthis-15liter/jayasakthis-15liter-theme.webp",
    fit: "cover",
  },
  {
    id: "bakery-fats",
    name: "Bakery fats",
    blurb:
      "Vanaspati and cream-aerated shortening for biscuits, puffs and cakes, packed for commercial kitchens.",
    categories: ["Bakery Vanaspati", "Bakery Shortening"],
    image:
      "/products/Baker's-day-all-purpose-vanaspati/Baker's-day-all-purpose-vanaspati.webp",
    fit: "contain",
  },
  {
    id: "castor-oil",
    name: "Castor oil",
    blurb:
      "Three Roses pure castor oil, from 500 ml pouches to 15 kg tins, for home and industrial use.",
    categories: ["Castor Oil"],
    image: "/products/three-roses-15kg/three-roses-15kg-theme.webp",
    fit: "cover",
  },
] as const;

export type ProductGroupId = (typeof productGroups)[number]["id"];

export function groupOf(product: Product) {
  return productGroups.find((g) =>
    (g.categories as readonly string[]).includes(product.category ?? ""),
  );
}

const brands = [
  "Arun Gold",
  "Gem",
  "Three Roses",
  "Nawin Gold",
  "Suriya Drops",
  "Suriya",
  "Surya",
  "Sir Gold",
  "Jayasakthi's Gold",
  "Baker's Choice",
  "Baker's Day",
];

export function brandOf(product: Product) {
  const n = product.name
    .replace("Baker's Days", "Baker's Day")
    .replace("Sri Jayasakthi's Gold", "Jayasakthi's Gold");
  return (
    brands.find((b) => n.startsWith(b)) ?? n.split(" ").slice(0, 2).join(" ")
  );
}
