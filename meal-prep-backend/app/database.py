"""
Database connection setup for SQLAlchemy Core.

Unlike the ORM (Session, declarative_base), Core works with:
  - engine: the actual connection to the SQLite file
  - metadata: a registry that holds our table definitions (models.py)
  - a raw Connection, opened per-request, on which we execute statements
    (select/insert/update) directly.
"""

from sqlalchemy import MetaData, create_engine

SQLALCHEMY_DATABASE_URL = "sqlite:///./meal_prep.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)

metadata = MetaData()


def get_connection():
    """
    Dependency used by FastAPI routes to get a raw Core connection.
    Each request gets its own connection, closed automatically after.
    """
    with engine.connect() as connection:
        yield connection
