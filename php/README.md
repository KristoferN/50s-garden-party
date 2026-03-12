# RSVP mail (PHP)

Upload to One.com (same domain as the invite, e.g. `shallowdreams.com`):

1. Upload `send-rsvp.php` to the web root or a subfolder (e.g. `https://shallowdreams.com/send-rsvp.php`).
2. Edit at the top of the file if needed:
   - `ADMIN_EMAIL` – your email for notifications.
   - `ALLOWED_ORIGINS` – add the domain where the invite is hosted (and `http://localhost:8080` for development).
3. Create the `rate_limit` folder in the same directory as `send-rsvp.php` (or ensure PHP can create it). It is used for rate limiting.

The frontend calls the endpoint with POST and JSON after a successful save in Supabase. To disable mail, set `VITE_RSVP_MAIL_ENDPOINT=` (empty) in `.env`.

The confirmation email includes a link with `?token=...` so the user can load the same page and edit their response (same URL, no subpage). The frontend sends `editToken` and `editBaseUrl` in the POST body so PHP can build the link.
