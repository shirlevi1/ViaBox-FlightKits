import React, { useState, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Cart from "./Cart";

export default function AppLayout() {
  // State: toggle cart open/close
  const [cartOpen, setCartOpen] = useState(false);

  // State: cart items initialized from localStorage (lazy init)
  const [cartItems, setCartItems] = useState(() => {
    const storedCart = localStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : [];
  });
  const [demoCart, setDemoCart] = useState([]);
  const [storefront, setStorefront] = useState({ demoMode: null, boxes: [], error: false });

  useEffect(() => {
    const controller = new AbortController();
    fetch("/items", { signal: controller.signal })
      .then(async (response) => {
        const demoMode = response.headers.get("X-ViaBox-Demo");
        if (demoMode !== "true" && demoMode !== "false") {
          throw new Error("Missing storefront mode");
        }
        if (!response.ok) {
          setStorefront({ demoMode: demoMode === "true", boxes: [], error: true });
          return;
        }
        const items = await response.json();
        setStorefront({
          demoMode: demoMode === "true",
          boxes: items.map(({ _id, ...item }) => ({ ...item, id: _id })),
          error: false,
        });
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setStorefront({ demoMode: null, boxes: [], error: true });
        }
      });
    return () => controller.abort();
  }, []);

  const { demoMode } = storefront;
  const activeCart = demoMode ? demoCart : cartItems;
  const setActiveCart = demoMode ? setDemoCart : setCartItems;
  const cartCount = activeCart.reduce((count, item) => count + item.quantity, 0);

  // Sync cartItems to localStorage on changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Toggle cart open state
  const toggleCart = () => setCartOpen((prev) => !prev);

  // Get current location from react-router
  const location = useLocation();

  // Ref for main content to control scroll
  const mainRef = useRef(null);

  // Scroll main content to top on route change
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname]);

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar onCartToggle={toggleCart} cartCount={cartCount} cartOpen={cartOpen} />

      <div
        style={{
          display: "flex",
          flex: 1,
          overflow: "hidden",
        }}
      >
        <main
          ref={mainRef} // Reference for smooth scroll on route changes
          style={{
            flex: 1,
            padding: location.pathname === "/" ? 0 : "2rem",
            overflowY: "auto",
          }}
        >
          <Outlet context={{
            ...storefront,
            setCartItems: setActiveCart,
            setCartOpen,
          }} />
        </main>
      </div>
      {cartOpen && (
        <Cart
          cartItems={activeCart}
          setCartItems={setActiveCart}
          setCartOpen={setCartOpen}
          demoMode={demoMode}
        />
      )}
    </div>
  );
}
