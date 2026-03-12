# RSVP mail (PHP)

Ladda upp till One.com (samma domän som inbjudan, t.ex. `shallowdreams.com`):

1. Ladda upp `send-rsvp.php` till webbroten eller en undermapp (t.ex. `https://shallowdreams.com/send-rsvp.php`).
2. Redigera överst i filen om det behövs:
   - `ADMIN_EMAIL` – din e-post för notiser.
   - `ALLOWED_ORIGINS` – lägg till domänen där inbjudan ligger (och `http://localhost:8080` för utveckling).
3. Skapa mappen `rate_limit` i samma katalog som `send-rsvp.php` (eller se till att PHP kan skapa den). Den används för rate limiting.

Frontend anropar endpoint:en med POST och JSON efter lyckad sparning i Supabase. Om du vill stänga av mail sätt `VITE_RSVP_MAIL_ENDPOINT=` (tom) i `.env`.

Bekräftelsemailet innehåller en länk med `?token=...` så att användaren kan ladda samma sida och redigera sin anmälan (samma URL, ingen undersida). Frontend skickar `editToken` och `editBaseUrl` i POST-body så att PHP kan bygga länken.
