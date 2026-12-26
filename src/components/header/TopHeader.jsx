import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../../img/logo.png";
import { FaSearch } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { useStore } from "../../store/StoreContext";
import "./header.css";

function Topheader() {
  const { cartCount, wishlistCount } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [term, setTerm] = useState("");

  // Keep the field in step with the URL: it empties when you leave search,
  // and shows the active query when you come back to it.
  useEffect(() => {
    if (location.pathname === "/search") {
      setTerm(new URLSearchParams(location.search).get("q") ?? "");
    } else {
      setTerm("");
    }
  }, [location.pathname, location.search]);

  function handleSubmit(event) {
    event.preventDefault();
    const query = term.trim();
    navigate(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
  }

  return (
    <div className="top-header">
      <div className="container">
        <Link className="logo" to="/">
          {" "}
          <img src={logo} alt="Techno Shop" />{" "}
        </Link>

        <form className="search_box" onSubmit={handleSubmit} role="search">
          <input
            type="text"
            name="search"
            id="search"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="Search for products"
            aria-label="Search for products"
            autoComplete="off"
          />
          <button type="submit" aria-label="Search">
            <FaSearch />
          </button>
        </form>

        <div className="header_icons">
          <Link
            className="icon"
            to="/wishlist"
            aria-label={`Wishlist, ${wishlistCount} ${
              wishlistCount === 1 ? "item" : "items"
            }`}
          >
            <FaRegHeart />
            <span className="count">{wishlistCount}</span>
          </Link>
          <Link
            className="icon"
            to="/cart"
            aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
          >
            <TiShoppingCart />
            <span className="count">{cartCount}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Topheader;
