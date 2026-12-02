from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict


# Request schema for creating a course
class CourseCreate(BaseModel):

    course_name: str
    course_teacher: str
    description: Optional[str] = None


# Request schema for updating a course
class CourseUpdate(BaseModel):

    course_name: Optional[str] = None
    course_teacher: Optional[str] = None
    description: Optional[str] = None


# Response schema
class CourseResponse(BaseModel):

    id: int
    course_name: str
    course_teacher: str
    description: Optional[str] = None
    user_id: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)