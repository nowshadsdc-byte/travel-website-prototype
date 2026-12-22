# Air Confidence BD — Next.js front end

Next.js (App Router) build of the "Air Confidence BD website prototype". Front end only: no database or backend yet. Forms don't submit anywhere.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Docker

```bash
docker compose up -d --build   # http://localhost:3000
docker compose down            # stop
```

Or without Compose:

```bash
docker build -t air-confidence-bd .
docker run -d -p 3000:3000 --name air-confidence-bd air-confidence-bd
```

The image uses Next.js standalone output on `node:24-alpine` and runs as a non-root user. To use a different host port, change the left side of the mapping, e.g. `-p 8080:3000`.

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/packages` | Packages (category filter) |
| `/flights` | Flights (trip-type toggle, FAQ) |
| `/hotels` | Hotels (stay-type toggle) |
| `/visas` | Visas (region filter) |
| `/visa` | Visa detail: Thailand e-Visa (document checklist) |
| `/tours` | Tours (country filter) |
| `/tour` | Tour detail: Bangkok & Pattaya (itinerary, traveller counter) |
| `/destination` | Destination guide: Thailand (month picker, city filter) |
| `/offers` | Offers |
| `/offer` | Offer detail: Maldives double honeymoon |
| `/about`, `/teams`, `/blog`, `/feedback`, `/contact` | Company pages |

## Structure

- `app/<route>/page.js`: route and page title (server component)
- `app/<route>/<Name>Page.jsx`: the page UI and its interactive state (client component)
- `components/SiteHeader.jsx`, `components/SiteFooter.jsx`: shared header (with mobile menu) and footer
- `app/globals.css`: shared styles (glass cards, buttons, animations, responsive rules)
- `public/images/`: logos and destination photos

Placeholders like `[PHONE]`, `[EMAIL]`, `[PRICE]` and `[FEE]` come from the prototype and still need real values.
