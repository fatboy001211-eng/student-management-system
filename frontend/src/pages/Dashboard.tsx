
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import api from "../services/api";

function Dashboard() {
    const navigate = useNavigate();

    const [message, setMessage] = useState("Checking authentication...");
    const [error, setError] = useState("");

    useEffect(() => {
        const checkAuthentication = async () => {
            try {
                const response = await api.get("/api/auth/protected");

                setMessage(response.data.message);
            } catch (err: unknown) {
                if (axios.isAxiosError(err)) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to access protected page."
                    );
                } else {
                    setError("Something went wrong.");
                }
            }
        };

        checkAuthentication();
    }, []);

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <div>
            <h1>Student Management System</h1>
            <h2>Dashboard</h2>

            {error ? (
                <p style={{ color: "red" }}>{error}</p>
            ) : (
                <p style={{ color: "green" }}>{message}</p>
            )}

            <button onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
}

export default Dashboard;
