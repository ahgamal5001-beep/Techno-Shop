import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductGrid from "../../components/ProductGrid";
import {
  getCategory,
  productsByCategory,
  sortProducts,
} from "../../lib/catalog";
import { usePageTitle } from "../../lib/usePageTitle";
import "../pages.css";

function Category() {
  const { slug } = useParams();
  const [sort, setSort] = useState("featured");
  const category = getCategory(slug);
  const products = useMemo(
    () => sortProducts(productsByCategory(slug), sort),
    [slug, sort]
  );

  usePageTitle(category ? category.name : "Category not found");

  if (!category) {
    return (
      <div className="container page">
        <div className="empty-state">
          <h2>That category does not exist</h2>
          <p>The link may be out of date.</p>
          <Link className="btn" to="/">
            Back to the shop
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
        <span>{category.name}</span>
      </nav>

      <div className="page-head">
        <div>
          <h1>{category.name}</h1>
          <p>
            {products.length} {products.length === 1 ? "product" : "products"} in
            this category.
          </p>
        </div>
        <label className="sort-control">
          <span>Sort by</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating">Top rated</option>
            <option value="title">Name A–Z</option>
          </select>
        </label>
      </div>

      <ProductGrid products={products} />
    </div>
  );
}

export default Category;
