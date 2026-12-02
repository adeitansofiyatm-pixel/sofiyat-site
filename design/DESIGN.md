# Design folder

This folder holds the Sofiyat Design System. Use it for every project that needs design.

- Live system: https://claude.ai/artifact/L5ubmTvmpPBYNBvP5J9wuq
- `README.md`: the brand book (voice, colour, type, layout, iconography rules). Read it first.
- `tokens.json`: every colour, type style, spacing step, radius and shadow as data.
- `tokens.css`: the same tokens as CSS custom properties. Import it before anything else.
- `components/bundle.css`: Google Fonts (Poppins, DM Mono), motion values, font shorthands and base element styles.
- `components/bundle.js`: the React component bundle (`window.SofiyatDesignSystem_52e14a`).
- `components/<Name>/`: each component's usage notes, types and live preview.

This website imports `design/tokens.css` and `design/components/bundle.css` in `app/layout.tsx`, so a change to the tokens here changes the site.

House rule: never use em-dashes in copy.
