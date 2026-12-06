from app.core.database import Base, engine
import app.models  # noqa: F401

Base.metadata.create_all(bind=engine)

print("Database tables created successfully!")
