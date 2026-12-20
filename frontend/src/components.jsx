import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export function AppShell({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return <div className="app-shell">
    <aside className="sidebar">
      <Link className="brand" to="/"><span className="brand-mark">D</span><span>Deskflow</span></Link>
      <p className="sidebar-label">Workspace</p>
      <nav className="main-nav">
        <NavLink to="/" end>My tickets</NavLink>
        {user?.role === "ADMIN" && <NavLink to="/admin">Admin overview</NavLink>}
      </nav>
      <div className="sidebar-bottom">
        <div className="user-mini"><span className="avatar">{user?.first_name?.[0] || user?.username?.[0] || "U"}</span><span><strong>{user?.first_name || user?.username}</strong><small>{user?.role === "ADMIN" ? "Administrator" : "Requester"}</small></span></div>
        <button className="text-button" onClick={async () => { await logout(); navigate("/login"); }}>Sign out</button>
      </div>
    </aside>
    <main className="main-content">{children}</main>
  </div>;
}

export function Alert({ type = "error", children, onClose }) {
  if (!children) return null;
  return <div className={`alert alert-${type}`} role="alert"><span>{children}</span>{onClose && <button className="alert-close" onClick={onClose}>×</button>}</div>;
}

export function Loading({ label = "Loading your workspace…" }) { return <div className="loading"><span className="spinner" />{label}</div>; }
export function EmptyState({ title, message, action }) { return <div className="empty-state"><div className="empty-icon">✓</div><h3>{title}</h3><p>{message}</p>{action}</div>; }

export function StatusBadge({ value }) {
  const label = value === "IN_PROGRESS" ? "In Progress" : value === "OPEN" ? "Open" : "Resolved";
  return <span className={`badge status-${value.toLowerCase()}`}>{label}</span>;
}
export function PriorityBadge({ value }) { return <span className={`badge priority-${value.toLowerCase()}`}>{value[0] + value.slice(1).toLowerCase()}</span>; }
export function formatDate(value) { return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)); }
