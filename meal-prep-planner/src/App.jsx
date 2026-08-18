import { useEffect, useState } from "react";
import { fetchMeals, fetchWater, setMealPrepped, setWaterGlasses } from "./api.js";
import FilterBar from "./components/FilterBar.jsx";
import WaterTracker from "./components/WaterTracker.jsx";
import MealList from "./components/MealList.jsx";
import "./App.css";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function App() {
  const [meals, setMeals] = useState([]);
  const [water, setWater] = useState([]);
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [selectedMealType, setSelectedMealType] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Runs once on mount: load everything from the API.
  useEffect(() => {
    Promise.all([fetchMeals(), fetchWater()])
      .then(([mealsData, waterData]) => {
        setMeals(mealsData);
        setWater(waterData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredMeals = meals.filter((meal) => {
    const dayMatches = meal.day === selectedDay;
    const typeMatches = selectedMealType === "All" || meal.mealType === selectedMealType;
    return dayMatches && typeMatches;
  });

  const dayWater = water.find((w) => w.day === selectedDay);

  const dayCalorieTotal = meals
    .filter((meal) => meal.day === selectedDay)
    .reduce((sum, meal) => sum + meal.calories, 0);

  async function handleTogglePrepped(mealId) {
    const meal = meals.find((m) => m.id === mealId);
    const newValue = !meal.prepped;

    // Update UI immediately, then confirm with the server.
    setMeals((prev) => prev.map((m) => (m.id === mealId ? { ...m, prepped: newValue } : m)));

    try {
      await setMealPrepped(mealId, newValue);
    } catch (err) {
      // Roll back on failure
      setMeals((prev) => prev.map((m) => (m.id === mealId ? { ...m, prepped: !newValue } : m)));
      setError("Failed to save change. Please try again.");
    }
  }

  async function handleSetGlasses(newCount) {
    const previous = water;
    setWater((prev) => prev.map((w) => (w.day === selectedDay ? { ...w, glassesConsumed: newCount } : w)));

    try {
      await setWaterGlasses(selectedDay, newCount);
    } catch (err) {
      setWater(previous);
      setError("Failed to save change. Please try again.");
    }
  }

  if (loading) {
    return <div className="app app--status">Loading your meal plan...</div>;
  }

  if (error && meals.length === 0) {
    return (
      <div className="app app--status app--error">
        <p>Couldn't reach the server: {error}</p>
        <p>Make sure the backend is running on http://localhost:8000</p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1>Meal Prep Planner</h1>
        <p className="app__subtitle">Plan your week, track your prep, stay hydrated.</p>
      </header>

      <FilterBar
        selectedDay={selectedDay}
        onDayChange={setSelectedDay}
        selectedMealType={selectedMealType}
        onMealTypeChange={setSelectedMealType}
      />

      <div className="app__day-summary">
        <span>{selectedDay}</span>
        <span>{dayCalorieTotal} cal planned today</span>
      </div>

      {dayWater && (
        <WaterTracker dayWater={dayWater} onSetGlasses={handleSetGlasses} />
      )}

      <MealList meals={filteredMeals} onTogglePrepped={handleTogglePrepped} />
    </div>
  );
}

export default App;
