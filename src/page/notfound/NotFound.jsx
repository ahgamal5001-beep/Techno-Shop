import { Link } from "react-router-dom";
import { usePageTitle } from "../../lib/usePageTitle";
import "../pages.css";

function NotFound() {
  usePageTitle("Page not found");

  return (
    <div className="container page">
      <div className="empty-state">
        <h1>404 · Page not found</h1>
        <p>The page you asked for is not part of the shop.</p>
        <div className="about-actions">
          <Link className="btn" to="/">
            Back to the shop
          </Link>
          <Link className="btn-outline" to="/search">
            Search the catalogue
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
