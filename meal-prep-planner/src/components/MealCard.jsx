// MealCard displays ONE meal. It doesn't own any data — everything it
// shows comes in through props from its parent (MealList).
//
// When clicked, it doesn't change its own data directly. Instead it calls
// onTogglePrepped (a function passed down from App) and lets App decide
// how to update state. This is the "data down, events up" pattern.

function MealCard({ meal, onTogglePrepped }) {
  const { name, mealType, calories, prepTime, ingredients, notes, prepped } = meal;

  return (
    <div
      className={`meal-card ${prepped ? "meal-card--prepped" : ""}`}
      onClick={() => onTogglePrepped(meal.id)}
      role="button"
      tabIndex={0}
    >
      <div className="meal-card__header">
        <span className="meal-card__type">{mealType}</span>
        {prepped && <span className="meal-card__badge">✓ Prepped</span>}
      </div>

      <h3 className="meal-card__name">{name}</h3>

      <div className="meal-card__meta">
        <span>{calories} cal</span>
        <span>•</span>
        <span>{prepTime}</span>
      </div>

      {ingredients && ingredients.length > 0 && (
        <p className="meal-card__ingredients">
          {ingredients.join(", ")}
        </p>
      )}

      {notes && <p className="meal-card__notes">{notes}</p>}
    </div>
  );
}

export default MealCard;
