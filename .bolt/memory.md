# Project memory

## Product intent & audience

- TransitIQ: premium bus & railway reservation platform with transport analytics.
- Multi-page product: editorial homepage plus dedicated pages (Journeys, Destinations, Our network, About us). Search results, seat selection, booking management, and analytics screens still deferred.
- Audience: premium international travelers; must read as a transport brand with editorial art direction, not SaaS or generic travel-agency landing page.

## Brand personality & voice

- Elegant, trustworthy, contemporary, memorable.
- Tagline: "Every journey, beautifully connected."
- Voice: editorial, aspirational, restrained; typography does the emotional work.

## Visual design & UX direction

- Palette: icy blue `#EAF5FC`, soft white `#F8FAFC`/`#FFFFFF`, deep navy text `#142B4A`/`#26364A`, sky accents `#2878E8`/`#60A5FA`, plus natural tones from photography.
- Typography: high-contrast serif for large editorial headlines; Manrope/Inter for UI. Strong headline/body contrast; never one font for everything.
- Hero (home): full-bleed alpine railway photograph, transparent/glass nav, controlled dark overlay, asymmetric serif/sans mixed headline, thin borders and precise details.
- Booking search: single horizontal panel overlapping hero's lower edge; Bus/Train toggle, From/To with swap, departure (+ return where supported), passenger count, search button; subtle dividers, refined focus states; lives on Journeys page (and home entry) with a refined sheen effect.
- Home collage: layered composition of three overlapping travel photos (incl. train-cabin interior), animated framing, ambient light movement, staggered image reveals.
- Destination slider: full-screen TransitIQ logo cover sweep on every slide/filter change; fresh destination photos per slide, staggered entrances, scan lines, hover light sweeps, animated labels.
- Popular journeys: varied horizontal layouts with origin/destination, bus/train identifier, duration, starting fare, animated route timeline.
- Navigation active state: subtle animated dot marker (user rejected hard blue boundary/underline box). Avoid rigid boundary/box outlines on interactive states.
- Motion: rich animation across nav hover, image zoom/reveals, animated route lines, ambient light, logo cover transitions; restrained elegant pacing; respect reduced-motion; responsive throughout.
- Feature-page redesign (completed): each sub-page has its own visual identity distinct from home —
  - Journeys: dark live-route "dispatch console" with grid motion and departure intelligence readouts.
  - Destinations: warm atlas layout, large editorial index, framed gallery.
  - Our network: live map atmosphere with scanning lines and route status indicators.
  - About us: warm manifesto layout with "EST. 2025" marker and dark principles section.
- Strictly avoid: generic feature cards, excessive rounding, generic gradients, floating shapes, repetitive layouts across pages, heavy blue fills, dashboard aesthetics, harsh boundary-box highlight effects.

## Decisions, constraints & rationale

- vite-react; JSX + Tailwind + lucide-react icons only (per `.bolt/prompt`); imports use `@/` alias.
- Real browser routes for Journeys, Destinations, Our network, About us; home is the editorial entry point.
- Sub-page differentiation strategy: keep shared brand tokens (palette, serif/sans pairing) but vary page grammar — Journeys dark/technical, Destinations warm/atlas, Network map/status-led, About manifesto — so pages feel like distinct chapters of one brand rather than homepage copies.
- Destination filters implemented as carousel with branded logo-cover transition layer.
- Photography direction: alpine railway hero, atmospheric station scene, coastal destination portrait, train-cabin interior; premium travel imagery set may keep growing on request.

## Open questions & assumptions

- Serif font pairing substituted per availability; exact font selection not confirmed.
- Return date behavior for bus vs train toggle unresolved.
- Search submits with visible feedback but no results page; backend/data source undecided.
- Popular journeys data is illustrative; real route fixtures not established.
- Whether the completed distinct-identity redesign matches the user's intended direction remains unconfirmed.