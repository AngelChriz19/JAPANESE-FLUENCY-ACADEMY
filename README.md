# JLPT Fluency Academy — Free Installable App

This is the **free build**: no backend server, no Anthropic API key, no payment
required. It installs on iPhone, Android, and Windows and works fully offline.

**What's included:** vocabulary library (N5–N1), kanji library, grammar library,
conjugation rules, kana/kanji writing practice, and flashcards (vocabulary, kanji,
grammar) split into weekday study sets — all bundled directly into the app, so none
of it needs an internet connection after the first load.

**What's not included:** the live AI-generated example sentences, kanji-origin
explanations, and live conjugation examples. Those require calling Claude's API,
which costs a small amount per use — tapping into those tabs will show a message
explaining they're not available in this build, rather than an error.

## Deploy it (one step, totally free)

1. Push this project to a GitHub repository — **make sure the contents of this folder
   are at the repo's root** (i.e. `package.json` and `index.html` should show up
   directly in the repo's file list, not nested inside a subfolder).
2. Go to vercel.com → **Add New → Project** → import that repository.
3. Leave all settings as default (Vite is auto-detected) → **Deploy**.
4. When it finishes, open the `.vercel.app` URL it gives you.

That's it — no environment variables, no second service to deploy.

## Installing on each platform

- **iPhone (Safari)**: open the site → tap the Share icon → "Add to Home Screen".
- **Android (Chrome)**: open the site → Chrome offers "Install app" automatically, or
  use the ⋮ menu → "Install app".
- **Windows (Edge or Chrome)**: open the site → an install icon appears in the address
  bar, or use the ⋮ menu → "Apps" → "Install this site as an app".

## Local development

```bash
npm install
npm run dev
```

## Want the AI features later?

If you later decide the live example-sentences feature is worth the small per-use
API cost, ask for the "full build" — it adds a tiny backend proxy and needs an
Anthropic API key set as an environment variable, but nothing else about the app
changes.
