# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Semantic HTML5, modular CSS3 (Flexbox/Grid), and vanilla JavaScript — explicitly requested for clean HTML-to-Figma import compatibility.

## Users

- **Primary:** Prospective pet adopters across 20 major Turkish metropolises (İstanbul, Ankara, İzmir, Bursa, Antalya, Adana, Konya, Gaziantep, Kocaeli, Mersin, Kayseri, Diyarbakır, Eskişehir, Samsun, Denizli, Şanlıurfa, Malatya, Sakarya, Trabzon, Balıkesir) looking to adopt cats, dogs, or birds from verified municipal shelters and volunteer rescues.
- **Secondary:** Municipal shelters (e.g., Menemen Bld. Barınak, Çankaya Bld. Pati Bakımevi, Nilüfer Bld. Veteriner İşleri), rescue associations, and volunteer caregivers who publish non-commercial adoption listings, toggle status, and review applicants.

## Product Purpose

YUVADAŞ is a modern Pet Adoption Platform designed for the MIS 251 User Interface Development term project (Fall 2026). It helps adopters discover, evaluate, budget for, and apply to adopt animals quickly and responsibly, while giving shelters a trustworthy management view.

## Positioning

Combines the fast, structured, scannable listing hierarchy and practical filtering of Sahibinden.com with a warm, boutique, strictly non-commercial adoption experience — adding verified vaccination reports, short video previews, modernized sharing, and a monthly care cost calculator.

## Operating Context

- Used across desktop browsers and mobile phones (iPhone 16 reference viewport: 393×852).
- Evaluated against Norman's Design Principles, Shneiderman's Golden Rules, Gestalt Principles, Visual Hierarchy, WCAG 2.1 AA, and WAVE Web Accessibility Evaluation criteria.
- Phased build:
  - Phase 1: Design system + Home & Mobile Home (`index.html`).
  - Phase 2: No-sale policy corrections, 20-city Turkish coverage, page transition loader, TR/EN language switcher, YouTube-style Share Modal, Pet Detail (`pet-detail.html`), Cost Calculator (`calculator.html`), About (`about.html`), and Contact (`contact.html`).
  - Phase 3: Application Form (`apply.html`), Adopter Account (`account.html`), and Shelter Account (`shelter-account.html`).

## Capabilities and Constraints

- **Ethical No-Sale Policy:** Animal sales, prices, and commercial fees are strictly excluded. Every listing shows its adoption source (`Municipal Shelter` or `Volunteer Rescue`) and included veterinary care notes (`Vaccination Included`, `Microchipped`).
- Clean semantic HTML5, Flexbox/Grid CSS, zero bloated wrappers or fragile absolute layouts so rendered pages import cleanly via HTML-to-Figma plugins.
- Interactive features operate client-side using `localStorage` persistence (`favourites`, `location`, `language`) and curated sample data.
- Signature playful motion: a gentle walking dog SVG divider on the home page and smooth page transition overlay, both honoring `prefers-reduced-motion`.

## Brand Commitments

- Name: **YUVADAŞ**
- Aesthetic direction: Warm off-white ground (`#FAF8F5`), crisp white cards (`#FFFFFF`), deep Aegean sage filter rail (`#234238`), warm terracotta primary accent (`#B84724`), dark charcoal ink (`#1F2937`), Plus Jakarta Sans typography.
- Copy tone: Clear, welcoming, trustworthy, real-world adoption language with typos from early wireframes corrected; bilingual EN / TR support.

## Evidence on Hand

- Wireframe blueprints: `Desktop - 1.png` through `Desktop - 6.png`, `iPhone 16 - 1.png`, `iPhone 16 - 2.png`.
- Course rubric: `mis_251_term_project_2026.pdf`.
- Note: Pet listings, shelter stats, contact numbers, and TRY cost estimates are synthetic demonstration data authored for the UI prototype; real shelter data replaces them in production.

## Product Principles

1. **Non-commercial trust first:** Zero animal sales or price tags — highlight municipal/volunteer verification, vaccines, and microchipping.
2. **Responsible adoption:** Surface vaccine records and monthly TRY care cost estimates before application to prevent impulse adoptions.
3. **Clear affordances & feedback:** Every filter, favourite, share, language switch, transition, and modal interaction gives immediate visual and screen-reader feedback.
4. **Error prevention:** Accessible form labels, explicit required checks, and inline recovery messages.
5. **Responsive parity:** Mobile users get full filtering, card clarity, bottom-sheet sharing, and thumb-friendly fixed bottom navigation.

## Accessibility & Inclusion

- Target standard: WCAG 2.1 AA, zero WAVE errors, zero contrast failures (≥4.5:1 normal text, ≥3:1 large text, ≥3:1 non-text input borders).
- Full keyboard navigation, visible focus rings, skip link, semantic landmarks, single `<h1>` per page, logical heading hierarchy, descriptive `alt` text, `aria-modal` / `aria-expanded` states, and ≥44×44px mobile touch targets.
- Respects `@media (prefers-reduced-motion: reduce)`.
