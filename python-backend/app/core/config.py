import os

from dotenv import load_dotenv
from sqlalchemy.engine import URL, make_url

load_dotenv()


def _database_url() -> URL:
    database_url = os.getenv("DATABASE_URL")
    if database_url:
        parsed_url = make_url(database_url)
        if parsed_url.drivername == "postgresql":
            parsed_url = parsed_url.set(drivername="postgresql+psycopg")
        return parsed_url

    return make_url(
        "postgresql+psycopg",
        username=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        host=os.getenv("DB_HOST", "localhost"),
        port=int(os.getenv("DB_PORT", "5432")),
        database=os.getenv("DB_NAME", "course_management"),
    )


def _allowed_origins() -> list[str]:
    return [
        origin.strip()
        for origin in os.getenv(
            "ALLOWED_ORIGINS",
            "http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000",
        ).split(",")
        if origin.strip()
    ]


class Settings:
    database_url: URL = _database_url()
    jwt_secret: str | None = os.getenv("JWT_SECRET")
    jwt_algorithm: str = "HS256"
    allowed_origins: list[str] = _allowed_origins()


settings = Settings()
