# StemSolarLab Store (Vite + React)

Quick-start e-commerce scaffold with routing, a cart context, and mock products.

## Scripts

- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview build locally

## Setup

1. Install dependencies
   - npm: `npm i`
2. Start the dev server
   - `npm run dev`

## Structure

- `index.html` – Vite entry
- `src/` – app entry and styles
- `components/` – UI components (Navbar, ProductCard, Footer)
- `pages/` – pages (Home, Shop, About, Contact)
- `context/` – React context (Cart)
- `data/` – mock product data

## Next steps

- Add product detail page and cart page
- Hook up real API / CMS
- Add authentication and checkout (Stripe, etc.)
- Bring in Tailwind or your design system
- Write tests for cart logic and routes

## New routes

- `/shop` – product catalog
- `/product/:id` – product details
- `/cart` – cart management (increment, decrement, remove, clear)

## Styling

- Tailwind (Play CDN) is enabled via a script tag in `index.html:5`.
- This avoids package installation and lets you use utility classes immediately.
- For production Tailwind with tree‑shaking, switch to a build setup:
  1) `npm i -D tailwindcss postcss autoprefixer`
  2) `npx tailwindcss init -p`
  3) Configure `tailwind.config.js` `content` to include `index.html`, `src`, `components`, `pages`, `context`.
  4) Replace `index.css` with Tailwind `@tailwind base; @tailwind components; @tailwind utilities;` and move any custom CSS as needed.
