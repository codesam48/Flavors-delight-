# Flavor Delight — Food Menu Website

A mobile-first React food menu site with search, categories, a WhatsApp
enquiry flow, gallery, dark/light mode, and shareable dish links.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/    Reusable UI pieces (Header, Drawer, BottomNav, DishCard, Toast, etc.)
  pages/         One file per screen (Home, Menu, Categories, Detail, Gallery, Contact)
  data/          Dish list, category list, and constants (WhatsApp number, brand name)
  utils/         Small helpers (currency formatting)
  App.jsx        App shell: navigation state, theme, routing between pages
  main.jsx       Vite/React entry point
  index.css      Tailwind + Google Fonts (Poppins/Pacifico) + small utilities
```

## Customizing

- **Dishes / prices / images** — edit `src/data/dishes.js`.
- **Categories** — edit `src/data/categories.js`.
- **WhatsApp number / brand name** — edit `src/data/constants.js`.
  The number should be in international format with no `+` or leading `0`
  (e.g. Nigerian `0907 965 8222` becomes `2349079658222`).
- **Contact details** (phone, email, address, socials) — edit
  `src/pages/Contact.jsx`.
- **Colors / fonts** — the accent color is Tailwind's `orange-600`
  throughout; fonts are set in `src/index.css`.

## Notes

- Dish images are pulled from Unsplash by URL for placeholder purposes —
  swap in your own product photography before going live.
- Sharing a dish copies a link like `?dish=jollof-rice` to the clipboard;
  opening that link reopens the app straight to that dish's detail page.
