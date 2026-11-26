# Bangô King's

An interactive landing page for Bangô King's, a burger restaurant in Soledade, Rio Grande do Sul. The page turns the restaurant's burger into a scroll-led story, from the first bun to the assembled burger at the end.

## Explore the page

- **Scroll through the burger:** A custom Three.js model separates into ingredients as you move through the story. The camera zooms in on the featured layer and pulls back as the burger comes together.
- **Browse the menu:** Switch between burgers, fries, and milk-shakes, then open the restaurant's live menu to see current items and prices.
- **Meet the restaurant:** See photos of the owners and a customer, follow Bangô on Instagram, and get directions to the Soledade location.
- **Comfortable on different devices:** Responsive layouts, reduced-motion support, and a burger photo fallback when WebGL is unavailable.

## Run locally

You need Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Vite prints the local preview address after the development server starts.

## Production build

```sh
npm run build
npm run preview
```

## Built with

React, Vite, Tailwind CSS, Three.js, and Lucide icons. The burger model is assembled from Three.js geometry in `src/burger.js`. Its scroll chapters and focus labels are coordinated through `src/ingredientFocus.js`.

## Restaurant links

- [Order online](https://bangokings.mandarpedido.com/)
- [Instagram](https://www.instagram.com/bangokings/)
- [Directions in Google Maps](https://www.google.com/maps/dir/?api=1&destination=Bang%C3%B4+King%27s%2C+Av.+Maur%C3%ADcio+Cardoso%2C+1334%2C+Soledade%2C+RS)
