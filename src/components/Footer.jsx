import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h3>Techno Shop</h3>
          <p>
            A React storefront for tech and accessories. Built as a front-end
            portfolio project: browse the catalogue, search it, save items and
            fill a cart.
          </p>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <Link to="/">Home</Link>
          <Link to="/accessories">Accessories</Link>
          <Link to="/category/smartphones">Smartphones</Link>
          <Link to="/category/laptops">Laptops</Link>
        </div>

        <div className="footer-col">
          <h4>Pages</h4>
          <Link to="/about">About</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/search">Search</Link>
        </div>

        <div className="footer-col">
          <h4>Your list</h4>
          <Link to="/cart">Cart</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/login">Account</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} Techno Shop · Demo storefront · Sample product data</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
