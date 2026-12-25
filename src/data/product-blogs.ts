import { productsData, type Product } from "@/data/products";
import { site } from "@/lib/site";

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogFaq = { q: string; a: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  category: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  keywords: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
  relatedProductSlugs?: string[];
  cta: { label: string; href: string; note: string };
};

type Angle = {
  key: string;
  title: (p: Product) => string;
  description: (p: Product) => string;
  category: string;
  keywords: (p: Product) => string[];
  sections: (p: Product) => BlogSection[];
  faqs: (p: Product) => { q: string; a: string }[];
};

const brandLine = "Sri Jayasakthi Edible Oils";

function lc(s: string) { return s.toLowerCase(); }
function cityRegion() { return "Salem, Tamil Nadu"; }

function baseKeywords(p: Product): string[] {
  const name = p.name;
  const cat = p.category || "edible oil";
  return [
    name,
    `${name} price`,
    `${name} ${p.size}`,
    `${cat} in Tamil Nadu`,
    `${cat} supplier in Salem`,
    `buy ${lc(name)} online enquiry`,
    `${cat} for Indian cooking`,
    `${cat} wholesale India`,
  ];
}

function isCoconut(p: Product) { return /coconut/i.test(p.category || p.name); }
function isGroundnut(p: Product) { return /groundnut/i.test(p.category || p.name); }
function isSunflower(p: Product) { return /sunflower/i.test(p.category || p.name); }
function isRiceBran(p: Product) { return /rice bran/i.test(p.category || p.name); }
function isCastor(p: Product) { return /castor/i.test(p.category || p.name); }
function isVanaspati(p: Product) { return /vanaspati/i.test(p.category || p.name); }
function isShortening(p: Product) { return /shortening/i.test(p.category || p.name); }
function isBakery(p: Product) { return isVanaspati(p) || isShortening(p); }
function isRefined(p: Product) { return /refined|palmolein|vegetable/i.test((p.category || "") + " " + (p.type || "") + " " + p.name); }

function cookingUses(p: Product): string[] {
  if (isCoconut(p)) return ["tempering for South Indian dishes", "chutney and poriyal preparation", "traditional home cooking", "appam and stew recipes where coconut flavour suits"];
  if (isGroundnut(p)) return ["everyday tadka and sauteing", "South Indian curries and gravies", "deep frying snacks like vadai and bajji", "traditional Tamil Nadu-style cooking"];
  if (isSunflower(p)) return ["everyday home cooking", "deep frying and shallow frying", "restaurant and catering prep", "neutral-taste recipes where spices should stand out"];
  if (isRiceBran(p)) return ["high-heat cooking and frying", "hotel and catering kitchens", "everyday curries and stir-fries", "bulk food preparation"];
  if (isCastor(p)) return ["traditional household uses", "hair and skin care routines (external use)", "industrial and commercial applications", "Ayurvedic/traditional use contexts where appropriate"];
  if (isVanaspati(p)) return ["puff pastry and layered bakery items", "biscuits, cookies, and khari", "commercial bakery production", "sweets and food preparations requiring workable fat"];
  if (isShortening(p)) return ["cakes, creams, and icing", "bakery shortening applications", "biscuits and cookies", "commercial bakery batches requiring aeration"];
  if (isRefined(p)) return ["deep frying for snacks and catering", "high-volume restaurant cooking", "everyday curries and gravies", "bulk kitchen preparation"];
  return ["everyday cooking", "frying and sauteing", "home and commercial kitchen use", "traditional Indian recipes"];
}

function regionalLine(p: Product): string {
  const cat = p.category || "edible oil";
  return `In South India, including Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana, ${cat.toLowerCase()} is selected based on taste, cooking method, and local food habits. ${p.name} from ${brandLine} is supplied from ${cityRegion()} for households and business buyers across these markets.`;
}

function productFact(p: Product): string {
  return `${p.name} is a ${p.type || p.category || "food product"} from ${brandLine}, available in ${p.size} pack size.`;
}

function safeBenefits(p: Product): string[] {
  return (p.benefits || []).slice(0, 4).map((b) => b.replace(/^Benefits?:\s*/i, ""));
}

function makeSlug(p: Product, suffix: string) {
  return `${p.slug}-${suffix}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function commonCTA(p: Product) {
  return { label: `Enquire about ${p.name}`, href: `/bulk-order?product=${encodeURIComponent(p.name)}#quote`, note: `Need ${p.name} for home, retail, or bulk supply? Contact Sri Jayasakthi Edible Oils for pack and order details.` };
}

function categoryCompare(p: Product): string {
  if (isCoconut(p)) return "groundnut oil or refined sunflower oil";
  if (isGroundnut(p)) return "sunflower oil";
  if (isSunflower(p)) return "groundnut oil or rice bran oil";
  if (isRiceBran(p)) return "sunflower oil or palmolein";
  if (isCastor(p)) return "other household oils (for different uses)";
  if (isVanaspati(p)) return "bakery shortening or butter-based fats";
  if (isShortening(p)) return "vanaspati";
  return "other common cooking oils";
}

function storageTips(p: Product): string[] {
  const base = [
    "Store in a cool, dry place away from direct sunlight.",
    "Keep the cap/lid tightly closed after every use.",
    "Use a clean, dry spoon or ladle to avoid moisture contamination.",
    "Buy a pack size that matches your monthly usage for better freshness.",
  ];
  if (isBakery(p)) base.unshift("Keep bakery fat packs sealed and away from heat to maintain texture and workability.");
  if (isCastor(p)) base.unshift("Store castor oil upright and keep the pack sealed to prevent spills and contamination.");
  return base;
}

const angles: Angle[] = [
  {
    key: "buying-guide",
    title: (p) => `${p.name} Buying Guide: How to Choose the Right ${p.category} in India`,
    description: (p) => `Buying guide for ${p.name}. Learn how to choose the right ${p.category?.toLowerCase() || "edible oil"} for home or business use in India, with pack size, uses, and enquiry tips.`,
    category: "Buying Guide",
    keywords: (p) => [...baseKeywords(p), `how to choose ${lc(p.category || "edible oil")}`, `best ${lc(p.category || "edible oil")} in India`, `${p.name} buying guide`],
    sections: (p) => [
      { heading: `What to know before buying ${p.name}`, paragraphs: [productFact(p), `${p.description.split(". ").slice(0,2).join(". ")}.`], bullets: safeBenefits(p) },
      { heading: "How to choose based on your use", paragraphs: [`The right ${p.category?.toLowerCase() || "oil"} depends on your cooking or business need. For ${p.name}, common uses include ${cookingUses(p).slice(0,3).join(", ")}.`, regionalLine(p)] },
      { heading: "Pack size and buying checklist", paragraphs: ["Before placing an order, check the pack size, application, and delivery needs."], bullets: [`Choose ${p.size} if it matches your usage volume.`, "Confirm label details, manufacturer name, and packaging condition.", "For bulk orders, ask about delivery schedule and regular supply.", "Store properly after opening to maintain quality."] },
    ],
    faqs: (p) => [
      { q: `What is ${p.name} used for?`, a: `${p.name} is commonly used for ${cookingUses(p).slice(0,2).join(" and ")}. The best use depends on your recipe or business requirement.` },
      { q: `What pack size is available for ${p.name}?`, a: `${p.name} is listed in ${p.size} pack size on our website. For other pack options in the same range, contact our sales team.` },
      { q: `Can I buy ${p.name} in bulk?`, a: `Yes. Sri Jayasakthi Edible Oils supplies products for retailers, wholesalers, hotels, caterers, and food businesses. Use the bulk order form or call the sales team.` },
    ],
  },
  {
    key: "cooking-uses",
    title: (p) => `How to Use ${p.name} in Everyday Indian Cooking`,
    description: (p) => `Practical ways to use ${p.name} in Indian cooking. Learn suitable dishes, cooking methods, and tips for home kitchens and food businesses.`,
    category: "Cooking Uses",
    keywords: (p) => [...baseKeywords(p), `${p.name} uses`, `${p.name} cooking`, `how to use ${lc(p.category || "oil")}`],
    sections: (p) => [
      { heading: `Everyday uses of ${p.name}`, paragraphs: [productFact(p), `For daily cooking, ${p.name} can be used for ${cookingUses(p).join(", ")}.`] },
      { heading: "Tips for better results", paragraphs: ["Use the right amount for the recipe and avoid overheating oil. For frying, heat oil gradually and cook in batches so temperature stays stable.", "For businesses, standardising the oil you use helps keep taste and texture consistent across servings."] },
      { heading: "Home and commercial kitchen use", paragraphs: [regionalLine(p), "If you run a restaurant, bakery, or catering service, choose a pack size that matches your daily consumption and storage space."] },
    ],
    faqs: (p) => [
      { q: `Is ${p.name} suitable for daily cooking?`, a: `${p.name} can be used for suitable everyday cooking applications such as ${cookingUses(p).slice(0,2).join(" and ")}. Choose based on your recipe and taste preference.` },
      { q: `Can restaurants use ${p.name}?`, a: `Yes, many food businesses choose oils based on menu, volume, and consistency. Contact Sri Jayasakthi for bulk supply details.` },
    ],
  },
  {
    key: "recipes",
    title: (p) => `Indian Recipes & Cooking Ideas Using ${p.name}`,
    description: (p) => `Recipe ideas and cooking uses for ${p.name}. Discover Indian dishes and practical kitchen tips for using ${p.category?.toLowerCase() || "this oil"} well.`,
    category: "Recipes",
    keywords: (p) => [...baseKeywords(p), `${lc(p.category || "oil")} recipes`, `Indian recipes with ${lc(p.category || "oil")}`, `${p.name} recipes`],
    sections: (p) => [
      { heading: `Recipe ideas with ${p.name}`, paragraphs: [`${p.name} works well in recipes where ${p.category?.toLowerCase() || "edible oil"} is normally used. Depending on the dish, it can support ${cookingUses(p).slice(0,3).join(", ")}.`, isCoconut(p) ? "Try it in coconut chutney tempering, vegetable poriyal, avial-style preparations, and traditional South Indian curries where coconut aroma is desired." : isGroundnut(p) ? "Try it in peanut-flavoured tempering, poriyal, sambar tadka, pakoda frying, and everyday Tamil Nadu meals." : isSunflower(p) ? "Try it in crispy dosai-side potato masala, poori frying, vegetable stir-fries, and everyday gravies where a neutral oil is preferred." : isVanaspati(p) || isShortening(p) ? "Try it in bakery-style puffs, khari biscuits, cookies, and layered dough products where texture and handling matter." : "Try it in everyday Indian dishes, frying recipes, and commercial kitchen preparations where consistent performance matters."] },
      { heading: "Simple cooking tips", paragraphs: ["Measure oil by recipe need rather than habit. This helps keep taste balanced and avoids waste.", "For frying, maintain steady heat and avoid crowding the pan. For baking/commercial prep, follow the fat quantity recommended in your formula."] },
      { heading: "Serving homes and food businesses", paragraphs: [regionalLine(p), `For regular use, choose the ${p.size} pack or ask about other available sizes from Sri Jayasakthi.`] },
    ],
    faqs: (p) => [
      { q: `Which dishes can I make with ${p.name}?`, a: `You can use ${p.name} in dishes that suit ${cookingUses(p).slice(0,3).join(", ")}. The exact fit depends on taste and cooking method.` },
      { q: `Is ${p.name} good for South Indian recipes?`, a: `Yes, it can be used in suitable South Indian recipes depending on the product type and flavour profile. ${regionalLine(p)}` },
    ],
  },
  {
    key: "frying-guide",
    title: (p) => isBakery(p) ? `${p.name} for Bakery Texture: Puff, Biscuit & Dough Guide` : `${p.name} for Frying & High-Heat Cooking: Practical Guide`,
    description: (p) => isBakery(p) ? `How ${p.name} supports bakery texture in puffs, biscuits, and commercial dough preparation. Practical buying and usage tips.` : `Learn how ${p.name} performs for frying and high-heat Indian cooking, with practical tips for homes, restaurants, and caterers.`,
    category: "Frying & Bakery Guide",
    keywords: (p) => [...baseKeywords(p), isBakery(p) ? `${p.name} for puffs` : `${p.name} for frying`, isBakery(p) ? `bakery vanaspati for biscuits` : `best oil for deep frying`],
    sections: (p) => [
      { heading: isBakery(p) ? `Why ${p.name} is used in bakery work` : `Using ${p.name} for frying`, paragraphs: [productFact(p), isBakery(p) ? `${p.name} is used in bakery applications where texture, layering, and workability matter. It is commonly used for ${cookingUses(p).slice(0,3).join(", ")}.` : `For frying, kitchens need stable heat performance and consistent results. ${p.name} can be considered for ${cookingUses(p).slice(0,3).join(", ")} depending on your menu.`] },
      { heading: "Practical tips", paragraphs: isBakery(p) ? ["Follow your recipe/formula quantities and keep fat at the right working condition for your process.", "For consistent output, use the same product grade and supplier across batches."] : ["Heat oil gradually and avoid smoking. Fry in small batches to maintain temperature.", "Use a clean strainer and store used oil safely only if your kitchen practice allows it; for best quality, avoid repeated overheating."] },
      { heading: "Commercial kitchen advice", paragraphs: [isBakery(p) ? "Bakeries and food manufacturers should plan stock by batch volume and peak-season demand." : "Restaurants and caterers should standardise oil for menu consistency and cost control.", `Contact Sri Jayasakthi for ${p.name} bulk supply in ${p.size} or related pack options.`] },
    ],
    faqs: (p) => [
      { q: isBakery(p) ? `Is ${p.name} suitable for puffs and biscuits?` : `Can ${p.name} be used for deep frying?`, a: isBakery(p) ? `${p.name} is intended for bakery/food applications such as ${cookingUses(p).slice(0,2).join(" and ")}. Confirm suitability for your exact recipe.` : `${p.name} can be used for suitable frying applications depending on the recipe and kitchen practice. Avoid overheating and follow safe frying habits.` },
      { q: `Do you supply ${p.name} in bulk?`, a: `Yes. Sri Jayasakthi supplies ${p.name} for business buyers. Request a quote for pricing and delivery details.` },
    ],
  },
];

function makeAngles(p: Product): Angle[] {
  const cat = p.category || "edible oil";
  const uses = cookingUses(p);
  const cmp = categoryCompare(p);
  const more: Angle[] = [
    {
      key: "storage-guide",
      title: () => `How to Store ${p.name} Properly: Freshness & Safety Tips`,
      description: () => `Storage guide for ${p.name}. Learn how to keep ${cat.toLowerCase()} fresh, avoid contamination, and manage stock for home or business.`,
      category: "Storage Tips",
      keywords: () => [...baseKeywords(p), `how to store ${lc(cat)}`, `${p.name} storage`, `${lc(cat)} shelf life tips`],
      sections: () => [
        { heading: `Storage basics for ${p.name}`, paragraphs: [productFact(p), "Proper storage protects quality, flavour, and usability. Whether you buy one pack or bulk tins, simple habits make a big difference."] , bullets: storageTips(p)},
        { heading: "Stock rotation for shops and kitchens", paragraphs: ["Use first-in, first-out stock rotation. Check packs on delivery and keep purchase records for bulk orders.", regionalLine(p)] },
      ],
      faqs: () => [
        { q: `How should I store ${p.name} after opening?`, a: `Keep ${p.name} tightly closed in a cool, dry place away from sunlight. Use a clean, dry utensil each time.` },
        { q: `Is ${p.size} a good pack for regular use?`, a: `It depends on consumption. ${p.size} works well when your usage matches the pack size so the product is used while fresh.` },
      ],
    },
    {
      key: "restaurant-caterers",
      title: () => `${p.name} for Restaurants, Hotels & Caterers: Bulk Supply Guide`,
      description: () => `Bulk buying guide for ${p.name} for restaurants, hotels, and caterers in India. Learn pack planning, consistency, and supply enquiries.`,
      category: "Bulk Supply",
      keywords: () => [...baseKeywords(p), `${lc(cat)} for restaurants`, `${lc(cat)} for caterers`, `bulk ${lc(cat)} supplier Tamil Nadu`],
      sections: () => [
        { heading: `Why food businesses choose ${p.name}`, paragraphs: [`Food businesses need consistent quality, predictable supply, and the right pack size. ${p.name} is available in ${p.size} and can be used for ${uses.slice(0,2).join(" and ")}.`, "For hotels and caterers, using the same product consistently helps maintain taste across batches."] },
        { heading: "How to plan bulk orders", paragraphs: ["Estimate weekly consumption, storage space, and peak-season demand. Confirm delivery schedule and contact point for repeat orders."], bullets: ["Set a par stock level for busy days.", "Store tins/cartons in a dry, shaded area.", "Use clean dispensing practices in the kitchen.", "Request a quote based on quantity and delivery location."] },
      ],
      faqs: () => [
        { q: `Can hotels and caterers buy ${p.name} in bulk?`, a: `Yes. Sri Jayasakthi Edible Oils supplies ${p.name} to business buyers. Use the bulk quote form for quantity and delivery details.` },
        { q: `What should I share when requesting a quote?`, a: `Share product name (${p.name}), pack size, quantity, delivery location, and how often you need supply.` },
      ],
    },
    {
      key: "home-kitchen",
      title: () => `${p.name} for Home Kitchens: Everyday Use, Taste & Value`,
      description: () => `A home-kitchen guide for ${p.name}. Learn everyday uses, pack selection, and practical tips for Indian families.`,
      category: "Home Kitchen",
      keywords: () => [...baseKeywords(p), `${p.name} for home`, `best ${lc(cat)} for family cooking`, `${lc(cat)} for daily use`],
      sections: () => [
        { heading: `Is ${p.name} right for your home kitchen?`, paragraphs: [productFact(p), `For families, ${p.name} can be used for ${uses.slice(0,3).join(", ")}. The right choice depends on the dishes you cook most.`] },
        { heading: "Practical home tips", paragraphs: ["Start with a pack size that fits your monthly use. Keep oil away from stove heat and sunlight, and use a dry spoon.", regionalLine(p)] },
      ],
      faqs: () => [
        { q: `Which family dishes suit ${p.name}?`, a: `${p.name} works well for ${uses.slice(0,2).join(" and ")}. It can also be used for other suitable household recipes.` },
        { q: `How do I choose the right pack size?`, a: `Choose a pack you can finish comfortably while fresh. Smaller packs suit occasional use; larger packs suit frequent cooking or joint families.` },
      ],
    },
    {
      key: "comparison",
      title: () => `${p.name} vs ${cmp}: Which One Should You Choose?`,
      description: () => `Compare ${p.name} with ${cmp} for Indian cooking and business use. Understand taste, use-cases, and how to choose.`,
      category: "Comparison",
      keywords: () => [...baseKeywords(p), `${p.name} vs ${cmp}`, `${lc(cat)} comparison`, `which ${lc(cat)} is better`],
      sections: () => [
        { heading: `${p.name} and ${cmp}: the real difference`, paragraphs: [`Choosing between ${p.name} and ${cmp} depends on flavour, cooking method, and menu. ${p.name} is commonly used for ${uses.slice(0,2).join(" and ")}.`, `A neutral option may suit varied dishes, while a stronger-flavour oil may suit traditional recipes. The best choice is the one that fits your kitchen's actual use.`] },
        { heading: "How to decide", paragraphs: ["Consider taste, heat performance, consumption volume, and customer preference (for businesses)."], bullets: [`Choose ${p.name} when it matches your recipe and usage needs.`, `Choose ${cmp} when your menu or taste preference calls for it.`, "For commercial kitchens, run a small trial before switching fully."] },
      ],
      faqs: () => [
        { q: `Can I switch from ${cmp} to ${p.name}?`, a: `In many cases yes, but test with your regular dishes first. Taste and cooking behaviour can differ by oil type.` },
        { q: `Which is better for business kitchens?`, a: `The better option depends on menu, frying volume, and consistency needs. Contact Sri Jayasakthi for product guidance and bulk supply.` },
      ],
    },
    {
      key: "quality-check",
      title: () => `How to Identify Quality ${cat}: What to Check Before Buying ${p.name}`,
      description: () => `Quality checklist for buying ${p.name}. Learn what to check on labels, packaging, supplier trust, and storage before ordering.`,
      category: "Quality Guide",
      keywords: () => [...baseKeywords(p), `how to identify pure ${lc(cat)}`, `quality ${lc(cat)}`, `${p.name} original`],
      sections: () => [
        { heading: `Quality checks for ${p.name}`, paragraphs: [productFact(p), "When buying edible oil, focus on verifiable details: manufacturer, packaging, pack size, and supplier reliability. Avoid vague claims and always buy from trusted sources."] , bullets: ["Check manufacturer name and address on the label.", "Inspect seal, cap, and tin/carton condition.", "Confirm pack size and product name clearly.", "Ask for invoice and delivery details for bulk orders.", "Store correctly after purchase."]},
        { heading: "Why supplier reliability matters", paragraphs: [`For regular household or business use, consistency matters as much as the first purchase. Sri Jayasakthi Edible Oils manufactures and packs products in ${cityRegion()}.`, "For bulk buyers, a reliable local supplier reduces stock-outs and quality variation."] },
      ],
      faqs: () => [
        { q: `How do I buy genuine ${p.name}?`, a: `Buy from trusted sellers/distributors and check packaging, label details, and manufacturer information. For direct bulk enquiries, contact Sri Jayasakthi.` },
        { q: `What details should be on the label?`, a: `Look for product name, pack size, manufacturer details, and batch/packaging information. Keep the invoice for business purchases.` },
      ],
    },
    {
      key: "tamil-nadu",
      title: () => `${p.name} in Tamil Nadu: Uses, Local Demand & Buying Guide`,
      description: () => `Guide to ${p.name} for Tamil Nadu buyers. Learn local cooking uses, bulk supply options, and how to enquire in Salem and nearby markets.`,
      category: "Tamil Nadu",
      keywords: () => [...baseKeywords(p), `${lc(cat)} in Tamil Nadu`, `${p.name} Salem`, `${lc(cat)} supplier Tamil Nadu`, `${lc(cat)} Madurai Coimbatore Chennai`],
      sections: () => [
        { heading: `${p.name} for Tamil Nadu kitchens`, paragraphs: [`Tamil Nadu kitchens use ${cat.toLowerCase()} for a range of dishes depending on taste and tradition. ${p.name} can be used for ${uses.slice(0,3).join(", ")}.`, `Sri Jayasakthi manufactures and supplies from ${cityRegion()}, supporting buyers in Salem and across Tamil Nadu.`] },
        { heading: "Local supply and bulk enquiries", paragraphs: ["For retailers, hotels, caterers, and distributors, local supply means faster coordination and repeat-order support."], bullets: ["Share your location and required quantity.", "Confirm pack size and delivery schedule.", "Ask for regular supply options for business use."] },
      ],
      faqs: () => [
        { q: `Do you supply ${p.name} across Tamil Nadu?`, a: `Sri Jayasakthi supplies from Salem, Tamil Nadu. Contact the sales team for delivery coverage and bulk order details.` },
        { q: `Is ${p.name} available for Salem businesses?`, a: `Yes. Salem businesses can enquire for retail or bulk supply, including regular orders for kitchens and shops.` },
      ],
    },
    {
      key: "south-india",
      title: () => `${p.name} for South Indian Markets: Kerala, Karnataka, Andhra & Telangana Guide`,
      description: () => `How ${p.name} fits South Indian cooking and trade needs across Kerala, Karnataka, Andhra Pradesh, and Telangana. Bulk enquiry guide included.`,
      category: "Regional Markets",
      keywords: () => [...baseKeywords(p), `${lc(cat)} Kerala`, `${lc(cat)} Karnataka`, `${lc(cat)} Andhra Pradesh`, `${lc(cat)} Telangana`, `${lc(cat)} South India`],
      sections: () => [
        { heading: `${p.name} across South Indian food cultures`, paragraphs: [`South Indian cooking varies by state, but quality and consistency matter everywhere. ${p.name} can support ${uses.slice(0,2).join(" and ")} in homes and food businesses.`, "Kerala, Karnataka, Andhra Pradesh, and Telangana buyers often look for reliable suppliers who can provide consistent packs and repeat supply."] },
        { heading: "Trade and distributor enquiries", paragraphs: ["If you are a distributor or retailer in South India, share your location, product requirement, and expected monthly volume."], bullets: ["Confirm product and pack size.", "Ask about dispatch timelines.", "Plan recurring orders for stable stock."] },
      ],
      faqs: () => [
        { q: `Can distributors outside Tamil Nadu enquire for ${p.name}?`, a: `Yes. Contact Sri Jayasakthi with your location and volume requirement to discuss supply.` },
        { q: `Which uses are common for ${p.name} in South India?`, a: `Common uses include ${uses.slice(0,3).join(", ")} depending on local food habits.` },
      ],
    },
    {
      key: "healthy-practices",
      title: () => `Smart Cooking Practices with ${p.name}: Balanced Everyday Use`,
      description: () => `Practical, balanced cooking tips for using ${p.name} in everyday Indian meals. No medical claims, just useful kitchen habits.`,
      category: "Healthy Cooking Practices",
      keywords: () => [...baseKeywords(p), `healthy cooking with ${lc(cat)}`, `how much ${lc(cat)} to use`, `${p.name} daily cooking tips`],
      sections: () => [
        { heading: `Balanced use of ${p.name} in daily cooking`, paragraphs: [`Good cooking is about balance. ${p.name} can be used in appropriate quantities for ${uses.slice(0,2).join(" and ")}.`, "Instead of overusing oil, measure by recipe and cooking method. Use fresh ingredients, avoid overheating, and store oil properly."] },
        { heading: "Kitchen habits that matter", paragraphs: ["Small habits improve everyday food quality without making unrealistic claims."], bullets: ["Measure oil instead of free-pouring.", "Avoid overheating until smoking.", "Use clean, dry utensils.", "Rotate stock and use fresh packs."] },
      ],
      faqs: () => [
        { q: `How much ${p.name} should I use?`, a: `Use the amount your recipe needs. The right quantity depends on the dish, number of servings, and cooking method.` },
        { q: `Is ${p.name} suitable for everyday meals?`, a: `${p.name} can be used for suitable everyday dishes. For specific dietary advice, consult a qualified nutrition professional.` },
      ],
    },
    {
      key: "festive-cooking",
      title: () => `${p.name} for Festive & Special-Occasion Cooking in India`,
      description: () => `Use ${p.name} for festive Indian cooking and special occasions. Planning, quantity, and buying tips for homes and caterers.`,
      category: "Festive Cooking",
      keywords: () => [...baseKeywords(p), `${lc(cat)} for festive cooking`, `${p.name} for festival snacks`, `bulk ${lc(cat)} for catering`],
      sections: () => [
        { heading: `Festive cooking with ${p.name}`, paragraphs: [`Festive cooking often means larger quantities and more frying or batch preparation. ${p.name} can be used for ${uses.slice(0,3).join(", ")} depending on your menu.`, "Plan oil quantity in advance to avoid last-minute shortages during festivals, weddings, and family functions."] },
        { heading: "Planning for events and catering", paragraphs: ["For caterers, estimate oil by menu and guest count. Keep extra stock for peak demand.", `Sri Jayasakthi can support bulk enquiries for ${p.name} from ${cityRegion()}.`] },
      ],
      faqs: () => [
        { q: `How do I plan ${p.name} quantity for a function?`, a: `Estimate based on menu items, guest count, and cooking method. For large orders, contact the sales team for pack planning.` },
        { q: `Can I place a bulk order before festival season?`, a: `Yes. It is better to enquire early so stock and delivery can be planned.` },
      ],
    },
    {
      key: "wholesale-distributor",
      title: () => `${p.name} Wholesale & Distributor Guide in India`,
      description: () => `Wholesale and distributor guide for ${p.name}. Learn how retailers and distributors can enquire, plan stock, and source from Sri Jayasakthi.`,
      category: "Wholesale",
      keywords: () => [...baseKeywords(p), `${p.name} wholesale`, `${lc(cat)} distributor India`, `${lc(cat)} wholesale Tamil Nadu`],
      sections: () => [
        { heading: `Wholesale supply of ${p.name}`, paragraphs: [`Retailers and distributors looking for ${cat.toLowerCase()} supply need consistent packaging, clear communication, and repeat availability. ${productFact(p)}`, `Sri Jayasakthi Edible Oils supplies from ${cityRegion()} and handles bulk enquiries for trade buyers.`] },
        { heading: "What distributors should confirm", paragraphs: ["Before onboarding a product, confirm movement, pack size, margin structure, and delivery schedule."], bullets: ["Product name and pack size.", "Expected monthly volume.", "Delivery location and frequency.", "Billing and dispatch contact."] },
      ],
      faqs: () => [
        { q: `How can I become a distributor for ${p.name}?`, a: `Contact Sri Jayasakthi with your business name, location, and expected volume. The sales team will guide you.` },
        { q: `Is ${p.name} available for wholesale orders?`, a: `Yes. Bulk and trade enquiries can be placed through the bulk order page or by phone.` },
      ],
    },
    {
      key: "pack-size-guide",
      title: () => `${p.name} Pack Size Guide: Which ${p.size} or Other Pack Is Right?`,
      description: () => `Pack size guide for ${p.name}. Choose the right pack for home use, retail shelves, or commercial kitchens.`,
      category: "Pack Size Guide",
      keywords: () => [...baseKeywords(p), `${p.name} ${p.size} pack`, `${lc(cat)} pack sizes`, `which ${lc(cat)} pack to buy`],
      sections: () => [
        { heading: `Choosing the right pack for ${p.name}`, paragraphs: [productFact(p), "Pack size affects freshness, storage, and value. Smaller packs suit homes and low-volume use. Larger tins suit restaurants, caterers, and distributors."] },
        { heading: "Pack selection by buyer type", paragraphs: ["Match the pack to your actual usage cycle."], bullets: ["Homes: choose a size you can finish comfortably.", "Retailers: stock fast-moving sizes.", "Restaurants/caterers: use larger packs for volume and consistency.", "Distributors: plan mixed loads based on local demand."] },
      ],
      faqs: () => [
        { q: `Is ${p.name} ${p.size} suitable for business use?`, a: `Yes, ${p.size} is suitable when your consumption matches that volume. Contact sales for other available sizes in the same range.` },
        { q: `How do I choose between small and large packs?`, a: `Base it on usage frequency, storage space, and freshness. Businesses usually prefer larger packs.` },
      ],
    },
    {
      key: "common-mistakes",
      title: () => `Common Mistakes to Avoid When Using ${p.name}`,
      description: () => `Avoid common mistakes when buying, storing, and using ${p.name}. Practical tips for better cooking and less waste.`,
      category: "Kitchen Tips",
      keywords: () => [...baseKeywords(p), `mistakes using ${lc(cat)}`, `${p.name} tips`, `how to use ${lc(cat)} correctly`],
      sections: () => [
        { heading: `Mistakes people make with ${p.name}`, paragraphs: [`Even good ${cat.toLowerCase()} can underperform if stored or used poorly. Here are common mistakes to avoid with ${p.name}.`], bullets: ["Buying a pack too large for your usage.", "Storing near stove heat or sunlight.", "Using wet spoons/ladles.", "Overheating oil during frying.", "Switching products frequently in commercial kitchens."] },
        { heading: "Simple fixes", paragraphs: ["Use the right pack, store properly, and follow a consistent cooking process. For bulk users, set a reorder schedule.", `For product or supply questions about ${p.name}, contact Sri Jayasakthi.`] },
      ],
      faqs: () => [
        { q: `Can poor storage affect ${p.name}?`, a: `Yes. Heat, light, and moisture can reduce quality over time. Proper storage helps maintain freshness.` },
        { q: `What is the biggest buying mistake?`, a: `Buying the wrong pack size or from an unreliable source. Choose a trusted supplier and a size that fits your usage.` },
      ],
    },
    {
      key: "business-use",
      title: () => isBakery(p) ? `${p.name} for Bakeries & Food Manufacturers: Commercial Buying Guide` : `${p.name} for Bulk Food Businesses: Commercial Use Guide`,
      description: () => `Commercial guide for ${p.name}. Learn how food businesses can use, store, and source this product reliably.`,
      category: "Commercial Use",
      keywords: () => [...baseKeywords(p), `${p.name} for business`, `${lc(cat)} for food business`, `commercial ${lc(cat)} supplier`],
      sections: () => [
        { heading: `${p.name} in commercial operations`, paragraphs: [productFact(p), `Commercial buyers use ${p.name} for ${uses.slice(0,3).join(", ")}. The main priorities are consistency, supply reliability, and correct pack handling.`] },
        { heading: "Procurement checklist", paragraphs: ["Use a simple procurement process to avoid stock-outs and quality issues."], bullets: ["Confirm product spec and pack size.", "Set reorder level and lead time.", "Inspect deliveries.", "Keep supplier contact for urgent orders."] },
      ],
      faqs: () => [
        { q: `Is ${p.name} suitable for commercial buyers?`, a: `Yes. Sri Jayasakthi supplies ${p.name} to trade and food-business buyers. Enquire for bulk pricing and delivery.` },
        { q: `How often should businesses reorder?`, a: `Reorder based on weekly consumption, storage space, and lead time. Regular schedules work best.` },
      ],
    },
    {
      key: "price-value",
      title: () => `${p.name} Price & Value Guide: What Affects Cost and How to Get a Quote`,
      description: () => `Understand what affects ${p.name} pricing and value. Get practical tips for requesting a bulk quote from Sri Jayasakthi.`,
      category: "Price & Value",
      keywords: () => [...baseKeywords(p), `${p.name} price in Tamil Nadu`, `${p.name} bulk price`, `${lc(cat)} wholesale price`],
      sections: () => [
        { heading: `What affects ${p.name} pricing`, paragraphs: [`Pricing for ${p.name} can vary by pack size, order quantity, delivery location, and market conditions. Instead of relying on outdated price lists, request a current quote.`, "For businesses, value also includes consistency, delivery reliability, and reduced wastage."] },
        { heading: "How to get the best value", paragraphs: ["Compare like-for-like pack sizes and confirm delivery terms."], bullets: ["Request quote with exact quantity and location.", "Ask about repeat-order supply.", "Choose the right pack size to reduce waste.", "Evaluate supplier reliability, not just rate."] },
      ],
      faqs: () => [
        { q: `How can I get today's price for ${p.name}?`, a: `Use the bulk quote form or call Sri Jayasakthi sales. Share product, pack size, quantity, and delivery location.` },
        { q: `Do bulk orders get better value?`, a: `Bulk orders can improve procurement efficiency. Final pricing depends on quantity, location, and current market conditions.` },
      ],
    },
    {
      key: "customer-faqs",
      title: () => `${p.name} FAQs: Common Questions from Buyers in India`,
      description: () => `Answers to common questions about ${p.name}, including uses, pack size, storage, and bulk ordering in India.`,
      category: "Buyer FAQs",
      keywords: () => [...baseKeywords(p), `${p.name} FAQs`, `${p.name} questions`, `buy ${lc(cat)} India`],
      sections: () => [
        { heading: `Common buyer questions about ${p.name}`, paragraphs: [productFact(p), `Buyers usually ask about uses, pack size, storage, and supply. This guide answers the most common questions about ${p.name}.`] },
        { heading: "Quick buying advice", paragraphs: ["If you are unsure which product fits your need, share your cooking or business use case with the supplier before ordering.", `For ${p.name}, you can enquire with Sri Jayasakthi for retail or bulk requirements.`] },
      ],
      faqs: () => [
        { q: `What is ${p.name}?`, a: p.description.split(". ").slice(0,2).join(". ") + "." },
        { q: `Where can ${p.name} be used?`, a: `It can be used for ${uses.join(", ")} depending on the application.` },
        { q: `How do I order ${p.name}?`, a: `Use the bulk order page, call the sales team, or send a WhatsApp enquiry.` },
      ],
    },
    {
      key: "why-srijayasakthi",
      title: () => `Why Choose ${p.name} from Sri Jayasakthi Edible Oils?`,
      description: () => `Why buyers choose ${p.name} from Sri Jayasakthi Edible Oils in Salem, Tamil Nadu. Verified company facts, uses, and supply support.`,
      category: "Brand & Trust",
      keywords: () => [...baseKeywords(p), `Sri Jayasakthi ${lc(cat)}`, `trusted ${lc(cat)} manufacturer Salem`, `${p.name} supplier Salem`],
      sections: () => [
        { heading: `Why buyers consider ${p.name}`, paragraphs: [productFact(p), `Sri Jayasakthi Edible Oils has manufactured edible oil products since ${site.since} from ${cityRegion()}. The company supplies cooking oils, castor oil, and bakery fats for homes and business buyers.`] },
        { heading: "What you can expect", paragraphs: ["Choose a supplier based on verifiable facts and fit for your use case."], bullets: [`Product: ${p.name} (${p.size}).`, "Manufactured/supplied by Sri Jayasakthi Edible Oils, Salem, Tamil Nadu.", "Retail and bulk enquiry support.", "Product range covers cooking oils, castor oil, and bakery fats."] },
        { heading: "Next step", paragraphs: [`If ${p.name} fits your cooking or business need, request a quote or contact the sales team for availability and delivery details.`] },
      ],
      faqs: () => [
        { q: `Who makes ${p.name}?`, a: `${p.name} is supplied by Sri Jayasakthi Edible Oils, based in Salem, Tamil Nadu.` },
        { q: `How do I contact Sri Jayasakthi for ${p.name}?`, a: `Call ${site.phones[0].display} or use the bulk order/contact form on the website.` },
      ],
    },
  ];
  return [...angles, ...more];
}

function pad(n: number) { return String(n).padStart(2, "0"); }
function dateFor(index: number): string {
  // Spread posts across 2026-01..2026-12 deterministically
  const day = (index % 28) + 1;
  const month = (Math.floor(index / 28) % 12) + 1;
  return `2026-${pad(month)}-${pad(day)}`;
}

export function generateProductBlogs(): BlogPost[] {
  const posts: BlogPost[] = [];
  let idx = 0;
  for (const p of productsData) {
    const as = makeAngles(p);
    // ensure exactly 20
    const list = as.slice(0, 20);
    for (const a of list) {
      const d = dateFor(idx);
      posts.push({
        slug: makeSlug(p, a.key),
        title: a.title(p),
        description: a.description(p),
        excerpt: a.description(p),
        publishedAt: d,
        updatedAt: "2026-12-25",
        author: brandLine,
        category: a.category,
        readingMinutes: 5,
        image: p.imageSecondary || p.image,
        imageAlt: `${p.name} - ${p.category} by Sri Jayasakthi Edible Oils`,
        keywords: a.keywords(p),
        sections: a.sections(p),
        faqs: a.faqs(p),
        relatedProductSlugs: [p.slug, ...productsData.filter(x => x.category === p.category && x.slug !== p.slug).slice(0,2).map(x=>x.slug)].slice(0,3),
        cta: commonCTA(p),
      });
      idx++;
    }
  }
  return posts;
}

export const productBlogPosts = generateProductBlogs();
