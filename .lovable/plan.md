

## Save the Date — Stoffe's 50th Anniversary

A single-page "Save the Date" website with warm golden tones, inspired by the uploaded image and the Atelier Ljusår design direction.

### Design & Feel
- **Background:** Warm, creamy off-white (`#FFFBF2` — "Aged Paper")
- **Accent/Headlines:** Melted Gold (`#D4A056`) for headline, buttons, active states
- **Body text:** Sepia Ink (`#4E4235`) — warm brown, not black
- **Borders/subtle:** Worn Stone (`#C8BBAE`)
- **Typography:** Cormorant Garamond (headlines), Lato (body/form)
- **Layout:** Single narrow column (max 700px), centered, generous whitespace
- **Border radius:** 2px throughout (subtle softness)
- **No icons** except the `[+]` for adding guests
- **No load animations** — page appears fully formed

### Hero Section
- Headline in large Cormorant Garamond: **"Save the date — 25.05.30"**
- Subheadline: **"Happy 50th Anniversary, Stoffe"**
- Location: **"Bandhagen"**
- Champagne emoji (🥂) above headline as a small celebratory touch

### Countdown Timer
- Tucked into the **lower-right corner**, fixed position
- Small, monospaced Lato — days, hours, minutes, seconds
- Counts down to May 25, 2030
- Quiet and persistent, not dominant

### RSVP Form
- **"Pre sign up!"** section heading
- **"I will attend!"** label with three radio options:
  - Yes, yes, yeeees!
  - Maybe
  - No, unfortunately not

- **If Yes or Maybe:**
  - Number of people (number input)
  - "My name" text field (label changes to "Our names" when guests added)
  - `[+] Add a guest` button to add additional name fields
  - "Pre-anniversary greeting!" textarea

- **If No:**
  - Sad message with 😢 emoji
  - "Send a pre-anniversary greeting…" textarea

### Signature Moment (Submit)
- On submit, form fades to 50% opacity and disables
- Button text changes to "Tack!" / "Thank you!"
- Golden motes animation drifts upward from the button

### Language Toggle
- Top-right corner: plain text **"SV / EN"**
- Active language in Sepia Ink, inactive in Worn Stone
- All text content stored in a translations object for easy editing

### Data & Email
- Form submission prepared for Supabase (table schema ready, connection can be added later)
- Fallback: AJAX call to `shallowdreams.com?sendMail&blob=base64content`
- Email sent to both the guest (if email provided) and `fifty@shallowdreams.com`
- All config (colors, text, endpoints) centralized in config files for easy changes

### Configuration & Maintainability
- **Colors:** All defined as CSS custom properties in one place
- **Text/translations:** Single `translations.ts` file with all Swedish/English strings
- **Config:** API endpoints and settings in a `config.ts` file

### README
- Deployment instructions for standard hosting (Nginx, Apache, Netlify, Vercel)
- How to build (`npm run build`) and serve the `dist` folder
- How to customize colors, text, and API endpoints
- Environment variable setup for Supabase (optional)

### Pages & Components
1. **Index page** — single scroll page with hero + form
2. **Countdown component** — fixed lower-right
3. **RSVPForm component** — conditional fields based on attendance choice
4. **LanguageToggle component** — SV/EN switcher
5. **GoldenMotes component** — celebration animation on submit
6. **translations.ts** — all text in both languages
7. **config.ts** — colors, endpoints, settings

