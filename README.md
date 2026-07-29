# Lewi Speciality Dental Clinic

Production-ready website for **Lewi Speciality Dental Clinic** (Dr. Euel Lewi Speciality Dental) — Next.js 14, Tailwind CSS, Framer Motion, Resend forms, Vercel Analytics.

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — hero, trust badges, services, locations, testimonials, gallery, social |
| `/services` | Orthodontics, cosmetic, general oral health, consultations |
| `/about` | Clinic story, Dr. Euel Lewi, team, technology |
| `/locations` | Bole & Urael/Atlas branches with maps |
| `/contact` | Contact form + phones, payment, accessibility |
| `/book` | Appointment booking form (Resend email) |
| `/gallery` | Before/after, facility, team tabs |
| `/blog` | Dental health articles |

## Environment variables

Copy `.env.example` to `.env.local` (local) or set in the Vercel dashboard:

| Variable | Required | Purpose |
|----------|----------|---------|
| `RESEND_API_KEY` | For live email | Sends contact & booking emails |
| `CONTACT_TO_EMAIL` | Recommended | Inbox that receives form submissions |
| `CONTACT_FROM_EMAIL` | Optional | Verified Resend sender |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for SEO / sitemap |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Optional | Reserved for Maps JS API (embeds work without it) |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Optional | Image CDN when you switch assets to Cloudinary |

Without `RESEND_API_KEY`, forms still succeed in **dev mode** and log payloads to the server console.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Framework preset: **Next.js** (auto-detected).
4. Add environment variables from the table above.
5. Click **Deploy**.

Or with CLI:

```bash
npm i -g vercel
vercel
```

### Domain

Vercel → Project → **Settings** → **Domains** → add e.g. `lewispecialitydental.com` and follow DNS instructions.

## Customize content

| What | Where |
|------|--------|
| Clinic name, phones, social, hours | `src/lib/clinic.ts` |
| Services (add/remove) | `src/lib/services.ts` |
| Testimonials, team, gallery, blog list | `src/lib/content.ts` |
| Brand colors | `tailwind.config.js` |
| Hero / page copy | Components under `src/components/` and `src/app/` |
| Image paths map | `src/lib/images.ts` |
| Image files | `public/images/` |
| Sample MDX drafts | `content/blog/` |

### Adding a service

1. Add an object to the `services` array in `src/lib/services.ts` (`slug`, `title`, `shortDescription`, `description`, `benefits`, `icon`, `image`).
2. Use an existing Lucide icon name mapped in `ServiceCard` / services page (`Smile`, `Sparkles`, `Shield`, `CalendarDays`) or extend the icon map.
3. It appears automatically on Home and `/services`.

### Images

Clinic photos live in `public/images/` and are mapped in `src/lib/images.ts`. The site uses:
- `logo.jpg` — header & footer
- `dr-in-office.jpg` — homepage hero
- `dr-euel-lewi.jpg` — About / team
- `dental-room.jpg` — facility & consultations
- `before-after-*.jpg` — gallery and services
- `clear-aligners.jpg` — orthodontics / gallery

Add new files to `public/images/`, then register them in `src/lib/images.ts` and reference from `content.ts` / `services.ts`.

## Scripts

```bash
npm run dev      # local development
npm run build    # production build
npm run start    # serve production build
npm run lint     # ESLint
```

## Stack

- Next.js 14 (App Router)
- Tailwind CSS + Framer Motion
- Resend (contact / book API at `/api/contact`)
- Vercel Analytics
- Schema.org LocalBusiness (Dentist) JSON-LD
