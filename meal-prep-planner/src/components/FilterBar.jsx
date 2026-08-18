import { DAYS, MEAL_TYPES } from "../data/meals.js";

// FilterBar is purely controls — it holds no state itself. The currently
// selected day/mealType live in App's state, and this component just
// reports changes upward via onDayChange / onMealTypeChange.

function FilterBar({ selectedDay, onDayChange, selectedMealType, onMealTypeChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__group">
        <label htmlFor="day-select">Day</label>
        <select
          id="day-select"
          value={selectedDay}
          onChange={(e) => onDayChange(e.target.value)}
        >
          {DAYS.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-bar__group">
        <label htmlFor="mealtype-select">Meal Type</label>
        <select
          id="mealtype-select"
          value={selectedMealType}
          onChange={(e) => onMealTypeChange(e.target.value)}
        >
          <option value="All">All</option>
          {MEAL_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default FilterBar;
