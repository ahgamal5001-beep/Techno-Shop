import { Link } from "react-router-dom";
import { usePageTitle } from "../../lib/usePageTitle";
import "../pages.css";

const POSTS = [
  {
    slug: "making-every-control-work",
    title: "Making every control on the page actually do something",
    summary:
      "The first version of this storefront looked finished and did nothing. Here is what changed.",
    body: [
      "The layout came first: a header with a search box, a category menu, product carousels and a set of icons on each card. It looked like a shop, but almost nothing was wired up. The search field was decoration, the category links went nowhere, and the cart counter was a hard-coded zero.",
      "The fix was to treat the interface as a list of promises and keep them one by one. Every link points at a real page. The search field reads the catalogue and ranks title matches above description matches. The category menu opens real category pages with sorting. Each product card opens a product page, and the three icons on the card add to the cart, save to the wishlist, or share the product.",
      "The rule I kept coming back to: if it looks clickable, it has to respond. Anything that could not be finished honestly got a page that explains what it is instead of a button that does nothing.",
    ],
  },
  {
    slug: "bundling-the-catalogue",
    title: "Why the catalogue is bundled instead of fetched",
    summary:
      "An empty shop is worse than a slow one. Moving the product data into the build removed a whole class of failure.",
    body: [
      "The first build fetched products and categories from a public API in the browser. It worked on a good connection and failed quietly on a bad one: the page rendered the header and the banners, and the product area stayed empty with no error in sight.",
      "Now the product data ships with the site as a JSON file, and the images are optimised and bundled too. The catalogue renders immediately, search and filtering are instant because they run in memory, and the page has no third-party dependency that can be slow or unavailable.",
      "The trade-off is that the catalogue is fixed at build time. For a demo storefront that is the right trade: predictable, fast, and impossible to catch half-loaded.",
    ],
  },
  {
    slug: "desktop-first-to-mobile",
    title: "Taking a desktop-first layout to a phone screen",
    summary:
      "The design was built for a wide window. Rather than redesign it, the small screens got their own rules.",
    body: [
      "The original header was one flex row: a logo, a 400px search box and two icons. On a 360px phone that row simply ran off the right edge, and the navigation links were cut off with it.",
      "The fix is a set of media queries at 768px that rearrange rather than redesign. The logo and the icons take the first row, the search field gets a full-width second row, and the five navigation links sit on their own scrollable row underneath. The hero banner stacks its image above the text, and the carousels drop from four cards to one so each card gets the full width.",
      "The desktop rules are untouched. Same fonts, same colours, same spacing: the phone version is the same design, fitted to the screen.",
    ],
  },
];

function Blog() {
  usePageTitle("Blog");

  return (
    <div className="container page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Blog</span>
      </nav>

      <div className="page-head">
        <div>
          <h1>Notes from the build</h1>
          <p>Short write-ups about how this storefront was put together.</p>
        </div>
      </div>

      <div className="blog-list">
        {POSTS.map((post) => (
          <article key={post.slug} className="blog-post" id={post.slug}>
            <h2>{post.title}</h2>
            <p className="blog-summary">{post.summary}</p>
            {post.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </article>
        ))}
      </div>
    </div>
  );
}

export default Blog;
