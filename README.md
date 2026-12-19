# bookheart. — Personal Aesthetic Book Library

A serene, editorial personal book library built with **React**, **Vite**, **Framer Motion**, and **Lucide Icons**.

## Features
- **Scroll-Into-Book Portal Hero:** Scroll down to zoom through the fanned open book centerpiece, part the parchment page curtains, and land directly on your personal bookshelf.
- **Interactive 3D Open-Book Spread:** Click any book to fan its pages open from the center spine, read its drop-cap summary, edit personal notes/reflections, rate 1–5 stars, or move it between shelves.
- **One-Input Free Auto-Fetch Add Book:** Type only the book title — author, real cover image, genre, pages, publication year, and summary are fetched automatically from free public APIs (**Open Library** & **Wikipedia REST API**). No API key required.
- **Already Read Showcase & Future Reading List:** Organize completed reads in balanced 6-column rows, filter by genre pills or live search, move future books to *Already Read* in one click, and remove mistakenly added books with **Undo**.
- **Color Palette:** Deep Plum (`#55324C`), Warm Alabaster (`#F7F3EE`), Dusty Mauve (`#D9CBD4`), and Soft Pistachio (`#D6E7C3`).
- **404 View:** Matching editorial 404 screen accessible via the compass icon in the navbar.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Notes on Free External APIs
- Book search, covers, and descriptions use **Open Library** (Internet Archive) and **Wikipedia REST API** fallback — both free and requiring no paid API keys.
- Library data and notes persist locally in your browser via `localStorage` (`bookheart_library_v3`).
