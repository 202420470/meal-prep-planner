"""
Pydantic schemas define the JSON shape the API sends/receives.
These are deliberately separate from the SQLAlchemy models in models.py:
models.py = how data is stored, schemas.py = how data looks over HTTP.
"""

from pydantic import BaseModel


class MealOut(BaseModel):
    id: int
    day: str
    mealType: str
    name: str
    calories: int
    prepTime: str
    ingredients: list[str]
    notes: str
    prepped: bool

    class Config:
        from_attributes = True


class MealPreppedUpdate(BaseModel):
    prepped: bool


class WaterOut(BaseModel):
    day: str
    glassesTarget: int
    glassesConsumed: int

    class Config:
        from_attributes = True


class WaterUpdate(BaseModel):
    glassesConsumed: int
