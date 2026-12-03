import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import api from "../services/api";
import AppShell from "../components/AppShell";

function Dashboard() {
    const [message, setMessage] = useState("Checking your workspace...");
    const [error, setError] = useState("");

    useEffect(() => {
        const checkAuthentication = async () => {
            try {
                const response = await api.get("/api/auth/protected");
                setMessage(response.data.message || "Your workspace is ready.");
            } catch (err: unknown) {
                if (axios.isAxiosError(err)) setError(err.response?.data?.message || "Unable to access protected page.");
                else setError("Something went wrong.");
            }
        };
        checkAuthentication();
    }, []);

    return (
        <AppShell title="Overview" subtitle="A clear view of your student administration workspace.">
            <section className="welcome-panel">
                <div className="welcome-copy"><span className="welcome-tag">WELCOME BACK</span><h2>Make every student<br />count.</h2><p>Manage your students and courses from one simple workspace.</p><Link to="/students" className="primary-link">Manage students <span>→</span></Link></div>
                <div className="welcome-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-card"><div className="art-card-top"><span/><span/><span/></div><div className="art-lines"><i/><i/><i/></div><div className="art-people"><b/><b/><b/><b/></div></div><div className="art-bubble bubble-one">✦</div><div className="art-bubble bubble-two">✓</div></div>
            </section>
            <div className="section-title-row"><div><h2>Workspace shortcuts</h2><p>Jump straight to the area you want to manage.</p></div></div>
            <div className="shortcut-grid">
                <Link to="/students" className="shortcut-card"><div className="shortcut-icon students-icon">♙</div><div><h3>Student directory</h3><p>View, add, update, and organize student records.</p></div><span className="card-arrow">↗</span></Link>
                <Link to="/courses" className="shortcut-card"><div className="shortcut-icon courses-icon">▤</div><div><h3>Course catalog</h3><p>Keep course names, teachers, and descriptions up to date.</p></div><span className="card-arrow">↗</span></Link>
            </div>
            <div className={`status-banner${error ? " status-error" : ""}`}><span className="status-symbol">{error ? "!" : "✓"}</span><div><strong>{error ? "Connection needs attention" : "Workspace status"}</strong><p>{error || message}</p></div></div>
        </AppShell>
    );
}

export default Dashboard;
