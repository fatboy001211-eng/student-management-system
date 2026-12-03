import { useEffect, useMemo, useState, type FormEvent } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import AppShell from "../components/AppShell";

interface Student { _id: string; name: string; email: string; phone: string; course: string; address: string; }
const emptyForm = { name: "", email: "", phone: "", course: "", address: "" };

function Students() {
    const navigate = useNavigate();
    const [students, setStudents] = useState<Student[]>([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");

    const loadStudents = async () => {
        try {
            const response = await api.get("/api/students");
            setStudents(response.data.students);
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response?.status === 401) { sessionStorage.removeItem("token"); navigate("/login"); return; }
            setError("Unable to load students.");
        }
    };
    // Fetch initial records after the page mounts.
    // eslint-disable-next-line react-hooks/set-state-in-effect, react-hooks/exhaustive-deps
    useEffect(() => { loadStudents(); }, []);
    const filteredStudents = useMemo(() => students.filter((student) => [student.name, student.email, student.phone, student.course, student.address].some((value) => value?.toLowerCase().includes(search.toLowerCase()))), [students, search]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [e.target.name]: e.target.value });
    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault(); setMessage(""); setError(""); setLoading(true);
        try {
            if (editingId) { const response = await api.put(`/api/students/${editingId}`, form); setMessage(response.data.message); }
            else { const response = await api.post("/api/students", form); setMessage(response.data.message); }
            setForm(emptyForm); setEditingId(null); await loadStudents();
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) setError(err.response?.data?.message || "Unable to save student."); else setError("Something went wrong.");
        } finally { setLoading(false); }
    };
    const handleEdit = (student: Student) => { setForm({ name: student.name, email: student.email, phone: student.phone, course: student.course, address: student.address }); setEditingId(student._id); setMessage(""); setError(""); window.scrollTo({ top: 0, behavior: "smooth" }); };
    const handleDelete = async (id: string) => {
        if (!window.confirm("Are you sure you want to delete this student?")) return;
        setMessage(""); setError("");
        try { const response = await api.delete(`/api/students/${id}`); setMessage(response.data.message); await loadStudents(); }
        catch (err: unknown) { if (axios.isAxiosError(err)) setError(err.response?.data?.message || "Unable to delete student."); else setError("Something went wrong."); }
    };
    const handleCancel = () => { setForm(emptyForm); setEditingId(null); setMessage(""); setError(""); };

    return (
        <AppShell title="Students" subtitle="Build and maintain your student directory.">
            <div className="metric-strip"><div className="metric-card"><span className="metric-icon metric-blue">♙</span><div><small>TOTAL STUDENTS</small><strong>{students.length}</strong></div></div><div className="metric-card"><span className="metric-icon metric-violet">⌕</span><div><small>VISIBLE RESULTS</small><strong>{filteredStudents.length}</strong></div></div><div className="metric-note"><span className="online-dot"/> Student records are synced with your workspace</div></div>
            <div className="content-grid students-layout">
                <section className="surface form-surface"><div className="surface-heading"><div><span className="eyebrow">STUDENT DETAILS</span><h2>{editingId ? "Edit student" : "Add a student"}</h2><p>{editingId ? "Update the selected student's information." : "Fill in the details to create a student record."}</p></div><span className="form-step">{editingId ? "EDIT" : "NEW"}</span></div>
                    <form onSubmit={handleSubmit} className="modern-form">
                        <div className="field"><label htmlFor="student-name">Full name</label><input id="student-name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Alex Johnson" required /></div>
                        <div className="field"><label htmlFor="student-email">Email address</label><input id="student-email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="alex@example.com" required /></div>
                        <div className="field"><label htmlFor="student-phone">Phone number</label><input id="student-phone" name="phone" value={form.phone} onChange={handleChange} placeholder="Enter phone number" required /></div>
                        <div className="field"><label htmlFor="student-course">Course</label><input id="student-course" name="course" value={form.course} onChange={handleChange} placeholder="e.g. Computer Science" required /></div>
                        <div className="field field-full"><label htmlFor="student-address">Address</label><textarea id="student-address" name="address" value={form.address} onChange={handleChange} placeholder="Enter residential address" rows={3} required /></div>
                        <div className="form-actions"><button className="btn-primary" type="submit" disabled={loading}>{loading ? "Saving..." : editingId ? "Save changes" : "+ Add student"}</button>{editingId && <button className="btn-secondary" type="button" onClick={handleCancel}>Cancel</button>}</div>
                    </form>
                    {message && <div className="alert alert-success">✓ {message}</div>}{error && <div className="alert alert-error">! {error}</div>}
                </section>
                <section className="surface directory-surface"><div className="surface-heading directory-heading"><div><span className="eyebrow">YOUR RECORDS</span><h2>Student directory</h2><p>{students.length} {students.length === 1 ? "student" : "students"} in your directory</p></div><span className="count-pill">{students.length} total</span></div>
                    <div className="search-box"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search students..." aria-label="Search students" /></div>
                    {filteredStudents.length === 0 ? <div className="empty-state"><div className="empty-icon">♙</div><h3>{search ? "No matching students" : "No students yet"}</h3><p>{search ? "Try another name, email, phone, or course." : "Add your first student using the form to get started."}</p></div> :
                        <div className="table-wrap"><table className="data-table"><thead><tr><th>STUDENT</th><th>CONTACT</th><th>COURSE</th><th>ADDRESS</th><th>ACTIONS</th></tr></thead><tbody>{filteredStudents.map((student) => <tr key={student._id}><td><div className="student-cell"><span className="student-avatar">{student.name?.charAt(0)?.toUpperCase() || "S"}</span><strong>{student.name}</strong></div></td><td><span className="contact-main">{student.email}</span><span className="contact-sub">{student.phone}</span></td><td><span className="course-tag">{student.course || "—"}</span></td><td className="address-cell">{student.address}</td><td><div className="table-actions"><button className="icon-button edit-action" onClick={() => handleEdit(student)} aria-label={`Edit ${student.name}`} title="Edit">✎</button><button className="icon-button delete-action" onClick={() => handleDelete(student._id)} aria-label={`Delete ${student.name}`} title="Delete">×</button></div></td></tr>)}</tbody></table></div>}
                </section>
            </div>
        </AppShell>
    );
}
export default Students;
