# Project memory

## Product intent & audience

- Single-page marketing/e-commerce site for "Mayuri Herbals," an Ayurvedic/herbal wellness brand.
- Audience: wellness consumers browsing natural products; site covers brand story, ingredients, shop, reviews, journal, contact.
- All products, prices, and contact details are placeholder — real data pending from user.

## Brand personality & voice

- Warm, natural, trustworthy wellness tone; promises like "100% natural," "Cruelty free" (shown in a marquee strip).
- Includes a wellness disclaimer in footer.

## Visual design & UX direction

- Palette: deep forest greens, cream, and clay tones; botanical/earthy aesthetic.
- Typography: elegant serif for headings paired with clean sans body.
- Real license-free herb/botanical photography throughout (hero backdrop, story, products).
- Structure: full-screen hero with trust stats → story section with layered photos + values → scrolling marquee → dark ingredients showcase (hover-reveal descriptions: ashwagandha, bhringraj, tulsi, saffron) → shop with 8 products, category filters, ratings, prices, add-to-cart with nav counter → testimonials → journal teasers → contact form with confirmation state → footer.
- Soft scroll-triggered animations; fully responsive (mobile menu in header).
- Keep generic UI light: Lucide icons only (per .bolt/prompt), no extra UI/theme packages.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, hooks; `@/` path alias for imports.
- Add-to-cart is UI-only (counter in nav) — no cart/checkout backend yet.
- Contact form is client-side with success confirmation state; no backend.
- Build and typecheck verified passing.

## Open questions & assumptions

- Real product catalog, pricing, and contact details not yet provided.
- No backend/API decisions made (cart persistence, form submission target).
- Brand logo/imagery: currently stock-style photos; may need client assets.