"""
Table definitions using SQLAlchemy Core.

In Core, a table is just data describing columns/types -- there's no
Python class instance representing "one row" the way an ORM model does.
Rows are plain dicts when we read/write them.
"""

from database import metadata
from sqlalchemy import Boolean, Column, Integer, String, Table

meals = Table(
    "meals",
    metadata,
    Column("id", Integer, primary_key=True),
    Column("day", String, index=True),
    Column("meal_type", String, index=True),
    Column("name", String),
    Column("calories", Integer),
    Column("prep_time", String),
    Column("ingredients", String),  # comma-separated, split on read
    Column("notes", String, default=""),
    Column("prepped", Boolean, default=False),
)

water_log = Table(
    "water_log",
    metadata,
    Column("day", String, primary_key=True),
    Column("glasses_target", Integer, default=8),
    Column("glasses_consumed", Integer, default=0),
)
