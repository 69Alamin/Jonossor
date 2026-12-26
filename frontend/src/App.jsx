import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import CitizenDashboardPage from "./pages/CitizenDashboardPage";
import SubmitReportPage from "./pages/SubmitReportPage";
import IssueDetailsPage from "./pages/IssueDetailsPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<Navigate to="/my-issues" replace />} />
      <Route
        path="/my-issues"
        element={
          <ProtectedRoute>
            <CitizenDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/issues/new"
        element={
          <ProtectedRoute>
            <SubmitReportPage />
          </ProtectedRoute>
        }
      />
      <Route path="/issues/:id" element={<IssueDetailsPage />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute admin>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
