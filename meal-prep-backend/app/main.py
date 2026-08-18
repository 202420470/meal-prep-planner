"""
Main FastAPI application using SQLAlchemy Core (explicit select/update
statements) instead of the ORM. Schema is managed separately by Alembic
(see /alembic/versions) -- this file assumes the schema already exists.

Endpoints:
  GET   /api/meals              -> all meals (optionally filtered by day/mealType)
  PATCH /api/meals/{id}/prepped -> toggle/set a single meal's prepped status
  GET   /api/water               -> all water log entries
  GET   /api/water/{day}         -> one day's water entry
  PATCH /api/water/{day}         -> update glasses consumed for a day
"""

from typing import Optional

from database import get_connection
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import meals, water_log
from schemas import MealOut, MealPreppedUpdate, WaterOut, WaterUpdate
from sqlalchemy import select, update
from sqlalchemy.engine import Connection

app = FastAPI(title="Meal Prep Planner API")

# The React dev server runs on a different port (5173) than this API
# (8000), which browsers treat as a different "origin." CORS middleware
# explicitly allows the frontend origin to call this API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def row_to_meal_out(row) -> MealOut:
    """Convert a raw Core result row (comma-separated ingredients string)
    into the JSON shape the frontend expects (an ingredients array)."""
    return MealOut(
        id=row.id,
        day=row.day,
        mealType=row.meal_type,
        name=row.name,
        calories=row.calories,
        prepTime=row.prep_time,
        ingredients=row.ingredients.split(",") if row.ingredients else [],
        notes=row.notes or "",
        prepped=bool(row.prepped),
    )


@app.get("/api/meals", response_model=list[MealOut])
def get_meals(
    day: Optional[str] = None,
    mealType: Optional[str] = None,
    conn: Connection = Depends(get_connection),
):
    stmt = select(meals)
    if day:
        stmt = stmt.where(meals.c.day == day)
    if mealType:
        stmt = stmt.where(meals.c.meal_type == mealType)
    stmt = stmt.order_by(meals.c.id)

    rows = conn.execute(stmt).all()
    return [row_to_meal_out(r) for r in rows]


@app.patch("/api/meals/{meal_id}/prepped", response_model=MealOut)
def set_meal_prepped(
    meal_id: int, body: MealPreppedUpdate, conn: Connection = Depends(get_connection)
):
    existing = conn.execute(select(meals).where(meals.c.id == meal_id)).first()
    if not existing:
        raise HTTPException(status_code=404, detail="Meal not found")

    conn.execute(
        update(meals).where(meals.c.id == meal_id).values(prepped=body.prepped)
    )
    conn.commit()

    updated = conn.execute(select(meals).where(meals.c.id == meal_id)).first()
    return row_to_meal_out(updated)


@app.get("/api/water", response_model=list[WaterOut])
def get_water(conn: Connection = Depends(get_connection)):
    rows = conn.execute(select(water_log)).all()
    return [
        WaterOut(day=r.day, glassesTarget=r.glasses_target, glassesConsumed=r.glasses_consumed)
        for r in rows
    ]


@app.get("/api/water/{day}", response_model=WaterOut)
def get_water_for_day(day: str, conn: Connection = Depends(get_connection)):
    row = conn.execute(select(water_log).where(water_log.c.day == day)).first()
    if not row:
        raise HTTPException(status_code=404, detail="Day not found")
    return WaterOut(day=row.day, glassesTarget=row.glasses_target, glassesConsumed=row.glasses_consumed)


@app.patch("/api/water/{day}", response_model=WaterOut)
def update_water_for_day(
    day: str, body: WaterUpdate, conn: Connection = Depends(get_connection)
):
    row = conn.execute(select(water_log).where(water_log.c.day == day)).first()
    if not row:
        raise HTTPException(status_code=404, detail="Day not found")

    clamped = max(0, min(body.glassesConsumed, row.glasses_target))
    conn.execute(
        update(water_log).where(water_log.c.day == day).values(glasses_consumed=clamped)
    )
    conn.commit()

    updated = conn.execute(select(water_log).where(water_log.c.day == day)).first()
    return WaterOut(day=updated.day, glassesTarget=updated.glasses_target, glassesConsumed=updated.glasses_consumed)
