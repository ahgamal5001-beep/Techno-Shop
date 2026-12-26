# Techno Shop

A storefront homepage for a tech e-commerce shop, built with React and Vite.

**Live demo:** https://ahgamal5001-beep.github.io/Techno-Shop/

![Techno Shop homepage](docs/home-desktop.png)

## What it does

- **Header** with the shop logo, a product search field, and wishlist and cart icons.
- **Category navigation** with a dropdown that is filled from the products API's category list.
- **Hero slider**: three promotional banners that autoplay with pagination dots (Swiper).
- **Product carousels** for five categories — smartphones, mobile accessories, laptops, sports accessories and sunglasses. Each card shows the product image, title, star rating, price, and action icons (add to cart, wishlist, share) that appear on hover.
- **Live product data** from the public [DummyJSON](https://dummyjson.com) API at runtime. There is no backend and no API key.
- **Responsive layout**: the desktop design is unchanged, and on phones the header wraps into two rows, the nav links get their own row, the hero stacks its image above the text, and each carousel shows one card at a time.

<p align="left">
  <img src="docs/home-mobile.png" alt="Techno Shop on a phone" width="280">
</p>

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 19 |
| Build | Vite 8 |
| Routing | react-router-dom 7 |
| Sliders | Swiper 14 |
| Icons | react-icons 5 |
| Styling | Plain CSS (one stylesheet per component) |

## Run it locally

```bash
git clone https://github.com/ahgamal5001-beep/Techno-Shop.git
cd Techno-Shop
npm install
npm run dev
```

Vite prints the local address (usually http://localhost:5173).

Production build:

```bash
npm run build     # writes dist/ and a copy of index.html as dist/404.html
npm run preview   # serve the production build locally
```

## Deploying to GitHub Pages

The site is deployed from the `gh-pages` branch.

- `vite.config.js` sets `base: '/Techno-Shop/'` so asset URLs resolve under the project path.
- The build writes `dist/404.html` as a copy of `index.html`, so a deep link or a refresh on a sub-path still loads the app instead of GitHub's 404 page.

## Still to build

- Cart and wishlist are UI only: the counters are fixed at 0 and nothing is added to state.
- The search field and the category links are not wired to results yet.
- About, Accessories, Blog and Contact are in the nav but have no routes yet.
- The star rating on each card is static rather than the product's real rating.

## Author

Ahmed Gamal — front-end developer, React and JavaScript.
