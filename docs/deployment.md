# Deployment

## Vercel

1. Push the project to GitHub.
2. Import the repository on [vercel.com](https://vercel.com/new).
3. Add the environment variable below.
4. Deploy.

## Environment variables

| Name | Example | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://example.com` | Canonical link, sitemap, robots.txt and share image |

Without it, the site uses the Vercel production address, or `http://localhost:3000` on your computer.

## Google Search

1. Add the site in [Google Search Console](https://search.google.com/search-console).
2. Choose the HTML tag method and paste its code into `seo.googleVerification` in `src/config/site.js`.
3. Deploy again, verify, and submit `/sitemap.xml`.
