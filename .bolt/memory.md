# Project memory

## Product intent & audience

- TransitIQ: premium bus & railway reservation platform with transport analytics.
- Multi-page product: editorial homepage plus dedicated pages for Journeys, Destinations, Our network, and About us; each with its own layout and purpose. Search results, seat selection, booking management, and analytics screens still deferred.
- Audience: premium international travelers; must read as a transport brand with editorial art direction, not SaaS or generic travel-agency landing page.

## Brand personality & voice

- Elegant, trustworthy, contemporary, memorable.
- Tagline: "Every journey, beautifully connected."
- Voice: editorial, aspirational, restrained; typography does the emotional work.

## Visual design & UX direction

- Palette: icy blue `#EAF5FC`, soft white `#F8FAFC`/`#FFFFFF`, deep navy text `#142B4A`/`#26364A`, sky accents `#2878E8`/`#60A5FA`, plus natural tones from photography.
- Typography: high-contrast serif for large editorial headlines; Manrope/Inter for UI (nav, forms). Strong headline/body contrast; never one font for everything.
- Hero (home): full-bleed alpine railway photograph, transparent/glass nav, controlled dark overlay, asymmetric serif/sans mixed headline ("Your next journey starts here.", one word highlighted), thin borders and precise details.
- Booking search: single horizontal panel overlapping hero's lower edge; Bus/Train toggle, From/To with swap, departure (+ return where supported), passenger count, search button; subtle dividers, refined focus states, visible search feedback. Lives on the Journeys page (and home entry).
- Editorial collage: asymmetric composition — large photo + smaller supporting photo, overlapping images, big editorial heading, short copy, one small featured element. Explicitly avoid uniform 3-column card grids.
- Popular journeys: varied horizontal layouts with origin/destination, bus/train identifier, duration, starting fare, animated route timeline/illustration.
- Shared page shell: common navigation, typography, photography direction, and visual system across all pages so transitions feel like one coherent product.
- Motion: elegant nav hover, smooth image zoom, subtle image reveals, animated route lines, gentle button transitions; deliberate whitespace.
- Responsive behavior required despite 1440px-first design.
- Strictly avoid: generic feature cards, excessive rounding, generic gradients, floating shapes, repetitive layouts, heavy blue fills, decorative icon clutter, dashboard aesthetics.

## Decisions, constraints & rationale

- vite-react; JSX + Tailwind + lucide-react icons only (per `.bolt/prompt`); imports use `@/` alias.
- Navigation converted from anchor-based to real browser routes with back/forward support: dedicated views for Journeys, Destinations, Our network, About us; home remains the editorial entry point.
- Homepage built as one composed experience, not layered onto a dashboard pattern; each feature page now gets its own editorial layout reusing the design system (type scale, palette, panel patterns, route-line motif).
- Photography direction: alpine railway hero, atmospheric station scene, coastal destination portrait.

## Open questions & assumptions

- Serif font pairing substituted per availability; exact font selection not confirmed.
- Return date behavior for bus vs train toggle (return only for train?) unresolved.
- Search submits with visible feedback but no results page; backend/data source undecided.
- Popular journeys data is illustrative; real route fixtures not established.
- Content depth and exact layout of the new Destinations, Our network, and About us pages not yet confirmed by user; currently inferred editorial layouts.