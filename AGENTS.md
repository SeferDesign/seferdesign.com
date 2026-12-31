## Brand and style
- Follow the Sefer Design Co. guidelines in `node_modules/@seferdesign/brand/guidelines/`. Take colors from the brand package (CSS variables), never a literal value, and icons from Lucide.
- This is the company's marketing site, not an app: it uses the company's identity (`brand.md`, "The company": the `--company-*` colors and Inter) and its own page design. App themes, roles and UI conventions don't apply to it.
- `npm run lint` counts literal colors against `.brand-literals.json`. The ones left have no company token; the baseline only goes down.
- Where this file and the guidelines disagree, this file wins for this site; say so in the PR so the guideline can change.
