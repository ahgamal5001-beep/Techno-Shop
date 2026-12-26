import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductGrid from "../../components/ProductGrid";
import {
  ACCESSORY_CATEGORIES,
  accessoryProducts,
  getCategory,
} from "../../lib/catalog";
import { usePageTitle } from "../../lib/usePageTitle";
import "../pages.css";

function Accessories() {
  usePageTitle("Accessories");
  const [active, setActive] = useState("all");
  const all = useMemo(() => accessoryProducts(), []);
  const products = useMemo(
    () => (active === "all" ? all : all.filter((item) => item.category === active)),
    [all, active]
  );

  return (
    <div className="container page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Accessories</span>
      </nav>

      <div className="page-head">
        <div>
          <h1>Accessories</h1>
          <p>
            {all.length} accessories across{" "}
            {ACCESSORY_CATEGORIES.length} categories.
          </p>
        </div>
      </div>

      <div className="chips filter-chips">
        <button
          type="button"
          className={`chip ${active === "all" ? "chip-active" : ""}`}
          onClick={() => setActive("all")}
        >
          All ({all.length})
        </button>
        {ACCESSORY_CATEGORIES.map((slug) => {
          const category = getCategory(slug);
          const count = all.filter((item) => item.category === slug).length;
          if (!category || !count) return null;
          return (
            <button
              key={slug}
              type="button"
              className={`chip ${active === slug ? "chip-active" : ""}`}
              onClick={() => setActive(slug)}
            >
              {category.name} ({count})
            </button>
          );
        })}
      </div>

      <ProductGrid products={products} />
    </div>
  );
}

export default Accessories;
