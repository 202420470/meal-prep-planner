import MealCard from "./MealCard.jsx";

// MealList takes an already-filtered array of meals and turns each one
// into a MealCard. This is the "dataset -> map() -> component" step.

function MealList({ meals, onTogglePrepped }) {
  if (meals.length === 0) {
    return <p className="meal-list__empty">No meals match this filter.</p>;
  }

  return (
    <div className="meal-list">
      {meals.map((meal) => (
        <MealCard key={meal.id} meal={meal} onTogglePrepped={onTogglePrepped} />
      ))}
    </div>
  );
}

export default MealList;
