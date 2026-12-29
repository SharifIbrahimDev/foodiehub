import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-icon" aria-hidden="true">
            <UtensilsCrossed size={20} strokeWidth={2.4} />
          </span>
          <span className="brand-text">
            Foodie<span>Hub</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Menu
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) => `cart-button ${isActive ? 'active' : ''}`}
          >
            <ShoppingBag size={18} strokeWidth={2.2} />
            <span>Order</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
