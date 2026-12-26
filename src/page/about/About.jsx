import { Link } from "react-router-dom";
import { allCategories, allProducts } from "../../lib/catalog";
import { usePageTitle } from "../../lib/usePageTitle";
import "../pages.css";

function About() {
  usePageTitle("About");

  return (
    <div className="container page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>About</span>
      </nav>

      <div className="page-head">
        <div>
          <h1>About Techno Shop</h1>
          <p>A front-end storefront built with React and Vite.</p>
        </div>
      </div>

      <div className="prose">
        <p>
          Techno Shop is a demo storefront for tech and lifestyle products. It is
          a front-end project, not a live shop: the catalogue is sample data, and
          there is no payment, no stock system and no orders behind it.
        </p>
        <p>
          Everything you can click works. The header search, the category menu,
          the product pages, the cart and the wishlist all run in the browser,
          and the cart and wishlist survive a page reload.
        </p>

        <h2>What is in the catalogue</h2>
        <p>
          {allProducts.length} products across {allCategories.length} categories,
          from smartphones and laptops to sunglasses and watches. Each product
          page shows the image, price, rating, description, stock and shipping
          details.
        </p>

        <h2>How it is built</h2>
        <ul>
          <li>
            <strong>React 19</strong> with function components and hooks for the
            whole interface.
          </li>
          <li>
            <strong>React Router</strong> for the pages: home, categories,
            search, product pages, cart, wishlist and checkout.
          </li>
          <li>
            <strong>Context and localStorage</strong> for the cart and wishlist,
            so the state is shared across pages and kept between visits.
          </li>
          <li>
            <strong>Swiper</strong> for the hero banners and the product
            carousels.
          </li>
          <li>
            <strong>Plain CSS</strong> per component, with the desktop layout kept
            and separate rules for small screens.
          </li>
          <li>
            <strong>Vite</strong> for the build, deployed to GitHub Pages.
          </li>
        </ul>

        <h2>About the data</h2>
        <p>
          Product data and images are bundled with the site instead of being
          fetched from an API at runtime, so the catalogue loads instantly and
          does not break when a third-party service is slow or unavailable.
        </p>

        <div className="about-actions">
          <Link className="btn" to="/">
            Browse the shop
          </Link>
          <Link className="btn-outline" to="/contact">
            Get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;
