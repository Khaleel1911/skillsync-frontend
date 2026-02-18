import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, getUserId } = useAuth();
  const [stats, setStats] = useState({
    created: 0,
    joined: 0,
    exchanges: 0,
  });
  const [projects, setProjects] = useState([]);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [projectForm, setProjectForm] = useState({
    title: "",
    description: "",
    projectStatus: "Open",
    isVisible: true,
    requiredRoles: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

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

      const createdIds = currentUser?.projectsCreated || [];
      const projectDetails = await Promise.all(
        createdIds.map((projectId) =>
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
    loadDashboard();
  }, [getUserId]);

  const startEditProject = (project) => {
    setActionError("");
    setEditingProjectId(project._id);
    setProjectForm({
      title: project.title || "",
      description: project.description || "",
      projectStatus: project.projectStatus || "Open",
      isVisible: project.isVisible ?? true,
      requiredRoles: (project.requiredRoles || []).map((role) => ({
        roleName: role.roleName,
        requiredSkills: (role.requiredSkills || []).join(", "),
        numberOfOpenings: role.numberOfOpenings || 1,
      })),
    });
  };

  const handleProjectFormChange = (event) => {
    const { name, value } = event.target;
    const normalizedValue =
      name === "isVisible" ? value === "true" || value === true : value;
    setProjectForm((prev) => ({ ...prev, [name]: normalizedValue }));
  };

  const handleRoleChange = (index, field, value) => {
    setProjectForm((prev) => ({
      ...prev,
      requiredRoles: prev.requiredRoles.map((role, idx) =>
        idx === index ? { ...role, [field]: value } : role
      ),
    }));
  };

  const addRole = () => {
    setProjectForm((prev) => ({
      ...prev,
      requiredRoles: [
        ...prev.requiredRoles,
        { roleName: "", requiredSkills: "", numberOfOpenings: 1 },
      ],
    }));
  };

  const removeRole = (index) => {
    setProjectForm((prev) => ({
      ...prev,
      requiredRoles: prev.requiredRoles.filter((_, idx) => idx !== index),
    }));
  };

  const handleProjectUpdate = async (event) => {
    event.preventDefault();
    setActionError("");
    try {
      const payload = {
        title: projectForm.title,
        description: projectForm.description,
        projectStatus: projectForm.projectStatus,
        isVisible: projectForm.isVisible,
        requiredRoles: projectForm.requiredRoles.map((role) => ({
          roleName: role.roleName,
          requiredSkills: role.requiredSkills
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),
          numberOfOpenings: Number(role.numberOfOpenings || 1),
        })),
      };
      await api.put(`/api/projects/${editingProjectId}`, payload);
      setEditingProjectId(null);
      await loadDashboard();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleJoinResponse = async (projectId, requestId, action) => {
    setActionError("");
    try {
      await api.put(`/api/projects/${projectId}/respond`, { requestId, action });
      await loadDashboard();
    } catch (err) {
      setActionError(err.message);
    }
  };

  if (loading) {
    return <div className="page">Loading dashboard...</div>;
  }

  return (
    <div className="page">
      <div className="flex items-center justify-between gap-4">
        <h1>Dashboard</h1>
        <Link to="/create-project" className="button">
          Post a Project
        </Link>
      </div>
      <p className="subtitle">Welcome back, {user?.fullName || "Creator"}.</p>
      {error ? <p className="error">{error}</p> : null}
      {actionError ? <p className="error">{actionError}</p> : null}
      <div className="grid">
        <div className="card">
          <h3>Projects Created</h3>
          <p className="stat">{stats.created}</p>
        </div>
        <div className="card">
          <h3>Projects Joined</h3>
          <p className="stat">{stats.joined}</p>
          <Link to="/joined-projects" className="button button-outline">
            View Joined
          </Link>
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

      <div className="section">
        <h2 className="text-2xl font-bold">My Projects</h2>
        {projects.length === 0 ? (
          <p className="muted">No projects created yet.</p>
        ) : (
          <div className="grid">
            {projects.map((project) => (
              <div className="card" key={project._id}>
                <div className="card-header">
                  <h3>{project.title}</h3>
                  <span className="badge">{project.projectStatus}</span>
                </div>
                <p className="muted">{project.description}</p>
                <p>
                  <strong>Visibility:</strong> {project.isVisible ? "Visible" : "Hidden"}
                </p>
                <p>
                  <strong>Required Roles:</strong> {project.requiredRoles?.length || 0}
                </p>
                <div className="card-actions">
                  <Link to={`/projects/${project._id}`} className="button button-outline">
                    View Project
                  </Link>
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={() => startEditProject(project)}
                  >
                    Edit Project
                  </button>
                </div>

                {project.joinRequests?.length ? (
                  <p className="muted">
                    Join requests are available in the project details.
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>

      {editingProjectId ? (
        <div className="section">
          <h2>Edit Project</h2>
          <form className="form" onSubmit={handleProjectUpdate}>
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              value={projectForm.title}
              onChange={handleProjectFormChange}
              required
            />

            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              value={projectForm.description}
              onChange={handleProjectFormChange}
              required
            />

            <label htmlFor="projectStatus">Project Status</label>
            <select
              id="projectStatus"
              name="projectStatus"
              value={projectForm.projectStatus}
              onChange={handleProjectFormChange}
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Archived">Archived</option>
            </select>

            <label htmlFor="isVisible">Visibility</label>
            <select
              id="isVisible"
              name="isVisible"
              value={projectForm.isVisible}
              onChange={handleProjectFormChange}
            >
              <option value={true}>Visible</option>
              <option value={false}>Hidden</option>
            </select>

            <div className="section-header">
              <h3>Required Roles</h3>
              <button type="button" className="button button-outline" onClick={addRole}>
                Add Role
              </button>
            </div>

            {projectForm.requiredRoles.map((role, index) => (
              <div className="card" key={`role-${index}`}>
                <label>Role Name</label>
                <input
                  value={role.roleName}
                  onChange={(event) => handleRoleChange(index, "roleName", event.target.value)}
                  required
                />

                <label>Required Skills (comma separated)</label>
                <input
                  value={role.requiredSkills}
                  onChange={(event) =>
                    handleRoleChange(index, "requiredSkills", event.target.value)
                  }
                />

                <label>Number of Openings</label>
                <input
                  type="number"
                  min="1"
                  value={role.numberOfOpenings}
                  onChange={(event) =>
                    handleRoleChange(index, "numberOfOpenings", event.target.value)
                  }
                />

                {projectForm.requiredRoles.length > 1 ? (
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={() => removeRole(index)}
                  >
                    Remove Role
                  </button>
                ) : null}
              </div>
            ))}

            <div className="card-actions">
              <button type="submit" className="button">
                Save Changes
              </button>
              <button
                type="button"
                className="button button-outline"
                onClick={() => setEditingProjectId(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
};

export default Dashboard;

