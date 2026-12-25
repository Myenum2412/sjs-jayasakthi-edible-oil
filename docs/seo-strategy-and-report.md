# SEO + GEO + Content Strategy Report
## Sri Jayasakthi Edible Oils (srijayasaktiedibileoils.com)

Date: 2026-12-25  
Scope: Full technical SEO, on-page SEO, local SEO, GEO/AI discoverability, blog/content system, schema, sitemap/robots, and sales-focused conversion improvements.

---

## 1) `/root/SEO` audit (tools/repos reviewed) and how they were used

| Repo / tool | What it is (from inspection) | How it was used in this project |
|---|---|---|
| `claude-seo` | SEO audit skill suite (schema, sitemap, content, E-E-A-T, GEO, technical SEO, page/visual analysis) | Used as the audit checklist framework: technical SEO, schema coverage, on-page structure, AI/GEO signals, content quality gates, internal linking. |
| `geo-seo-claude` | GEO/SEO Claude skill set with schema templates and scripts (`schema/templates/*.json`) | Used schema-template guidance for Organization/LocalBusiness/WebSite/BreadcrumbList/Article/FAQPage structure and GEO best practices (clear answers, entity clarity, quotable facts, llms.txt). |
| `marketingskills` | Marketing skill pack (seo-audit, ai-seo, content-strategy, copywriting, schema-markup, programmatic-seo, etc.) | Used to shape sales-focused SEO/content strategy, keyword intent mapping, blog topic selection, CTA placement, and conversion-oriented content (not just traffic). |
| `schemaorg` | Schema.org reference data/docs | Used as schema reference for JSON-LD types/properties (Organization, LocalBusiness, Product, BlogPosting, FAQPage, BreadcrumbList, Service, ContactPage, WebSite, ItemList). |
| `open-seo` | Separate SEO product/app codebase (Next/Drizzle/etc.) | Reviewed; not directly integrable into this Next.js site. No code copied to avoid duplication/conflicts. |
| `seo-task-planner` | Python/desktop SEO task planner app | Reviewed; not directly integrable into the web app runtime. Used as planning reference only. |
| `SKILLS.md` | Skill index | Reviewed for available SEO/GEO capabilities. |
| `Agent-Reach` / `superpowers` / `humanizer` / others (`sellbird`, `huginn`, `graphify`, `career-ops`, `claude-blog`, etc.) | Misc tools not specific to this website's runtime SEO | Reviewed; not applicable to this Next.js codebase. No unsafe/irrelevant integrations added. |

**Integration principle:** reused patterns/configs where technically compatible; avoided duplicate implementations; preserved existing functionality.

---

## 2) Baseline issues found (before changes)

- **Broken global schema** in `src/app/layout.tsx`: truncated/invalid BreadcrumbList, duplicated/conflicting Organization/LocalBusiness/Place/WebSite/FAQ schemas, inconsistent NAP (address/phone/postal code) vs `src/lib/site.ts`.
- **Hardcoded risky/unverified global aggregateRating** in layout/meta organization schema.
- **No blog/content hub** (missing `/blog`, no editorial content, no BlogPosting schema).
- **Sitemap missing blog** and using inconsistent domain fallback string.
- **Robots.txt** lacked explicit AI crawler allowances for GEO discovery.
- **No `llms.txt`** for AI crawlers/assistants.
- **Home/About pages missing page-specific FAQ/Breadcrumb schema** despite having FAQ content.
- **Contact/Bulk-order pages missing breadcrumb/contact/service schema**.
- **No blog internal-linking path from homepage/nav**.
- **Inconsistent domain string in new work risk** (`srijayasaktiedibleoils.com` vs actual `srijayasaktiedibileoils.com`) — fixed.

---

## 3) Technical SEO improvements implemented

### 3.1 Global metadata / layout (`src/app/layout.tsx`)
- Rebuilt global head/schema to be valid and consistent.
- Unified NAP (Name, Address, Phone) using `src/lib/site.ts` as the source of truth.
- Added clean JSON-LD: `Organization` (`#organization`), `LocalBusiness/FoodEstablishment` (`#localbusiness`), `WebSite` (`#website`) with `SearchAction`.
- Removed broken global breadcrumb schema.
- Added env-driven verification hooks: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION`.
- Kept GA4 but made it env-configurable (`NEXT_PUBLIC_GA_MEASUREMENT_ID`, fallback to existing ID) and anonymized IP.
- Added geo meta tags (IN-TN, Salem coordinates), preconnect/dns-prefetch.
- Set canonical-safe `metadataBase` and metadata category.

### 3.2 Site config (`src/lib/site.ts`)
- Added structured address fields (street/city/region/postalCode/country) for schema consistency.
- Added **Blog** to main navigation.

### 3.3 Robots (`src/app/robots.ts`)
- Cleaned sitemap/host URL handling (no trailing-slash issues).
- Kept API/admin/login disallow rules.
- Added explicit allow rules for major AI crawlers (GPTBot, ChatGPT-User, PerplexityBot, Google-Extended, ClaudeBot, anthropic-ai, Applebot-Extended) to support GEO/AI discovery while protecting private endpoints.

### 3.4 Sitemap (`src/app/sitemap.ts`)
- Added `/blog` and all blog post URLs.
- Added blog lastmod from post `updatedAt`.
- Kept products, core pages, Salem local pages.
- Normalized base URL.

### 3.5 Structured data (JSON-LD)
- **Global:** Organization, LocalBusiness, WebSite.
- **Home (`/`):** FAQPage schema for visible FAQ content.
- **About (`/about-us`):** FAQPage + BreadcrumbList.
- **Contact (`/contact`):** BreadcrumbList + ContactPage.
- **Bulk order (`/bulk-order`):** BreadcrumbList + Service schema.
- **Products listing (`/products`):** existing ItemList/Organization/WebSite schema (kept).
- **Product detail (`/products/[slug]`):** existing Product + Breadcrumb + Organization + FAQ (kept); fixed org source data consistency.
- **Blog index (`/blog`):** CollectionPage + BreadcrumbList + ItemList.
- **Blog posts (`/blog/[slug]`):** BlogPosting/Article + BreadcrumbList + FAQPage.

### 3.6 AI/GEO discoverability
- Added `public/llms.txt` (concise business/product facts).
- Added `public/llms-full.txt` (catalog + blog links + contact/buying info).
- Allowed AI crawlers in robots.
- Blog content structured with clear H1/H2s, direct answers, FAQs, entity-rich copy (Salem/Tamil Nadu, edible oils, use-cases, buyer types).

### 3.7 Metadata / on-page
- Improved home title/description to target manufacturer + Salem/Tamil Nadu + bulk intent.
- Blog pages include keyword-focused titles/descriptions, canonical URLs, OG/Twitter, article type.
- Existing page-level metadata retained/enhanced where safe.

### 3.8 Indexing / crawl controls
- `robots.ts` and `sitemap.ts` are active (Next.js App Router metadata routes).
- Private/system paths disallowed.
- Login/wishlist remain crawl-allowed by default only where appropriate; login is disallowed in robots.

---

## 4) Content/blog implementation (sales-focused, practical)

### 4.1 New blog system
- `src/data/blog.ts` — typed content model (posts, sections, FAQs, keywords, related products, CTA).
- `src/app/blog/page.tsx` — blog index (featured + grid, internal CTAs to bulk quote).
- `src/app/blog/[slug]/page.tsx` — post template (breadcrumbs, schema, FAQ, related products, related posts, sales CTA, contact CTA).

### 4.2 Blog posts created (6)

1. **How to Choose the Right Cooking Oil for Everyday Indian Cooking** (`/blog/how-to-choose-the-right-cooking-oil-for-indian-cooking`)  
   - Intent: informational/commercial.  
   - Targets: how to choose cooking oil, best cooking oil for Indian cooking, deep frying oil, edible oil for daily cooking.

2. **Groundnut Oil vs Sunflower Oil: Which Is Better for Your Kitchen?** (`/blog/groundnut-oil-vs-sunflower-oil-which-is-better-for-your-kitchen`)  
   - Intent: commercial comparison.  
   - Targets: groundnut oil vs sunflower oil, best oil for home kitchen, sunflower oil for frying.

3. **Coconut Oil for South Indian Cooking: Uses, Benefits, and Storage Tips** (`/blog/coconut-oil-for-south-indian-cooking-uses-storage-tips`)  
   - Intent: informational/local/traditional.  
   - Targets: coconut oil for South Indian cooking, coconut oil uses, store coconut oil, pure coconut oil Tamil Nadu.

4. **Edible Oil Storage Tips: How to Keep Cooking Oil Fresh and Safe** (`/blog/edible-oil-storage-tips-to-keep-oil-fresh`)  
   - Intent: informational/practical.  
   - Targets: how to store cooking oil, edible oil storage tips, bulk oil storage for restaurants.

5. **Choosing Cooking Oil for Restaurants, Caterers, and Bulk Kitchens** (`/blog/choosing-cooking-oil-for-restaurants-and-caterers`)  
   - Intent: B2B transactional/commercial.  
   - Targets: bulk cooking oil supplier Salem, edible oil for restaurants/caterers, wholesale edible oil Tamil Nadu.

6. **Vanaspati for Bakeries and Food Businesses: Uses, Selection, and Buying Guide** (`/blog/vanaspati-for-bakery-and-food-business-uses-and-buying-guide`)  
   - Intent: B2B transactional/commercial.  
   - Targets: bakery vanaspati supplier, vanaspati for puffs and biscuits, bulk vanaspati Tamil Nadu.

### 4.3 Content quality/safety rules followed
- Practical, cooking-first guidance; no fake health/medical claims.
- Natural product mentions (only existing products/brands).
- Clear buyer paths: explore products, contact sales, request bulk quote.
- No keyword stuffing; local + intent keywords used naturally.

---

## 5) Keyword map (primary / secondary / long-tail / local / transactional)

### Primary
- edible oil manufacturer in Salem
- cooking oil supplier Tamil Nadu
- bulk edible oil supplier Tamil Nadu
- wholesale cooking oil Salem

### Secondary
- coconut oil Salem
- groundnut oil supplier
- sunflower oil for cooking
- rice bran oil bulk
- bakery vanaspati supplier
- castor oil manufacturer Tamil Nadu

### Long-tail / informational
- how to choose cooking oil for Indian cooking
- groundnut oil vs sunflower oil for Indian cooking
- coconut oil for South Indian cooking
- how to store cooking oil at home
- which oil is best for deep frying
- vanaspati for puffs and biscuits

### Commercial / transactional (sales-focused)
- bulk cooking oil supplier for hotels
- edible oil for restaurants and caterers
- 15 kg cooking oil tin supplier
- wholesale edible oil distributor Tamil Nadu
- bulk vanaspati for bakeries
- request bulk oil quote Salem

### Local
- edible oil manufacturer Salem Tamil Nadu
- cooking oil supplier Kandhampatty Salem
- bulk oil supplier near Salem
- edible oil supplier Namakkal/Erode/Coimbatore (content mentions service area; only where truthful)

---

## 6) Internal linking improvements

- Added **Blog** to main nav (`site.ts`) and therefore footer company nav.
- Home page: added "Cooking oil guides and kitchen tips" section linking to `/blog` and 3 posts.
- Blog index: links to every post + bulk quote CTA.
- Blog posts: links to related products, `/products`, `/bulk-order#quote`, `/contact`, related posts.
- Blog posts reference real product slugs (sales path from content to product).
- Footer keeps Salem/products/bulk-order/contact links.

---

## 7) Backlink & citation opportunities (ethical, no spam)

### High-value local/business listings (verify NAP consistency)
- Google Business Profile (primary) — keep NAP identical to website.
- Bing Places for Business.
- Justdial / IndiaMART / TradeIndia (B2B supplier discovery) — only accurate listings.
- Sulekha / Yellow Pages India (if relevant for local discovery).
- Tamil Nadu / Salem business directories (quality-vetted only).

### Industry / B2B opportunities
- Food processing / HoReCa supplier directories (Tamil Nadu-focused).
- Bakery supply associations / local restaurant associations (membership/listing pages).
- Distributor/wholesale partner pages (genuine partners only).

### Content-led link earning
- Publish practical guides (already added) and pitch to local food bloggers / cooking communities for resource links.
- Guest posts on food-business/kitchen operations blogs: "How restaurants can plan bulk edible oil purchasing" (non-spam, editorial).
- Recipe/community sites: provide factual oil usage/storage guides (no promotional spam).

### Avoid
- Paid link schemes, PBNs, automated link farms, irrelevant directories, spun guest posts.

---

## 8) Monthly content calendar (next 12 weeks / 3 months)

| Week | Post/topic | Target intent | Primary keyword | CTA |
|---|---|---|---|---|
| W1 | Best oil for deep frying snacks (vadai, bajji, murukku) | Informational + commercial | best oil for deep frying in Tamil Nadu | View frying oils / bulk quote |
| W2 | How hotels can manage cooking oil stock and reduce waste | B2B | cooking oil for hotels in Tamil Nadu | Bulk order quote |
| W3 | Rice bran oil vs sunflower oil for everyday cooking | Comparison | rice bran oil vs sunflower oil | Compare products |
| W4 | Groundnut oil for traditional Tamil cooking: when to use it | Local/traditional | groundnut oil for Tamil cooking | View Gem groundnut oil |
| W5 | How to choose vanaspati for bakery puffs and biscuits | B2B | vanaspati for bakery puffs | Bakery fats / quote |
| W6 | Buying edible oil in bulk: checklist for distributors | Transactional B2B | wholesale edible oil distributor Tamil Nadu | Become a buyer / contact sales |
| W7 | Coconut oil in daily kitchen: storage, usage, buying guide | Informational | pure coconut oil for cooking | View coconut oils |
| W8 | What caterers should ask an edible oil supplier before wedding season | B2B seasonal | cooking oil supplier for caterers | Request quote |
| W9 | Refined oil vs filtered oil: practical differences for kitchens | Informational | refined oil vs filtered oil | Explore products |
| W10 | How to set up a reliable edible oil supply for restaurants | B2B | restaurant cooking oil supplier Salem | Bulk order |
| W11 | Palmolein for high-volume frying: what food businesses should know | B2B | palmolein oil for frying | View Suriya products |
| W12 | Local buyer guide: choosing an edible oil manufacturer in Salem | Local commercial | edible oil manufacturer in Salem | Contact / visit plant |

**Publishing cadence:** 1 post/week (same weekday), refresh 1 old post/month with updated internal links and FAQs.

---

## 9) Files changed / added

### Changed
- `src/app/layout.tsx` — fixed/cleaned global metadata + schema + GA env + verification.
- `src/lib/site.ts` — structured address fields; added Blog nav.
- `src/lib/meta.ts` — aligned Organization schema/NAP to site config; removed hardcoded fake rating/address/phone conflicts.
- `src/app/robots.ts` — cleaned rules, added AI crawler allowances.
- `src/app/sitemap.ts` — added blog URLs and normalized base URL.
- `src/app/page.tsx` — added FAQ schema + blog teaser section.
- `src/app/about-us/page.tsx` — added FAQ + breadcrumb schema.
- `src/app/contact/page.tsx` — added breadcrumb + contact page schema.
- `src/app/bulk-order/page.tsx` — added breadcrumb + service schema.

### Added
- `src/data/blog.ts` — blog content data model + 6 posts.
- `src/app/blog/page.tsx` — blog index.
- `src/app/blog/[slug]/page.tsx` — blog post template with schema/internal links/CTAs.
- `public/llms.txt` — AI discovery summary.
- `public/llms-full.txt` — AI discovery detailed catalog.
- `docs/seo-strategy-and-report.md` — this report.

---

## 10) Validation performed

- `npx next build` completed successfully.
- Static generation confirmed for:
  - `/blog`
  - 6 `/blog/[slug]` pages
  - `/sitemap.xml`
  - `/robots.txt`
  - product pages and existing static pages.

---

## 11) Indexing / Search Console / Bing setup (manual steps required)

> These require access to real property credentials (cannot be completed without owner access).

1. **Google Search Console**
   - Add property: `https://www.srijayasaktiedibileoils.com/`
   - Verify via DNS TXT (preferred) or HTML meta (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` env).
   - Submit sitemap: `https://www.srijayasaktiedibileoils.com/sitemap.xml`
   - Inspect URLs: `/`, `/products`, `/bulk-order`, `/blog`, top product URLs.
   - Monitor: Indexing, Enhancements (FAQ/Breadcrumb), Core Web Vitals.

2. **Bing Webmaster Tools**
   - Import from GSC or verify via meta (`NEXT_PUBLIC_BING_SITE_VERIFICATION`).
   - Submit sitemap: `https://www.srijayasaktiedibileoils.com/sitemap.xml`

3. **Google Analytics**
   - Confirm GA4 property receives data for existing ID or set `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
   - Mark key events: phone_click, whatsapp_click, bulk_quote_submit, contact_submit.

4. **Google Business Profile**
   - Ensure NAP matches site exactly (address/phone/hours).
   - Add products/categories/photos and website link.

---

## 12) Remaining recommendations (next pass)

1. **Real product pricing/offer data**: Product schema currently uses existing product `price` values from data; confirm these are real. If not public, switch to `offers` without misleading price or use `ContactPoint`/`priceSpecification` strategy appropriate for B2B.
2. **Product data quality**: several product descriptions contain "established in 1983" while site says 1985 — verify and standardize.
3. **Images & performance**: add explicit width/height where missing in non-Next images (Next/Image already used in most places); compress oversized media; consider WebP/AVIF for all hero assets.
4. **Dedicated landing pages** by intent: "Cooking oil supplier for hotels in Salem", "Bakery vanaspati supplier Tamil Nadu", "Groundnut oil wholesale Salem".
5. **Review/testimonial evidence**: only add ratings/reviews schema if backed by real, visible reviews.
6. **Conversion tracking**: implement event tracking for form submits, tel/WhatsApp clicks (GTM/GA4).
7. **Content freshness**: publish monthly and refresh top pages quarterly.
8. **Search Console actions**: submit sitemap, request indexing for new blog URLs, monitor rich result enhancements.
9. **Backlinks**: start with Google Business Profile + B2B listings + genuine partner links; track in a simple sheet.
10. **A/B tests** (after traffic): test hero CTA copy, bulk quote form placement, blog CTA wording.

---

## 13) Sales-focused outcome

The site now has a clearer path from discovery to enquiry:
- SEO/local pages capture intent (manufacturer/supplier/Salem/Tamil Nadu).
- Blog captures cooking-intent users and routes them to relevant products.
- Product pages support evaluation.
- Bulk-order/contact pages convert buyers (distributors, hotels, caterers, bakeries, retailers).
- Schema + llms.txt improve machine readability for search engines and AI assistants.
