# Bengali Adda · বাঙালি আড্ডা

The website for **Bengali Adda (Bengali Welfare Society Lucknow)**, a community organization. It is a bilingual (English and Bengali) static site built with Next.js.

**Live site:** https://bengali-adda.vercel.app

## Pages

| Route             | Contents                          |
| ----------------- | --------------------------------- |
| `/`               | Home                              |
| `/about`          | About the society                 |
| `/events`         | Festivals and events              |
| `/community-work` | Welfare and community work        |
| `/guidelines`     | Rules and regulations             |
| `/join`           | How to join, and contact details  |

## Getting started

```sh
npm install
npm run dev     # dev server at http://localhost:3000
npm run build   # production build; every route except /account is prerendered as static
npm run start   # serve the production build
npm run lint    # ESLint
```

## Project structure

```
app/              Pages (App Router), layout, globals.css, favicons
components/       Header, Footer, EventCard, Mandala and Dividers ornaments
content/site.ts   All site copy and data
brand/logo.jpg    Brand source; every color was sampled from it
community/        Source documents that the site copy comes from
DESIGN.md         Visual design system (tokens, components, accessibility)
```

## Editing content

All copy lives in `content/site.ts`, not in the pages. It comes from `community/What is Bangali Adda.pdf` and `community/RULES_AND_REGULATIONS.md`. The site spells the name "Bengali Adda" everywhere.

The contact details in `content/site.ts` are **placeholders**. While `placeholder: true` is set, the site shows a warning. Replace them with real details and set it to `false`.

If the logo changes, copy `brand/logo.jpg` over `app/icon.jpg`, `app/apple-icon.jpg` and `public/logo.jpg`.

## Authentication

Members log in with [Auth0](https://auth0.com) through `@auth0/nextjs-auth0`. The header shows **Log in**, or **My account** once a member is signed in, and `/account` is the members-only page.

The Auth0 credentials come from the Auth0 integration on the Vercel project. To run login locally:

1. Link the project and pull the credentials into `.env.local` (gitignored): `npx vercel link`, then `npx vercel env pull .env.local --environment=production`.
2. Add `APP_BASE_URL=http://localhost:3000` to `.env.local`.
3. In the Auth0 dashboard, under the application's settings, add `http://localhost:3000/auth/callback` to **Allowed Callback URLs** and `http://localhost:3000` to **Allowed Logout URLs**. Production needs the same entries for its own URL.

## Design

`DESIGN.md` is the source of truth for colors, type, layout and accessibility. All styling is plain CSS in `app/globals.css` and uses the design tokens; there is no Tailwind. Bengali text must be marked with `lang="bn"`.

## Deployment

The site is hosted on Vercel in the project [`bengali-adda/bengali-adda`](https://vercel.com/bengali-adda/bengali-adda). To deploy to production from the command line:

```sh
npx vercel deploy --prod
```

## License

[Unlicense](LICENSE) (public domain).
