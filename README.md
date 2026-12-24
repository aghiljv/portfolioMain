# Aghil Jose — Engineering Portfolio & Tech Blog

Personal software engineering portfolio and technical blog built with **Nuxt 4**, **Nuxt UI v4**, and **Nuxt Content v3**, deployed statically to GitHub Pages.

- **Live Website:** https://aghiljose.com
- **Companion Android App (Tech Blogger):** https://github.com/aghiljv/flutterBlog
- **Feed Endpoint:** https://aghiljose.com/app-feed.json
- **Privacy Policy:** https://aghiljose.com/privacy-policy

## Features

- **Landing Page (`/`):** Animated hero, about summary, work experience timeline, latest articles, and FAQ accordion.
- **Projects (`/projects`):** Engineering projects with release years, tech tags, external links, and booking CTA.
- **Technical Blog (`/blog`):** 60+ Markdown articles managed with Nuxt Content v3 covering autonomous driving, software architecture, testing, AI, graphics, and web development.
- **About & Privacy Policy (`/about`, `/privacy-policy`):** Profile background and privacy policy documentation.
- **In-Page Cal.com Booking Modal:** Uses Cal.com's official `https://app.cal.com/embed/embed.js` loader with isolated per-mount namespaces, light/dark theme sync, a **15 min / 30 min / 60 min** duration switcher (`aghiljosecareer`), and an external **Open in Cal.com** fallback link.
- **Static App Feed (`/app-feed.json`):** Prerendered JSON endpoint generated at build time from Nuxt Content collections, supplying posts, projects, experience, author links, and `bookingOptions` to the **Tech Blogger** (`flutterBlog`) Android app.

## Tech Stack

- **Framework:** Nuxt `^4.7.1`, Vue 3, TypeScript `^6.0.3`
- **UI & Styling:** `@nuxt/ui` `^4.13.3`, Tailwind CSS `^4.3.5`, `motion-v`, `@iconify-json/lucide`, `@iconify-json/simple-icons`
- **Content & OG Images:** `@nuxt/content` `^3.17.0` (native SQLite connector), `nuxt-og-image` (`zeroRuntime: true`)
- **Quality & Package Manager:** `@nuxt/eslint`, ESLint `^10`, `eslint-plugin-better-tailwindcss`, `vue-tsc`, `pnpm@12.5.1` (Node 24 in CI)

## Project Structure

```text
app/
├── app.config.ts                     # Brand config, meetingLink, bookingOptions & social links
├── app.vue                           # Global shell, SEO metadata & BookingModal
├── assets/css/main.css               # Tailwind v4 & Nuxt UI theme entry
├── components/
│   ├── AppHeader.vue / AppFooter.vue # Navigation and footer
│   ├── BookingModal.vue              # Duration switcher modal wrapper
│   ├── CalEmbed.vue                  # Official Cal.com embed.js inline component
│   └── landing/                      # Hero, About, WorkExperience, Blog, FAQ sections
├── composables/
│   └── useBookingModal.ts            # Modal state, URL builders & embed.js loader
├── layouts/default.vue               # Main layout container
├── pages/                            # index, projects, blog, about, privacy-policy
└── utils/                            # links, clipboard, URL safety helpers
content/                              # YAML & Markdown content (60+ blog posts, projects, index, about)
server/
├── routes/app-feed.json.get.ts       # Prerendered feed for Tech Blogger Android app
└── utils/appFeed.ts                  # Minimark-to-HTML, tag inference & URL helpers
public/                               # CNAME, .nojekyll & static assets
```

## Getting Started

```powershell
pnpm install
pnpm run dev
```

### Scripts

| Command | Description |
|---|---|
| `pnpm run dev` | Start local Nuxt dev server |
| `pnpm run lint` | Run ESLint (including stylistic & Tailwind class checks) |
| `pnpm run lint:fix` | Auto-fix lint issues |
| `pnpm run typecheck` | Run `nuxt typecheck` (`vue-tsc`) |
| `pnpm exec nuxt generate` | Generate static site into `.output/public` |
| `pnpm run preview` | Preview built output locally |

> If `pnpm` is not directly on `PATH` on Windows, you can run `npm run typecheck`, `.\node_modules\.bin\eslint.cmd .`, and `.\node_modules\.bin\nuxi.cmd generate`.

## CI/CD

- **PR Validation (`.github/workflows/pr-ci.yml`):** Runs `pnpm run lint`, `pnpm run typecheck`, `pnpm exec nuxt generate`, and verifies static output files on pull requests targeting `main`.
- **Deployment (`.github/workflows/ci.yml`):** Builds and deploys `.output/public` to GitHub Pages on pushes to `main`.

## License

MIT — see [LICENSE](LICENSE).
