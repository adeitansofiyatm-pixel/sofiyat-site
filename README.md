# Sofiyat: business operations & automation website

Next.js 15 site with four pages (Home, Services, About, Contact), built on the Sofiyat Design System in `design/`.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the two values
npm run dev                  # http://localhost:3000
npm run build                # static site in ./out
npm run check                # phone, tablet and desktop check with Playwright (after a build)
```

## Contact form to GoHighLevel

Both forms (home page and Contact page) post to a GoHighLevel workflow with an **Inbound Webhook** trigger. Its URL lives in `NEXT_PUBLIC_FORM_WEBHOOK_URL` (in `.env.local` on your computer, and in Vercel's Environment Variables).

Fields sent: `name, email, company, industry, need, budget, tools, message, source, page, submitted_at`.

In the workflow: Inbound Webhook trigger, then **Create/Update Contact** (map name, email, company), then tags, pipeline, instant reply and a notification to you. Any other webhook (n8n, Make, Zapier) also works: just change the URL.

## Photos from Pexels

Every photo spot shows a labelled striped placeholder until real photos are downloaded.

1. Go to https://www.pexels.com/join and create a free account (or log in).
2. Open https://www.pexels.com/api and click **Your API Key** (or **Get Started**).
3. Fill in the short form: describe the project as "Photos for my business website", accept the terms, and submit.
4. Copy the key shown on the page.
5. Add it to `.env.local`: `PEXELS_API_KEY=your_key_here`
6. Run `npm run images`. Photos land in `public/images/pexels/` and are listed in `lib/images.json`.
7. Don't like one? Delete its entry from `lib/images.json` and run `npm run images` again for a new pick. Change the search words in `scripts/fetch-pexels.mjs`.

Your own portrait on the About page stays a placeholder on purpose: add it as `public/images/portrait.jpg` and set `"about-portrait": { "src": "/images/portrait.jpg", "alt": "Sofiyat Adeitan" }` in `lib/images.json`.

## Tool logos

Logos come from the `simple-icons` package. Tools it does not include (GoHighLevel, Monday.com, Pipedrive, Microsoft Office, Looker Studio, Ahrefs, Lovable, Retell AI, Vapi, Voiceflow, Apollo.io, Clay, PhantomBuster, Apify, Instantly, Lemlist) show a name tile. To show the official logo, download it from that company's brand or press page and save it in `public/logos/` with the name listed in `lib/content.ts` (for example `public/logos/monday.svg`). It appears on the next build.

## Deploy on Vercel

1. Push this folder to GitHub.
2. In Vercel: **Add New > Project**, import the GitHub repo.
3. **Root Directory**: `./` if this folder is the root of the repo. If the repo holds it in a sub-folder, pick `sofiyat-site`.
4. Framework preset: **Next.js** (detected automatically). Build command and output stay on their defaults.
5. Under **Environment Variables**, add `NEXT_PUBLIC_FORM_WEBHOOK_URL`.
6. Deploy. Every push to `main` redeploys.

## Where things live

- `lib/content.ts`: all copy, services, case studies, reviews and the tools list
- `app/`: the four pages, `globals.css` for site styles
- `components/`: header with phone sidebar menu, footer, contact form, sections
- `design/`: the design system (tokens, components, brand book). Change a token there and the site follows.
- `scripts/`: Pexels download and the Playwright viewport check

House rule: no em-dashes in copy.

## Email alerts with Resend

The contact form also calls `/api/contact`, which emails you each lead through Resend.
In Vercel > Settings > Environment Variables add `RESEND_API_KEY` (and optionally `NOTIFY_EMAIL`), then redeploy.
Until you verify a domain in Resend, alerts can only go to the email your Resend account uses.
After verifying, add `RESEND_FROM` (e.g. `Sofiyat <hello@yourdomain.com>`) to also send each lead a thank-you email.
