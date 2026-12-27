import { useEffect, useState } from "react";
import { ticketApi } from "./api";
import { Alert, AppShell, EmptyState, Loading, PriorityBadge, StatusBadge, formatDate } from "./components";

export default function AdminPage() {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({ total: 0, open: 0, in_progress: 0, resolved: 0 });
  const [filters, setFilters] = useState({ search: "", status: "", priority: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadTickets() {
    setLoading(true);
    setError("");
    try {
      const rows = await ticketApi.adminList(filters);
      setTickets(rows);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadStats() {
    try {
      const counts = await ticketApi.stats();
      setStats(counts);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadStats();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadTickets();
    }, 600);
    return () => clearTimeout(timer);
  }, [filters.search, filters.status, filters.priority]);

  async function updateStatus(id, status) {
    try {
      await ticketApi.updateStatus(id, status);
      setNotice("Ticket status updated.");
      await loadTickets();
      await loadStats();
    } catch (err) {
      setError(err.message);
    }
  }

  return <AppShell>
    <div className="page-heading"><div><p className="eyebrow">Operations view</p><h1>Admin overview</h1><p className="page-subtitle">See every request, make priority visible, and keep work moving.</p></div></div>
    <div className="stat-grid"><Stat label="All tickets" value={stats.total} /><Stat label="Open" value={stats.open} tone="teal" /><Stat label="In progress" value={stats.in_progress} tone="amber" /><Stat label="Resolved" value={stats.resolved} tone="green" /></div>
    <Alert type="success" onClose={() => setNotice("")}>{notice}</Alert>
    <Alert>{error}</Alert>
    <section className="admin-panel">
      <div className="filter-row">
        <label className="search-field"><span>Search</span><input value={filters.search} onChange={e => setFilters({ ...filters, search: e.target.value })} placeholder="Search title or description" /></label>
        <label><span>Status</span><select value={filters.status} onChange={e => setFilters({ ...filters, status: e.target.value })}><option value="">All statuses</option><option value="OPEN">Open</option><option value="IN_PROGRESS">In Progress</option><option value="RESOLVED">Resolved</option></select></label>
        <label><span>Priority</span><select value={filters.priority} onChange={e => setFilters({ ...filters, priority: e.target.value })}><option value="">All priorities</option><option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option></select></label>
      </div>
      {loading ? <Loading label="Refreshing tickets…" /> : tickets.length === 0 ? <EmptyState title="No matching tickets" message="Try clearing a filter or searching for a different phrase." /> : <div className="table-wrap"><table><thead><tr><th>Ticket</th><th>Requester</th><th>Priority</th><th>Status</th><th>Last update</th></tr></thead><tbody>{tickets.map(ticket => <tr key={ticket.id}><td><strong>#{String(ticket.id).padStart(4, "0")}</strong><span className="table-title">{ticket.title}</span></td><td>{ticket.creator_name}<small>{ticket.creator_email}</small></td><td><PriorityBadge value={ticket.priority} /></td><td><select className="status-select" value={ticket.status} onChange={e => updateStatus(ticket.id, e.target.value)}><option value="OPEN">Open</option><option value="IN_PROGRESS">In Progress</option><option value="RESOLVED">Resolved</option></select></td><td>{formatDate(ticket.updated_at)}</td></tr>)}</tbody></table></div>}
    </section>
  </AppShell>;
}

function Stat({ label, value, tone = "navy" }) {
  return <div className={`stat-card stat-${tone}`}><span>{label}</span><strong>{value}</strong></div>;
}
