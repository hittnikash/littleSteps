# Little Steps — Feelings, Play & Routines

A responsive, beginner-editable sensory-support web app for children and caregivers. The project uses plain HTML, CSS, and JavaScript so you can customize it and push it to GitHub without a build step.

## What's included

- **Feelings:** feelings thermometer, emotion-specific support choices, and a five-senses grounding hunt.
- **Breathing:** larger six-color rainbow tracing plus three optional breathing games: candles extinguished one at a time, individual wobbling bubbles with burst effects, and a friendly dragon with a flowing animated pretend-fire stream. Shuffle to choose a game. Microphone sound-level detection is optional and has tap-to-play alternatives.
- **Activities:** activity spin wheel, count-to-five characters (tractors, construction vehicles, dinosaurs, unicorns, monster trucks, and animals), and a rocket countdown.
- **Find It!:** denser hidden-object scenes for a construction zone, park, and school, with 24–42 objects per round, easy/medium/tricky levels, and hints. There is no timer.
- **Visual communication:** activity, calming, routine, celebration, and “I need…” cards; separate “I Need…” and “I Am…” picture boards; and a two-choice maker.
- **Visual schedules:** child First–Then board, parent First–Then builder, and a parent routine builder with drag-to-reorder cards.
- **Parent tools:** activity and routine-step card studio with quick-start templates, live preview, reusable cards, editable sensory tracker (including editable columns and CSV export), and parent resources.
- **Build Space:** child-friendly workshop to build robots, cars, monster trucks, tractors, and Transformers-style robots. Add and drag individual parts, paint selected pieces with labeled color swatches, name creations, save them locally, reopen them, and download a JSON backup. Saved builds can sync to the signed-in family account through the existing Supabase family-data table.
- **Puzzles & play:** draggable/tap-to-place 3×3 picture jigsaw, five detailed SVG coloring pages with a visible 12-color palette, and a generated corn maze navigated by dragging a finger or pointer through open corridors.
- **Stop / Pause:** quick access to a low-pressure pause page, I Need cards, and Feelings from the child area.
- **Voice:** browser speech synthesis uses a slightly slower, warmer pitch and prefers a natural English voice when the device provides one. Voice quality still depends on the browser and installed voices.
- **Responsive layout:** phone, tablet, and desktop styling; reduced-motion support.

## Run locally

Use a local web server (recommended, especially for microphone permissions):

```bash
cd sensory-support-app
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Microphone access generally requires HTTPS or localhost. The app also works without a Supabase account; in that mode, data is stored in this browser's local storage.

## Supabase family accounts (optional)

See **[SUPABASE_SETUP.md](SUPABASE_SETUP.md)**. In brief:

1. Create a Supabase project.
2. Run `supabase/schema.sql` in its SQL Editor.
3. Add the Project URL and public anon/publishable key to `supabase-config.js`.
4. Configure email authentication and allowed site URLs.
5. Use Parent Mode → Family account to sign up or sign in.

The `family_data` table has Row Level Security policies. Every row is tied to `auth.uid()`, so an authenticated family can access only its own records. The app syncs routines, tracker records, custom cards, and First–Then boards. Keep RLS enabled. **Never put a Supabase service-role/secret key in browser code or GitHub.**

The Supabase client is loaded from the jsDelivr CDN. An internet connection is needed for account features. If you do not configure Supabase, the app remains a local-only prototype.

## Push to GitHub

From inside the `sensory-support-app` folder:

```bash
git init
git add .
git commit -m "Build Little Steps sensory support app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Before pushing, replace the Supabase placeholders only with the public Project URL and public anon/publishable key. Never commit private keys, database passwords, service-role keys, or real family data. Consider using a private repository while developing.

## Customize the project

- `index.html` contains screen structure and the main navigation.
- `styles.css` contains colors, card styles, layout, responsive rules, and animations.
- `app.js` contains the card library and activity behavior. `upgrades.js` contains the newer game interactions and card-studio presets. Search for `cardLibrary`, `findScenes`, `wheelActivities`, `needCards`, and `amCards` to customize content.
- `images/` contains individual SVG illustrations.
- `supabase-config.js` contains the public Supabase browser configuration placeholders.
- `supabase/schema.sql` contains the private per-user database table and RLS policies.

Custom visual cards are stored as local browser data and can be downloaded as JSON. To add more permanent built-in cards, edit `cardLibrary` in `app.js` and add any new SVG to `images/`.

## Privacy, safety, and limitations

- Microphone access is requested only when a breathing game is started. The app analyzes short-lived sound levels in the browser; it does not save or upload audio. Sound detection can mistake other noise for a blow, so a tap alternative is always available. Keep the device nearby rather than blowing directly into it.
- The candle and dragon are pretend animations. No real flame is used.
- The app is a support and play tool, not a medical device, therapy plan, emergency monitor, or substitute for adult supervision or individualized professional guidance.
- Sensory notes may be sensitive. Keep notes minimal, avoid unnecessary identifying or medical details, protect CSV exports, and review privacy obligations before inviting other families.
- Supabase authentication and RLS help protect database access, but this starter app is not by itself a certification of compliance with child privacy, health privacy, or education laws. Obtain appropriate review before a public launch.
- The cloud sync is a simple per-user JSON upsert/restore. It is not yet a full offline-first merge/conflict system; avoid simultaneous editing of one account on multiple devices.
- Use HTTPS for a deployed site. Configure Supabase Auth redirect URLs for the deployed domain and use email confirmation/secure password settings appropriate for your audience.

## Browser support

Use a current version of Chrome, Edge, Firefox, or Safari. Speech synthesis and available voices vary by device. Microphone features require browser permission and a secure context (HTTPS or localhost).


### Build Space additions
Build Space includes extra accessories (claws, propellers, buckets, bumpers, tracks, shields, lights, and smiles) and a reversible vehicle-to-robot transformation button. Children can continue moving and painting pieces after transforming.

## World Integration V1 (Section 7)

This update adds a shared comfort-settings screen available from the top bar in either child or parent mode. Families can enable reduced motion, larger text, higher contrast, and adjust spoken-prompt volume. Choices are saved locally in this browser under `littleStepsComfortSettingsV1`. The screen navigation now updates `aria-hidden` and moves keyboard focus to the destination screen where appropriate. These are presentation and accessibility preferences; they do not change the underlying activities or remove the need for adult support.

## Section 14 — Adventure Park Expansion V1
- Added Build a Little Bridge: choose and combine planks, stones, leaves, and rainbow pieces; undo, reset, and invite a woodland friend to cross.
- Added Nature Sound Safari with Woodland, Pond, and Night Garden habitats, animal discovery cards, and optional spoken prompts.
- Adventure tabs now include both new activities and continue to support the existing park games and optional Friends' Missions.
- No timers, scores, or penalties; reduced-motion styling is supported.
