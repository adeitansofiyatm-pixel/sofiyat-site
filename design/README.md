# Sofiyat Design System

Personal brand system for **Sofiyat** — GoHighLevel specialist, CRM & automation expert and AI-workflow freelancer (Upwork Top Rated, 5-star feedback, 1,000+ client hours, 3+ years). Surfaces: a **portfolio website** and **pitch / case-study slides**, plus proposals and LinkedIn visuals that borrow the same foundations.

## Sources
No codebase, Figma or brand guidelines were provided. The system is derived from three mood references in `uploads/`:
- `Dribble graphics.png` / `Screenshot 2026-12-01 170744.png` — a third-party travel pitch deck on Dribbble ("Yovivo"). Source of the bright-blue split layout, Poppins type, white rounded cards on a black stage, oversized stat numerals, process rail, blue quote mark. **Its logo, name, copy and photos are NOT used.**
- `Screenshot 2026-12-01 171654.png` — a Stripe homepage screenshot. Source of the two-tone headline (dark lead + soft blue continuation), small rectangular CTAs with chevrons, light sticky nav. **Its gradient ribbon and branding are not used.**

**No logo exists.** The brand is set as the word "Sofiyat" in Poppins Semibold with a blue (or sky, on blue) period. Do not draw a mark.

## Content fundamentals
- **Voice:** simple, confident, client-focused. Lead with the client's problem and outcome, then the how. First person "I", speaking to "you" ("I set up GoHighLevel so every enquiry gets a fast reply").
- **Plain language:** say "follow up", "book the call", "no lead slips through"; explain tools only when it helps (GoHighLevel, n8n, Zapier, Make are named, not hyped).
- **Casing:** sentence case for headings and buttons ("Book a call", "See my work"). UPPERCASE only for mono eyebrow labels ("CASE STUDY · 02").
- **Punctuation motif:** short declarative headlines ending in a period, sometimes coloured blue: "Leads that book themselves." "How we work."
- **Proof:** only real, verifiable numbers (1,000+ client hours, 5.0 feedback, 3+ years, Top Rated). Never invent results, percentages or client names — leave labelled placeholders instead.
- **No emoji.** No exclamation marks in UI. CTAs are verbs: Book a call, Send message, See my work.
- Examples: "One system for every lead." / "Let's fix your follow-up." / "I'll reply within 24 hours with next steps — no hard sell."

## Visual foundations
- **Colour:** one hero blue `--blue-500 #3D6DFF` with a deeper panel blue `--blue-600 #0B44F0` used side by side (split panels). Sky `--sky-300` is the light accent (units, quote marks on blue, the wordmark period on blue). Pale sky / blue-50 tints for cards and stat panels. Ink neutrals for text; pure black as a "stage" behind floating cards. Semantic green/amber/red only for status.
- **Type:** Poppins throughout — Semibold 600 for display/headings with negative tracking (−3% display, −2% headings), Regular/Light for body. DM Mono for small uppercase eyebrows and code. Giant numerals (Bold, −5%) carry stats; units in sky.
- **Two-tone headline:** strong ink sentence + soft-blue continuation (`--text-headline-soft`).
- **Layout:** generous whitespace, 1200px container, 24px gutter, 4px spacing base. Hero = split blue card (2:1) with an image breaking across the seam. Sections alternate white → black stage → white → sky.
- **Backgrounds:** flat colour only. No gradients, textures or patterns. Imagery is full-colour natural photography (warm, bright, real people at work) placed in hard-edged rectangles inside rounded panels. Striped blue blocks are placeholders only.
- **Cards:** rounded 18px (`--radius-lg`), 28px for hero/dialog (`--radius-xl`). Flat fills (white with 1px `--ink-200` border, tint, sky, brand, deep). Shadows are rare — reserved for hover lift (`--shadow-3`), dialogs, toasts. Never coloured left borders.
- **Corners:** buttons/inputs 8px, chips 8px, badges pill, icon tiles 12px.
- **Borders:** 1px `--ink-200`; 1.5px accent for focus/selected; focus ring 3px blue @28%.
- **Hover:** buttons darken one step (500→600), primary gains a blue glow `--shadow-brand`; secondary gets ink-50 fill; interactive cards lift 3px + shadow-3. **Press:** translateY(1px). Disabled 45% opacity.
- **Motion:** quick and calm — 120ms (hover), 200ms (toggles), 360ms (larger); `--ease-out cubic-bezier(.2,.7,.2,1)`. Fades and small slides only; no bounce.
- **Transparency/blur:** sticky nav is 88% white + 10px blur; dialog overlay ink @48% + 6px blur. White @18% for badges on blue.
- **Process rail:** right-aligned stage label, thin sky rule, active stage marked by a thicker blue rule.
- **Quote motif:** bold blue “ glyph above body text, right-aligned "— attribution".

## Iconography
- **Lucide** (outline, ~1.75–2px stroke) via CDN, pinned `lucide-static@0.460.0`, rendered with CSS mask through the `Icon` component so they inherit `currentColor`. This is a **substitution** — the references show almost no icons; Lucide's thin outline style matches the clean Poppins look.
- Icons sit in 44px white/tint tiles on service cards, at 16px inside buttons (chevron-right / arrow-right for forward CTAs).
- No emoji, no icon font, no PNG icons. Unicode only for ★ in ratings and the “ quote glyph.

## Fonts
Poppins + DM Mono loaded from Google Fonts (`components/bundle.css`). **Substitution:** no font files were supplied; Poppins visually matches the reference deck.

## Index
- `styles.css` — entry; imports `tokens.css` and `components/bundle.css`.
- `tokens.json` and `guidelines/` — foundations (Colors, Type, Spacing, Brand).
- `components/` — React primitives (namespace via bundle):
  - actions: **Button**, **IconButton**
  - forms: **Input**, **Select**, **Checkbox**, **Radio**, **Switch**
  - display: **Card**, **Badge**, **Tag**, **Stat**, **Quote**
  - navigation: **NavBar**, **Tabs**
  - feedback: **Dialog**, **Toast**, **Tooltip**
  - icons: **Icon**
- `ui_kits/portfolio/` — click-through portfolio homepage (nav, hero, services, work + dialog, process, contact + toast).
- `slides/` — 1280×720 slide types: TitleSlide, BigStatSlide, ProcessSlide, QuoteStatsSlide, SolutionSlide.
- `components/Cover/preview.html`, `assets/notes/SKILL.from-standalone.md`.

### Intentional additions
No source defined components, so a standard set sized to a portfolio was authored. `Stat` and `Quote` encode deck motifs; `Icon` wraps the Lucide CDN.

---

## Consuming this system (generated — do not edit)

- **Slides deck:** nothing to copy: a deck loads no stylesheet or script of the system, and this one has no woff2, woff, ttf or otf font under `project/`.
- **Design canvas:** copy `project/tokens.css`, `project/components/bundle.css` and `project/components/bundle.js` in full, each to the same path under the canvas’s `project/ds/<folder>/`; `project/tokens.json` holds the same token values as data. Load `project/tokens.css`, then `project/components/bundle.css`, before the script (`project/styles.css` imports the two in that order). `project/components/bundle.js` defines `window.SofiyatDesignSystem_52e14a` and needs React and ReactDOM 18 loaded first: mount a component with `<x-import component-from-global-scope="SofiyatDesignSystem_52e14a.<Comp>" …>`. The bundle’s script names these files by path: `project/ui_kits/portfolio/Contact.jsx`, `project/ui_kits/portfolio/Hero.jsx`, `project/ui_kits/portfolio/Services.jsx` and `project/ui_kits/portfolio/Work.jsx`. Copy each to the same path under the canvas’s `project/ds/<folder>/` too. Fonts: Poppins and DM Mono come from Google Fonts, imported at the top of `project/components/bundle.css`.
