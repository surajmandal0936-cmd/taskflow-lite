# TaskFlow Lite

Client-side task manager built with vanilla HTML, CSS, and ES6+ JavaScript modules using `localStorage`.

## Structure
- `index.html` — Main UI
- `styles/main.css` & `styles/utilities.css` — Responsive light/dark styling
- `app.js` — Entry point, state, events, filters
- `modules/storage.js` — `localStorage` persistence helpers
- `modules/render.js` — DOM rendering, stats, XSS escaping
- `modules/validation.js` — Input validation rules

## localStorage Schema
Key: `tasks` -> Array of `{ id, text, completed, createdAt }`