import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const JoinedProjects = () => {
  const { getUserId } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadJoinedProjects = async () => {
    setError("");
    setLoading(true);
    try {
      const meResponse = await api.get("/api/auth/me");
      const currentUser = meResponse.data?.data?.user;
      const joinedIds = currentUser?.projectsJoined || [];

      const projectDetails = await Promise.all(
        joinedIds.map((projectId) =>
          api
            .get(`/api/projects/${projectId}`)
            .then((response) => response.data?.data?.project)
            .catch(() => null)
        )
      );
      setProjects(projectDetails.filter(Boolean));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJoinedProjects();
  }, [getUserId]);

  if (loading) {
    return <div className="page">Loading joined projects...</div>;
  }

  return (
    <div className="page">
      <div className="flex items-center justify-between gap-4">
        <h1>Joined Projects</h1>
        <Link to="/projects" className="button button-outline">
          Browse Projects
        </Link>
      </div>
      {error ? <p className="error">{error}</p> : null}
      {projects.length === 0 ? (
        <p className="muted">You have not joined any projects yet.</p>
      ) : (
        <div className="grid">
          {projects.map((project) => (
            <div className="card" key={project._id}>
              <div className="card-header">
                <h3>{project.title}</h3>
                <span className="badge">{project.projectStatus}</span>
              </div>
              <p className="muted">{project.description}</p>
              <Link to={`/projects/${project._id}`} className="button button-outline">
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JoinedProjects;

