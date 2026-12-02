# Project memory

## Product intent & audience

- MR.KUNAFA premium dessert brand website for a Middle Eastern/Turkish dessert restaurant in Al Muraqqabat, Deira, Dubai, UAE.
- Audience: dessert lovers, Dubai diners seeking dine-in/takeaway/delivery.
- Goal: agency-grade, production-worthy bilingual (EN/AR) site that demonstrates value of a professional web presence to the business owner.

## Brand personality & voice

- Luxury, appetizing, welcoming, memorable. Editorial, high-end boutique tone — not generic restaurant template.
- Avoid excessive gold, gradients, decorative clutter, fake business history, invented prices, or fabricated claims.

## Visual design & UX direction

- Palette: deep chocolate brown, warm cream, rich pistachio green, subtle champagne gold. Elegant restraint.
- Typography: elegant display for headings, readable sans-serif for body, Noto Sans Arabic + Amiri for Arabic.
- Sections: sticky nav with scroll behavior, full-screen hero (headline + two CTAs + rotating medallion), Signature Desserts (6 staggered cards), Full Menu (9 categories, animated pill filter, no prices), Brand Experience editorial split, filterable Gallery with lightbox, Location & Contact (Google Maps embed, directions, Instagram @mrkunafadubai, configurable WhatsApp order button), Footer.
- Motion via Framer Motion: entrance, scroll reveals, stagger, hover micro-interactions, mobile nav transitions. Reduced-motion support. GSAP only if advanced scroll adds value.
- Fully responsive desktop/tablet/mobile. Semantic HTML, accessible interactions.
- Images: stylized gradient placeholder tiles (Pexels was unavailable this run) designed as drop-in swaps for real photography; stock images must not be presented as actual MR.KUNAFA photos.
- Bilingual: EN default LTR, AR RTL with flipped layout/spacing; language persisted across navigation.

## Decisions, constraints & rationale

- Stack confirmed: Vite + React + TypeScript + Tailwind + Motion + lucide-react. No extra UI/icon packages.
- `@/` path alias used for imports (maps to `src/`).
- No product prices shown — only verified item names, pending business confirmation.
- WhatsApp ordering button currently routes to Instagram until business WhatsApp number is verified; toggle built into contact settings (one-line flip).
- No online ordering/delivery integrations claimed unless actually implemented.
- Typecheck and production build both pass.
- Document head (title, meta description) set for brand.

## Open questions & assumptions

- Real dessert photography not yet available — placeholders in use.
- Business WhatsApp number unconfirmed.
- Prices unverified — omitted entirely.
- Contact info beyond Instagram and location unverified.
- GSAP usage deferred unless a specific advanced scroll effect is justified.