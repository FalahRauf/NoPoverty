# No Poverty · Goal 1

Bilingual English / Indonesian visual story. No login, APIs or remote font services required. See CREDITS.md for photography and typography. Figures are from the UN [SDG Report 2025](https://unstats.un.org/sdgs/report/2025/Goal-01/). Initiatives illustrate possible responses, not impact claims.

- Open `dist/No-Poverty.html` directly in a browser, even offline. Keep JavaScript enabled.
- Development: Node 22+ and npm. Run `npm ci`, then `npm run dev` from `app/`.
- Production: `npm run build` compiles the site and generates the portable HTML. Use `npm run preview` for a local server. Host `dist/` at the root of a static site.
- `/?lang=id` and `/?lang=en` select a language. The moon changes the colour theme. The browser stores both preferences locally. System reduced-motion settings disable continuous movement.
- Edit bilingual content in `src/js/data.js` and `src/js/chapters.js`. The scroll scenes are in `sunrise.js`, `wheel.js`, `motion.js` and `footer.js`. The photo story uses a timed local image sequence with pause and step controls.
