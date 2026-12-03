# Jai Shree Telicom — React + Vite Website

A responsive multi-page business website built with React, Vite, React Router, Tailwind CSS and Lucide icons. The provided Jai Shree Telicom logo is included at `src/assets/logo.webp`.

## Pages
- Home: hero slider with left/right arrows, trust strip, about preview, product cards, services, brand marquee, why choose us, feedback invitation and store location.
- About
- Products & Brands
- Services
- Gallery
- Contact (enquiry form opens WhatsApp; no form data is stored)

## Run locally (Windows / VS Code)
1. Extract this ZIP.
2. Open the `jai-shree-telicom` folder in VS Code.
3. Open Terminal in VS Code and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the localhost URL printed in the terminal.
5. Before deployment, run `npm run build`. The production website is generated in `dist/`.

## Deploy to Vercel
Import the project/repository into Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.

## Update business details
Edit `src/data/site.js` for phone, email, address, brands, product cards and services. Update the WhatsApp number in the `wa.me` links if it changes. The contact form currently sends the entered enquiry to WhatsApp; it does not send email or save submissions.

## Before publishing
- Replace the illustrative stock photos in `src/data/site.js`, `src/pages/Home.jsx` and `src/pages/InnerPages.jsx` with actual store, staff, products and repair photos when available.
- Add genuine customer testimonials only after the business has collected/approved real customer feedback. The home page currently uses a feedback invitation rather than fabricated reviews.
- Confirm store hours and exact map pin with the business.
- Verify the listed email addresses and WhatsApp number.

## Notes
- This is a frontend-only website. No backend, inventory database, payment gateway or admin panel is included.
- Product cards are enquiry-led; product stock and prices are not represented as live inventory.
