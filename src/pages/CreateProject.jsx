import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const emptyRole = { roleName: "", requiredSkills: "", numberOfOpenings: 1 };

const CreateProject = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    projectStatus: "Open",
    isVisible: true,
  });
  const [roles, setRoles] = useState([{ ...emptyRole }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    const normalizedValue =
      name === "isVisible" ? value === "true" || value === true : value;
    setForm((prev) => ({ ...prev, [name]: normalizedValue }));
  };

  const handleRoleChange = (index, field, value) => {
    setRoles((prev) =>
      prev.map((role, idx) => (idx === index ? { ...role, [field]: value } : role))
    );
  };

  const addRole = () => setRoles((prev) => [...prev, { ...emptyRole }]);
  const removeRole = (index) =>
    setRoles((prev) => prev.filter((_, idx) => idx !== index));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = {
        title: form.title,
        description: form.description,
        projectStatus: form.projectStatus,
        isVisible: form.isVisible,
        requiredRoles: roles.map((role) => ({
          roleName: role.roleName,
          requiredSkills: role.requiredSkills
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),
          numberOfOpenings: Number(role.numberOfOpenings || 1),
        })),
      };
      const response = await api.post("/api/projects", payload);
      const projectId = response.data?.data?.project?._id;
      navigate(projectId ? `/projects/${projectId}` : "/projects");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1>Create Project</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input id="title" name="title" value={form.title} onChange={handleChange} required />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows="5"
          value={form.description}
          onChange={handleChange}
          required
        />

        <label htmlFor="projectStatus">Project Status</label>
        <select
          id="projectStatus"
          name="projectStatus"
          value={form.projectStatus}
          onChange={handleChange}
        >
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
          <option value="Archived">Archived</option>
        </select>

        <label htmlFor="isVisible">Visibility</label>
        <select id="isVisible" name="isVisible" value={form.isVisible} onChange={handleChange}>
          <option value={true}>Visible</option>
          <option value={false}>Hidden</option>
        </select>

        <div className="section-header">
          <h3>Required Roles</h3>
          <button type="button" className="button button-outline" onClick={addRole}>
            Add Role
          </button>
        </div>

        {roles.map((role, index) => (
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
              onChange={(event) => handleRoleChange(index, "requiredSkills", event.target.value)}
            />

            <label>Number of Openings</label>
            <input
              type="number"
              min="1"
              value={role.numberOfOpenings}
              onChange={(event) => handleRoleChange(index, "numberOfOpenings", event.target.value)}
            />

            {roles.length > 1 ? (
              <button type="button" className="button button-outline" onClick={() => removeRole(index)}>
                Remove Role
              </button>
            ) : null}
          </div>
        ))}

        {error ? <p className="error">{error}</p> : null}
        <button type="submit" className="button" disabled={loading}>
          {loading ? "Creating..." : "Create Project"}
        </button>
      </form>
    </div>
  );
};

export default CreateProject;

