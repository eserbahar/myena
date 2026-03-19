# MYENA — Next.js 14 Website

Rebuilt from myena.com.tr using Next.js 14 (App Router), TypeScript, and CSS Modules.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules + CSS custom properties
- **Fonts**: Cormorant Garamond (display) + DM Sans (body) via Google Fonts
- **Images**: next/image with Unsplash placeholders (swap with real assets)

## Project Structure

```
app/
├── layout.tsx               # Root layout, metadata, Navbar + Footer
├── globals.css              # Design tokens, global utilities, buttons
├── page.tsx                 # Home — hero, services, listings, CTAs
├── kurumsal/page.tsx        # About — mission, vision
├── iletisim/page.tsx        # Contact — info + form
├── ilanlar/
│   ├── page.tsx             # Listings grid
│   └── [slug]/page.tsx      # Individual listing detail
├── hizmetler/
│   ├── gayrimenkul/         # Real estate service page
│   ├── site-yonetimi/       # Property management service page
│   └── teknik-destek/       # Technical support service page
├── kvkk/page.tsx            # KVKK / Privacy policy
└── not-found.tsx            # 404 page

components/
├── Navbar.tsx + .module.css
├── Footer.tsx + .module.css
└── FadeUp.tsx               # Intersection Observer scroll animation
```

## Local Development

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Deploy to Vercel

### Option A — Vercel CLI (recommended)

```bash
npm i -g vercel
vercel login          # authenticate
vercel --prod         # deploy to production
```

Then in **Vercel Dashboard → your project → Settings → Domains**:
- Add `myena.com.tr` and `www.myena.com.tr`
- Update DNS at your registrar to point to Vercel's nameservers (or add the CNAME/A records Vercel shows you)

### Option B — GitHub + Vercel

1. Push this repo to GitHub
2. Go to vercel.com → New Project → Import from GitHub
3. Select the repo — Vercel auto-detects Next.js
4. Click **Deploy**
5. Add your domain in Settings → Domains

## Replacing Placeholder Images

Images currently use Unsplash URLs. Replace with your own:
- Put images in `/public/images/`
- Update `src` props in page files to `/images/your-file.jpg`
- Remove the `unsplash.com` entry from `next.config.ts` remotePatterns

## Design Tokens (globals.css)

| Token          | Value       | Usage              |
|----------------|-------------|--------------------|
| `--black`      | `#0a0a0a`   | Backgrounds, text  |
| `--white`      | `#f8f5f0`   | Warm white bg      |
| `--cream`      | `#ede8df`   | Alt section bg     |
| `--gold`       | `#b89a5e`   | Primary accent     |
| `--gold-light` | `#d4b98a`   | Lighter accent     |
| `--mid`        | `#5a5550`   | Body text          |
| `--border`     | `rgba(184,154,94,0.2)` | Borders |
