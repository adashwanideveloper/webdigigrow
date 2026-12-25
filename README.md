# WebDigiGrow website

The marketing site for WebDigiGrow, a website and mobile app development company serving Delhi NCR and clients across India. It is built with Next.js (App Router) and plain CSS, with no jQuery or theme bundle.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production server on port 3003
```

Pushing to `main` deploys to the VPS through `.github/workflows/deploy.yml`, and PM2 serves the site on port 3003.

## Where things live

| Path | What it holds |
| --- | --- |
| `data/business.js` | Phone, WhatsApp, emails, service area, hours, social links. Change contact details here only. |
| `data/services.js` | The service list behind the menu, footer and home cards. |
| `data/servicePages/` | Copy and FAQs for each service page, one file per page. |
| `data/home.js` | Home page content: services, AI flow, industries, build steps, products, problems, cost table, Delhi areas, FAQs. |
| `data/tech.js` | Technologies shown on the home page: name, group, colour and logo. |
| `data/looks.js` | The colour and photograph of each inner page. |
| `data/content.js` | Process steps, reasons, showcase and general FAQs. |
| `data/blogPosts.json` | Blog posts (loaded by `data/blogPosts.js`). |
| `data/seo.js` | `pageMetadata()`: title, description, canonical, Open Graph and Twitter tags for a page. |
| `data/structuredData.js` | Business JSON-LD. |
| `components/site/` | Header, footer, contact dock, quote dialog, page shell. |
| `components/home/` | The home page. `Hero.jsx` and `HeroStage.jsx` are the banners at the top (words in `data/banners.js`, dates of the Christmas and New Year banners in `lib/festivals.js`, styles in `styles/hero.css`). `useAuto.js` is the clock behind everything that moves on by itself, `HomeMotion.jsx` starts and stops motion as sections enter and leave the screen, `FirstPaint.jsx` speeds up the first paint of a new visit. |
| `components/blocks/` | Reusable page sections. |
| `components/site/ScrollScenes.jsx` | Scroll motion: writes `--p` (0 to 1) and `data-step` to elements marked `data-scene`; the CSS draws. |
| `components/ui/` | Logo, icons, JSON-LD and small helpers. |
| `app/actions/enquiry.js` | Server action that saves and emails enquiries. |
| `styles/`, `app/globals.css` | Design tokens and section styles. `styles/homepage.css` (`wd-`) and one file for each new section (`hero.css`, `services.css`, `automation.css`, `town.css`, `build.css`, `turntable.css`, `problems.css`, `keyboard.css`, `signpost.css`, `choose.css`, `cost.css`, `places.css`, `guides.css`, `faqs.css`, `letter.css`) load on the home page only. `styles/pastel.css` holds the colour fields of the inner pages (`tx tx--cobalt` and so on). |
| `public/assets/img/home/tech/` | AI-generated photographs of the home page. |
| `public/assets/img/tech/logos.svg` | Technology logos (Simple Icons, CC0), one symbol per logo. |
| `public/assets/img/pastel/` | AI-generated photographs and texture tiles of the inner pages. |

## Design rules

The home page, header and footer use deep ink, cobalt and amber with small amounts of pink and green, on white and pale blue. Sections share one width, one padding and one heading size. The inner pages still use the oil-pastel colour fields. One typeface, Geist, with Geist Mono for code. Flat colour only: no CSS gradients and no one-sided borders. Dark bands are deep blue, never black. The logo is never recoloured. Photographs were made with FLUX.2 klein 4B (Apache 2.0) and the footer says they are AI-generated; keep that line while they are used.

All motion is off for visitors who prefer reduced motion. Anything that moves on its own has a pause button and stops while someone points at it or tabs into it. With scripts off every panel is shown.

## Enquiries

Each form submission is appended to `ENQUIRY_LOG_FILE` (default `~/webdigigrow-enquiries.jsonl`). It is also emailed when the SMTP variables are set. Copy `.env.example` to `.env.production` on the server and fill it in. Never commit real values.

## Scripts

- `npm run brochure -- <url>/company-overview/print` regenerates `public/downloads/webdigigrow-company-overview.pdf`. The script also replaces the PDF author.
- `npm run blog-covers` regenerates the blog cover images.

## Privacy rules

The site shows a service area only, with no street address or GST number. It names no individual person in its pages, schema or files.
