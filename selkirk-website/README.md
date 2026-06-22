# Selkirk Bin Solutions — Website

A fast, mobile-first marketing site for **Selkirk Bin Solutions** (a division of Panhandle Service Group LLC).
Built as a plain static site — **no build step, no framework, no database.** Just HTML, CSS, and a little JavaScript.

Its #1 job: turn visitors into **quote requests and phone calls.**

---

## 📁 What's in here

```
selkirk-website/
├── index.html          ← the entire website (all sections + SEO + schema.org)
├── thank-you.html      ← fallback "thanks" page (used if a visitor has JavaScript off)
├── styles.css          ← all styling (brand colors, mobile-first layout)
├── script.js           ← mobile menu + the form's friendly success message
├── netlify.toml         ← Netlify settings (caching + security headers)
├── README.md           ← you're reading it
└── assets/
    ├── logo-horizontal.png   ← header logo (already cleaned & web-optimized)
    ├── logo-white.png        ← reversed logo for dark/navy sections (not used yet — ready if needed)
    ├── logo-icon.png         ← circular icon (footer + favicon)
    ├── favicon-32.png
    ├── favicon-64.png
    └── apple-touch-icon.png
```

---

## 🖼️ Your logo files (already wired in)

I took your provided logo files, **cropped off the little "version" labels** that were baked into the
top of the horizontal images, and resized them for fast loading. They're already in `assets/` and the
site uses them — **nothing to do here unless you want to swap in different art.**

To replace a logo later, just drop a new file into `assets/` using the **same filename**:

| Where it shows | File to replace | Recommended size |
|---|---|---|
| Header (top-left) | `assets/logo-horizontal.png` | ~700px wide PNG, transparent or white background |
| Footer + favicon | `assets/logo-icon.png` | square (300–600px) |
| Dark sections (spare) | `assets/logo-white.png` | ~700px wide, for navy backgrounds |

> Tip: keep the same filenames and the site picks them up automatically — no code edits needed.

---

## 🚀 Deploy to Netlify (free) — step by step

You have two easy options. **Option A (drag-and-drop)** is the absolute fastest. **Option B (GitHub)**
is best long-term because future edits redeploy automatically.

### Option A — Drag-and-drop (2 minutes, no GitHub)
1. Go to **https://app.netlify.com** and sign up / log in (free).
2. Click **"Add new site" → "Deploy manually."**
3. Drag the **`selkirk-website` folder** onto the upload area.
4. Done — Netlify gives you a live URL like `https://random-name.netlify.app`.

> ⚠️ With drag-and-drop, you re-drag the folder each time you make a change. For ongoing edits, use Option B.

### Option B — GitHub → Netlify (auto-deploys on every change)
1. **Put the code on GitHub:**
   - Create a free account at https://github.com if you don't have one.
   - Create a new repository (e.g. `selkirk-website`).
   - Upload these files (drag them into the repo's web uploader, or use Git if you're comfortable).
2. **Connect Netlify:**
   - In Netlify: **"Add new site" → "Import an existing project" → GitHub.**
   - Pick your `selkirk-website` repo.
   - **Build settings:** leave **Build command empty** and set **Publish directory** to `.` (a single dot).
     (The included `netlify.toml` already sets this, so you can just click through.)
   - Click **Deploy.**
3. From now on, **anytime you edit a file on GitHub, Netlify redeploys automatically.** 🎉

### Add your custom domain (`selkirkbinsolutions.com`)
1. In Netlify: **Site configuration → Domain management → Add a domain.**
2. Enter `selkirkbinsolutions.com`.
3. Netlify shows you DNS records — add them at your domain registrar (GoDaddy, Namecheap, etc.),
   **or** transfer DNS to Netlify and follow the prompts.
4. Netlify auto-provisions a free HTTPS certificate. Done.

---

## ✉️ How the quote form emails you (Netlify Forms)

The quote form uses **Netlify Forms** — **no backend, no API key, nothing to paste.** It just works
once the site is hosted on Netlify.

**How it works:**
- The form in `index.html` is tagged with `data-netlify="true"` and named **`quote`**.
- When Netlify deploys the site, it automatically detects the form.
- Every submission is captured and stored in your Netlify dashboard under **Forms**.

**To get submissions emailed to you (do this once after your first deploy):**
1. In Netlify, open your site → **Forms** → you'll see a form called **`quote`**.
2. Click it → **Settings & notifications** (or **Form notifications**) → **Add notification → Email notification.**
3. Enter your email: **Haden@selkirkbinsolutions.com**
4. Save. From now on, every quote request lands in your inbox automatically. ✅

> **Spam protection:** the form includes a hidden "honeypot" field (`bot-field`) that silently
> filters out bots. You can also enable Netlify's built-in reCAPTCHA under the form settings if you ever want more.

**Test it:** after deploying, fill out the form on the live site and submit. You'll see a friendly
"Thanks — we got it!" message, and the entry will appear under **Forms** in Netlify (and email you once
you've set up the notification above).

> Note: Netlify Forms only works on the **deployed Netlify site** — it won't capture submissions when you
> open `index.html` locally on your computer. That's normal.

---

## 🔁 Prefer Formspree or Web3Forms instead?

Netlify Forms is the simplest (zero keys). But if you ever move off Netlify, here's how to switch — **you only edit the `<form>` tag in `index.html`:**

**Web3Forms** (free, emails you directly):
1. Get a free access key at https://web3forms.com (enter your email; they email you a key).
2. In `index.html`, change the form's opening tag to:
   ```html
   <form action="https://api.web3forms.com/submit" method="POST" class="quote-form" id="quoteForm">
     <input type="hidden" name="access_key" value="PASTE-YOUR-WEB3FORMS-KEY-HERE" />
   ```
   …and remove the `data-netlify`, `netlify-honeypot`, and the `form-name` hidden input.

**Formspree** (free tier):
1. Create a form at https://formspree.io and copy your form endpoint (looks like `https://formspree.io/f/abcd1234`).
2. Set the form tag to:
   ```html
   <form action="https://formspree.io/f/abcd1234" method="POST" class="quote-form" id="quoteForm">
   ```

> With either alternative, the AJAX success message still works. If you want the simplest possible setup, **just stay on Netlify Forms** — there's nothing to paste.

---

## ✏️ Editing the content

Everything is in plain text in **`index.html`** — open it in any editor and search for the words you
want to change. Common edits:

- **Phone number:** search for `2084152860` (appears in `tel:` links) and `(208) 415-2860` (the visible text).
- **Email:** search for `Haden@selkirkbinsolutions.com`.
- **Prices:** find the **Pricing** section (`id="pricing"`).
- **Service area towns:** find the **Service area** section (`id="service-area"`).

Colors live at the top of **`styles.css`** under `:root` (the brand palette).

---

## 🔎 SEO & performance (already done)

- ✅ Page title, meta description, canonical URL, Open Graph tags
- ✅ **schema.org `LocalBusiness`** structured data (name, phone, service area, services)
- ✅ Semantic HTML, alt text, skip link, keyboard-accessible menu, strong color contrast
- ✅ Local keywords woven into the copy (dumpster cleaning Coeur d'Alene, trash bin cleaning Kootenai County, etc.)
- ✅ Favicon set from your circular icon
- ✅ Fast-loading: no framework, optimized images, fonts loaded with `display=swap`
- ✅ Built to score **≥90** on Lighthouse (Performance, Accessibility, Best Practices, SEO)

**Optional next steps you may want later:**
- Add a `sitemap.xml` and `robots.txt` (helps Google; easy to add).
- Create a **Google Business Profile** and link it (huge for local "near me" searches).
- Swap the emoji benefit icons for custom SVG icons if you want a more bespoke look.

---

© Selkirk Bin Solutions — a division of Panhandle Service Group LLC.
