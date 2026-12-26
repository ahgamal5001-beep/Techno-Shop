import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { getProduct } from "../lib/catalog";

const CART_KEY = "techno-shop:cart:v1";
const WISHLIST_KEY = "techno-shop:wishlist:v1";

const StoreContext = createContext(null);

function readStored(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function normaliseCart(entries) {
  const seen = new Set();
  const clean = [];
  for (const entry of entries) {
    const product = getProduct(entry?.id);
    const qty = Math.floor(Number(entry?.qty));
    if (!product || !Number.isFinite(qty) || qty < 1 || seen.has(product.id)) continue;
    seen.add(product.id);
    clean.push({ id: product.id, qty: Math.min(qty, 99) });
  }
  return clean;
}

function normaliseWishlist(entries) {
  const seen = new Set();
  const clean = [];
  for (const entry of entries) {
    const id = Number(entry);
    if (!getProduct(id) || seen.has(id)) continue;
    seen.add(id);
    clean.push(id);
  }
  return clean;
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => normaliseCart(readStored(CART_KEY)));
  const [wishlist, setWishlist] = useState(() =>
    normaliseWishlist(readStored(WISHLIST_KEY))
  );
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* storage full or blocked: the cart still works for this visit */
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      /* same as above */
    }
  }, [wishlist]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const notify = useCallback((text) => {
    setToast({ text, id: Date.now() });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const addToCart = useCallback(
    (id, qty = 1) => {
      const product = getProduct(id);
      if (!product) return;
      setCart((current) => {
        const found = current.find((entry) => entry.id === product.id);
        if (found) {
          return current.map((entry) =>
            entry.id === product.id
              ? { ...entry, qty: Math.min(entry.qty + qty, 99) }
              : entry
          );
        }
        return [...current, { id: product.id, qty: Math.min(Math.max(qty, 1), 99) }];
      });
      notify(`Added to cart: ${product.title}`);
    },
    [notify]
  );

  const setQuantity = useCallback((id, qty) => {
    setCart((current) =>
      qty < 1
        ? current.filter((entry) => entry.id !== id)
        : current.map((entry) =>
            entry.id === id ? { ...entry, qty: Math.min(qty, 99) } : entry
          )
    );
  }, []);

  const removeFromCart = useCallback(
    (id) => {
      const product = getProduct(id);
      setCart((current) => current.filter((entry) => entry.id !== id));
      if (product) notify(`Removed from cart: ${product.title}`);
    },
    [notify]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (id) => {
      const product = getProduct(id);
      if (!product) return;
      setWishlist((current) => {
        if (current.includes(product.id)) {
          notify(`Removed from wishlist: ${product.title}`);
          return current.filter((entry) => entry !== product.id);
        }
        notify(`Saved to wishlist: ${product.title}`);
        return [...current, product.id];
      });
    },
    [notify]
  );

  const isWishlisted = useCallback((id) => wishlist.includes(Number(id)), [wishlist]);

  const cartItems = useMemo(
    () =>
      cart
        .map((entry) => {
          const product = getProduct(entry.id);
          return product ? { ...product, qty: entry.qty } : null;
        })
        .filter(Boolean),
    [cart]
  );

  const cartCount = useMemo(
    () => cart.reduce((total, entry) => total + entry.qty, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.qty, 0),
    [cartItems]
  );

  const wishlistItems = useMemo(
    () => wishlist.map((id) => getProduct(id)).filter(Boolean),
    [wishlist]
  );

  const value = useMemo(
    () => ({
      cart,
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      setQuantity,
      removeFromCart,
      clearCart,
      wishlist,
      wishlistItems,
      wishlistCount: wishlist.length,
      toggleWishlist,
      isWishlisted,
      notify,
      toast,
    }),
    [
      cart,
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      setQuantity,
      removeFromCart,
      clearCart,
      wishlist,
      wishlistItems,
      toggleWishlist,
      isWishlisted,
      notify,
      toast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
