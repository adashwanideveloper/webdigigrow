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
| `data/home.js` | Home page content: service sheets, live build steps, trades, cost table, FAQs. |
| `data/looks.js` | The colour and photograph of each inner page. |
| `data/content.js` | Process steps, reasons, showcase and general FAQs. |
| `data/blogPosts.json` | Blog posts (loaded by `data/blogPosts.js`). |
| `data/seo.js` | `pageMetadata()`: title, description, canonical, Open Graph and Twitter tags for a page. |
| `data/structuredData.js` | Business JSON-LD. |
| `components/site/` | Header, footer, contact dock, quote dialog, page shell. |
| `components/home/`, `components/blocks/` | Home page sections and reusable page sections. |
| `components/site/ScrollScenes.jsx` | Scroll motion: writes `--p` (0 to 1) and `data-step` to elements marked `data-scene`; the CSS draws. |
| `components/ui/` | Logo, icons, JSON-LD and small helpers. |
| `app/actions/enquiry.js` | Server action that saves and emails enquiries. |
| `styles/`, `app/globals.css` | Design tokens and section styles. `styles/pastel.css` holds the colour fields (`tx tx--cobalt` and so on). |
| `public/assets/img/pastel/` | AI-generated photographs and the oil-pastel texture tiles. |

## Design rules

Oil-pastel colour fields (cobalt, vermilion, marigold, leaf, pink) with real texture, black type and white space between them. One typeface, Schibsted Grotesk, set heavy and tight for headings. Flat colour only: no CSS gradients and no one-sided borders. The logo is never recoloured. Photographs were made with FLUX.2 klein 4B (Apache 2.0) and the footer says they are AI-generated; keep that line while they are used. Pinned sections switch off for visitors who prefer reduced motion or have scripts off.

## Enquiries

Each form submission is appended to `ENQUIRY_LOG_FILE` (default `~/webdigigrow-enquiries.jsonl`). It is also emailed when the SMTP variables are set. Copy `.env.example` to `.env.production` on the server and fill it in. Never commit real values.

## Scripts

- `npm run brochure -- <url>/company-overview/print` regenerates `public/downloads/webdigigrow-company-overview.pdf`. The script also replaces the PDF author.
- `npm run blog-covers` regenerates the blog cover images.

## Privacy rules

The site shows a service area only, with no street address or GST number. It names no individual person in its pages, schema or files.
