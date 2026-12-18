# Project memory

## Product intent & audience

- TransitIQ: premium bus & railway reservation platform with transport analytics.
- Multi-page product: editorial homepage plus dedicated pages (Journeys, Destinations, Our network, About us). Analytics screens still deferred.
- Audience: premium international travelers; must read as a transport brand with editorial art direction, not SaaS or generic travel-agency landing page.
- Seat booking is now a working flow (Journeys page carriage picker), not a mockup.

## Brand personality & voice

- Elegant, trustworthy, contemporary, memorable.
- Tagline: "Every journey, beautifully connected."
- Voice: editorial, aspirational, restrained; typography does the emotional work.

## Visual design & UX direction

- Palette: icy blue `#EAF5FC`, soft white `#F8FAFC`/`#FFFFFF`, deep navy text `#142B4A`/`#26364A`, sky accents `#2878E8`/`#60A5FA`, plus natural tones from photography.
- Typography: high-contrast serif for large editorial headlines; Manrope/Inter for UI. Strong headline/body contrast; never one font for everything.
- Hero (home): full-bleed alpine railway photograph, transparent/glass nav, controlled dark overlay, asymmetric serif/sans mixed headline, thin borders and precise details.
- Booking search: single horizontal panel overlapping hero's lower edge; Bus/Train toggle, From/To with swap, departure (+ return where supported), passenger count, search button; subtle dividers, refined focus states; refined sheen effect.
- Home collage: layered composition of three overlapping travel photos (incl. train-cabin interior), animated framing, ambient light movement, staggered image reveals.
- Destination slider: full-screen TransitIQ logo cover sweep on every slide/filter change; staggered entrances, scan lines, hover light sweeps, animated labels.
- Popular journeys: varied horizontal layouts with origin/destination, bus/train identifier, duration, starting fare, animated route timeline.
- Navigation active state: subtle animated dot marker (user rejected hard blue boundary/underline box). Avoid rigid boundary/box outlines on interactive states.
- Motion: rich but restrained animation across nav hover, image reveals, route lines, ambient light, logo cover transitions; respect reduced-motion; responsive throughout.
- Feature-page identities (distinct from home): Journeys dark live-route "dispatch console"; Destinations warm atlas layout with framed gallery; Our network live-map atmosphere with scanning lines and route status; About us warm manifesto with "EST. 2025" marker and dark principles section.
- Seat picker UX: held seat shows as occupied (grey), booking PNR displayed next to held seat, "Release" action to free it, brief "Holding…" confirmation state, inline error messaging on failure.
- Strictly avoid: generic feature cards, excessive rounding, generic gradients, floating shapes, repetitive layouts across pages, heavy blue fills, dashboard aesthetics, harsh boundary-box highlight effects.

## Decisions, constraints & rationale

- vite-react; JSX + Tailwind + lucide-react icons only (per `.bolt/prompt`); imports use `@/` alias.
- Real browser routes for Journeys, Destinations, Our network, About us; home is the editorial entry point.
- Sub-page differentiation strategy: shared brand tokens (palette, serif/sans pairing) but varied page grammar — each page feels like a distinct chapter of one brand.
- Destination filters implemented as carousel with branded logo-cover transition layer.
- Photography direction: alpine railway hero, atmospheric station scene, coastal destination portrait, train-cabin interior.
- Seat booking persistence: implemented via a browser-persisted booking store (client-side storage) — no backend available. Held seats create booking records with generated PNRs (e.g. `TIQ-XXXXXX`), survive reloads, show as occupied, and can be released. This is per-browser/device, not shared across users.
- No backend connectivity in this environment: a referenced GitHub repo's MySQL server cannot run in preview, and database tools/credentials are unavailable on the current account. Booking store is designed so it can later be swapped for a real backend without UI changes.
- Never store credentials, tokens, or keys in memory or code.

## Open questions & assumptions

- Serif font pairing substituted per availability; exact font selection not confirmed.
- Return date behavior for bus vs train toggle unresolved.
- Search submits with visible feedback but no results page; backend/data source undecided.
- Popular journeys data is illustrative; real route fixtures not established.
- Whether the distinct-identity sub-page redesign matches the user's intended direction remains unconfirmed.
- Seat booking is per-browser only; whether user will provide a deployable backend/DB (GitHub MySQL repo or enabled database access) to make bookings shared is unknown.