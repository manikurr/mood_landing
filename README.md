# Mood Studio — Frontend Web Application

Luxury hair, nails, skincare, and barbershop web application for **Mood Studio** (GTC Building, Westlands, Nairobi).

## Architecture & Key Routes

- `/` & `/services` — Studio showcase, hero gallery, product line video & carousel, and consultation request form
- `/serve` — Interactive service menu & pricing breakdown by category (`Hair Cut`, `Hair Styling`, `Hair Color`, `Hair Treatment`, `Barbershop`, `Facials`, `Nails`)
- `/booking` — Multi-step appointment booking flow (`People` → `Date` → `Time` → `Extras` → `Checkout`) with live pricing summary
- `/landing`, `/urban`, `/about-us`, `/contact-us` — Brand & studio location pages

## Scripts

```bash
npm start      # Start local development server
npm test       # Run Jest + React Testing Library test suite
npm run build  # Build production bundle into /build
```
