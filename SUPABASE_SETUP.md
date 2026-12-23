# Supabase setup for Little Steps

The app works without Supabase and stores its current prototype data in the browser. To enable family accounts and private cloud records:

1. Create a project at [supabase.com](https://supabase.com/).
2. In the Supabase dashboard, open **SQL Editor**, create a query, paste the contents of `supabase/schema.sql`, and run it.
3. Open **Project Settings → API** (or **Connect** in the project dashboard). Copy the Project URL and the public `anon` / publishable key.
4. Open `supabase-config.js` and replace the two placeholder values. Use only the public anon/publishable key in browser code.
5. In **Authentication → URL Configuration**, add your deployed app URL to the allowed redirect/site URLs. For local testing, run the app through a local web server (for example `python3 -m http.server 8000`) and visit `http://localhost:8000`; do not rely on opening `index.html` as a `file://` URL.
6. In **Authentication → Providers**, enable Email. Choose whether email confirmation is required, and configure SMTP before public launch if you need reliable confirmation emails.
7. Deploy the folder to a static host such as GitHub Pages, Netlify, or Vercel. Add that exact HTTPS URL to Supabase's allowed URLs.
8. Open Parent Mode → Family account. Create an account or sign in. The current sync stores routines, tracker entries, custom cards, and First–Then boards under the authenticated user's ID.

## Privacy and security notes

- `supabase/schema.sql` enables Row Level Security (RLS) and policies that compare every row's `user_id` with `auth.uid()`. A family can read, insert, update, or delete only its own records.
- The browser must contain only the public anon/publishable key. **Never** put a Supabase `service_role`, secret, database password, or SMTP password in this repository.
- Do not disable RLS on `family_data`. Do not grant anonymous users access to this table.
- Use a strong password and email confirmation. Configure password reset and account deletion workflows before inviting other families.
- This prototype syncs records when the app's save actions run and restores signed-in records at login. It is not an offline-first conflict-resolution system; avoid editing the same family account on multiple devices at the same time until that is added.
- The app does not upload microphone audio. Microphone use is local, temporary sound-level detection only.
- Sensory notes can contain sensitive family information. Collect only what is needed, avoid putting full child names or unnecessary medical details in notes, use a private repository, and review your hosting and Supabase privacy settings before a public release.
- Supabase protects database rows through authentication and RLS; it does not by itself make the whole app compliant with every health, education, or child-privacy law. Get appropriate privacy/legal review before offering this to other families or collecting regulated information.

## What is stored

The `family_data` table uses one JSON record per user and data category (`routine`, `tracker`, `custom_cards`, `first_then`). The table has a unique constraint on `(user_id, data_key)` so the app can safely upsert a family's current copy.
