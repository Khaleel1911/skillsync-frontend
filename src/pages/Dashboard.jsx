import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, getUserId } = useAuth();
  const [stats, setStats] = useState({
    created: 0,
    joined: 0,
    exchanges: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      setError("");
      setLoading(true);
      try {
        const meResponse = await api.get("/api/auth/me");
        const currentUser = meResponse.data?.data?.user;
        const created = currentUser?.projectsCreated?.length || 0;
        const joined = currentUser?.projectsJoined?.length || 0;
        const userId = getUserId() || currentUser?._id || currentUser?.id;
        const exchangeResponse = userId
          ? await api.get(`/api/exchange/user/${userId}`)
          : { data: { data: { exchanges: [] } } };
        const exchanges = exchangeResponse.data?.data?.exchanges?.length || 0;
        setStats({ created, joined, exchanges });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [getUserId]);

  if (loading) {
    return <div className="page">Loading dashboard...</div>;
  }

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p className="subtitle">Welcome back, {user?.fullName || "Creator"}.</p>
      {error ? <p className="error">{error}</p> : null}
      <div className="grid">
        <div className="card">
          <h3>Projects Created</h3>
          <p className="stat">{stats.created}</p>
        </div>
        <div className="card">
          <h3>Projects Joined</h3>
          <p className="stat">{stats.joined}</p>
        </div>
        <div className="card">
          <h3>My Exchange Requests</h3>
          <p className="stat">{stats.exchanges}</p>
        </div>
        <div className="card">
          <h3>Notifications</h3>
          <p className="muted">No notifications yet.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

