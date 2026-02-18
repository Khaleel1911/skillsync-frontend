import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import CreateProject from "./pages/CreateProject";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import ExchangeBrowse from "./pages/ExchangeBrowse";
import MyExchanges from "./pages/MyExchanges";
import JoinedProjects from "./pages/JoinedProjects";
import { useAuth } from "./context/AuthContext";

const App = () => {
  const location = useLocation();
  const isAuthPage = ["/login", "/register"].includes(location.pathname);
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)]">
        <div className="text-sm text-[var(--color-muted)]">Loading...</div>
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar />
      <main className={isAuthPage ? "w-full p-0" : "container"}>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/register"
          element={user ? <Navigate to="/dashboard" replace /> : <Register />}
        />
        <Route
          path="/login"
          element={user ? <Navigate to="/dashboard" replace /> : <Login />}
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-project"
          element={
            <ProtectedRoute>
              <CreateProject />
            </ProtectedRoute>
          }
        />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/exchanges" element={<ExchangeBrowse />} />
        <Route
          path="/my-exchanges"
          element={
            <ProtectedRoute>
              <MyExchanges />
            </ProtectedRoute>
          }
        />
        <Route
          path="/joined-projects"
          element={
            <ProtectedRoute>
              <JoinedProjects />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<div className="page">Page not found.</div>} />
        </Routes>
      </main>
    </div>
  );
};

export default App;

