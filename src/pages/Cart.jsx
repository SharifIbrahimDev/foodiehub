import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../data/foods.js';

/**
 * Starter Cart & Checkout page (owned by Developer 2).
 * Currently reads shared state from CartContext so navigation
 * and add-to-cart flows can be tested end-to-end.
 *
 * Developer 2 will expand this page with:
 * - CartItem
 * - OrderSummary
 * - CheckoutForm
 * - OrderConfirmation
 */
export default function Cart() {
  const { cartItems, cartCount, subtotal } = useCart();

  return (
    <section className="container cart-placeholder">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} />
        Back to Menu
      </Link>

      <div className="placeholder-card">
        <span className="placeholder-icon" aria-hidden="true">
          <ShoppingBag size={28} />
        </span>
        <h1>Cart &amp; Checkout</h1>
        <p className="placeholder-note">
          This page is ready for <strong>Developer 2</strong> to build out on the{' '}
          <code>feature/cart-page</code> branch using <code>useCart()</code>.
        </p>

        {cartCount === 0 ? (
          <p className="placeholder-empty">Your cart is currently empty.</p>
        ) : (
          <div className="placeholder-preview">
            <h3>
              Shared Cart State ({cartCount} {cartCount === 1 ? 'item' : 'items'})
            </h3>
            <ul>
              {cartItems.map((item) => (
                <li key={item.id}>
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <strong>{formatPrice(item.price * item.quantity)}</strong>
                </li>
              ))}
            </ul>
            <div className="placeholder-total">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
