import { useEffect, useState } from "react";
import api from "../api/axios";
import ProjectCard from "../components/ProjectCard";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProjects = async () => {
      setError("");
      setLoading(true);
      try {
        const response = await api.get("/api/projects");
        setProjects(response.data?.data?.projects || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  if (loading) {
    return <div className="page">Loading projects...</div>;
  }

  return (
    <div className="page">
      <h1>Browse Projects</h1>
      {error ? <p className="error">{error}</p> : null}
      {projects.length === 0 ? (
        <p className="muted">No open projects yet.</p>
      ) : (
        <div className="grid">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;

