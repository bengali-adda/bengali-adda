# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

This repo is the website for **Bengali Adda · বাঙালি আড্ডা (Bengali Welfare Society Lucknow)**, a community organization. It is a sample static site built with Next.js (App Router, TypeScript, plain CSS, no Tailwind). There is no test suite.

```sh
npm run dev     # dev server at http://localhost:3000
npm run build   # production build; every route is prerendered as static
npm run lint    # ESLint (flat config, eslint-config-next); Next 16 has no `next lint`
npm run start   # serve the production build
```

## Architecture

- **Content lives in `content/site.ts`**, not in the pages. All copy comes from `community/What is Bangali Adda.pdf` and `community/RULES_AND_REGULATIONS.md`. The site uses the spelling "Bengali Adda" everywhere, even where the source docs say "Bangali". `contact` in that file holds **placeholder** details (`placeholder: true` shows a warning on the site), because the docs give no real contact details. `matrimonial` is also **sample copy** (`placeholder: true`), because the docs don't describe a matrimonial service. `portfolio` is built from the existing event and welfare data.
- **Pages** are in `app/` (`/`, `/about`, `/events`, `/community-work`, `/portfolio`, `/matrimonial`, `/guidelines`, `/join`), and each one maps data from `content/site.ts` to shared components. `app/layout.tsx` loads the four fonts through `next/font/google` as CSS variables (`--f-display` Bricolage Grotesque, `--f-display-bn` Baloo Da 2, `--f-body` Plus Jakarta Sans, `--f-body-bn` Anek Bangla) and renders the page shell: `Header`, then `<main>` with `Sidebar` (an `<aside>`, sticky beside the content from 1024px, stacked below it on smaller screens), then `Footer`. Because the sidebar narrows `<main>`, `.grid`, `.split` and `.stats` use `@container main` queries, not viewport media queries.
- **Styling** is all in `app/globals.css`: the DESIGN.md tokens, the dark mode role swap (`prefers-color-scheme`) and every component class. Festive accents reach a card through a `--accent` CSS variable set inline (`accentVar()` in `components/EventCard.tsx`).
- **Ornaments** (mandala, alpana divider, five-dancers divider, flourish, petal scallop) are inline SVG or CSS masks in `components/Mandala.tsx` and `components/Dividers.tsx`, always marked `aria-hidden`. `components/Header.tsx` is the only client component, because it runs the mobile drawer.
- **Favicon:** `app/icon.jpg` and `app/apple-icon.jpg` (Next.js file conventions) and `public/logo.jpg` are copies of `brand/logo.jpg`. If the logo changes, recopy all three.
- `DESIGN.md` is the source of truth for the visual design. Read it before building or styling any page. `brand/logo.jpg` is the brand source that every color was sampled from, and its gold background is baked in.
- The license is the Unlicense (public domain).

## Design rules that are easy to get wrong

The full detail is in `DESIGN.md`. These are the rules that most often trip up an implementation:

- **Use the tokens, not raw hex.** The CSS custom properties in `DESIGN.md` §2.3 (core, festive and semantic) are the contract. Components should use semantic tokens (`--bg`, `--surface`, `--text`, `--heading`, `--link`, `--border`, `--focus`) so the optional dark mode (§2.4, a role swap onto maroon) keeps working.
- **"Traditional frame, joyful centre."** Structure and chrome stay maroon, gold and cream. Festive accents are about 10% of the page, one per component, never as text on cream or gold, and never for ornament. Ornament is always maroon on gold or gold on maroon.
- **Eye comfort:** the maroons and festive red are softened from the logo samples on purpose; don't restore the pure `#570606` / `#DE1C10`. Use at most one full-width `section--maroon` band per page; use `section--blush` for other tinted sections. Festive tags always use `--ink` text.
- **Contrast exceptions (§8):** `--festive-red` on maroon is decorative only. `--festive-magenta` on maroon is for large text or UI only. `--gold` on cream is never used for text. Festive color alone must not carry meaning, so add a label or icon.
- **The site is bilingual.** Mark Bengali passages with `lang="bn"`, because the `:lang(bn)` rule swaps the font stacks (Baloo Da 2 / Anek Bangla) and resets tracking and case. Bengali body text gets line-height 1.7 and 17px. Never apply uppercase or letter-spacing to Bengali text, because it breaks conjuncts.
- **Motion:** the mandala rotation (hero only, 60s or more per turn) and any other animation must stop under `prefers-reduced-motion`.
- **Accessibility basics:** a 3px cyan focus outline with a 2px offset, tap targets of at least 44×44px, `aria-hidden="true"` on ornament SVGs, and the logo alt text given in §8.
- **Layout:** mobile first, with breakpoints at 480, 768, 1024 and 1280px. Max width is 1200px and reading width is 68ch. Pills and buttons use a 999px radius and cards use 8px. §5 gives a suggested home page section order.
