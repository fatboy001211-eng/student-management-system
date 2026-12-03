import { useState, type FormEvent } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
    const [message, setMessage] = useState(""); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
    const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault(); setMessage(""); setError(""); setLoading(true);
        try { const response = await api.post("/api/auth/login", { email, password }); sessionStorage.setItem("token", response.data.token); setMessage(`Welcome, ${response.data.user.name}! Login successful.`); setEmail(""); setPassword(""); navigate("/dashboard"); }
        catch (err: unknown) { if (axios.isAxiosError(err)) setError(err.response?.data?.message || "Login failed. Please try again."); else setError("Something went wrong."); }
        finally { setLoading(false); }
    };
    return <div className="auth-page"><div className="auth-brand"><Link to="/login" className="brand"><span className="brand-mark">S</span><span><strong>ScholarDesk</strong><small>STUDENT PORTAL</small></span></Link></div><div className="auth-layout"><div className="auth-showcase"><div className="showcase-content"><span className="welcome-tag">A BETTER WAY TO STAY ORGANIZED</span><h1>Education<br/>management,<br/><em>made simple.</em></h1><p>One thoughtful workspace for the people, programs, and progress that matter.</p><div className="showcase-points"><span>✓ &nbsp; Student records</span><span>✓ &nbsp; Course organization</span><span>✓ &nbsp; A clearer workflow</span></div></div><div className="showcase-decoration"><div className="deco-circle deco-a"/><div className="deco-circle deco-b"/><div className="deco-window"><div className="deco-window-head"><i/><i/><i/></div><div className="deco-window-body"><span/><span/><span/><b/></div></div></div></div><div className="auth-form-side"><div className="auth-card"><span className="eyebrow">WELCOME BACK</span><h2>Sign in to your account</h2><p className="auth-intro">Enter your details below to access your workspace.</p><form onSubmit={handleLogin} className="modern-form single-column"><div className="field"><label htmlFor="login-email">Email address</label><input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required /></div><div className="field"><label htmlFor="login-password">Password</label><input id="login-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" required /></div><button className="btn-primary auth-submit" type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign in to workspace  →"}</button></form>{message && <div className="alert alert-success">{message}</div>}{error && <div className="alert alert-error">{error}</div>}<p className="auth-switch">New to ScholarDesk? <Link to="/register">Create an account</Link></p></div><p className="auth-legal">A focused space for student administration.</p></div></div></div>;
}
export default Login;
