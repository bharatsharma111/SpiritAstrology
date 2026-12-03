# Bilingual Astrology Consultation Website — Spirit Astrology by Abinash Sharma

A complete, responsive, bilingual (**English** and **Hindi**) astrology consultation request website for **Abinash Sharma** (Master of Arts in Sanskrit (Acharya), 3 years of experience), wired to **Supabase** (PostgreSQL + Row-Level Security + Auth).

## Project Structure

- `index.html` — Home page (hero, 6 services overview, Why Consult With Us, 3-step process, inline consultation request form, contact & footer)
- `about.html` — About page presenting verified credentials and consultation ethos
- `services.html` — Detailed sections for all 6 services with "Request This Service" links
- `request.html` — Dedicated bilingual consultation request form with validation, optional email & conditional birth details, and confirmation summary
- `contact.html` — Contact page rendering only verified owner-configured contact channels
- `admin.html` — Protected owner dashboard for reviewing, searching, filtering, adding notes, updating status (`Pending`, `Confirmed`, `Completed`, `Cancelled`), and deleting records
- `css/styles.css` — Mobile-first responsive stylesheet
- `js/supabase-config.js` — Dedicated Supabase URL, public publishable key (`SUPABASE_ANON_KEY`), and lightweight REST/Auth client helper
- `js/config.js` — Owner contact details and backend mode configuration (`supabase`, `rest-api`, or `unconfigured`)
- `js/i18n.js` — Complete English & natural Hindi dictionary
- `js/services-data.js` — Six consultation services data
- `js/svg-art.js` — Inline vector illustrations
- `js/storage-adapter.js` — Consultation submission & admin CRUD/auth adapter
- `js/app.js` — Shared header/footer, language persistence, and page controllers
- `backend/supabase-schema.sql` — Complete PostgreSQL schema (`services`, `consultations`, `admin_users`), indexes, triggers, grants, and RLS policies
- `preview-server.ps1` — Zero-dependency local HTTP server for Windows PowerShell preview

## Supabase Setup & Verification Checklist

1. **Run the Database SQL (`backend/supabase-schema.sql`)**:
   - Open **Supabase Dashboard → SQL Editor → New query**, paste the full contents of `backend/supabase-schema.sql`, and click **Run**.
2. **Create the Owner Admin Account**:
   - Open **Supabase Dashboard → Authentication → Users → Add user** and create Abinash Sharma's login email & password.
   - Open **Authentication → Sign In / Providers** and disable public signups so visitors cannot self-register.
   - Run the grant query in the SQL Editor (replacing the email with your admin login email):
     ```sql
     insert into public.admin_users (user_id, email, role)
     select id, email, 'owner'
     from auth.users
     where email = 'your-admin@example.com'
     on conflict (user_id) do nothing;
     ```
3. **Verify Public Config (`js/supabase-config.js` + `js/config.js`)**:
   - Confirm `SUPABASE_URL` and `SUPABASE_ANON_KEY` (public publishable or `anon` key only — never `sb_secret_...` or `service_role`) are set in `js/supabase-config.js`.
   - Confirm `backend.mode` is `"supabase"` in `js/config.js`.
4. **End-to-End Test Checklist**:
   - Start local preview (`powershell -ExecutionPolicy Bypass -File .\preview-server.ps1`) and open `http://127.0.0.1:8080/index.html` or `request.html`.
   - Submit a test consultation request (e.g., Kundali Analysis with birth details and notes) and verify you receive a reference ID (`AS-...`) with a green confirmation banner.
   - Open **Supabase Dashboard → Table Editor → `consultations`** and confirm the new row appears with `status = 'Pending'`.
   - Open `http://127.0.0.1:8080/admin.html`, sign in with your Auth user, test search, service filter, status pills, updating status (`Pending` → `Confirmed` → `Completed`), saving admin notes, and deleting the test row.
   - Confirm changes reflect immediately in **Supabase Table Editor**.
