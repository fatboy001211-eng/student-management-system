from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    DateTime,
)
from sqlalchemy.sql import func

from database import Base


class Course(Base):

    __tablename__ = "courses"

    # Primary key
    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    # Course information
    course_name = Column(
        String(255),
        nullable=False,
    )

    course_teacher = Column(
        String(255),
        nullable=False,
    )

    description = Column(
        Text,
        nullable=True,
    )

    # MongoDB user ID from Express JWT
    user_id = Column(
        String(255),
        nullable=False,
        index=True,
    )

    # Timestamps
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )