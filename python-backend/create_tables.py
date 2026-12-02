
from database import Base, engine
from models import Course

# Create all registered database tables
Base.metadata.create_all(bind=engine)

print("Database tables created successfully!")
