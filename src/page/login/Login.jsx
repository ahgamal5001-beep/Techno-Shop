import { Link } from "react-router-dom";
import { usePageTitle } from "../../lib/usePageTitle";
import "../pages.css";

function Login() {
  usePageTitle("Account");

  return (
    <div className="container page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Account</span>
      </nav>

      <div className="page-head">
        <div>
          <h1>Accounts</h1>
          <p>Signing in is not part of this demo build.</p>
        </div>
      </div>

      <div className="prose">
        <p>
          This storefront has no user accounts and no sign-in service. The cart
          and the wishlist work without an account and are saved in this browser,
          so you can use the shop end to end without logging in.
        </p>
        <p>
          A real shop would put sign-in, order history and saved addresses behind
          a backend. That is the next step for this project, not something this
          build pretends to have.
        </p>
        <div className="about-actions">
          <Link className="btn" to="/cart">
            Go to cart
          </Link>
          <Link className="btn-outline" to="/wishlist">
            Go to wishlist
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
