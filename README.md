# Shakti-Pumps

Responsive corporate website built with Next.js (App Router), using
[shaktipumps.com](https://shaktipumps.com/) as the design and content reference.

## Run

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev                 # development, http://localhost:3000
npm run build && npm start  # production
```

## Where things are

| Path | What it holds |
|---|---|
| `app/` | One folder per page, the shared layout and `globals.css` |
| `components/` | Header, footer, product catalogue, enquiry form, small UI pieces |
| `lib/` | Navigation, industries and product data |
| `public/img/` | Images and logo |

## Before going live

- **Enquiry form:** there is no backend. Set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` (in `.env.local`) to a URL that accepts a POST, then rebuild. Until then the form opens the visitor's email app.
- **Images and logo** in `public/img` were taken from shaktipumps.com. Confirm the right to use them.
- **Content** (figures, people, links, addresses) was collected from the reference site in December 2026. Have the company verify it. Short product descriptions were written for this build.
- **Chat widget:** Wiztra agent, loaded on every page from `app/layout.js`. If it does not appear on your domain, check the agent's allowed-domain settings.
