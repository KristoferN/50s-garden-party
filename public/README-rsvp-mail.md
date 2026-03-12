# RSVP mail (send-rsvp.php)

This script lives in `public/` and is **copied into `dist/` when you run `npm run build`**. Deploy the whole `dist/` folder to the server (e.g. One.com) so the frontend and the mail endpoint are in the same folder.

1. Edit at the top of `send-rsvp.php` if needed:
   - `ADMIN_EMAIL` – your email for notifications.
   - `ALLOWED_ORIGINS` – add the domain where the invite is hosted (and `http://localhost:8080` for development).
2. The script creates a `rate_limit` folder in the same directory when needed.
3. **Maileroo:** Create a file `.maileroo_key` in the **same folder as send-rsvp.php on the server** (i.e. inside the deployed folder), containing only your Maileroo sending key. Do not commit this file. If the key is set (via this file or env `MAILEROO_API_KEY`), the script uses [Maileroo’s API](https://maileroo.com/docs/email-api/send-basic-email/) for faster delivery; otherwise it falls back to PHP `mail()`.

4. **Debugging Maileroo:** When Maileroo is used, each send is logged to `maileroo_debug.log` in the same folder (to, subject, HTTP status, API response). If mail fails, the script also returns `detail` in the JSON (e.g. `{"ok": false, "error": "mail_failed", "detail": "Maileroo: ..."}`). Check the log file on the server or the response in the browser Network tab.

The frontend calls the endpoint with POST and JSON after a successful save in Supabase. Set `VITE_RSVP_MAIL_ENDPOINT` in the frontend to the full URL of this script (e.g. `https://shallowdreams.com/fest/send-rsvp.php` if `dist/` is deployed under `/fest`).
