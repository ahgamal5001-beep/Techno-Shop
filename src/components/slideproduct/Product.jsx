import { Link } from "react-router-dom";
import { FaCartArrowDown } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaShare } from "react-icons/fa";
import Rating from "../Rating";
import { formatPrice } from "../../lib/catalog";
import { useStore } from "../../store/StoreContext";
import "./SlideProduct.css";

export function productUrl(id) {
  return `${window.location.origin}${import.meta.env.BASE_URL}product/${id}`;
}

function Product({ item }) {
  const { addToCart, toggleWishlist, isWishlisted, notify } = useStore();
  const saved = isWishlisted(item.id);

  async function handleShare(event) {
    event.preventDefault();
    event.stopPropagation();
    const url = productUrl(item.id);
    if (navigator.share) {
      try {
        await navigator.share({ title: item.title, text: item.title, url });
      } catch {
        /* the share sheet was dismissed */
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
    <div className="product">
      <Link className="product-link" to={`/product/${item.id}`}>
        <div className="img-product">
          <img src={item.image} alt={item.title} loading="lazy" />
        </div>

        <div className="name-product">
          <h3>{item.title}</h3>
        </div>

        <Rating value={item.rating} />

        <div className="price">
          <p>
            <span>{formatPrice(item.price)}</span>
          </p>
        </div>
      </Link>

      <div className="icons">
        <button
          type="button"
          onClick={() => addToCart(item.id)}
          aria-label={`Add ${item.title} to cart`}
          title="Add to cart"
        >
          <FaCartArrowDown />
        </button>

        <button
          type="button"
          className={saved ? "saved" : ""}
          onClick={() => toggleWishlist(item.id)}
          aria-label={
            saved
              ? `Remove ${item.title} from wishlist`
              : `Save ${item.title} to wishlist`
          }
          aria-pressed={saved}
          title={saved ? "In wishlist" : "Add to wishlist"}
        >
          <FaHeart />
        </button>

        <button
          type="button"
          onClick={handleShare}
          aria-label={`Share ${item.title}`}
          title="Share"
        >
          <FaShare />
        </button>
      </div>
    </div>
  );
}

export default Product;
