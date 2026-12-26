import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Rating from "../../components/Rating";
import ProductGrid from "../../components/ProductGrid";
import {
  formatPrice,
  getProduct,
  relatedProducts,
} from "../../lib/catalog";
import { usePageTitle } from "../../lib/usePageTitle";
import { useStore } from "../../store/StoreContext";
import { FaHeart, FaMinus, FaPlus, FaTruck } from "react-icons/fa";
import "../pages.css";

function ProductPage() {
  const { id } = useParams();
  const product = getProduct(id);
  const { addToCart, toggleWishlist, isWishlisted, notify } = useStore();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [id]);

  usePageTitle(product ? product.title : "Product not found");

  if (!product) {
    return (
      <div className="container page">
        <div className="empty-state">
          <h2>Product not found</h2>
          <p>That product is not in the catalogue.</p>
          <Link className="btn" to="/">
            Back to the shop
          </Link>
        </div>
      </div>
    );
  }

  const saved = isWishlisted(product.id);
  const discounted = product.discountPercentage >= 1;
  const wasPrice = product.price / (1 - product.discountPercentage / 100);
  const related = relatedProducts(product, 4);

  async function handleShare() {
    const url = `${window.location.origin}${import.meta.env.BASE_URL}product/${product.id}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: product.title, text: product.title, url });
      } catch {
        /* dismissed */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      notify("Product link copied");
    } catch {
      notify("Could not copy the link on this device");
    }
  }

  return (
    <div className="container page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to={`/category/${product.category}`}>{product.categoryName}</Link>
        <span>/</span>
        <span>{product.title}</span>
      </nav>

      <div className="pdp">
        <div className="pdp-media">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="pdp-info">
          <p className="pdp-brand">
            {product.brand ? product.brand : product.categoryName}
          </p>
          <h1>{product.title}</h1>

          <div className="pdp-rating">
            <Rating value={product.rating} />
            <span>
              {Number(product.rating).toFixed(1)} · {product.reviews} reviews
            </span>
          </div>

          <div className="pdp-price">
            <strong>{formatPrice(product.price)}</strong>
            {discounted ? (
              <>
                <s>{formatPrice(wasPrice)}</s>
                <span className="pdp-discount">
                  −{Math.round(product.discountPercentage)}%
                </span>
              </>
            ) : null}
          </div>

          <p className="pdp-description">{product.description}</p>

          <p className={`pdp-stock ${product.stock > 0 ? "in" : "out"}`}>
            {product.stock > 0
              ? `In stock · ${product.stock} available`
              : "Out of stock"}
          </p>

          <div className="pdp-actions">
            <div className="qty">
              <button
                type="button"
                onClick={() => setQty((value) => Math.max(1, value - 1))}
                aria-label="Decrease quantity"
                disabled={qty <= 1}
              >
                <FaMinus />
              </button>
              <span aria-live="polite">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((value) => Math.min(99, value + 1))}
                aria-label="Increase quantity"
              >
                <FaPlus />
              </button>
            </div>

            <button
              type="button"
              className="btn pdp-add"
              onClick={() => addToCart(product.id, qty)}
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? "Out of stock" : "Add to cart"}
            </button>

            <button
              type="button"
              className={`btn-outline pdp-wish ${saved ? "saved" : ""}`}
              onClick={() => toggleWishlist(product.id)}
              aria-pressed={saved}
            >
              <FaHeart /> {saved ? "In wishlist" : "Wishlist"}
            </button>

            <button type="button" className="btn-outline pdp-share" onClick={handleShare}>
              Share
            </button>
          </div>

          <p className="pdp-shipping">
            <FaTruck /> {product.shippingInformation} ·{" "}
            {product.warrantyInformation}
          </p>

          <dl className="pdp-specs">
            <div>
              <dt>SKU</dt>
              <dd>{product.sku}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{product.categoryName}</dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>{product.availabilityStatus}</dd>
            </div>
            <div>
              <dt>Return policy</dt>
              <dd>{product.returnPolicy}</dd>
            </div>
          </dl>
        </div>
      </div>

      {related.length ? (
        <section className="pdp-related">
          <div className="top-slide">
            <div className="top-slide-text">
              <h2>More in {product.categoryName}</h2>
              <p>Other items from the same category.</p>
            </div>
            <Link className="view-all" to={`/category/${product.category}`}>
              View all
            </Link>
          </div>
          <ProductGrid products={related} />
        </section>
      ) : null}
    </div>
  );
}

export default ProductPage;
