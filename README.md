# Yuttle

Marketing site for [Yuttle](https://yuttle.app), a school-transport app for schools, operators, parents, and drivers and attendants.

Built with Next.js (App Router), TypeScript and Tailwind. The site is statically exported, so the `out/` folder can be hosted on any static host.

## Run

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```sh
npm run build
```

`next build` writes a static export to `out/`. Preview it with any static server, for example:

```sh
npx serve out
```

## Deploy

Upload the contents of `out/` to the host for yuttle.app.

- **Vercel / Netlify:** set the framework to Next.js. The project uses `output: "export"`, so the platform should publish the static export. No server runtime is required.
- **Any static host (S3, Cloudflare Pages, nginx):** publish the `out/` directory as the site root. Routes are files such as `schools.html`.
- **GitHub Pages:** pushing `main` runs `.github/workflows/deploy-pages.yml`, which builds with `GITHUB_PAGES=true` and publishes `out/` to [https://generalstan.github.io/yuttle-website/](https://generalstan.github.io/yuttle-website/). That build sets `basePath` and `assetPrefix` to `/yuttle-website`. Local `npm run dev` stays at `/`. Preview the Pages build with `GITHUB_PAGES=true npm run build`.

There is no backend. The demo and contact forms stay in the browser and do not send email.

## Pages

| Path | Page |
|---|---|
| `/` | Home |
| `/schools` | Schools |
| `/transport-operators` | Transport operators |
| `/parents` | Parents |
| `/drivers-attendants` | Drivers & attendants |
| `/security-privacy` | Security & privacy |
| `/how-it-works` | How it works |
| `/book-a-demo` | Book a demo / free trial |
| `/about` | About |
| `/contact` | Contact |

Log in, Blog, Privacy and Terms are linked as placeholders (`#login`, `#blog`, `#privacy`, `#terms`). Those pages are not in the design.

## Swap the How it works app screenshots

The four cards in **Each person gets the app they need** read images from `public/app-screenshots/`:

| File | Card |
|---|---|
| `school-portal.jpg` | School and operator portal |
| `driver-app.svg` | Driver and attendant app (placeholder) |
| `caregiver-app.png` | Caregiver app |
| `fuel-module.png` | Fuel module (add-on) |

Replace a file and keep the filename, or change the paths in `lib/site.ts` (`appScreenshots`). The current files are placeholders.

## Fonts and icons

- **Cal Sans** for headings, self-hosted from `public/fonts/CalSans-SemiBold.woff2`.
- **Geist** and **Geist Mono** from the `geist` package.
- **Phosphor** icons (`@phosphor-icons/react`) where the design uses Phosphor.

## FAQ copy

Answers are not in the design. Short neutral placeholders live in `lib/faq.ts`, each marked with a TODO. Replace them before launch.
