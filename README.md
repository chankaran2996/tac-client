# TAC Studios — Website (React)

Dance studio website for **TAC Studios**: Bollywood, Western, Hip Hop, Folk, Tamil Rap and custom choreography.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Stack
React 18 · Vite · React Router · Framer Motion (page transitions, scroll & mouse animation) · Three.js via @react-three/fiber + drei (3D hero and disco ball) · Lenis (smooth scroll)

## Structure
```
src/
  pages/                 one file per route; each page only assembles components
  components/
    common/              shared: Navbar, Footer, CustomCursor, MagneticButton, TiltCard, PageHeader, CTABanner…
    three/               3D scenes (HeroScene, DiscoBall), lazy-loaded
    home/ about/ classes/ choreography/ schedule/ pricing/ gallery/ contact/
                         components used by that page
  data/content.js        ALL text, schedule, prices, contact details — edit here
  hooks/                 smooth scroll, pointer tracking, touch detection
  styles/global.css      design tokens + all styles
public/                  logo-white.png, logo-black.png, favicon.png
```

## Before going live
- Replace the placeholder phone, WhatsApp, email, address, instructor names, stats and prices in `src/data/content.js`.
- Gallery: add `image: '/gallery/photo.jpg'` to items and put the photos in `public/gallery/`.
- The contact form opens WhatsApp with the enquiry pre-filled (no backend needed).
