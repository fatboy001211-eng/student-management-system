
import { useEffect, useState, type FormEvent } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

interface Student {
    _id: string;
    name: string;
    email: string;
    phone: string;
    course: string;
    address: string;
}

const emptyForm = {
    name: "",
    email: "",
    phone: "",
    course: "",
    address: ""
};

function Students() {
    const navigate = useNavigate();

    const [students, setStudents] = useState<Student[]>([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const loadStudents = async () => {
        try {
            const response = await api.get("/api/students");
            setStudents(response.data.students);
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response?.status === 401) {
                sessionStorage.removeItem("token");
                navigate("/login");
                return;
            }

            setError("Unable to load students.");
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setMessage("");
        setError("");
        setLoading(true);

        try {
            if (editingId) {
                const response = await api.put(
                    `/api/students/${editingId}`,
                    form
                );

                setMessage(response.data.message);
            } else {
                const response = await api.post("/api/students", form);

                setMessage(response.data.message);
            }

            setForm(emptyForm);
            setEditingId(null);

            await loadStudents();

        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                setError(
                    err.response?.data?.message ||
                    "Unable to save student."
                );
            } else {
                setError("Something went wrong.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (student: Student) => {
        setForm({
            name: student.name,
            email: student.email,
            phone: student.phone,
            course: student.course,
            address: student.address
        });

        setEditingId(student._id);
        setMessage("");
        setError("");
    };

    const handleDelete = async (id: string) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmed) return;

        setMessage("");
        setError("");

        try {
            const response = await api.delete(`/api/students/${id}`);

            setMessage(response.data.message);
            await loadStudents();
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                setError(
                    err.response?.data?.message ||
                    "Unable to delete student."
                );
            } else {
                setError("Something went wrong.");
            }
        }
    };

    const handleCancel = () => {
        setForm(emptyForm);
        setEditingId(null);
        setMessage("");
        setError("");
    };

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <div style={{ padding: "30px", fontFamily: "Arial" }}>
            <h1>Student Management System</h1>
            <h2>Student Management</h2>

            <button onClick={handleLogout}>Logout</button>

            <hr />

            <h3>{editingId ? "Edit Student" : "Add New Student"}</h3>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Student Name</label><br />
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Email</label><br />
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Phone</label><br />
                    <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Course</label><br />
                    <input
                        name="course"
                        value={form.course}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Address</label><br />
                    <textarea
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        required
                    />
                </div>

                <br />

                <button type="submit" disabled={loading}>
                    {loading
                        ? "Saving..."
                        : editingId
                            ? "Update Student"
                            : "Add Student"}
                </button>

                {editingId && (
                    <button type="button" onClick={handleCancel}>
                        Cancel
                    </button>
                )}
            </form>

            {message && <p style={{ color: "green" }}>{message}</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}

            <hr />

            <h3>All Students ({students.length})</h3>

            {students.length === 0 ? (
                <p>No students found. Add your first student!</p>
            ) : (
                <table
                    border={1}
                    cellPadding={8}
                    style={{ borderCollapse: "collapse", width: "100%" }}
                >
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Course</th>
                            <th>Address</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {students.map((student) => (
                            <tr key={student._id}>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.phone}</td>
                                <td>{student.course}</td>
                                <td>{student.address}</td>
                                <td>
                                    <button
                                        onClick={() => handleEdit(student)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleDelete(student._id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default Students;
