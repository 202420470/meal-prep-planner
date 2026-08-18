// All calls to the backend live here in one place.
const BASE_URL = "http://localhost:8000/api";

export async function fetchMeals() {
  const res = await fetch(`${BASE_URL}/meals`);
  if (!res.ok) throw new Error("Failed to fetch meals");
  return res.json();
}

export async function fetchWater() {
  const res = await fetch(`${BASE_URL}/water`);
  if (!res.ok) throw new Error("Failed to fetch water");
  return res.json();
}

export async function setMealPrepped(mealId, prepped) {
  const res = await fetch(`${BASE_URL}/meals/${mealId}/prepped`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prepped }),
  });
  if (!res.ok) throw new Error("Failed to update meal");
  return res.json();
}

export async function setWaterGlasses(day, glassesConsumed) {
  const res = await fetch(`${BASE_URL}/water/${day}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ glassesConsumed }),
  });
  if (!res.ok) throw new Error("Failed to update water");
  return res.json();
}
