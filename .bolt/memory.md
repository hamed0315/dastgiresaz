# Project memory

## Product intent & audience

- "Dastgiresaz" (دستگیره‌آشپزخانه) — e-commerce store for fabric kitchen pot holders/oven mitts with cute, fantasy printed designs.
- Serves both retail (تک‌فروشی) and wholesale (عمده) customers; wholesale has a minimum order (50 pieces) and a price-inquiry flow rather than fixed pricing.
- Fully Persian (Farsi), RTL; audience is retail shoppers plus bulk buyers.

## Brand personality & voice

- Warm, feminine, calm, trustworthy — elegant and premium without being childish.
- Professional yet friendly tone in Persian copy.

## Visual design & UX direction

- Extremely clean, minimal, clutter-free; generous white space, airy premium feel.
- Pastel palette: soft pink, cream, light peach, muted sage green; wholesale section uses a darker elegant panel for contrast.
- Vazirmatn Persian font; large high-quality product-photography layout.
- Soft rounded corners, gentle shadows, subtle animations; cards are clean and minimal.
- Mobile-first, polished on desktop; minimal sticky nav with mobile menu.
- Single-page structure: hero (with تک‌فروشی / سفارش عمده entry buttons) → retail products → wholesale (min-order info, interactive quantity calculator unlocking inquiry button, 3-step process) → about → contact/order → footer.
- Product data (names, prices in Toman, photos, badges like پرفروش/جدید) loads from database so it can change without code edits.
- Contact/order form: buyer picks retail vs wholesale type, enters name/phone/message; submissions saved to database.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt` instructions).
- Supabase used for products and order/contact submissions.
- Wholesale uses inquiry-based flow (button unlocks after quantity threshold) instead of showing bulk prices.

## Open questions & assumptions

- Phone number and Instagram handle in contact section are placeholders — awaiting real values from owner.
- Wholesale pricing beyond the min order: assumed inquiry-based; confirm if fixed tiers are wanted.
- Exact minimum order quantity (50) assumed; confirm with owner.
- Product catalog contents are seeded demo data from DB; owner may replace names/prices/photos.