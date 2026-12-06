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

### Team dashboard (`/admin`) — server-hosted version only

- 🔐 Password protected (HMAC-signed, HTTP-only cookie)
- ⚠️ Not part of the GitHub Pages build (Pages has no server/database); bookings arrive via WhatsApp there instead. The code lives in git history if you later host on a server (e.g. Vercel + a free Postgres).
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

### 🌐 Put it online with GitHub Pages (easiest — recommended)

This is the same simple flow as a plain HTML project: **upload to GitHub → open a live link.** You do not need to install anything on your computer. GitHub's own computers build the website into plain HTML/CSS/JS files (static export, see `next.config.ts`) and publish them.

1. Push this code to GitHub (branch `main`).
2. In your repository, open **Settings → Pages**.
3. Under **"Build and deployment" → Source**, choose **GitHub Actions**. (One time only.)
4. Wait about 2 minutes. Open the **Actions** tab — when the green ✅ appears, your live link is:

   ```
   https://<your-username>.github.io/<repository-name>/
   ```

Every time you push an update, the site rebuilds and republishes automatically (workflow: `.github/workflows/deploy-pages.yml`).

**Good to know for the GitHub Pages version**

- There is no server and no database on GitHub Pages, so there is **no admin dashboard** and forms **cannot save to a database**.
- Instead, bookings/enquiries/reviews hand off to **WhatsApp** (`83330 09560`) with all details filled in — the owner receives everything instantly on WhatsApp. A booking made on a visitor's own device can also be tracked on the Track page.
- Everything else (pages, gallery, packages, budget estimator, booking wizard with estimate) works exactly the same.


### Website content editor (owner only)

Open **Admin → Edit website** to edit public content, image links, service
information, prices and safe visual presets. Save a draft, preview, then
publish—no code upload is needed for everyday content edits.

**Activation required:** publish the latest `firestore.rules` in your Firebase
console, replacing `ADMIN_EMAIL_HERE` with your same lowercase verified owner
email. Existing bookings are not removed. Never use test-mode rules.

See [the step-by-step editor guide](docs/WEBSITE-EDITOR.md) for image links,
pricing behaviour, backups, permissions and deliberate safety boundaries.

### 🔥 Firebase accounts + live bookings dashboard (free, optional)

This adds real visitor accounts and an admin dashboard on top of the static
GitHub Pages site — no server needed. Visitors login (Google or email),
bookings are saved to Firebase, and new bookings appear **instantly** on the
`/admin` dashboard (realtime). Until Firebase is connected, the site simply
runs in WhatsApp-only mode — nothing breaks.

**One-time setup (~10 minutes, free Spark plan, no card):**

1. Go to <https://console.firebase.google.com> → **Create a project** →
   name it e.g. `dream-decors` → Continue → **turn Google Analytics OFF** →
   Create project.
2. Left menu → **Build → Authentication → Get started** →
   enable **Google** (Save) and **Email/Password** (Save).
   Then Authentication → **Settings → Authorized domains → Add domain** →
   add `sohail8675.github.io` (hostname only, no https or path).
3. Left menu → **Build → Firestore Database → Create database** →
   location **asia-south1 (Mumbai)** → **Start in production mode**.
4. ⚙️ Project settings (gear icon) → **General** → under "Your apps" click
   **`</>`** (Web) → register app name `website` → copy the
   `firebaseConfig` values (`apiKey`, `authDomain`, `projectId`,
   `storageBucket`, `messagingSenderId`, `appId`).
5. **Firestore Database → Rules tab** → delete everything → paste the full
   contents of [`firestore.rules`](firestore.rules) from this repo →
   replace `ADMIN_EMAIL_HERE` with **your lowercase Google login email** → **Publish**.
   (These rules are the locks: visitors only see their own bookings; only
   your admin email sees all bookings and can change statuses.)
6. On GitHub: repo **Settings → Secrets and variables → Actions → Variables**
   tab → add these 7 variables with the values from step 4:
   `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`,
   `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`,
   `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID`,
   and `NEXT_PUBLIC_ADMIN_EMAILS` (the same single lowercase admin email
   used in the rules). The Firebase config is public project identification,
   not a password; published security rules protect your customer data.
7. GitHub **Actions** tab → **Deploy to GitHub Pages → Run workflow**
   (or push any small change). Wait ~2 minutes.
8. Test: open your site → **Login** with Google → make a test booking →
   login with **Google using your admin email** → open **`/admin`** — the booking appears
   there live. Change its status → the customer sees it in **My Bookings**.

**Admin security:** use Google login for the owner account. The rules require
a verified owner email; typing the owner email into an email/password signup
does not grant admin access. Customer profile roles cannot grant access.
Availability is confirmed by your team, not automatically reserved.

How it works: visitors need a free account to book online (they can still
WhatsApp without an account). Bookings are stored in the Firestore
`bookings` collection with the customer's user ID; the dashboard listens in
realtime, so new bookings pop in with no refresh. The free Spark plan
(~50k reads/day, ~20k writes/day) is far more than a small business needs.

### 👀 Just want to SEE it on your own computer? (optional — no database needed)

The website opens fine **without any database setup** — it shows built-in sample
events and reviews. You only need the database later if you want the booking /
contact forms to actually save details (see steps 2–3 below).

1. Install **Node.js 22** from <https://nodejs.org> (free, "LTS" version).
2. Open a terminal in this project folder and run:

   ```bash
   npm install
   npm run dev
   ```

3. Open **http://localhost:3000** in your browser. 🎉 That's the website!
   To stop it, press `Ctrl+C` in the terminal.

> **Admin dashboard:** go to http://localhost:3000/admin — in local development
> the password is `dreamdecors`. It needs a database (steps 2–3 below) to show
> bookings; without one it politely says "Database unavailable".
>
> **If a form says "Online saving isn't switched on yet"** — that just means no
> database is configured yet. Visitors are asked to call/WhatsApp
> **83330 09560**, so nothing is lost. Follow steps 2–3 below to enable saving.
>
> **Windows error: "running scripts is disabled on this system"** — Windows
> PowerShell blocks `npm`. Either (a) type `npm.cmd install` and
> `npm.cmd run dev` instead of `npm …`, or (b) fix it permanently by running
> `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`,
> pressing `Y` + Enter, then using `npm` normally.

### Prerequisites (only needed to save form data)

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
| `DATABASE_URL`         | Only to save data | PostgreSQL connection string. **Not needed just to view the site** — without it, built-in sample content is shown |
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
│   │   ├── actions are client-side now (src/lib/static-actions.ts) — bookings go to WhatsApp + browser storage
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
