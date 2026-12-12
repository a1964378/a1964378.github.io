# ADITYA PALI BOGATI — MY DIGITAL WORLD

A premium, futuristic personal website: portfolio, social hub, gallery, digital identity card, AI assistant and a full admin dashboard — built with plain **HTML, CSS and JavaScript**. No build step, no framework, no server required.

---

## 📁 Files

| File | Purpose |
|---|---|
| `index.html` | The main website (homepage, all sections, chatbot, modals) |
| `style.css` | Complete design system (dark/light themes, 5 accent colours) |
| `script.js` | Core engine: data layer, rendering, sign-in, gallery, AI assistant, security |
| `admin.html` | Admin dashboard (separate, gated page) |
| `admin.css` / `admin.js` | Dashboard styling and logic |
| `assets/profile.jpg` | Your square avatar photo (hero, About, digital card) |
| `assets/portrait.jpg` | Full portrait used in the gallery |
| `assets/bg.jpg` | The animated full-screen background picture |
| `404.html` | Custom not-found page |
| `README.md` | This file |

---

## 🚀 How to view the site

**Easiest:** double-click `index.html` (works in Chrome/Edge/Firefox).

**Recommended** (needed for reliable shared storage between the site and admin on some browsers):

```bash
# any static server works, for example:
npx serve .
# or the Live Server extension in VS Code
```

Then open the shown address (e.g. `http://localhost:3000`).

---

## 📸 1. Add your real photograph

There is **no AI-generated person** anywhere on this site — until you upload your photo, an elegant `AP` monogram placeholder is shown instead.

1. Open **`admin.html`** → create your admin password (first visit only).
2. Go to **Personal** → *Profile photograph* → **Choose file** → pick your real photo.
3. It is automatically resized/compressed and stored in your browser.
4. Click **Save**, then refresh `index.html` — your photo now appears in the hero, About, digital card and footer.

> Tip: for a square crop that looks best in the circular frame, crop the photo to a square first (face centred).

## 🔗 2. Your social links

All 15 platforms (WhatsApp, Facebook, Instagram, TikTok, YouTube, Snapchat, Telegram, X, LinkedIn, Pinterest, Discord, GitHub, Threads, Reddit, Messenger) appear with their official icons, brand colours and **Visit Profile** buttons.

Fourteen links are pre-filled from your handle **`aditya_pali`** (the YouTube channel `youtube.com/@aditya_pali` was verified live; other platforms use each site's standard URL format). **Check them** and correct any that differ from your real account:

Admin → **Social** → paste each real profile URL (and optional follower count) → Save.

**WhatsApp** is intentionally blank — `wa.me` links need your phone number, not a username (Admin → Social → WhatsApp URL, or Admin → Personal → WhatsApp for the floating button).

## 🚪 Sign-in entrance (email / Facebook)

On first visit, the entrance screen asks the visitor to sign in:

- **Enter with Email** — validated email address, converted to a friendly display name (e.g. `aditya.pali@…` → *Aditya Pali*).
- **Continue with Facebook** — requires a free Facebook App ID: create one at [developers.facebook.com](https://developers.facebook.com) → *My Apps* → *Create App* → add **Facebook Login** and your site URL under Settings → Basic → App Domains, then paste the App ID in **Admin → Site settings → Facebook sign-in**. Without an App ID the button shows setup instructions instead.
- **Just visiting? Enter as guest** — skips sign-in.

Sign-in state is stored **only in the visitor's browser** (nothing is sent anywhere) and remembered for the next visit; the ✨ chip in the hero has a **×** to log out and see the gate again. Facebook login only works on a **deployed HTTPS site** with your domain registered in the Facebook app — never on `file://`.

> Honest note: this is an *entrance screen*, not server authentication. It personalises the visit; it cannot protect page content on a static site (see Security notes below).

Same for your **WhatsApp number** (Admin → Personal): once set, the floating green button opens a real `wa.me` chat with your pre-filled welcome message. Until then it politely says the number is private.

## 🌐 3. Your domain

The brief says "my registered personal domain" but no URL was provided, so the site uses the current address as its canonical link (QR code, digital card, share buttons). When you have your domain:

- Admin → **Personal** → *Website* → enter `https://yourdomain.com` → Save.
- Everything (QR code, digital card, copy-link, share) updates automatically.

---

## ⚙️ Admin dashboard (`admin.html`)

**First visit:** create an administrator password (min 8 chars). It is stored only as a **SHA-256 hash with a random salt** — the plaintext never touches storage.

| Tab | What you can do |
|---|---|
| Dashboard | Visits, pageviews, top sections, devices, referrers, events, load performance |
| Personal | Name, tagline, headline, subtitle, location, website, email, WhatsApp, intro, education, interests, ambitions, achievements, footer text, **photo upload** |
| Social | Add/edit/remove all 15 profile URLs + follower counts |
| Projects | Full CRUD: title, category, description, preview image, tech tags, live/GitHub links |
| Skills | Skills with categories + level sliders, achievements, journey timeline entries |
| Gallery | Multi-photo upload with captions & categories, delete |
| Site settings | Theme, accent colour, logo text, **notifications**, reset-to-defaults |
| Messages | Contact-form inbox: read, reply (mailto), delete, export JSON |
| Backup | Export / import a full JSON backup of all site content |

Everything you save in the admin is instantly used by the public site (same browser storage).

---

## 🤖 AI assistant

**"Ask Aditya's AI Assistant"** runs on a **local knowledge base** built from your live site data — it answers questions about skills, projects, gallery, contact, social links and can navigate the site for you.

- ✅ No API keys — nothing secret can leak in frontend code
- ✅ Works offline, sends **zero data** to external AI services
- ⚠️ It is a rule-based assistant, not an LLM. To upgrade to a real model later, add a small server proxy that keeps your key server-side (never in `script.js`).

---

## 🔒 Security & privacy — honest notes

**What is implemented:**

- Password stored as salted SHA-256 hash (`crypto.subtle`), never in plaintext
- Session token with 30-minute sliding expiry + auto-lock
- All output escaped (`esc()`) → **XSS-safe** rendering of user content
- Contact form: inline validation, **honeypot** spam trap, time-trap, **rate limiting** (3 msgs / 10 min) — no server, so no SQL injection surface at all
- Privacy policy + terms pages, cookie-preference consent bar
- Fully local analytics — **no third-party trackers**
- `prefers-reduced-motion` support, keyboard navigation, focus styles, ARIA labels

**What a static site cannot do (be aware):**

- ⚠️ A client-side login protects against *casual* access only — someone who opens browser DevTools can read local data. For real protection of the admin area, host the site behind server authentication (e.g. HTTP basic auth on your host, or deploy the admin on a password-protected path). The entrance sign-in (email/Facebook) is likewise cosmetic: it remembers the visitor, it does not verify identity or hide page content.
- ⚠️ HTTPS is provided by **your hosting provider** (GitHub Pages, Netlify, Vercel all serve HTTPS by default). Serve over HTTPS in production.
- ⚠️ localStorage is per-browser: content you add in admin on *your* computer won't appear on visitors' computers until you deploy the data. For a shared production site, either hard-code the content or add a small backend/CMS later. The **Backup** tab lets you export/import your content anywhere.

---

## 🎨 Customisation

- **Colours:** edit the `:root` variables at the top of `style.css` (`--accent`, `--grad`, …) or use the 5 built-in accents (Admin → Site settings, or triple-click the logo).
- **Language:** English ⇄ नेपाली toggle in the navbar (nav, hero and buttons translate).
- **Entrance:** loading screen → sign-in screen (email, Facebook or guest). "Replay Entrance" in the footer resets it.
- **Background picture:** `assets/bg.jpg` is the full-screen picture behind the site; it slowly drifts (ken-burns) for a dynamic feel. Replace the file with any wide photo (1920px+ recommended, keep it dark) to re-skin the whole site. Current image: *“Dark clouds and a starry night sky”* © ESO/J. Rodrigues, CC BY 4.0 — keep the credit in the footer if you keep the image.
- **Easter eggs:** Konami code (↑↑↓↓←→←→BA) unlocks party mode · type `aditya` anywhere · triple-click the logo to reshuffle the accent colour.
- **Background music:** ♪ button in the navbar (ambient pad generated with WebAudio — no audio file needed).

## ✅ Feature checklist

Loading screen · **email / Facebook / guest sign-in entrance** (no unnecessary 18+ gate) · animated drifting background picture with readability veil · sticky glass nav with dropdowns, search (Ctrl+K), notifications, language · animated hero with glowing photo frame, particles, 3D tilt, live clock · about + journey timeline · skills with animated bars, achievement badges, animated stats · filterable portfolio + project cards with detail modal · masonry gallery with lightbox, zoom, keyboard & swipe, slideshow · 15-platform social hub with official icons, brand glows, copy-link · WhatsApp float · digital identity card with QR, download, share · contact form with validation & spam protection · AI assistant · dark/light + 5 accents · scroll progress · custom cursor · back-to-top · recently viewed · share · cookie consent · privacy & terms · custom 404 · multi-column footer with photo credit · local analytics · full admin dashboard · export/import backups.

---

*Built for Aditya Pali Bogati · Mahendranagar, Nepal · © <span>2026</span>*
