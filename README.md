# Wellbeing Abroad Travel — Landing Page

A high-converting, premium, multilingual single-page landing site for a medical
tourism agency. Built with **HTML5 + Tailwind CSS (CDN) + Vanilla JS**.

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Home / landing page |
| `weight-loss.html` | Bariatric surgery (Gastric Sleeve, Bypass, Balloon) |
| `plastic-surgery.html` | Aesthetic & plastic surgery |
| `dental.html` | Dental treatments |
| `hair-transplant.html` | Hair transplant |
| `js/app.js` | Shared i18n engine + translations + interactivity (one source of truth for all pages) |

All pages share the same navbar, footer, design system and language switcher.
The navbar **Treatments** menu is a dropdown linking to the four pages above.

## Features

- **Multilingual (EN / TR / DE)** via a lightweight `data-i18n` engine — no text
  is hardcoded in HTML; all copy lives in the `translations` object in `js/app.js`,
  shared across every page. Each page sets its own localized `<title>`/meta via
  `data-page-title` / `data-page-desc` attributes on `<body>`.
- Sticky navbar with language switcher, mobile menu, and a prominent CTA.
- Conversion-focused hero with dual CTAs (callback + WhatsApp) and trust signals.
- Sections: Treatments, Why Choose Us, Patient Journey timeline, "Explore Türkiye"
  touch, testimonials with Before/After placeholders, and a GDPR/KVKK-friendly
  lead-generation form.
- Scroll-reveal animations, floating WhatsApp button, and full responsiveness.
- Brand palette: teal/turquoise primary with the logo's warm red as the accent
  for high-emphasis CTAs.

## Run it

It's a single static file — just open `index.html` in a browser. For a local
server (recommended so relative asset paths resolve cleanly):

```bash
# Python
python -m http.server 5173
# then visit http://localhost:5173
```

## Customize

| What | Where |
|------|-------|
| Text / translations | `translations` object in `js/app.js` |
| Add a language | Copy the `en` block in `js/app.js`, translate values, add an `<option>` to each `#lang-switcher` |
| Add a treatment page | Copy an existing subpage, swap the `data-i18n` keys + `data-page-*`, add keys to `js/app.js`, link it in the navbar dropdown |
| Logo | Drop `assets/logo.png` (falls back to a text logo if absent) |
| Colors | `tailwind.config` block in `<head>` (`brand.red`, teal scale) |
| WhatsApp / phone | Replace `905555555555` and contact details throughout `index.html` |
| Form submission | The `#lead-form` submit handler in JS — wire it to your CRM/backend |

## Production note

Tailwind is loaded via CDN for fast prototyping. For production, install Tailwind
via the CLI/PostCSS and purge unused classes for a smaller CSS bundle.
