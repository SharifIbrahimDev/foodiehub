import { useState } from 'react';
import { Check, Clock, Minus, Plus, Star } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../data/foods.js';

export default function FoodCard({ food }) {
  const { cartItems, addToCart, increaseQuantity, decreaseQuantity } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const cartItem = cartItems.find((item) => item.id === food.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    addToCart(food);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 700);
  };

  return (
    <article className="food-card">
      <div className="food-image-wrap">
        <img
          src={food.image}
          alt={food.name}
          className="food-image"
          loading="lazy"
        />
        <span className="food-category-badge">{food.category}</span>
        {quantity > 0 && (
          <span className="food-in-cart-badge">{quantity} in cart</span>
        )}
      </div>

      <div className="food-body">
        <div className="food-meta">
          <span className="food-rating">
            <Star size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            {food.rating.toFixed(1)}
          </span>
          <span className="food-time">
            <Clock size={14} aria-hidden="true" />
            {food.prepTime}
          </span>
        </div>

        <h3 className="food-title">{food.name}</h3>
        <p className="food-description">{food.description}</p>

        <div className="food-footer">
          <span className="food-price">{formatPrice(food.price)}</span>

          {quantity > 0 ? (
            <div className="qty-stepper" aria-label={`Quantity controls for ${food.name}`}>
              <button
                type="button"
                className="qty-btn"
                onClick={() => decreaseQuantity(food.id)}
                aria-label={`Decrease quantity of ${food.name}`}
              >
                <Minus size={15} />
              </button>
              <span className="qty-value">{quantity}</span>
              <button
                type="button"
                className="qty-btn qty-btn-add"
                onClick={() => increaseQuantity(food.id)}
                aria-label={`Increase quantity of ${food.name}`}
              >
                <Plus size={15} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className={`add-btn ${justAdded ? 'added' : ''}`}
              onClick={handleAdd}
            >
              {justAdded ? (
                <>
                  <Check size={16} />
                  Added
                </>
              ) : (
                <>
                  <Plus size={16} />
                  Add to Cart
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
