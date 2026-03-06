# EDGE//FINDER — Deploy Guide

## What's in this project
- `src/App.jsx` — Main React app
- `netlify/functions/analyze.js` — Serverless function that proxies Anthropic API (keeps your key secret)
- `netlify.toml` — Netlify build config

---

## Deploy in 5 minutes

### Step 1 — Install dependencies & test locally
```bash
npm install
npm run dev
```
Open http://localhost:5173 — but the analyze button won't work yet until you add your API key (Step 3).

### Step 2 — Push to GitHub
```bash
git init
git add .
git commit -m "edge-finder init"
```
Create a new repo on github.com, then:
```bash
git remote add origin https://github.com/YOUR_USERNAME/edge-finder.git
git push -u origin main
```

### Step 3 — Deploy on Netlify
1. Go to https://app.netlify.com → "Add new site" → "Import from Git"
2. Connect your GitHub repo
3. Build settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Click **Deploy site**

### Step 4 — Add your Anthropic API key (IMPORTANT)
1. In Netlify dashboard → Site settings → Environment variables
2. Add variable:
   - Key: `ANTHROPIC_API_KEY`
   - Value: your key from https://console.anthropic.com
3. **Redeploy** the site (Deploys tab → Trigger deploy)

Your key is now stored securely server-side and never exposed in the browser.

---

## How to use
1. Go to WagerTalk (wagertalk.com) — copy all free pick write-ups for the day
2. Paste into the INPUT tab
3. Hit "Analyze All Picks" — the AI searches for live odds, line movement, injuries, sharp money, Reddit sentiment
4. Results tab shows every pick rated 1-5 units with dollar amounts based on your unit size
5. Adjust bankroll/unit size in the BANKROLL tab anytime

---

## Updating the app
Any push to your GitHub main branch will auto-redeploy on Netlify.
