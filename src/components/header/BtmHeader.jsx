import { useEffect, useRef, useState } from "react";
import { MdMenu } from "react-icons/md";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link, useLocation } from "react-router-dom";
import { PiSignIn } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";
import { allCategories } from "../../lib/catalog";

const Navlinks = [
  { title: "Home", link: "/" },
  { title: "About", link: "/about" },
  { title: "Accessories", link: "/accessories" },
  { title: "Blog", link: "/blog" },
  { title: "Contact", link: "/contact" },
];

function Btmheader() {
  const location = useLocation();
  const [isCategoryOpen, setCategoryOpen] = useState(false);
  const categoryRef = useRef(null);

  // Close the dropdown whenever the route changes, or on a click outside it.
  useEffect(() => {
    setCategoryOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    function onPointerDown(event) {
      if (!categoryRef.current?.contains(event.target)) setCategoryOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setCategoryOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const activeCategory = location.pathname.startsWith("/category/")
    ? decodeURIComponent(location.pathname.replace("/category/", ""))
    : null;

  return (
    <div className="btm_header">
      <div className="container">
        <nav className="nav">
          <div className="category_nav" ref={categoryRef}>
            <button
              type="button"
              className={`category_btn ${isCategoryOpen ? "open" : ""}`}
              onClick={() => setCategoryOpen((open) => !open)}
              aria-expanded={isCategoryOpen}
              aria-haspopup="true"
            >
              <MdMenu />
              <p>Browse Category</p>
              <IoMdArrowDropdown />
            </button>
            <div
              className={`category_nav_list ${isCategoryOpen ? "active" : ""}`}
            >
              {allCategories.map((category) => (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  className={activeCategory === category.slug ? "current" : ""}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="nav_links">
            {Navlinks.map((item) => (
              <li
                key={item.link}
                className={location.pathname === item.link ? "active" : ""}
              >
                <Link to={item.link}>{item.title} </Link>
              </li>
            ))}
          </div>
        </nav>

        <div className="sign_regs_icon">
          <Link to="/login" aria-label="Sign in">
            <PiSignIn />
          </Link>
          <Link to="/login" aria-label="Create an account">
            <FaUserPlus />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Btmheader;
