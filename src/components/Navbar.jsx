// Navbar component displaying logo, site title, home button, and shopping cart icon
import React from "react";
import { IoHome } from "react-icons/io5"; // Home icon from react-icons
import { ShoppingCart } from "phosphor-react"; // Shopping cart icon
import { Link } from "react-router-dom"; // For navigation
import logo from '../images/Logo2.png'; // Logo image
import './Navbar.css'; // Navbar styles

export default function Navbar({ onCartToggle, cartCount, cartOpen }) {
  return (
    <nav className="navbar">  
      {/* Left: Shopping cart icon */}
      <button
        type="button"
        className="navbar-cart"
        onClick={onCartToggle}
        aria-label={`עגלת קניות, ${cartCount} פריטים`}
        aria-haspopup="dialog"
        aria-expanded={cartOpen}
        aria-controls={cartOpen ? "cart-drawer" : undefined}
      >
        <ShoppingCart size={23} aria-hidden="true" />
        {cartCount > 0 && <span className="cart-count" aria-hidden="true">{cartCount > 99 ? '99+' : cartCount}</span>}
      </button>

      {/* Center: Site title and subtitle */}
      <div className="navbar-title">
        <p>
          <span className="title-main">ViaBox</span> {/* Main title */}
          <span className="title-sub">Every box is a new destination</span> {/* Subtitle */}
        </p>
      </div>

      <div className="navbar-right" dir="rtl">
        <Link to="/" className="navbar-home" aria-label="ViaBox home">
          <img src={logo} alt="" className="navbar-logo" />
        </Link>
        <Link to="/" className="navbar-home" aria-label="Home">
          <IoHome size={24} aria-hidden="true" />
        </Link>
      </div>
    </nav>
  );
}
