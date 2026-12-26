import { Link } from "react-router-dom";
import ProductGrid from "../../components/ProductGrid";
import { usePageTitle } from "../../lib/usePageTitle";
import { useStore } from "../../store/StoreContext";
import "../pages.css";

function Wishlist() {
  const { wishlistItems, addToCart } = useStore();
  usePageTitle("Wishlist");

  if (!wishlistItems.length) {
    return (
      <div className="container page">
        <div className="empty-state">
          <h1>Your wishlist is empty</h1>
          <p>Tap the heart on a product to keep it here.</p>
          <Link className="btn" to="/">
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Wishlist</span>
      </nav>

      <div className="page-head">
        <div>
          <h1>Wishlist</h1>
          <p>
            {wishlistItems.length}{" "}
            {wishlistItems.length === 1 ? "saved product" : "saved products"}.
          </p>
        </div>
        <button
          type="button"
          className="btn"
          onClick={() => wishlistItems.forEach((item) => addToCart(item.id))}
        >
          Add all to cart
        </button>
      </div>

      <ProductGrid products={wishlistItems} />
    </div>
  );
}

export default Wishlist;
