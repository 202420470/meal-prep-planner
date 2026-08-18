// This is our dataset — a stand-in for what would eventually come from a
// real backend API (e.g. GET /api/meals). Each object represents one meal
// slot for one day of the week.
//
// Feel free to edit this to reflect your own actual meal plan!

const meals = [
  // ---- Monday ----
  { id: 1, day: "Monday", mealType: "Breakfast", name: "Oatmeal with Banana", calories: 320, prepTime: "10 min", ingredients: ["oats", "banana", "milk", "honey"], notes: "", prepped: false },
  { id: 2, day: "Monday", mealType: "Snack 1", name: "Greek Yogurt with Berries", calories: 200, prepTime: "5 min", ingredients: ["greek yogurt", "mixed berries", "honey"], notes: "", prepped: false },
  { id: 3, day: "Monday", mealType: "Lunch", name: "Chicken Caesar Salad", calories: 450, prepTime: "15 min", ingredients: ["chicken breast", "romaine", "parmesan", "caesar dressing"], notes: "", prepped: false },
  { id: 4, day: "Monday", mealType: "Snack 2", name: "Almonds", calories: 160, prepTime: "0 min", ingredients: ["almonds"], notes: "", prepped: false },
  { id: 5, day: "Monday", mealType: "Dinner", name: "Chicken Stir Fry", calories: 550, prepTime: "25 min", ingredients: ["chicken breast", "broccoli", "soy sauce", "rice"], notes: "Double the sauce next time", prepped: false },

  // ---- Tuesday ----
  { id: 6, day: "Tuesday", mealType: "Breakfast", name: "Scrambled Eggs & Toast", calories: 350, prepTime: "10 min", ingredients: ["eggs", "bread", "butter"], notes: "", prepped: false },
  { id: 7, day: "Tuesday", mealType: "Snack 1", name: "Apple with Peanut Butter", calories: 190, prepTime: "3 min", ingredients: ["apple", "peanut butter"], notes: "", prepped: false },
  { id: 8, day: "Tuesday", mealType: "Lunch", name: "Turkey Wrap", calories: 420, prepTime: "10 min", ingredients: ["tortilla", "turkey", "lettuce", "mustard"], notes: "", prepped: false },
  { id: 9, day: "Tuesday", mealType: "Snack 2", name: "Carrot Sticks & Hummus", calories: 150, prepTime: "5 min", ingredients: ["carrots", "hummus"], notes: "", prepped: false },
  { id: 10, day: "Tuesday", mealType: "Dinner", name: "Spaghetti Bolognese", calories: 600, prepTime: "35 min", ingredients: ["spaghetti", "ground beef", "tomato sauce"], notes: "", prepped: false },

  // ---- Wednesday ----
  { id: 11, day: "Wednesday", mealType: "Breakfast", name: "Smoothie Bowl", calories: 310, prepTime: "10 min", ingredients: ["frozen berries", "banana", "granola"], notes: "", prepped: false },
  { id: 12, day: "Wednesday", mealType: "Snack 1", name: "Cheese & Crackers", calories: 210, prepTime: "3 min", ingredients: ["cheese", "crackers"], notes: "", prepped: false },
  { id: 13, day: "Wednesday", mealType: "Lunch", name: "Quinoa Veggie Bowl", calories: 400, prepTime: "20 min", ingredients: ["quinoa", "chickpeas", "cucumber", "tomato"], notes: "", prepped: false },
  { id: 14, day: "Wednesday", mealType: "Snack 2", name: "Protein Shake", calories: 180, prepTime: "3 min", ingredients: ["protein powder", "milk"], notes: "", prepped: false },
  { id: 15, day: "Wednesday", mealType: "Dinner", name: "Baked Salmon & Veggies", calories: 520, prepTime: "30 min", ingredients: ["salmon", "asparagus", "olive oil"], notes: "", prepped: false },

  // ---- Thursday ----
  { id: 16, day: "Thursday", mealType: "Breakfast", name: "Avocado Toast", calories: 330, prepTime: "8 min", ingredients: ["bread", "avocado", "egg"], notes: "", prepped: false },
  { id: 17, day: "Thursday", mealType: "Snack 1", name: "Trail Mix", calories: 220, prepTime: "0 min", ingredients: ["nuts", "raisins", "chocolate chips"], notes: "", prepped: false },
  { id: 18, day: "Thursday", mealType: "Lunch", name: "Leftover Spaghetti", calories: 580, prepTime: "5 min", ingredients: ["leftover spaghetti"], notes: "From Tuesday", prepped: false },
  { id: 19, day: "Thursday", mealType: "Snack 2", name: "Orange", calories: 90, prepTime: "1 min", ingredients: ["orange"], notes: "", prepped: false },
  { id: 20, day: "Thursday", mealType: "Dinner", name: "Beef Tacos", calories: 560, prepTime: "25 min", ingredients: ["ground beef", "tortillas", "cheese", "salsa"], notes: "", prepped: false },

  // ---- Friday ----
  { id: 21, day: "Friday", mealType: "Breakfast", name: "Pancakes", calories: 400, prepTime: "20 min", ingredients: ["flour", "eggs", "milk", "syrup"], notes: "", prepped: false },
  { id: 22, day: "Friday", mealType: "Snack 1", name: "Banana", calories: 105, prepTime: "0 min", ingredients: ["banana"], notes: "", prepped: false },
  { id: 23, day: "Friday", mealType: "Lunch", name: "Grilled Chicken Sandwich", calories: 470, prepTime: "15 min", ingredients: ["chicken breast", "bun", "lettuce", "mayo"], notes: "", prepped: false },
  { id: 24, day: "Friday", mealType: "Snack 2", name: "Popcorn", calories: 130, prepTime: "5 min", ingredients: ["popcorn kernels"], notes: "", prepped: false },
  { id: 25, day: "Friday", mealType: "Dinner", name: "Homemade Pizza", calories: 650, prepTime: "30 min", ingredients: ["dough", "tomato sauce", "cheese", "toppings"], notes: "Friday night treat", prepped: false },

  // ---- Saturday ----
  { id: 26, day: "Saturday", mealType: "Breakfast", name: "French Toast", calories: 420, prepTime: "15 min", ingredients: ["bread", "eggs", "cinnamon", "syrup"], notes: "", prepped: false },
  { id: 27, day: "Saturday", mealType: "Snack 1", name: "Mixed Nuts", calories: 170, prepTime: "0 min", ingredients: ["mixed nuts"], notes: "", prepped: false },
  { id: 28, day: "Saturday", mealType: "Lunch", name: "Burrito Bowl", calories: 500, prepTime: "15 min", ingredients: ["rice", "beans", "chicken", "salsa"], notes: "", prepped: false },
  { id: 29, day: "Saturday", mealType: "Snack 2", name: "Grapes", calories: 100, prepTime: "1 min", ingredients: ["grapes"], notes: "", prepped: false },
  { id: 30, day: "Saturday", mealType: "Dinner", name: "Grilled Steak & Potatoes", calories: 680, prepTime: "35 min", ingredients: ["steak", "potatoes", "butter"], notes: "", prepped: false },

  // ---- Sunday ----
  { id: 31, day: "Sunday", mealType: "Breakfast", name: "Veggie Omelette", calories: 340, prepTime: "12 min", ingredients: ["eggs", "peppers", "onion", "cheese"], notes: "", prepped: false },
  { id: 32, day: "Sunday", mealType: "Snack 1", name: "Cottage Cheese & Pineapple", calories: 180, prepTime: "3 min", ingredients: ["cottage cheese", "pineapple"], notes: "", prepped: false },
  { id: 33, day: "Sunday", mealType: "Lunch", name: "Meal Prep Sunday Bowl", calories: 480, prepTime: "20 min", ingredients: ["rice", "chicken", "broccoli", "soy sauce"], notes: "Prep extra for next week", prepped: false },
  { id: 34, day: "Sunday", mealType: "Snack 2", name: "Dark Chocolate Square", calories: 80, prepTime: "0 min", ingredients: ["dark chocolate"], notes: "", prepped: false },
  { id: 35, day: "Sunday", mealType: "Dinner", name: "Roast Chicken & Vegetables", calories: 600, prepTime: "45 min", ingredients: ["whole chicken", "carrots", "potatoes"], notes: "", prepped: false },
];

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const MEAL_TYPES = ["Breakfast", "Snack 1", "Lunch", "Snack 2", "Dinner"];

export default meals;
