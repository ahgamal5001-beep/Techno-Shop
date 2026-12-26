import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Btmheader from "./components/header/BtmHeader";
import Topheader from "./components/header/TopHeader";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import Home from "./page/home/Home";
import Category from "./page/category/Category";
import Search from "./page/search/Search";
import ProductPage from "./page/product/ProductPage";
import Cart from "./page/cart/Cart";
import Wishlist from "./page/wishlist/Wishlist";
import Checkout from "./page/checkout/Checkout";
import About from "./page/about/About";
import Accessories from "./page/accessories/Accessories";
import Blog from "./page/blog/Blog";
import Contact from "./page/contact/Contact";
import Login from "./page/login/Login";
import NotFound from "./page/notfound/NotFound";

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, search]);
  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <header>
        <Topheader />
        <Btmheader />
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/search" element={<Search />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<About />} />
          <Route path="/accessories" element={<Accessories />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <Toast />
    </>
  );
}

export default App;
