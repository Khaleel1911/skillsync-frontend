import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import RoleApplyModal from "../components/RoleApplyModal";
import { useAuth } from "../context/AuthContext";

const ProjectDetails = () => {
  const { id } = useParams();
  const { user, getUserId } = useAuth();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [showApply, setShowApply] = useState(false);

  const userId = getUserId();

  const fetchProject = async () => {
    setError("");
    setLoading(true);
    try {
      const response = await api.get(`/api/projects/${id}`);
      setProject(response.data?.data?.project || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [id]);

  const openRoles = useMemo(() => {
    return (project?.requiredRoles || []).filter(
      (role) => role.filledPositions < role.numberOfOpenings
    );
  }, [project]);

  const isOwner = userId && project?.owner?._id === userId;

  const handleApply = async (roleName) => {
    setActionError("");
    try {
      await api.post(`/api/projects/${id}/join`, { roleName });
      setShowApply(false);
      await fetchProject();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleRespond = async (requestId, action) => {
    setActionError("");
    try {
      await api.put(`/api/projects/${id}/respond`, { requestId, action });
      await fetchProject();
    } catch (err) {
      setActionError(err.message);
    }
  };

  if (loading) {
    return <div className="page">Loading project...</div>;
  }

  if (!project) {
    return <div className="page">Project not found.</div>;
  }

  const statusClass = (project.projectStatus || "Open")
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <div className="page">
      <div className="card">
        <div className="card-header">
          <h1>{project.title}</h1>
          <span className={`badge badge-${statusClass}`}>
            {project.projectStatus}
          </span>
        </div>
        <p className="muted">{project.description}</p>
        <p>
          <strong>Owner:</strong> {project.owner?.fullName || "Unknown"}
        </p>
        <p>
          <strong>Status:</strong> {project.projectStatus}
        </p>
        {actionError ? <p className="error">{actionError}</p> : null}
        {user && !isOwner && project.projectStatus === "Open" && openRoles.length ? (
          <button type="button" className="button" onClick={() => setShowApply(true)}>
            Apply for a Role
          </button>
        ) : null}
      </div>

      <div className="section">
        <h2>Required Roles</h2>
        {project.requiredRoles?.length ? (
          <div className="grid">
            {project.requiredRoles.map((role) => (
              <div className="card" key={role.roleName}>
                <h3>{role.roleName}</h3>
                <p>
                  {role.filledPositions}/{role.numberOfOpenings} filled
                </p>
                {role.requiredSkills?.length ? (
                  <p className="muted">Skills: {role.requiredSkills.join(", ")}</p>
                ) : null}
              </div>
            ))}
          </div>
        ) : (
          <p className="muted">No roles listed.</p>
        )}
      </div>

      <div className="section">
        <h2>Filled Positions</h2>
        {project.members?.length ? (
          <div className="grid">
            {project.members.map((member, idx) => (
              <div className="card" key={`${member.user?._id || idx}-member`}>
                <h3>{member.user?.fullName || "Member"}</h3>
                <p className="muted">{member.roleName}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="muted">No members yet.</p>
        )}
      </div>

      {isOwner ? (
        <div className="section">
          <h2>Join Requests</h2>
          {project.joinRequests?.length ? (
            <div className="grid">
              {project.joinRequests.map((request) => (
                <div className="card" key={request._id}>
                  <p>
                    <strong>User:</strong> {request.user}
                  </p>
                  <p>
                    <strong>Role:</strong> {request.roleName}
                  </p>
                  <p className="muted">Status: {request.status}</p>
                  {request.status === "Pending" ? (
                    <div className="card-actions">
                      <button
                        type="button"
                        className="button"
                        onClick={() => handleRespond(request._id, "accept")}
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        className="button button-outline"
                        onClick={() => handleRespond(request._id, "reject")}
                      >
                        Reject
                      </button>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">No join requests.</p>
          )}
        </div>
      ) : null}

      {showApply ? (
        <RoleApplyModal
          roles={openRoles}
          onClose={() => setShowApply(false)}
          onSubmit={handleApply}
        />
      ) : null}
    </div>
  );
};

export default ProjectDetails;

