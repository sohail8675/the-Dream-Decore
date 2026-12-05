<div align="center">

<img src="public/og-image.jpg" alt="The Dream Decors – Event Management" width="760" />

# The Dream Decors — Event Management Website

**Change your dreams into Balloons Decoration · We Turn Your Moments Into Beautiful Memories!**

A complete full-stack website for **The Dream Decors**, an event management & decoration company in **Kadapa, Andhra Pradesh**.

📞 [83330 09560](tel:+918333009560) · 💬 [WhatsApp](https://wa.me/918333009560) · 📸 [@dream_decors_kadapa](https://www.instagram.com/dream_decors_kadapa/)

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Drizzle_ORM-4169E1?logo=postgresql&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

</div>

---

## ✨ Features

### Public website

- 🎈 **Hero inspired by the visiting card** — the two brand characters with the big "Hi!", balloon logo and the _Event Management_ brush stroke
- 🎨 **Our Services** — Wedding, Flowers, Birthday, Party Plot, Entry, Stage, Indoor & Outdoor decoration, each with its own page (gallery, what's included, starting price, FAQs)
- 🔥 **Grand Entries** — Fog Entry, Pyro Entry, Car Entry plus flower shower, bubbles, confetti, dhol and more
- 🎉 **18 event types** — weddings, Nikah & Walima, Haldi & Mehendi, birthdays, Seemantham, naming ceremonies, Gruhapravesam, corporate events, grand openings, festivals, proposals, indoor & outdoor events
- 📸 **Events We've Organised** — filterable, searchable portfolio with a story page for every event (stored in the database)
- 🖼️ **Gallery** — category filters (Wedding · Birthday · Party Plot · Entry · Indoor · Outdoor · Grand Entries…) and a full-screen lightbox
- 💰 **Packages** and an interactive **budget estimator**
- 📅 **4-step booking wizard** — live date availability, instant estimate, booking ID and one-tap WhatsApp hand-off
- 🔎 **Booking tracker** with a status timeline and messages from the team
- ⭐ **Reviews** — rating summary plus a moderated "write a review" form
- 📞 **Contact** — enquiry form, callback requests, Google Map, Instagram & WhatsApp QR codes
- 📱 Fully responsive, floating WhatsApp / Call buttons, mobile action bar and scroll animations
- 🔍 SEO-ready — page metadata, Open Graph image, LocalBusiness JSON-LD, sitemap and robots.txt

### Team dashboard (`/admin`)

- 🔐 Password protected (HMAC-signed, HTTP-only cookie)
- 📊 Overview — upcoming events, pipeline value, bookings by status and event type
- 🗓️ Bookings — update status, leave a note for the customer, call / WhatsApp in one tap, export to CSV
- 📥 Inquiries & callback requests · ⭐ review moderation · 🖼️ portfolio manager · 📧 subscribers

## 🧱 Tech stack

| Layer     | Technology                                                       |
| --------- | ---------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Server Components, Server Actions)       |
| UI        | React 19, Tailwind CSS 4, lucide-react icons, Fontsource fonts   |
| Database  | PostgreSQL with Drizzle ORM (node-postgres driver)               |
| Language  | TypeScript                                                       |
| CI        | GitHub Actions — lint, type-check and build on every push        |

## 🚀 Getting started

### Prerequisites

- **Node.js 20 or newer** (22 recommended — see `.nvmrc`)
- **PostgreSQL 14+** — a local install, Docker, or a hosted database such as Neon, Supabase or Railway

Need a local database quickly? With Docker:

```bash
docker run --name dream-decors-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=app_db -p 5432:5432 -d postgres:16
```

### 1. Clone and install

```bash
git clone https://github.com/<your-username>/the-dream-decors.git
cd the-dream-decors
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

| Variable               | Required          | Description                                                                         |
| ---------------------- | ----------------- | ----------------------------------------------------------------------------------- |
| `DATABASE_URL`         | ✅                | PostgreSQL connection string                                                        |
| `ADMIN_PASSWORD`       | ✅ in production  | Password for `/admin` (falls back to `dreamdecors` in development only)             |
| `ADMIN_SECRET`         | Recommended       | Long random string used to sign the admin login cookie                              |
| `NEXT_PUBLIC_SITE_URL` | Recommended       | Your live URL (e.g. `https://your-domain.com`) — used for SEO and share previews    |

### 3. Create the database tables

```bash
# Uses the local connection string in drizzle.config.json
npx drizzle-kit push

# …or push the schema to any other database (e.g. your hosted production database)
npx drizzle-kit push --dialect=postgresql --schema=./src/db/schema.ts --url="postgresql://USER:PASSWORD@HOST:5432/DATABASE"
```

Sample portfolio events and reviews are inserted automatically the first time the website loads.

### 4. Run the app

```bash
npm run dev     # → http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## 📜 Scripts

| Command                  | What it does                          |
| ------------------------ | ------------------------------------- |
| `npm run dev`            | Start the development server          |
| `npm run build`          | Create a production build             |
| `npm start`              | Serve the production build            |
| `npm run lint`           | Lint the code with ESLint             |
| `npm run typecheck`      | Type-check with TypeScript            |
| `npx drizzle-kit push`   | Create / update the database tables   |
| `npx drizzle-kit studio` | Browse the database in your browser   |

## 🗺️ Pages

| Route              | Page                                              |
| ------------------ | ------------------------------------------------- |
| `/`                | Home                                              |
| `/about`           | About us & the team                               |
| `/services`        | All services, grand entries & additional services |
| `/services/[slug]` | Individual service pages                          |
| `/events`          | Events we've organised (portfolio)                |
| `/events/[slug]`   | Event story pages                                 |
| `/gallery`         | Photo gallery                                     |
| `/packages`        | Packages & budget estimator                       |
| `/book`            | Booking wizard                                    |
| `/track`           | Booking tracker                                   |
| `/reviews`         | Reviews                                           |
| `/contact`         | Contact                                           |
| `/admin`           | Team dashboard                                    |
| `/api/health`      | Health check                                      |

## 🗂️ Project structure

```text
├── .github/workflows/ci.yml   # GitHub Actions: lint, type-check, build
├── public/
│   ├── images/                # brand characters, event photos, QR codes
│   └── og-image.jpg           # social-share preview image
├── src/
│   ├── app/
│   │   ├── (site)/            # public website pages (shared header & footer)
│   │   ├── admin/             # team dashboard: login, server actions, UI
│   │   ├── api/health/        # health-check endpoint
│   │   ├── actions.ts         # server actions: bookings, availability, inquiries, reviews, newsletter
│   │   ├── globals.css        # Tailwind theme – card colours, fonts, animations
│   │   ├── layout.tsx         # root layout, SEO metadata, JSON-LD
│   │   └── not-found.tsx, sitemap.ts, robots.ts, icon.svg
│   ├── components/            # header, footer, hero, sections, forms, booking wizard, gallery…
│   ├── db/
│   │   ├── index.ts           # database client (Drizzle + node-postgres)
│   │   └── schema.ts          # tables: bookings, inquiries, reviews, portfolio_events, subscribers
│   └── lib/
│       ├── site.ts            # business details: phone, WhatsApp, Instagram, hours
│       ├── catalog.ts         # services, add-ons, event types, themes, booking statuses
│       ├── content.ts         # service details, packages, gallery, FAQs, sample data
│       ├── pricing.ts         # budget estimate logic
│       ├── queries.ts         # database queries (auto-seeding + offline fallback)
│       └── auth.ts            # admin session handling
├── .env.example               # template for environment variables
├── drizzle.config.json        # Drizzle Kit config (local database)
└── package.json
```

## ✏️ Editing content

| What to change                                                              | Where                  |
| --------------------------------------------------------------------------- | ---------------------- |
| Phone, WhatsApp, Instagram, address, opening hours                          | `src/lib/site.ts`      |
| Services, add-ons & prices, event types, themes, cities served              | `src/lib/catalog.ts`   |
| Service descriptions, packages, gallery, FAQs, stats, sample events/reviews | `src/lib/content.ts`   |
| Colours, fonts and animations                                               | `src/app/globals.css`  |
| Images                                                                      | `public/images/`       |
| Portfolio events, reviews and bookings                                      | the `/admin` dashboard |

> ⚠️ The statistics, prices, opening hours and the seeded sample events & reviews are **placeholders** — please replace them with real information before going live.

## ☁️ Deployment

**Vercel + Neon (both have free tiers)**

1. Push this repository to GitHub.
2. Create a PostgreSQL database on [Neon](https://neon.tech) (or Supabase / Railway) and copy its connection string.
3. Create the tables once:
   `npx drizzle-kit push --dialect=postgresql --schema=./src/db/schema.ts --url="<your connection string>"`
4. Import the repository on [Vercel](https://vercel.com/new) and add the environment variables `DATABASE_URL`, `ADMIN_PASSWORD`, `ADMIN_SECRET` and `NEXT_PUBLIC_SITE_URL`.
5. Deploy 🎉

Any other Node.js host works too: `npm ci && npm run build && npm start`.

## 🔒 Security notes

- `.env` is git-ignored — never commit real passwords or connection strings.
- In production the `/admin` dashboard stays locked until `ADMIN_PASSWORD` is set.
- Admin sessions use an HMAC-signed, HTTP-only cookie that expires after 7 days.

## 🖼️ Image credits

- The brand characters and several event photos in `public/images` were AI-generated for this project.
- Other photos are loaded from [Pexels](https://www.pexels.com) and are free to use under the Pexels License — replace them with your own work photos any time.

## 📄 License

© The Dream Decors, Kadapa. All rights reserved.
The source code, branding and content belong to The Dream Decors and may not be reused without permission.
