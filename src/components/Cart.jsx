import React, { useLayoutEffect, useRef } from "react";
import { ShoppingCart, X } from "phosphor-react";
import { useLocation, useNavigate } from "react-router-dom";
import formatPrice from "../formatPrice";
import "./Cart.css";

export default function Cart({ cartItems, setCartItems, setCartOpen, demoMode }) {
  const dialogRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isCheckoutPage = pathname === "/checkout";
  const closeCart = () => setCartOpen(false);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const changeQuantity = (id, getQuantity) => {
    if (isCheckoutPage) return;
    setCartItems(items => items.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, getQuantity(item.quantity)) } : item
    ));
  };

  const removeItem = (id) => {
    if (isCheckoutPage) return;
    setCartItems(items => items.filter(item => item.id !== id));
  };

  return (
    <dialog
      id="cart-drawer"
      ref={dialogRef}
      className="cart-drawer"
      dir="rtl"
      lang="he"
      aria-labelledby="cart-title"
      onCancel={event => { event.preventDefault(); closeCart(); }}
      onClick={event => {
        if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) {
          closeCart();
        }
      }}
    >
      <div className="cart-container">
        <header className="cart-header">
          <h2 id="cart-title">עגלת הקניות</h2>
          <button type="button" className="cart-close" onClick={closeCart} aria-label="סגירת העגלה">
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <ShoppingCart size={28} aria-hidden="true" />
            <h3 role="status">העגלה עדיין ריקה</h3>
            <p>בחרו יעד והוסיפו קופסה כדי להתחיל.</p>
            <button type="button" className="cart-primary" onClick={() => { closeCart(); navigate("/"); }}>
              המשך לקניות
            </button>
          </div>
        ) : (
          <ul className="cart-items">
            {cartItems.map(item => (
              <li key={item.id} className="cart-item">
                <img src={item.img} alt="" className="cart-thumbnail" />
                <div className="cart-item-content">
                  <h3>{item.title}</h3>
                  <p className="cart-unit-price">{formatPrice(item.price)} ליחידה</p>
                  <div className="cart-item-actions">
                    <div className="cart-quantity" role="group" aria-label={`כמות עבור ${item.title}`}>
                      <button type="button" aria-label={`הפחתת כמות: ${item.title}`}
                        disabled={isCheckoutPage || item.quantity <= 1}
                        onClick={() => changeQuantity(item.id, quantity => quantity - 1)}>−</button>
                      <input type="number" min="1" step="1" value={item.quantity}
                        aria-label={`כמות: ${item.title}`} disabled={isCheckoutPage}
                        onChange={event => {
                          const quantity = Math.trunc(event.target.valueAsNumber);
                          changeQuantity(item.id, () => Number.isFinite(quantity) ? quantity : 1);
                        }} />
                      <button type="button" aria-label={`הוספת כמות: ${item.title}`}
                        disabled={isCheckoutPage}
                        onClick={() => changeQuantity(item.id, quantity => quantity + 1)}>+</button>
                    </div>
                    <button type="button" className="cart-remove" disabled={isCheckoutPage}
                      aria-label={`הסרת ${item.title} מהעגלה`}
                      onClick={() => removeItem(item.id)}>הסרה</button>
                  </div>
                </div>
                <strong className="cart-line-total" aria-label={`סה״כ לפריט: ${formatPrice(item.price * item.quantity)}`}>
                  {formatPrice(item.price * item.quantity)}
                </strong>
              </li>
            ))}
          </ul>
        )}

        <footer className="cart-footer">
          <div className="cart-subtotal" aria-live="polite">
            <span>סכום ביניים</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          {demoMode && <p className="cart-demo-note">זוהי הדגמת תיק עבודות. המחירים להמחשה בלבד, והתשלום וההזמנות מושבתים.</p>}
          <button type="button" className="cart-primary checkout-button"
            disabled={demoMode !== false || cartItems.length === 0 || isCheckoutPage}
            onClick={() => { closeCart(); navigate("/checkout", { state: { cartItems } }); }}>
            {demoMode ? "התשלום מושבת בהדגמה" : "המשך לתשלום"}
          </button>
        </footer>
      </div>
    </dialog>
  );
}
