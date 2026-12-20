import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Alert } from "./components";
import { useAuth } from "./AuthContext";

function AuthLayout({ title, intro, children, footer }) {
  return <div className="auth-page"><div className="auth-brand"><span className="brand-mark">D</span><span>Deskflow</span></div><div className="auth-card"><p className="eyebrow">Support workspace</p><h1>{title}</h1><p className="auth-intro">{intro}</p>{children}<p className="auth-footer">{footer}</p></div><p className="auth-note">A clear place to raise, track, and resolve support requests.</p></div>;
}

export function LoginPage() {
  const { login } = useAuth(); const navigate = useNavigate(); const location = useLocation();
  const [form, setForm] = useState({ username: "", password: "" }); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(event) { event.preventDefault(); setError(""); setBusy(true); try { await login(form); navigate(location.state?.from || "/"); } catch (err) { setError(err.data?.non_field_errors?.[0] || err.message); } finally { setBusy(false); } }
  return <AuthLayout title="Sign in to your workspace" intro="Pick up where you left off and keep every request moving." footer={<>New here? <Link to="/register">Create an account</Link></>}>
    <Alert>{error}</Alert><form onSubmit={submit} className="form-stack"><label>Username<input required value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} placeholder="e.g. alex" /></label><label>Password<input required type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Your password" /></label><button className="primary-button" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button></form><div className="demo-hint"><strong>Demo access</strong><span>Requester: demo / User123!</span><span>Admin: admin / Admin123!</span></div>
  </AuthLayout>;
}

export function RegisterPage() {
  const { register } = useAuth(); const navigate = useNavigate(); const [form, setForm] = useState({ username: "", email: "", first_name: "", password: "" }); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(event) { event.preventDefault(); setError(""); setBusy(true); try { await register(form); navigate("/login", { state: { registered: true } }); } catch (err) { const data = err.data || {}; setError(Object.values(data).flat()[0] || err.message); } finally { setBusy(false); } }
  return <AuthLayout title="Create your account" intro="Start with a clear request and let the workspace keep track of the rest." footer={<>Already registered? <Link to="/login">Sign in</Link></>}>
    <Alert>{error}</Alert><form onSubmit={submit} className="form-stack"><label>Full name<input required value={form.first_name} onChange={e => setForm({ ...form, first_name: e.target.value })} placeholder="Your name" /></label><label>Username<input required minLength="3" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} placeholder="Choose a username" /></label><label>Email<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label><label>Password<input required minLength="8" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="At least 8 characters" /></label><button className="primary-button" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button></form>
  </AuthLayout>;
}
