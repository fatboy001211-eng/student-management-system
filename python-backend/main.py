from contextlib import asynccontextmanager
import os

from fastapi import (
    FastAPI,
    Depends,
    HTTPException,
    status,
)
from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy.orm import Session

import models
import crud
import schemas

from database import engine, get_db
from auth import get_current_user


# Create database tables automatically
@asynccontextmanager
async def lifespan(app: FastAPI):

    models.Base.metadata.create_all(bind=engine)

    yield


# Create FastAPI application
app = FastAPI(
    title="Course Management API",
    description="Course management service for Student Management System",
    version="1.0.0",
    lifespan=lifespan,
)


# CORS configuration
allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000",
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ROOT ENDPOINT
@app.get("/")
def root():

    return {
        "message": "Course Management API is running"
    }


# HEALTH CHECK
@app.get("/health")
def health_check():

    return {
        "status": "healthy"
    }


# CREATE COURSE
@app.post(
    "/api/courses",
    response_model=schemas.CourseResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_course(
    course: schemas.CourseCreate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user),
):

    return crud.create_course(
        db=db,
        course=course,
        user_id=user_id,
    )


# GET ALL COURSES
@app.get(
    "/api/courses",
    response_model=list[schemas.CourseResponse],
)
def get_courses(
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user),
):

    return crud.get_courses(
        db=db,
        user_id=user_id,
    )


# GET ONE COURSE
@app.get(
    "/api/courses/{course_id}",
    response_model=schemas.CourseResponse,
)
def get_course(
    course_id: int,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user),
):

    course = crud.get_course(
        db=db,
        course_id=course_id,
        user_id=user_id,
    )

    if not course:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found",
        )

    return course


# UPDATE COURSE
@app.put(
    "/api/courses/{course_id}",
    response_model=schemas.CourseResponse,
)
def update_course(
    course_id: int,
    course: schemas.CourseUpdate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user),
):

    updated_course = crud.update_course(
        db=db,
        course_id=course_id,
        course_data=course,
        user_id=user_id,
    )

    if not updated_course:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found",
        )

    return updated_course


# DELETE COURSE
@app.delete("/api/courses/{course_id}")
def delete_course(
    course_id: int,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user),
):

    deleted_course = crud.delete_course(
        db=db,
        course_id=course_id,
        user_id=user_id,
    )

    if not deleted_course:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found",
        )

    return {
        "message": "Course deleted successfully",
        "course_id": course_id,
    }