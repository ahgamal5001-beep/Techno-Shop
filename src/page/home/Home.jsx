import HeroSlider from "../../components/HeroSlider";
import "./Home.css";
import SlideProduct from "../../components/slideproduct/SlideProduct";
import {
  FEATURED_CATEGORIES,
  allProducts,
  formatPrice,
  getCategory,
  productsByCategory,
} from "../../lib/catalog";
import { usePageTitle } from "../../lib/usePageTitle";
import { Link } from "react-router-dom";

function Home() {
  usePageTitle("Home");

  return (
    <div>
      <HeroSlider />

      {FEATURED_CATEGORIES.map((slug) => {
        const items = productsByCategory(slug);
        if (!items.length) return null;
        const category = getCategory(slug);
        const prices = items.map((item) => item.price);
        const subtitle = `${items.length} products · ${formatPrice(
          Math.min(...prices)
        )} to ${formatPrice(Math.max(...prices))}`;
        return (
          <SlideProduct
            key={slug}
            title={category?.name ?? slug}
            slug={slug}
            subtitle={subtitle}
            data={items}
          />
        );
      })}

      <section className="home-browse">
        <div className="container">
          <div className="home-browse-box">
            <div>
              <h2>Looking for something specific?</h2>
              <p>
                Search all {allProducts.length} products by name, brand or category, or browse
                every category in the shop.
              </p>
            </div>
            <div className="home-browse-actions">
              <Link className="btn" to="/search">
                Search the catalogue
              </Link>
              <Link className="btn btn-outline" to="/accessories">
                Shop accessories
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
