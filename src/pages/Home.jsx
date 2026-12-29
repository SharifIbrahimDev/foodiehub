import { useMemo, useState } from 'react';
import { ArrowRight, Clock, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories, foods, formatPrice } from '../data/foods.js';
import { useCart } from '../context/CartContext.jsx';
import SearchBar from '../components/SearchBar.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import FoodList from '../components/FoodList.jsx';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const { cartCount, subtotal } = useCart();

  const filteredFoods = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return foods.filter((food) => {
      const matchesCategory =
        activeCategory === 'All' || food.category === activeCategory;
      const matchesSearch =
        !query ||
        food.name.toLowerCase().includes(query) ||
        food.category.toLowerCase().includes(query) ||
        food.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="hero-pill">Fresh &amp; hot to your door</span>
            <h1>
              Delicious meals,
              <br />
              <span>delivered in minutes.</span>
            </h1>
            <p>
              Explore chef-crafted burgers, smoky jollof, wood-fired pizza, and
              refreshing drinks. Order in a few clicks and enjoy every bite.
            </p>

            <div className="hero-actions">
              <a href="#menu" className="btn-primary">
                Browse Menu
                <ArrowRight size={18} />
              </a>
              <div className="hero-stats">
                <span>
                  <Clock size={16} aria-hidden="true" />
                  25 min avg. delivery
                </span>
                <span>
                  <Truck size={16} aria-hidden="true" />
                  Free on orders over ₦15k
                </span>
                <span>
                  <ShieldCheck size={16} aria-hidden="true" />
                  Freshly prepared
                </span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80"
              alt="Fresh gourmet dishes served on a table"
              className="hero-image"
            />
            <div className="hero-floating-card">
              <span className="dot-live" aria-hidden="true" />
              <div>
                <strong>Kitchen is open</strong>
                <small>Accepting orders right now</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="menu-section">
        <div className="container">
          <div className="menu-header">
            <div>
              <h2>Our Menu</h2>
              <p>Pick your favorites and customize your order in the cart.</p>
            </div>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>

          <div className="filter-bar">
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onSelect={setActiveCategory}
            />
            <span className="results-count">
              {filteredFoods.length} {filteredFoods.length === 1 ? 'meal' : 'meals'}
            </span>
          </div>

          <FoodList foods={filteredFoods} onResetFilters={handleResetFilters} />
        </div>
      </section>

      {cartCount > 0 && (
        <div className="floating-cart-bar">
          <div className="floating-cart-inner">
            <div>
              <strong>
                {cartCount} {cartCount === 1 ? 'item' : 'items'} in cart
              </strong>
              <span>Subtotal: {formatPrice(subtotal)}</span>
            </div>
            <Link to="/cart" className="btn-primary">
              View Order
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="container footer-inner">
          <p>
            <strong>FoodieHub</strong> — Modern two-page React food ordering app.
          </p>
          <p>© {new Date().getFullYear()} FoodieHub Team</p>
        </div>
      </footer>
    </>
  );
}
