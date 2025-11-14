# Nova Gallery — Dark Glass Image Gallery

A unique, dark, glassmorphic image gallery with smooth hover effects, category filters, and a lightbox featuring next/prev plus keyboard and touch navigation. Tailored for a dark aesthetic preference.

## Files
- `index.html` — Markup with filter chips, gallery cards, and lightbox structure
- `styles.css` — Dark glass theme, responsive grid, hover/transition effects
- `app.js` — Filtering logic and lightbox navigation (mouse, keyboard, touch)

## Run
Simply open `index.html` in your browser. No build step required.

## Features
- Responsive CSS Grid layout with variable spans for a magazine-like look
- Category filters: All, Nature, Architecture, People, Abstract
- Smooth hover zoom and subtle neon accents
- Lightbox with:
  - Next/Prev buttons
  - Keyboard support: ArrowLeft/ArrowRight/Escape
  - Touch swipe on mobile
  - Backdrop click to close

## Notes
- Images load from Unsplash and may require internet connection.
- Adjust categories or add images by duplicating a `figure.card` in `index.html` and setting `data-category`.


