import { useEffect, useState, type FormEvent } from "react";
import axios from "axios";
import { getCourses, createCourse, updateCourse, deleteCourse, type Course, type CourseInput } from "../services/courseService";
import AppShell from "../components/AppShell";

function Courses() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [courseName, setCourseName] = useState("");
    const [courseTeacher, setCourseTeacher] = useState("");
    const [description, setDescription] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [search, setSearch] = useState("");

    const fetchCourses = async () => {
        try { setLoading(true); setError(""); const data = await getCourses(); setCourses(data); }
        catch (err: unknown) { if (axios.isAxiosError(err)) setError(err.response?.data?.detail || "Unable to load courses."); else setError("Something went wrong."); }
        finally { setLoading(false); }
    };
    // Fetch initial records after the page mounts.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    useEffect(() => { fetchCourses(); }, []);
    const resetForm = () => { setCourseName(""); setCourseTeacher(""); setDescription(""); setEditingId(null); };
    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault(); setError(""); setMessage("");
        const courseData: CourseInput = { course_name: courseName, course_teacher: courseTeacher, description };
        try { if (editingId !== null) { await updateCourse(editingId, courseData); setMessage("Course updated successfully!"); } else { await createCourse(courseData); setMessage("Course created successfully!"); } resetForm(); await fetchCourses(); }
        catch (err: unknown) { if (axios.isAxiosError(err)) setError(err.response?.data?.detail || "Unable to save course."); else setError("Something went wrong."); }
    };
    const handleEdit = (course: Course) => { setEditingId(course.id); setCourseName(course.course_name); setCourseTeacher(course.course_teacher); setDescription(course.description || ""); setMessage(""); setError(""); window.scrollTo({ top: 0, behavior: "smooth" }); };
    const handleDelete = async (id: number) => {
        if (!window.confirm("Are you sure you want to delete this course?")) return;
        setError(""); setMessage("");
        try { await deleteCourse(id); setMessage("Course deleted successfully!"); if (editingId === id) resetForm(); await fetchCourses(); }
        catch (err: unknown) { if (axios.isAxiosError(err)) setError(err.response?.data?.detail || "Unable to delete course."); else setError("Something went wrong."); }
    };
    const filteredCourses = courses.filter((course) => [course.course_name, course.course_teacher, course.description].some((value) => value?.toLowerCase().includes(search.toLowerCase())));

    return (
        <AppShell title="Courses" subtitle="Organize the courses and teaching information in your catalog.">
            <div className="metric-strip"><div className="metric-card"><span className="metric-icon metric-violet">▤</span><div><small>TOTAL COURSES</small><strong>{courses.length}</strong></div></div><div className="metric-card"><span className="metric-icon metric-blue">⌕</span><div><small>VISIBLE RESULTS</small><strong>{filteredCourses.length}</strong></div></div><div className="metric-note"><span className="online-dot"/> Course catalog connected</div></div>
            <div className="content-grid course-layout">
                <section className="surface form-surface"><div className="surface-heading"><div><span className="eyebrow">COURSE DETAILS</span><h2>{editingId !== null ? "Edit course" : "Create a course"}</h2><p>{editingId !== null ? "Make changes to this course." : "Add a course to your catalog."}</p></div><span className="form-step">{editingId !== null ? "EDIT" : "NEW"}</span></div>
                    <form onSubmit={handleSubmit} className="modern-form single-column"><div className="field"><label htmlFor="course-name">Course name</label><input id="course-name" type="text" value={courseName} onChange={(e) => setCourseName(e.target.value)} placeholder="e.g. Data Science" required /></div><div className="field"><label htmlFor="course-teacher">Course teacher</label><input id="course-teacher" type="text" value={courseTeacher} onChange={(e) => setCourseTeacher(e.target.value)} placeholder="Enter teacher name" required /></div><div className="field"><label htmlFor="course-description">Description <span className="optional-label">OPTIONAL</span></label><textarea id="course-description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What will students learn in this course?" rows={5} /></div><div className="form-actions"><button className="btn-primary" type="submit">{editingId !== null ? "Save changes" : "+ Add course"}</button>{editingId !== null && <button className="btn-secondary" type="button" onClick={resetForm}>Cancel</button>}</div></form>
                    {message && <div className="alert alert-success">✓ {message}</div>}{error && <div className="alert alert-error">! {error}</div>}
                </section>
                <section className="surface directory-surface"><div className="surface-heading directory-heading"><div><span className="eyebrow">COURSE LIBRARY</span><h2>All courses</h2><p>Browse and manage your course catalog.</p></div><span className="count-pill">{courses.length} total</span></div><div className="search-box"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search courses or teachers..." aria-label="Search courses" /></div>
                    {loading ? <div className="empty-state"><div className="loading-spinner"/><p>Loading courses...</p></div> : filteredCourses.length === 0 ? <div className="empty-state"><div className="empty-icon">▤</div><h3>{search ? "No matching courses" : "No courses yet"}</h3><p>{search ? "Try a different course or teacher name." : "Create your first course using the form."}</p></div> : <div className="table-wrap"><table className="data-table"><thead><tr><th>COURSE</th><th>TEACHER</th><th>DESCRIPTION</th><th>ACTIONS</th></tr></thead><tbody>{filteredCourses.map((course) => <tr key={course.id}><td><div className="course-cell"><span className="course-avatar">▤</span><div><strong>{course.course_name}</strong><small>Course #{course.id}</small></div></div></td><td><span className="contact-main">{course.course_teacher}</span></td><td className="description-cell">{course.description || "No description added"}</td><td><div className="table-actions"><button className="icon-button edit-action" onClick={() => handleEdit(course)} aria-label={`Edit ${course.course_name}`} title="Edit">✎</button><button className="icon-button delete-action" onClick={() => handleDelete(course.id)} aria-label={`Delete ${course.course_name}`} title="Delete">×</button></div></td></tr>)}</tbody></table></div>}
                </section>
            </div>
        </AppShell>
    );
}
export default Courses;
