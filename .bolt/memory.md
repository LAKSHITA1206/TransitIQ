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
- Hero (home): full-bleed alpine railway photograph, transparent/glass nav, controlled dark overlay, asymmetric serif/sans mixed headline, thin borders and precise details.
- Booking search: single horizontal panel overlapping hero's lower edge; Bus/Train toggle, From/To with swap, departure (+ return where supported), passenger count, search button; subtle dividers, refined focus states, visible search feedback. Lives on the Journeys page (and home entry), now with a refined sheen effect.
- Home collage: layered, richer composition — now three overlapping travel photos (incl. train-cabin interior), animated framing, ambient light movement, staggered image reveals, cleaner mobile text behavior.
- Destination slider: brand-forward transitions — every slide/filter change triggers a full-screen TransitIQ logo cover sweep before revealing the new imagery; fresh destination photos per slide, staggered image entrances, moving scan lines, hover light sweeps, animated labels.
- Popular journeys: varied horizontal layouts with origin/destination, bus/train identifier, duration, starting fare, animated route timeline/illustration.
- Shared page shell: common navigation, typography, photography direction, and visual system across all pages.
- Motion: user explicitly wants rich animation ("as much as you can") — nav hover, image zoom/reveals, animated route lines, ambient light, logo cover transitions; still keep restrained, elegant pacing; respect reduced-motion settings; responsive throughout.
- Strictly avoid: generic feature cards, excessive rounding, generic gradients, floating shapes, repetitive layouts, heavy blue fills, dashboard aesthetics.

## Decisions, constraints & rationale

- vite-react; JSX + Tailwind + lucide-react icons only (per `.bolt/prompt`); imports use `@/` alias.
- Real browser routes for Journeys, Destinations, Our network, About us; home is the editorial entry point.
- Destination filters implemented as a carousel with branded logo-cover transition layer rather than instant swaps — chosen to reinforce brand memorability during state changes.
- Home-page fixes were visual/interaction-level (no runtime errors found): mobile line-break issue resolved, collage under-fill addressed with a third image.
- Photography direction: alpine railway hero, atmospheric station scene, coastal destination portrait, train-cabin interior; premium travel imagery set may keep growing on request.

## Open questions & assumptions

- Serif font pairing substituted per availability; exact font selection not confirmed.
- Return date behavior for bus vs train toggle (return only for train?) unresolved.
- Search submits with visible feedback but no results page; backend/data source undecided.
- Popular journeys data is illustrative; real route fixtures not established.
- Destinations, Our network, and About us layouts are inferred editorial designs; content depth not yet confirmed by user.
- Exact home-page "problems" the user saw were not specified; assumed visual polish issues — worth confirming if issues persist.