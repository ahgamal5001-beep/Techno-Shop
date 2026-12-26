import { Link, useNavigate } from "react-router-dom";
import { formatPrice } from "../../lib/catalog";
import { usePageTitle } from "../../lib/usePageTitle";
import { useStore } from "../../store/StoreContext";
import { FaMinus, FaPlus, FaTrashAlt } from "react-icons/fa";
import "../pages.css";

function Cart() {
  const { cartItems, cartCount, cartTotal, setQuantity, removeFromCart, clearCart } =
    useStore();
  const navigate = useNavigate();
  usePageTitle("Cart");

  if (!cartItems.length) {
    return (
      <div className="container page">
        <div className="empty-state">
          <h1>Your cart is empty</h1>
          <p>Items you add to the cart show up here.</p>
          <Link className="btn" to="/">
            Start shopping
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
        <span>Cart</span>
      </nav>

      <div className="page-head">
        <div>
          <h1>Your cart</h1>
          <p>
            {cartCount} {cartCount === 1 ? "item" : "items"} in the cart.
          </p>
        </div>
        <button type="button" className="link-button" onClick={clearCart}>
          Clear cart
        </button>
      </div>

      <div className="cart-layout">
        <ul className="cart-list">
          {cartItems.map((item) => (
            <li key={item.id} className="cart-row">
              <Link className="cart-thumb" to={`/product/${item.id}`}>
                <img src={item.image} alt={item.title} loading="lazy" />
              </Link>

              <div className="cart-details">
                <Link to={`/product/${item.id}`} className="cart-title">
                  {item.title}
                </Link>
                <p className="cart-meta">
                  {item.categoryName} · {formatPrice(item.price)} each
                </p>
                <div className="cart-controls">
                  <div className="qty">
                    <button
                      type="button"
                      onClick={() => setQuantity(item.id, item.qty - 1)}
                      aria-label={`Decrease quantity of ${item.title}`}
                    >
                      <FaMinus />
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(item.id, item.qty + 1)}
                      aria-label={`Increase quantity of ${item.title}`}
                    >
                      <FaPlus />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="link-button remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <FaTrashAlt /> Remove
                  </button>
                </div>
              </div>

              <strong className="cart-line-total">
                {formatPrice(item.price * item.qty)}
              </strong>
            </li>
          ))}
        </ul>

        <aside className="cart-summary">
          <h2>Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <button
            type="button"
            className="btn checkout-button"
            onClick={() => navigate("/checkout")}
          >
            Checkout
          </button>
          <Link className="continue-shopping" to="/">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
