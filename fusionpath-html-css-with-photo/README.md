# FusionPath — Plain HTML/CSS/JS version

This is a converted version of your original Next.js/React/TypeScript project.
No build step, no npm install, no framework — just open `index.html` in a
browser, or upload these files to any static host (including Vercel, Netlify,
GitHub Pages, or plain shared hosting via GoDaddy/cPanel).

## Files
- `index.html` — all page content and structure
- `styles.css` — all styling (colors, layout, animations)
- `data.js` — editable content (internship tracks, plans, testimonials, FAQs, etc.)
- `script.js` — interactivity (mobile menu, counters, accordion, testimonials slider, contact form validation)
- `favicon.svg`, `logo.svg` — site icons

## What changed from the original
- **Framework removed:** No more Next.js, React, or TypeScript — this is now standard HTML/CSS/JS that runs in any browser with no build step.
- **Animations simplified:** The original used Framer Motion, GSAP, and a Three.js particle background. Those have been replaced with lightweight CSS transitions and a scroll-reveal effect. The heavy 3D background was removed for simplicity and performance (this makes the site load much faster).
- **Contact form:** The original submitted to a Next.js API route (`/api/contact`) backed by MongoDB. That backend doesn't exist in a static site, so the form now sends email directly from the browser using **EmailJS** (a free service — no backend/server needed).

## Contact form setup (required — 5 minutes)
The form is wired up in `script.js` but needs your own EmailJS account details filled in, or it won't send anything:

1. Sign up free at **https://www.emailjs.com**
2. Go to **Email Services** → Add New Service → connect your Gmail (or any inbox) → copy the **Service ID**.
3. Go to **Email Templates** → Create New Template. Use these variables in the template body: `{{name}}`, `{{email}}`, `{{phone}}`, `{{message}}` → copy the **Template ID**.
4. Go to **Account** → **General** → copy your **Public Key**.
5. Open `script.js`, find this block near the top, and paste your three values in:
   ```js
   const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
   const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
   const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
   ```
6. Save, re-upload `script.js`, and test the form — submissions will land in the inbox you connected in step 2.

The free EmailJS plan includes 200 emails/month, which is plenty for a contact form.

## Hosting
Since this is now plain static files, you can host it anywhere:
- Drag-and-drop the folder into Vercel or Netlify
- Upload via FTP/cPanel to your GoDaddy hosting
- Push to GitHub Pages
