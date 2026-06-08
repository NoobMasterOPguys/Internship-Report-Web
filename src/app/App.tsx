import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { Toaster } from "sonner";
import LoginPage from "./components/LoginPage";
import DashboardPage from "./components/DashboardPage";
import MyReportsPage from "./components/MyReportsPage";
import AddReportPage from "./components/AddReportPage";
import EditReportPage from "./components/EditReportPage";
import ReportDetailPage from "./components/ReportDetailPage";

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? children : <Navigate to="/" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <PrivateRoute>
              <MyReportsPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/add-report"
          element={
            <PrivateRoute>
              <AddReportPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/edit-report/:id"
          element={
            <PrivateRoute>
              <EditReportPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/report/:id"
          element={
            <PrivateRoute>
              <ReportDetailPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}