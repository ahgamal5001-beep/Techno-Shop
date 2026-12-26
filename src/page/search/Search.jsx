import { useMemo, useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import ProductGrid from "../../components/ProductGrid";
import { allCategories, searchProducts } from "../../lib/catalog";
import { usePageTitle } from "../../lib/usePageTitle";
import "../pages.css";

const SUGGESTIONS = ["iphone", "laptop", "sunglasses", "watch", "perfume"];

function Search() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const query = params.get("q") ?? "";
  const [term, setTerm] = useState(query);

  useEffect(() => {
    setTerm(query);
  }, [query]);

  const results = useMemo(() => searchProducts(query), [query]);
  usePageTitle(query ? `Search: ${query}` : "Search");

  function handleSubmit(event) {
    event.preventDefault();
    const next = term.trim();
    navigate(next ? `/search?q=${encodeURIComponent(next)}` : "/search");
  }

  return (
    <div className="container page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Search</span>
      </nav>

      <div className="page-head">
        <div>
          <h1>{query ? `Results for “${query}”` : "Search the catalogue"}</h1>
          <p>
            {query
              ? `${results.length} ${
                  results.length === 1 ? "product matches" : "products match"
                } your search.`
              : "Search by product name, brand or category."}
          </p>
        </div>
      </div>

      <form className="search-page-form" onSubmit={handleSubmit} role="search">
        <input
          type="search"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="Search for products"
          aria-label="Search for products"
        />
        <button type="submit" className="btn">
          Search
        </button>
      </form>

      {!query ? (
        <div className="search-hints">
          <p>Try one of these:</p>
          <div className="chips">
            {SUGGESTIONS.map((suggestion) => (
              <Link
                key={suggestion}
                className="chip"
                to={`/search?q=${encodeURIComponent(suggestion)}`}
              >
                {suggestion}
              </Link>
            ))}
          </div>
          <p className="search-hints-label">Or browse a category:</p>
          <div className="chips">
            {allCategories.slice(0, 10).map((category) => (
              <Link
                key={category.slug}
                className="chip"
                to={`/category/${category.slug}`}
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      ) : results.length ? (
        <ProductGrid products={results} />
      ) : (
        <div className="empty-state">
          <h2>No products match “{query}”</h2>
          <p>Check the spelling, or try a shorter word.</p>
          <div className="chips">
            {SUGGESTIONS.map((suggestion) => (
              <Link
                key={suggestion}
                className="chip"
                to={`/search?q=${encodeURIComponent(suggestion)}`}
              >
                {suggestion}
              </Link>
            ))}
          </div>
          <Link className="btn" to="/">
            Back to the shop
          </Link>
        </div>
      )}
    </div>
  );
}

export default Search;
