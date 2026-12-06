from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user
from app.crud import course as course_crud
from app.schemas.course import CourseCreate, CourseResponse, CourseUpdate

router = APIRouter()


@router.post("", response_model=CourseResponse, status_code=status.HTTP_201_CREATED)
def create_course(
    course: CourseCreate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user),
):
    return course_crud.create_course(db=db, course=course, user_id=user_id)


@router.get("", response_model=list[CourseResponse])
def get_courses(
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user),
):
    return course_crud.get_courses(db=db, user_id=user_id)


@router.get("/{course_id}", response_model=CourseResponse)
def get_course(
    course_id: int,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user),
):
    course = course_crud.get_course(db=db, course_id=course_id, user_id=user_id)
    if not course:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found",
        )
    return course


@router.put("/{course_id}", response_model=CourseResponse)
def update_course(
    course_id: int,
    course: CourseUpdate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user),
):
    updated_course = course_crud.update_course(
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


@router.delete("/{course_id}")
def delete_course(
    course_id: int,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user),
):
    deleted_course = course_crud.delete_course(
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
