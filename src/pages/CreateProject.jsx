import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const emptyRole = { roleName: "", requiredSkills: "", numberOfOpenings: 1 };

const CreateProject = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    tagline: "",
    shortDescription: "",
    fullDescription: "",
    domain: "",
    difficultyLevel: "",
    currentTechStack: "",
    commitmentType: "",
    expectedDuration: "",
  });
  const [roles, setRoles] = useState([{ ...emptyRole }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleRoleChange = (index, field, value) => {
    setRoles((prev) =>
      prev.map((role, idx) => (idx === index ? { ...role, [field]: value } : role))
    );
  };

  const addRole = () => setRoles((prev) => [...prev, { ...emptyRole }]);
  const removeRole = (index) =>
    setRoles((prev) => prev.filter((_, idx) => idx !== index));

  const buildDescription = () => {
    const pieces = [
      form.tagline && `Tagline: ${form.tagline}`,
      form.shortDescription && `Summary: ${form.shortDescription}`,
      form.fullDescription && `Details: ${form.fullDescription}`,
      form.domain && `Domain: ${form.domain}`,
      form.difficultyLevel && `Difficulty: ${form.difficultyLevel}`,
      form.currentTechStack && `Tech Stack: ${form.currentTechStack}`,
      form.commitmentType && `Commitment: ${form.commitmentType}`,
      form.expectedDuration && `Duration: ${form.expectedDuration}`,
    ].filter(Boolean);
    return pieces.length ? pieces.join("\n") : "No description provided.";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = {
        title: form.title,
        description: buildDescription(),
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

        <label htmlFor="tagline">Tagline</label>
        <input id="tagline" name="tagline" value={form.tagline} onChange={handleChange} />

        <label htmlFor="shortDescription">Short Description</label>
        <textarea
          id="shortDescription"
          name="shortDescription"
          rows="2"
          value={form.shortDescription}
          onChange={handleChange}
        />

        <label htmlFor="fullDescription">Full Description</label>
        <textarea
          id="fullDescription"
          name="fullDescription"
          rows="4"
          value={form.fullDescription}
          onChange={handleChange}
        />

        <label htmlFor="domain">Domain</label>
        <input id="domain" name="domain" value={form.domain} onChange={handleChange} />

        <label htmlFor="difficultyLevel">Difficulty Level</label>
        <input
          id="difficultyLevel"
          name="difficultyLevel"
          value={form.difficultyLevel}
          onChange={handleChange}
        />

        <label htmlFor="currentTechStack">Current Tech Stack (comma separated)</label>
        <input
          id="currentTechStack"
          name="currentTechStack"
          value={form.currentTechStack}
          onChange={handleChange}
        />

        <label htmlFor="commitmentType">Commitment Type</label>
        <input
          id="commitmentType"
          name="commitmentType"
          value={form.commitmentType}
          onChange={handleChange}
        />

        <label htmlFor="expectedDuration">Expected Duration</label>
        <input
          id="expectedDuration"
          name="expectedDuration"
          value={form.expectedDuration}
          onChange={handleChange}
        />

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

