
import { useEffect, useState, type FormEvent } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import {
    getCourses,
    createCourse,
    updateCourse,
    deleteCourse,
    type Course,
    type CourseInput,
} from "../services/courseService";

function Courses() {
    const [courses, setCourses] = useState<Course[]>([]);

    const [courseName, setCourseName] = useState("");
    const [courseTeacher, setCourseTeacher] = useState("");
    const [description, setDescription] = useState("");

    const [editingId, setEditingId] = useState<number | null>(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // Load courses from FastAPI
    const fetchCourses = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getCourses();
            setCourses(data);
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                setError(
                    err.response?.data?.detail ||
                    "Unable to load courses."
                );
            } else {
                setError("Something went wrong.");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    // Clear form
    const resetForm = () => {
        setCourseName("");
        setCourseTeacher("");
        setDescription("");
        setEditingId(null);
    };

    // Add or update course
    const handleSubmit = async (
        e: FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        setError("");
        setMessage("");

        const courseData: CourseInput = {
            course_name: courseName,
            course_teacher: courseTeacher,
            description: description,
        };

        try {
            if (editingId !== null) {
                await updateCourse(editingId, courseData);
                setMessage("Course updated successfully!");
            } else {
                await createCourse(courseData);
                setMessage("Course created successfully!");
            }

            resetForm();
            await fetchCourses();

        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                setError(
                    err.response?.data?.detail ||
                    "Unable to save course."
                );
            } else {
                setError("Something went wrong.");
            }
        }
    };

    // Select course for editing
    const handleEdit = (course: Course) => {
        setEditingId(course.id);
        setCourseName(course.course_name);
        setCourseTeacher(course.course_teacher);
        setDescription(course.description || "");

        setMessage("");
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // Delete course
    const handleDelete = async (id: number) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this course?"
        );

        if (!confirmed) return;

        setError("");
        setMessage("");

        try {
            await deleteCourse(id);

            setMessage("Course deleted successfully!");

            if (editingId === id) {
                resetForm();
            }

            await fetchCourses();

        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                setError(
                    err.response?.data?.detail ||
                    "Unable to delete course."
                );
            } else {
                setError("Something went wrong.");
            }
        }
    };

    return (
        <div style={{
            maxWidth: "1100px",
            margin: "30px auto",
            padding: "20px"
        }}>

            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px"
            }}>
                <h1>Course Management</h1>

                <Link to="/dashboard">
                    Back to Dashboard
                </Link>
            </div>

            <hr />

            <h2>
                {editingId !== null
                    ? "Edit Course"
                    : "Add New Course"}
            </h2>

            <form onSubmit={handleSubmit}>

                <div style={{ marginBottom: "15px" }}>
                    <label>Course Name</label>
                    <br />

                    <input
                        type="text"
                        value={courseName}
                        onChange={(e) =>
                            setCourseName(e.target.value)
                        }
                        placeholder="Enter course name"
                        required
                        style={{
                            width: "100%",
                            padding: "10px",
                            boxSizing: "border-box"
                        }}
                    />
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Course Teacher</label>
                    <br />

                    <input
                        type="text"
                        value={courseTeacher}
                        onChange={(e) =>
                            setCourseTeacher(e.target.value)
                        }
                        placeholder="Enter teacher name"
                        required
                        style={{
                            width: "100%",
                            padding: "10px",
                            boxSizing: "border-box"
                        }}
                    />
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Description</label>
                    <br />

                    <textarea
                        value={description}
                        onChange={(e) =>
                            setDescription(e.target.value)
                        }
                        placeholder="Enter course description"
                        rows={4}
                        style={{
                            width: "100%",
                            padding: "10px",
                            boxSizing: "border-box"
                        }}
                    />
                </div>

                <button type="submit">
                    {editingId !== null
                        ? "Update Course"
                        : "Add Course"}
                </button>

                {editingId !== null && (
                    <button
                        type="button"
                        onClick={resetForm}
                        style={{ marginLeft: "10px" }}
                    >
                        Cancel
                    </button>
                )}

            </form>

            {message && (
                <p style={{ color: "green" }}>
                    {message}
                </p>
            )}

            {error && (
                <p style={{ color: "red" }}>
                    {error}
                </p>
            )}

            <hr />

            <h2>All Courses</h2>

            {loading ? (
                <p>Loading courses...</p>
            ) : courses.length === 0 ? (
                <p>No courses available.</p>
            ) : (
                <div style={{ overflowX: "auto" }}>
                    <table
                        border={1}
                        cellPadding={10}
                        cellSpacing={0}
                        style={{
                            width: "100%",
                            borderCollapse: "collapse"
                        }}
                    >
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Course Name</th>
                                <th>Teacher</th>
                                <th>Description</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {courses.map((course) => (
                                <tr key={course.id}>
                                    <td>{course.id}</td>

                                    <td>
                                        {course.course_name}
                                    </td>

                                    <td>
                                        {course.course_teacher}
                                    </td>

                                    <td>
                                        {course.description}
                                    </td>

                                    <td>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleEdit(course)
                                            }
                                        >
                                            Edit
                                        </button>

                                        {" "}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleDelete(course.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

        </div>
    );
}

export default Courses;
