import { NavLink, useNavigate } from "react-router-dom";
import type { ReactNode } from "react";

function AppShell({ children, title, subtitle }: { children: ReactNode; title: string; subtitle: string }) {
    const navigate = useNavigate();
    const logout = () => {
        sessionStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <div className="app-shell">
            <aside className="sidebar">
                <NavLink to="/dashboard" className="brand">
                    <span className="brand-mark">S</span>
                    <span><strong>ScholarDesk</strong><small>STUDENT PORTAL</small></span>
                </NavLink>
                <div className="nav-caption">WORKSPACE</div>
                <nav className="side-nav">
                    <NavLink to="/dashboard" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}><span className="nav-icon">⌂</span> Overview</NavLink>
                    <NavLink to="/students" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}><span className="nav-icon">♙</span> Students</NavLink>
                    <NavLink to="/courses" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}><span className="nav-icon">▤</span> Courses</NavLink>
                </nav>
                <div className="sidebar-bottom">
                    <div className="help-card"><span className="help-spark">✦</span><strong>Keep things organized</strong><p>Your student and course information, all in one place.</p></div>
                    <button className="logout-button" onClick={logout}><span>↪</span> Sign out</button>
                    <div className="profile-row"><div className="avatar">A</div><div><strong>Administrator</strong><small>Workspace account</small></div></div>
                </div>
            </aside>
            <main className="main-area">
                <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>{title}</strong></div><div className="topbar-right"><span className="online-dot"/> <span>System online</span><div className="top-avatar">A</div></div></header>
                <div className="page-content">
                    <div className="page-heading"><div><p className="eyebrow">STUDENT MANAGEMENT</p><h1>{title}</h1><p className="page-subtitle">{subtitle}</p></div><div className="date-chip">✧ &nbsp; Your workspace</div></div>
                    {children}
                    <footer className="app-footer">ScholarDesk <span>·</span> Student Management System</footer>
                </div>
            </main>
        </div>
    );
}

export default AppShell;
