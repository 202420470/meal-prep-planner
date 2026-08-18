"""
Seed script -- populates the database with an initial week of meals and
water targets, using SQLAlchemy Core insert statements.
Run with: python seed.py
Safe to re-run: it deletes existing rows first.

Note: this script assumes the schema already exists (created via
`alembic upgrade head`). Seeding data and migrating schema are
deliberately separate concerns.
"""

from database import engine
from models import meals, water_log
from sqlalchemy import delete, insert

MEALS = [
    (1, "Monday", "Breakfast", "Oatmeal with Banana", 320, "10 min", "oats,banana,milk,honey", ""),
    (2, "Monday", "Snack 1", "Greek Yogurt with Berries", 200, "5 min", "greek yogurt,mixed berries,honey", ""),
    (3, "Monday", "Lunch", "Chicken Caesar Salad", 450, "15 min", "chicken breast,romaine,parmesan,caesar dressing", ""),
    (4, "Monday", "Snack 2", "Almonds", 160, "0 min", "almonds", ""),
    (5, "Monday", "Dinner", "Chicken Stir Fry", 550, "25 min", "chicken breast,broccoli,soy sauce,rice", "Double the sauce next time"),

    (6, "Tuesday", "Breakfast", "Scrambled Eggs & Toast", 350, "10 min", "eggs,bread,butter", ""),
    (7, "Tuesday", "Snack 1", "Apple with Peanut Butter", 190, "3 min", "apple,peanut butter", ""),
    (8, "Tuesday", "Lunch", "Turkey Wrap", 420, "10 min", "tortilla,turkey,lettuce,mustard", ""),
    (9, "Tuesday", "Snack 2", "Carrot Sticks & Hummus", 150, "5 min", "carrots,hummus", ""),
    (10, "Tuesday", "Dinner", "Spaghetti Bolognese", 600, "35 min", "spaghetti,ground beef,tomato sauce", ""),

    (11, "Wednesday", "Breakfast", "Smoothie Bowl", 310, "10 min", "frozen berries,banana,granola", ""),
    (12, "Wednesday", "Snack 1", "Cheese & Crackers", 210, "3 min", "cheese,crackers", ""),
    (13, "Wednesday", "Lunch", "Quinoa Veggie Bowl", 400, "20 min", "quinoa,chickpeas,cucumber,tomato", ""),
    (14, "Wednesday", "Snack 2", "Protein Shake", 180, "3 min", "protein powder,milk", ""),
    (15, "Wednesday", "Dinner", "Baked Salmon & Veggies", 520, "30 min", "salmon,asparagus,olive oil", ""),

    (16, "Thursday", "Breakfast", "Avocado Toast", 330, "8 min", "bread,avocado,egg", ""),
    (17, "Thursday", "Snack 1", "Trail Mix", 220, "0 min", "nuts,raisins,chocolate chips", ""),
    (18, "Thursday", "Lunch", "Leftover Spaghetti", 580, "5 min", "leftover spaghetti", "From Tuesday"),
    (19, "Thursday", "Snack 2", "Orange", 90, "1 min", "orange", ""),
    (20, "Thursday", "Dinner", "Beef Tacos", 560, "25 min", "ground beef,tortillas,cheese,salsa", ""),

    (21, "Friday", "Breakfast", "Pancakes", 400, "20 min", "flour,eggs,milk,syrup", ""),
    (22, "Friday", "Snack 1", "Banana", 105, "0 min", "banana", ""),
    (23, "Friday", "Lunch", "Grilled Chicken Sandwich", 470, "15 min", "chicken breast,bun,lettuce,mayo", ""),
    (24, "Friday", "Snack 2", "Popcorn", 130, "5 min", "popcorn kernels", ""),
    (25, "Friday", "Dinner", "Homemade Pizza", 650, "30 min", "dough,tomato sauce,cheese,toppings", "Friday night treat"),

    (26, "Saturday", "Breakfast", "French Toast", 420, "15 min", "bread,eggs,cinnamon,syrup", ""),
    (27, "Saturday", "Snack 1", "Mixed Nuts", 170, "0 min", "mixed nuts", ""),
    (28, "Saturday", "Lunch", "Burrito Bowl", 500, "15 min", "rice,beans,chicken,salsa", ""),
    (29, "Saturday", "Snack 2", "Grapes", 100, "1 min", "grapes", ""),
    (30, "Saturday", "Dinner", "Grilled Steak & Potatoes", 680, "35 min", "steak,potatoes,butter", ""),

    (31, "Sunday", "Breakfast", "Veggie Omelette", 340, "12 min", "eggs,peppers,onion,cheese", ""),
    (32, "Sunday", "Snack 1", "Cottage Cheese & Pineapple", 180, "3 min", "cottage cheese,pineapple", ""),
    (33, "Sunday", "Lunch", "Meal Prep Sunday Bowl", 480, "20 min", "rice,chicken,broccoli,soy sauce", "Prep extra for next week"),
    (34, "Sunday", "Snack 2", "Dark Chocolate Square", 80, "0 min", "dark chocolate", ""),
    (35, "Sunday", "Dinner", "Roast Chicken & Vegetables", 600, "45 min", "whole chicken,carrots,potatoes", ""),
]

DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]


def seed():
    with engine.begin() as conn:
        # begin() auto-commits on success / rolls back on error -- no
        # manual db.commit()/db.close() bookkeeping like the ORM Session.
        conn.execute(delete(meals))
        conn.execute(delete(water_log))

        meal_rows = [
            {
                "id": id_, "day": day, "meal_type": meal_type, "name": name,
                "calories": cal, "prep_time": prep_time, "ingredients": ingredients,
                "notes": notes, "prepped": False,
            }
            for (id_, day, meal_type, name, cal, prep_time, ingredients, notes) in MEALS
        ]
        conn.execute(insert(meals), meal_rows)

        water_rows = [
            {"day": day, "glasses_target": 8, "glasses_consumed": 0}
            for day in DAYS
        ]
        conn.execute(insert(water_log), water_rows)

    print(f"Seeded {len(MEALS)} meals and {len(DAYS)} water log entries.")


if __name__ == "__main__":
    seed()
