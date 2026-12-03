# Beyond Marketing

**Your Growth Partner for South India.**

Static corporate website for **Beyond Marketing** — a business development and market expansion partner helping manufacturers, importers, and distributors establish dealer networks and business relationships across South India since 2015.

Live URL: `https://beyondmarketing.github.io/`

---

## Tech Stack

- **HTML5** (semantic structure, ARIA landmarks, JSON-LD Organization schema)
- **CSS3** (custom properties, Swiss-editorial grid system, responsive breakpoints, `prefers-reduced-motion` support)
- **Vanilla JavaScript** (modular configuration, IntersectionObserver animations, interactive process timeline, South India coverage map, WhatsApp inquiry workflow)
- **Zero frameworks or backend dependencies** — ready for GitHub Pages.

---

## Project Structure

```text
/
├── index.html                  # Main website page (all 12 sections)
├── robots.txt                  # Search engine crawling rules
├── sitemap.xml                 # XML sitemap for https://beyondmarketing.github.io/
├── README.md                   # Documentation & deployment guide
├── assets/
│   ├── images/                 # Editorial B2B & industry photography (.jpg)
│   └── logo/                   # Scalable SVG logos (dark, light, favicon)
├── css/
│   ├── style.css               # Core design system & section styles
│   └── responsive.css          # Desktop, laptop, tablet & mobile breakpoints
└── js/
    ├── config.js               # Editable business info, contacts & WhatsApp settings
    ├── animations.js           # Scroll reveal & achievement counter animations
    └── main.js                 # Navigation, interactive timeline, map & form logic
```

---

## Configuration & Missing Integrations

Editable settings live in `js/config.js`:

1. **Official Email Address:**
   Configured as `beyondmarketing1999@gmail.com` in `js/config.js`, `index.html`, and the footer.
2. **Case Studies & Testimonials (Placeholders):**
   Section 09 (`#work`) contains clearly labeled placeholders for client names, company names, project photography, and testimonials. Replace these only with verified client content.
3. **Static Inquiry Form Integration:**
   Because GitHub Pages does not run a backend server, submitting the Business Inquiry Form formats a structured message and opens WhatsApp (`+91`) for either **Vinod K. Khandelwal** (`+91 76248 35664`) or **Dhaval Patel** (`+91 63571 05710`).
   To also submit inquiries to a third-party form service (such as Formspree or Web3Forms), add the endpoint URL to `formIntegration.endpoint` in `js/config.js`.

---

## GitHub Pages Deployment

1. Push the contents of this repository to the `beyondmarketing.github.io` GitHub repository (on the `main` branch).
2. In GitHub, go to **Settings → Pages**.
3. Under **Source**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder, then click **Save**.
5. Wait 1–2 minutes and visit `https://beyondmarketing.github.io/`.

All asset paths are relative (`assets/...`, `css/...`, `js/...`), so the site works directly from the root directory.
