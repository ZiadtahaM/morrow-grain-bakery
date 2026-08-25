<div align="center">

  # 🥖 Morrow & Grain — Neighborhood Bakery

  <p align="center">
    <b>A world-class, artisan neighborhood bakery website engineered with zero dependencies, responsive design tokens, and structured Schema.org metadata.</b>
  </p>

  <p align="center">
    <a href="https://morrow-grain-bakery.pages.dev"><img src="https://img.shields.io/badge/Live_Demo-morrow--grain--bakery.pages.dev-a94e31?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Live Demo"></a>
    <a href="https://github.com/ZiadtahaM/morrow-grain-bakery"><img src="https://img.shields.io/badge/GitHub-ZiadtahaM%2Fmorrow--grain--bakery-27211d?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repo"></a>
    <img src="https://img.shields.io/badge/QA_Suite-13%2F13_Passed-ccd2b5?style=for-the-badge&logo=checkmarx&logoColor=27211d" alt="QA Status">
    <img src="https://img.shields.io/badge/License-MIT-a94e31?style=for-the-badge" alt="License">
  </p>

  <br>

  <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85" alt="Morrow & Grain Rustic Artisan Bread Banner" width="100%" style="border-radius: 8px;">

</div>

---

## 🌟 Executive Summary

**Morrow & Grain** is an artisan neighborhood bakery located in the East Village of New York City, specializing in 36-hour slow-fermented sourdough, handcrafted morning viennoiserie, and single-origin espresso. 

This digital experience showcases modern front-end engineering principles: zero-dependency vanilla HTML5/CSS3/JS, semantic document hierarchy, responsive fluid typography, interactive lead capture, and automated contract testing.

---

## 📸 Visual Showcase & Multi-Page Architecture

The storefront is composed of **4 dedicated, accessible pages**, each designed with unique layouts and structured Schema.org microdata:

<div align="center">
  <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85" alt="Bakery Craft & Story" width="48%" style="border-radius: 6px;">
  &nbsp;
  <img src="https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=85" alt="Artisan Pastries & Menu" width="48%" style="border-radius: 6px;">
</div>

<br>

### 🏠 1. [Home (`index.html`)](file:///D:/bakery/index.html)
* **Hero Banner:** Full-viewport hero showcasing fresh sourdough loaves, opening hours, and location kicker.
* **Values Marquee:** Smooth animated ticker highlighting core values (*Hand-shaped daily • Long fermentation • Local flour*).
* **Menu Highlights:** Grid of everyday menu favorites with pricing and imagery.
* **Ask the Baker AI Guide:** Interactive browser client bridge with localStorage draft persistence and fallback recommendations.

### 📜 2. [Our Story (`about.html`)](file:///D:/bakery/about.html)
* **Heritage Narrative:** Detailing 30 years of sourdough tradition in the East Village since 1994.
* **Fermentation Philosophy:** Sourcing stone-ground heirloom grains from Hudson Valley mills and 36-hour wild levain.
* **Meet the Bakers Team Grid:** Profiles for Head Baker Clara Vance, Pastry Chef Julian Ross, and Community Lead Samira Patel.

### 🥖 3. [The Menu (`menu.html`)](file:///D:/bakery/menu.html)
* **Daily Baking Schedule Banner:** Real-time timetable (*7:30 AM Sourdough, 8:30 AM Croissants, 11:00 AM Focaccia*).
* **Comprehensive Menu Grid:** Full item listings with descriptions, USD pricing, and allergen indicators (Vegan, Nut-Free, Gluten advice).
* **Allergen Protocol Note:** Direct link to counter consultation and advance ordering.

### 📍 4. [Visit & Contact (`contact.html`)](file:///D:/bakery/contact.html)
* **Store Details:** Address (12 Meadow Street), opening hours (7:30 AM – 5:00 PM daily), phone, and email.
* **Interactive Map Card:** Pure CSS/SVG map representation showing East Village location.
* **Transit Guide:** Detailed NYC subway (L & F trains) and Citibike directions.
* **Lead Capture Inquiry Form:** Dedicated order-ahead & event catering booking form with live status updates (`aria-live="polite"`).

---

## 🎨 Design System & Aesthetic Architecture

The visual identity balances warm, nostalgic bakery craftsmanship with modern digital polish:

### 🎨 Color Palette Tokens
| Token Name | Hex Code | Visual Preview | Usage |
| :--- | :--- | :--- | :--- |
| `--paper` | `#F8F4ED` | `████████` | Primary warm background |
| `--ink` | `#27211D` | `████████` | Typography & dark headers |
| `--rust` | `#A94E31` | `████████` | Accent buttons, badges & links |
| `--sage` | `#CCD2B5` | `████████` | Marquee & accent banners |
| `--cream` | `#EEE4D6` | `████████` | Menu section container |

### 🔤 Typography & Contrast
* **Headings:** `Playfair Display` (Serif, weights 500/600) for elegant editorial feel.
* **Body & UI:** `DM Sans` (Sans-Serif, weights 400/500/700) for crisp legibility.
* **Accessibility:** All color pairs strictly satisfy **WCAG 2.1 AA** contrast ratios. Full `@media (prefers-reduced-motion: reduce)` support disables ambient animations for motion-sensitive users.

---

## 🧪 Automated QA & Contract Test Suite

The project includes a zero-dependency contract testing suite written in Node.js ([`qa.mjs`](file:///D:/bakery/qa.mjs)):

```bash
# Execute contract tests
node qa.mjs
```

### 📊 Verification Output
```text
Bakery QA: 13/13 checks passed
```

**Tested Invariants:**
1. `homepage exists` — Validates `<main id="main">` in `index.html`.
2. `about page exists` — Validates `about.html` content and structural integrity.
3. `menu page exists` — Validates `menu.html` product grid and baking schedule.
4. `contact page exists` — Validates `contact.html` lead capture form.
5. `independent bakery identity` — Asserts brand presence.
6. `assistant section` — Verifies AI Baker inquiry bridge.
7. `live status` — Ensures `aria-live="polite"` accessibility attributes.
8. `responsive styles` — Confirms `.baker-assist` layout classes in `css/style.css`.
9. `reduced motion` — Verifies CSS `@media (prefers-reduced-motion)` rules.
10. `structured json-ld about` — Validates Schema.org `Bakery` microdata.
11. `structured json-ld menu` — Validates Schema.org `Menu` microdata.
12. `structured json-ld contact` — Validates Schema.org `Place` microdata.

---

## 🚀 Deployment & Local Development

### 🌐 Live Production
* **URL:** [https://morrow-grain-bakery.pages.dev](https://morrow-grain-bakery.pages.dev)
* **Hosting Platform:** Cloudflare Pages (Global Edge Network)

### 💻 Local Setup
No build steps or Node.js dependencies required to serve the frontend!

```bash
# Clone the repository
git clone https://github.com/ZiadtahaM/morrow-grain-bakery.git
cd morrow-grain-bakery

# Option 1: Serve via Python
python -m http.server 8080

# Option 2: Open directly in browser
open index.html
```

---

## 📄 License & Credits

* **License:** [MIT License](LICENSE)
* **Designed & Developed by:** [Ziad Taha](https://github.com/ZiadtahaM)
* **Imagery:** Courtesy of Unsplash (High-resolution artisan bakery photography).
