import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";
import AdminPage from "./AdminPage";
import { LoginPage, RegisterPage } from "./AuthPages";
import { TicketDetailPage, TicketFormPage, UserDashboard } from "./UserPages";
import { Loading } from "./components";

function Protected({ children, admin = false }) {
  const { user, loading } = useAuth(); const location = useLocation();
  if (loading) return <Loading />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (admin && user.role !== "ADMIN") return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return <Routes><Route path="/login" element={<LoginPage />} /><Route path="/register" element={<RegisterPage />} /><Route path="/" element={<Protected><UserDashboard /></Protected>} /><Route path="/tickets/new" element={<Protected><TicketFormPage /></Protected>} /><Route path="/tickets/:id" element={<Protected><TicketDetailPage /></Protected>} /><Route path="/tickets/:id/edit" element={<Protected><TicketFormPage edit /></Protected>} /><Route path="/admin" element={<Protected admin><AdminPage /></Protected>} /><Route path="*" element={<Navigate to="/" replace />} /></Routes>;
}
