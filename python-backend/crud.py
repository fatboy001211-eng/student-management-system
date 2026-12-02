from sqlalchemy.orm import Session

from models import Course
from schemas import CourseCreate, CourseUpdate


# CREATE COURSE
def create_course(
    db: Session,
    course: CourseCreate,
    user_id: str,
):

    db_course = Course(
        course_name=course.course_name,
        course_teacher=course.course_teacher,
        description=course.description,
        user_id=user_id,
    )

    db.add(db_course)
    db.commit()
    db.refresh(db_course)

    return db_course


# GET ALL COURSES FOR CURRENT USER
def get_courses(
    db: Session,
    user_id: str,
):

    return (
        db.query(Course)
        .filter(Course.user_id == user_id)
        .order_by(Course.id.desc())
        .all()
    )


# GET ONE COURSE
def get_course(
    db: Session,
    course_id: int,
    user_id: str,
):

    return (
        db.query(Course)
        .filter(
            Course.id == course_id,
            Course.user_id == user_id,
        )
        .first()
    )


# UPDATE COURSE
def update_course(
    db: Session,
    course_id: int,
    course_data: CourseUpdate,
    user_id: str,
):

    db_course = get_course(
        db,
        course_id,
        user_id,
    )

    if not db_course:
        return None

    update_data = course_data.model_dump(
        exclude_unset=True
    )

    for key, value in update_data.items():
        setattr(db_course, key, value)

    db.commit()
    db.refresh(db_course)

    return db_course


# DELETE COURSE
def delete_course(
    db: Session,
    course_id: int,
    user_id: str,
):

    db_course = get_course(
        db,
        course_id,
        user_id,
    )

    if not db_course:
        return None

    db.delete(db_course)
    db.commit()

    return db_course