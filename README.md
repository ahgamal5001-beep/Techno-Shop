# Techno Shop

A storefront for tech and accessories, built with React and Vite.

**Live demo:** https://ahgamal5001-beep.github.io/Techno-Shop/

![Techno Shop homepage](docs/home-desktop.png)

## What works

Every control on the page does something real.

- **Search** in the header filters the whole catalogue by product name, brand and category, and ranks title matches first.
- **Category menu** (Browse Category) opens all 24 categories; each one is a real page with sorting by price, rating or name.
- **Navigation**: Home, About, Accessories, Blog and Contact are real pages, and the browser back button works between them.
- **Product cards** open a product page with the image, brand, rating, price and discount, stock, description, SKU, shipping and return policy.
- **Cart**: add from a card or from the product page (with a quantity), change quantities, remove items, see the line totals and the order total. The header count updates everywhere and the cart survives a reload.
- **Wishlist**: save a product with the heart icon, see it on the wishlist page, add it to the cart from there. Also kept between visits.
- **Checkout**: a delivery form with validation that ends in a demo order confirmation and clears the cart.
- **Share**: uses the phone's share sheet where the browser supports it, otherwise copies the product link.
- **Product carousels** with the hero slider on the home page, plus a "View all" link per category.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home: hero slider and five category carousels |
| `/category/:slug` | One category, with sorting |
| `/search?q=` | Search results |
| `/product/:id` | Product detail |
| `/cart`, `/wishlist`, `/checkout` | Cart, wishlist and checkout |
| `/about`, `/accessories`, `/blog`, `/contact`, `/login` | Content pages |

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 19 |
| Build | Vite 8 |
| Routing | react-router-dom 7 |
| State | React Context + localStorage for cart and wishlist |
| Sliders | Swiper 14 |
| Icons | react-icons 5 |
| Styling | Plain CSS, one stylesheet per component |

## The catalogue

The product data and images are bundled with the site (`src/data/products.json` and `src/img/products/`) instead of being fetched from an API at runtime. 194 products in 24 categories, with the images resized to 600px WebP. The catalogue renders instantly, search and filtering run in memory, and the shop does not break when a third-party API is slow or unavailable.

The sample data comes from [DummyJSON](https://dummyjson.com).

## Run it locally

```bash
git clone https://github.com/ahgamal5001-beep/Techno-Shop.git
cd Techno-Shop
npm install
npm run dev
```

Production build:

```bash
npm run build     # writes dist/ and a copy of index.html as dist/404.html
npm run preview   # serve the production build locally
```

## Deploying to GitHub Pages

The site is published from the `gh-pages` branch; the source stays on `main`.

- `vite.config.js` sets `base: '/Techno-Shop/'` so asset URLs resolve under the project path, and the router uses that base as its basename.
- The build writes `dist/404.html` as a copy of `index.html`, so a deep link or a refresh on a sub-path loads the app instead of GitHub's 404 page.

## What this is not

- There is no backend: no accounts, no database, no payments. The checkout records a demo order in the browser and says so on the confirmation.
- The products are sample data, not a real inventory.
- Sign-in is not implemented; the account page explains that instead of showing a form that does nothing.

## Author

Ahmed Gamal — front-end developer, React and JavaScript.
