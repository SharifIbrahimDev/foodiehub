import { Utensils } from 'lucide-react';
import FoodCard from './FoodCard.jsx';

export default function FoodList({ foods, onResetFilters }) {
  if (foods.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">
          <Utensils size={28} />
        </span>
        <h3>No meals match your search</h3>
        <p>Try a different keyword or switch back to all categories.</p>
        <button type="button" className="btn-secondary" onClick={onResetFilters}>
          Show All Meals
        </button>
      </div>
    );
  }

  return (
    <div className="food-grid">
      {foods.map((food) => (
        <FoodCard key={food.id} food={food} />
      ))}
    </div>
  );
}
