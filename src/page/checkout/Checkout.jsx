import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { formatPrice } from "../../lib/catalog";
import { usePageTitle } from "../../lib/usePageTitle";
import { useStore } from "../../store/StoreContext";
import "../pages.css";

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useStore();
  const navigate = useNavigate();
  usePageTitle("Checkout");
  const [order, setOrder] = useState(null);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
  });

  if (!cartItems.length && !order) {
    return (
      <div className="container page">
        <div className="empty-state">
          <h1>Nothing to check out</h1>
          <p>Add a product to the cart first.</p>
          <Link className="btn" to="/">
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Enter a valid email address.";
    if (form.phone.replace(/\D/g, "").length < 7)
      next.phone = "Enter a phone number.";
    if (form.address.trim().length < 5) next.address = "Enter your address.";
    if (form.city.trim().length < 2) next.city = "Enter your city.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const total = cartTotal;
    const items = cartItems.map((item) => ({
      title: item.title,
      qty: item.qty,
      line: item.price * item.qty,
    }));
    setOrder({
      id: `TS-${Date.now().toString().slice(-6)}`,
      name: form.name.trim(),
      email: form.email.trim(),
      total,
      items,
    });
    clearCart();
  }

  if (order) {
    return (
      <div className="container page">
        <div className="order-confirm">
          <h1>Order {order.id} recorded</h1>
          <p>
            Thanks {order.name}. This is a demo storefront, so no payment was
            taken and nothing will be shipped. The order below only exists in
            this browser.
          </p>
          <ul className="order-items">
            {order.items.map((item) => (
              <li key={item.title}>
                <span>
                  {item.qty} × {item.title}
                </span>
                <span>{formatPrice(item.line)}</span>
              </li>
            ))}
          </ul>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
          <div className="order-actions">
            <Link className="btn" to="/">
              Back to the shop
            </Link>
            <button
              type="button"
              className="btn-outline"
              onClick={() => navigate("/cart")}
            >
              View cart
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/cart">Cart</Link>
        <span>/</span>
        <span>Checkout</span>
      </nav>

      <div className="page-head">
        <div>
          <h1>Checkout</h1>
          <p>Delivery details for this order.</p>
        </div>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <label>
            Full name
            <input
              type="text"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              autoComplete="name"
            />
            {errors.name ? <em>{errors.name}</em> : null}
          </label>
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              autoComplete="email"
            />
            {errors.email ? <em>{errors.email}</em> : null}
          </label>
          <label>
            Phone
            <input
              type="tel"
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
              autoComplete="tel"
            />
            {errors.phone ? <em>{errors.phone}</em> : null}
          </label>
          <label>
            Address
            <input
              type="text"
              value={form.address}
              onChange={(event) => update("address", event.target.value)}
              autoComplete="street-address"
            />
            {errors.address ? <em>{errors.address}</em> : null}
          </label>
          <label>
            City
            <input
              type="text"
              value={form.city}
              onChange={(event) => update("city", event.target.value)}
              autoComplete="address-level2"
            />
            {errors.city ? <em>{errors.city}</em> : null}
          </label>

          <p className="checkout-note">
            Demo build: there is no payment step. Placing the order records it in
            this browser only.
          </p>
          <button type="submit" className="btn">
            Place demo order
          </button>
        </form>

        <aside className="cart-summary">
          <h2>Order summary</h2>
          <ul className="checkout-items">
            {cartItems.map((item) => (
              <li key={item.id}>
                <span>
                  {item.qty} × {item.title}
                </span>
                <span>{formatPrice(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <Link className="continue-shopping" to="/cart">
            Edit cart
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default Checkout;
