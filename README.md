# RUSH Events — Premium Interactive Event Management Website

> *"Where Events Go Smooth and Lucid."*  
> **PLAN • CELEBRATE • CREATE MEMORIES**

A luxury, responsive, theme-switching event management website built strictly around the **RUSH Events** champagne-gold, burgundy, cream, warm-ivory, soft-peach, rose-gold, and espresso-black brand identity.

## Features

- **Dynamic Event Theme Studio (`#events`)**: Selecting **Birthdays**, **Weddings**, **Small Parties**, **College Events**, **School Functions**, or **Corporate Events** transforms the entire section atmosphere—background canvas, typography lead, atmospheric animations (confetti & floating champagne balloons, golden sparkles, flickering candlelight glows, sweeping stage spotlights, ceremonial stars, minimal executive gold), curated photography, tailored subcategory cards, and booking form fields.
- **Luxury Brand System**: Official circular **RUSH Events** medallion logo and promotional poster integrated faithfully across the loader, navbar, hero crest, about showcase, contact pills, and footer.
- **12 Interactive Service Cards (`#services`)**: Complete with category badges, warm photography, hover animations, and a detail modal wired straight into the booking form.
- **Filterable Event Gallery (`#gallery`)**: 8 category filters (`All`, `Birthdays`, `Weddings`, `Engagements`, `Small Parties`, `College Events`, `Corporate Events`, `Decorations`) with a keyboard-accessible lightbox (`Esc`, `←`, `→`).
- **Validated Event Booking System (`#booking`)**: Auto-updates subcategories and theme-specific fields based on selected category, submits to `POST /api/bookings`, reports honest server/network errors (never fakes confirmation), and provides prefilled **WhatsApp** enquiry links.
- **Contact Page (`/contact`)**: Clickable phone lines (`7569655815`, `9652119367`), WhatsApp direct links, email (`rushevents126@gmail.com`), Instagram (`@_rush_events_`), validated message form (`POST /api/contact`), and configurable embedded map.
- **Full-Stack Backend (`server/index.js`)**: Express API supporting optional MongoDB persistence via `MONGODB_URI` (gracefully falling back to local JSON storage at `server/data/store.json`) and optional email notifications via SMTP.

## Quick Start

### 1. Run in Development (Frontend + Backend)

Open two terminals inside `rush-events/`:

```bash
# Terminal 1 — Backend API (http://localhost:5000)
npm run server

# Terminal 2 — Vite Dev Server (http://localhost:5173, proxies /api -> :5000)
npm run dev
```

### 2. Run Production Build (Single Server)

```bash
npm run build
npm start
# Open http://localhost:5000
```

## Optional Backend Configuration

Copy `server/.env.example` to `server/.env` to configure:
- `MONGODB_URI` — MongoDB connection string for persistent database storage.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `BUSINESS_EMAIL` — Automated email alerts on bookings and contact messages.
- `CORS_ORIGIN` — Allowed frontend origin(s).

## Notes

- All contact details, Instagram handle, business address, and map embed URL are centralized in `src/data/siteConfig.js`.
- Note on Instagram handle: the promotional poster displays `@_rush_events_` while some briefs mention `rush_events`. You can adjust `instagramHandle` and `instagramUrl` in one place inside `src/data/siteConfig.js`.
- All 18 event photographs and the official logo/poster are stored locally under `public/images/` for fast, reliable loading.
