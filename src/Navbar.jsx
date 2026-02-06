import { NavLink, useLocation } from "react-router-dom";
import { useCart } from "./context/CartContext";
import "./Navbar.css";

export default function Navbar() {
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const location = useLocation();
  const isProductsActive = location.pathname.startsWith("/products");

  return (
    <nav className="navbar">
      <div className="logo">
  <img src="https://mailchimp.com/ctf/images/yzco4xsimv0y/b4ZlfQeIlkLPFiCRJ3SNp/71140f967b83b5f87eb87e57f008a6e9/Online_shopping_cart_1.png?w=580&q=70" alt="ADI Online Mall Logo" />
      <h2 className="bounce-text">ADI Online Mall</h2>
        </div>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
          Home
        </NavLink>

        {/* ✅ Products Dropdown */}
        <div className="dropdown">
          <span className={`dropdown-label ${isProductsActive ? "active" : ""}`}>
            Products ▾
          </span>
          <div className="dropdown-menu">
            <NavLink to="/products/Electronic">Electronics</NavLink>
            <NavLink to="/products/Clothing">Clothing</NavLink>
            <NavLink to="/products/Cosmetics">Cosmetics</NavLink>
            <NavLink to="/products/Stationary">Stationery</NavLink>
          </div>
        </div>

        <NavLink to="/cart" className={({ isActive }) => (isActive ? "active" : "")}>
            🛒 Cart({cartCount})
        </NavLink>
      </div>
    </nav>
  );
}