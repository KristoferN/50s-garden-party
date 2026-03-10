# Save the Date — Stoffe's 50th Anniversary

A single-page RSVP website for Stoffe's 50th anniversary celebration.

## Features

- Bilingual support (Swedish / English)
- RSVP form with conditional fields
- Countdown timer to the event
- Prepared for Supabase database storage
- AJAX mail fallback to shallowdreams.com
- Fully customizable colors, text, and endpoints

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

## Deploy to Regular Hosting

This is a static site. Build it and serve the output folder.

### 1. Build

```bash
npm run build
```

This creates a `dist/` folder with all static files.

### 2. Deploy

#### Netlify
- Drag and drop the `dist/` folder to [app.netlify.com/drop](https://app.netlify.com/drop)
- Or connect your Git repo and set build command: `npm run build`, publish directory: `dist`

#### Vercel
- Install Vercel CLI: `npm i -g vercel`
- Run `vercel` in the project root
- Framework preset: Vite

#### Apache / Nginx / Any Static Host
- Upload the contents of `dist/` to your web root
- For SPA routing, add a fallback rule:

**Nginx:**
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

**Apache (.htaccess in dist/):**
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

## Customization

### Colors
Edit `src/index.css` — all colors are CSS custom properties in HSL format under `:root`.

### Text & Translations
Edit `src/translations.ts` — all user-facing strings in Swedish and English.

### Event Date, Email & API
Edit `src/config.ts`:
- `eventDate` — the countdown target
- `adminEmail` — notification recipient
- `mailEndpoint` — AJAX mail fallback URL

### Supabase (Optional)
To enable database storage:
1. Create a Supabase project
2. Create an `rsvp` table with columns: `attendance`, `numberOfPeople`, `names`, `greeting`, `email`, `submittedAt`
3. Fill in `supabaseUrl` and `supabaseAnonKey` in `src/config.ts`

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- No backend required (static site with optional Supabase)
