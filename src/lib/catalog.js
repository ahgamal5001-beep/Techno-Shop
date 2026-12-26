import products from "../data/products.json";
import categories from "../data/categories.json";

const imageModules = import.meta.glob("../img/products/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

const categoryNames = new Map(categories.map((c) => [c.slug, c.name]));

export const allCategories = categories;

export const allProducts = products.map((product) => ({
  ...product,
  image: imageModules[`../img/products/${product.id}.webp`] ?? "",
  categoryName: categoryNames.get(product.category) ?? product.category,
}));

const byId = new Map(allProducts.map((product) => [product.id, product]));

/** Categories that get their own carousel on the home page. */
export const FEATURED_CATEGORIES = [
  "smartphones",
  "mobile-accessories",
  "laptops",
  "sports-accessories",
  "sunglasses",
];

/** Categories shown on the Accessories page. */
export const ACCESSORY_CATEGORIES = [
  "mobile-accessories",
  "sports-accessories",
  "sunglasses",
  "womens-bags",
  "womens-jewellery",
  "mens-watches",
  "womens-watches",
];

export function getProduct(id) {
  return byId.get(Number(id)) ?? null;
}

export function getCategory(slug) {
  return categories.find((category) => category.slug === slug) ?? null;
}

export function productsByCategory(slug) {
  return allProducts.filter((product) => product.category === slug);
}

export function accessoryProducts() {
  return allProducts.filter((product) =>
    ACCESSORY_CATEGORIES.includes(product.category)
  );
}

export function relatedProducts(product, limit = 4) {
  return allProducts
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, limit);
}

/** Every word has to appear somewhere; title and brand hits rank higher. */
export function searchProducts(query) {
  const trimmed = String(query ?? "").trim().toLowerCase();
  if (!trimmed) return [];
  const words = trimmed.split(/\s+/).filter(Boolean);

  const scored = [];
  for (const product of allProducts) {
    const title = product.title.toLowerCase();
    const brand = String(product.brand ?? "").toLowerCase();
    const haystack = `${title} ${brand} ${product.categoryName} ${product.description}`.toLowerCase();

    let score = 0;
    let matchesAll = true;
    for (const word of words) {
      if (!haystack.includes(word)) {
        matchesAll = false;
        break;
      }
      if (title.startsWith(word)) score += 6;
      else if (title.includes(word)) score += 4;
      if (brand.includes(word)) score += 2;
      if (product.categoryName.toLowerCase().includes(word)) score += 1;
    }
    if (matchesAll) scored.push({ product, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || b.product.rating - a.product.rating)
    .map((entry) => entry.product);
}

export function sortProducts(list, sort) {
  const sorted = [...list];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "title":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return sorted;
  }
}

export function formatPrice(value) {
  return `$${Number(value).toFixed(2)}`;
}
