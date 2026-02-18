import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import RoleApplyModal from "../components/RoleApplyModal";
import { useAuth } from "../context/AuthContext";
import {
  ArrowLeft,
  Briefcase,
  Users,
  CheckCircle,
  Clock,
  AlertCircle,
  Send,
  X,
  Loader,
} from "lucide-react";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, getUserId } = useAuth();
  const [project, setProject] = useState(null);
  const [userJoinRequest, setUserJoinRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");
  const [showApply, setShowApply] = useState(false);
  const [respondingTo, setRespondingTo] = useState(null);
  const [confirmComplete, setConfirmComplete] = useState(false);

  const userId = getUserId();

  const fetchProject = async () => {
    setError("");
    setLoading(true);
    try {
      const response = await api.get(`/api/projects/${id}`);
      setProject(response.data?.data?.project || null);
      setUserJoinRequest(response.data?.data?.userJoinRequest || null);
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
  const alreadyMember = userId
    ? project?.members?.some((member) => member.user?._id === userId)
    : false;
  const alreadyRequested = Boolean(userJoinRequest);

  const handleApply = async (roleName) => {
    setActionError("");
    try {
      await api.post(`/api/projects/${id}/join`, { roleName });
      setShowApply(false);
      setActionSuccess("Application submitted successfully!");
      setTimeout(() => setActionSuccess(""), 3000);
      await fetchProject();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleRespond = async (requestId, action) => {
    setActionError("");
    setRespondingTo(null);
    try {
      await api.put(`/api/projects/${id}/respond`, { requestId, action });
      setActionSuccess(`Request ${action}ed successfully!`);
      setTimeout(() => setActionSuccess(""), 3000);
      await fetchProject();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const getNextStatus = (status) => {
    switch (status) {
      case "Open":
        return "In Progress";
      case "In Progress":
        return "Completed";
      case "Completed":
        return "Archived";
      default:
        return null;
    }
  };

  const handleStatusUpdate = async (nextStatus) => {
    setActionError("");
    try {
      await api.put(`/api/projects/${id}`, { projectStatus: nextStatus });
      setActionSuccess("Project status updated.");
      setTimeout(() => setActionSuccess(""), 3000);
      await fetchProject();
    } catch (err) {
      setActionError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-primary)]/10 mb-4">
            <Loader size={32} className="text-[var(--color-primary)] animate-spin" />
          </div>
          <p className="text-[var(--color-muted)] text-sm">Loading project details...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate("/projects")}
            className="flex items-center gap-2 text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] font-semibold mb-8 transition-colors duration-300"
          >
            <ArrowLeft size={20} />
            Back to Projects
          </button>
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-8 text-center">
            <AlertCircle size={48} className="text-[var(--color-error)]/50 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-[var(--color-text)] mb-2">Project Not Found</h2>
            <p className="text-[var(--color-muted)]">The project you're looking for doesn't exist or has been removed.</p>
          </div>
        </div>
      </div>
    );
  }

  const statusColor = {
    open: "bg-[var(--color-success)]/10 text-[var(--color-success)]",
    "in-progress": "bg-[var(--color-primary)]/10 text-[var(--color-primary)]",
    completed: "bg-[var(--color-muted)]/10 text-[var(--color-muted)]",
  };

  const getStatusClass = (status) => {
    const normalizedStatus = status?.toLowerCase().replace(/\s+/g, "-") || "open";
    return statusColor[normalizedStatus] || statusColor.open;
  };

  const filledRolesCount = project.requiredRoles?.reduce(
    (sum, role) => sum + role.filledPositions,
    0
  ) || 0;

  const totalRolesCount = project.requiredRoles?.reduce(
    (sum, role) => sum + role.numberOfOpenings,
    0
  ) || 0;

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8 px-4 sm:px-6 lg:px-8 animate-fadeIn">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate("/projects")}
          className="flex items-center gap-2 text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] font-semibold mb-8 transition-colors duration-300 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </button>

        {/* Success/Error Messages */}
        {actionSuccess && (
          <div className="mb-6 p-4 rounded-lg bg-[var(--color-success)]/10 border border-[var(--color-success)]/20 animate-slideDown flex items-center gap-2">
            <CheckCircle size={20} className="text-[var(--color-success)]" />
            <p className="text-[var(--color-success)] text-sm font-medium">{actionSuccess}</p>
          </div>
        )}
        {actionError && (
          <div className="mb-6 p-4 rounded-lg bg-[var(--color-error)]/10 border border-[var(--color-error)]/20 animate-slideDown flex items-center gap-2">
            <AlertCircle size={20} className="text-[var(--color-error)]" />
            <p className="text-[var(--color-error)] text-sm font-medium">{actionError}</p>
          </div>
        )}
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-[var(--color-error)]/10 border border-[var(--color-error)]/20 animate-slideDown flex items-center gap-2">
            <AlertCircle size={20} className="text-[var(--color-error)]" />
            <p className="text-[var(--color-error)] text-sm font-medium">{error}</p>
          </div>
        )}

        {/* Header Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-8 mb-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold text-[var(--color-text)] mb-2">
                  {project.title}
                </h1>
                <p className="text-[var(--color-muted)] text-lg leading-relaxed max-w-3xl">
                  {project.description}
                </p>
              </div>
              <span className={`px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap h-fit ${getStatusClass(project.projectStatus)}`}>
                {project.projectStatus}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[var(--color-border)]">
              <div>
                <p className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-1">Project Owner</p>
                <p className="text-lg font-bold text-[var(--color-text)]">
                  {project.owner?.fullName || "Unknown"}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-1">Members</p>
                <p className="text-lg font-bold text-[var(--color-text)]">
                  {filledRolesCount}/{totalRolesCount}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-1">Status</p>
                {isOwner ? (
                  <div className="flex flex-col gap-2">
                    <p className="text-lg font-bold text-[var(--color-primary)]">
                      {project.projectStatus}
                    </p>
                    {getNextStatus(project.projectStatus) ? (
                      <button
                        type="button"
                        className="button button-outline"
                        onClick={() => {
                          const nextStatus = getNextStatus(project.projectStatus);
                          if (nextStatus === "Completed") {
                            setConfirmComplete(true);
                          } else {
                            handleStatusUpdate(nextStatus);
                          }
                        }}
                      >
                        Mark as {getNextStatus(project.projectStatus)}
                      </button>
                    ) : (
                      <p className="text-xs text-[var(--color-muted)]">
                        Status is final.
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-lg font-bold text-[var(--color-primary)]">
                    {project.projectStatus}
                  </p>
                )}
              </div>
            </div>

            {/* CTA Button */}
            {alreadyMember ? (
              <div className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-[var(--color-success)]/10 text-[var(--color-success)]">
                <CheckCircle size={18} />
                You are already a member of this project.
              </div>
            ) : alreadyRequested ? (
              <div className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                <Clock size={18} />
                You already submitted a join request ({userJoinRequest.status}).
              </div>
            ) : user && !isOwner && project.projectStatus === "Open" && openRoles.length > 0 ? (
              <button
                onClick={() => setShowApply(true)}
                className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl w-fit"
              >
                <Send size={18} />
                Apply for a Role
              </button>
            ) : null}
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Required Roles */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-lg bg-[var(--color-primary)]/10">
                  <Briefcase size={24} className="text-[var(--color-primary)]" />
                </div>
                <h2 className="text-2xl font-bold text-[var(--color-text)]">Required Roles</h2>
              </div>

              {project.requiredRoles?.length ? (
                <div className="grid grid-cols-1 gap-4">
                  {project.requiredRoles.map((role) => {
                    const isOpen = role.filledPositions < role.numberOfOpenings;
                    return (
                      <div
                        key={role.roleName}
                        className="bg-white/80 backdrop-blur-xl rounded-xl border border-[var(--color-border)] shadow-sm p-6 hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <h3 className="text-lg font-bold text-[var(--color-text)]">
                            {role.roleName}
                          </h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                            isOpen
                              ? "bg-[var(--color-success)]/10 text-[var(--color-success)]"
                              : "bg-[var(--color-muted)]/10 text-[var(--color-muted)]"
                          }`}>
                            {isOpen ? "Open" : "Filled"}
                          </span>
                        </div>

                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-2 text-[var(--color-muted)]">
                            <Users size={16} />
                            <span className="text-sm font-semibold">
                              {role.filledPositions}/{role.numberOfOpenings} Filled
                            </span>
                          </div>
                          <div className="flex-1 bg-[var(--color-border)] rounded-full h-2">
                            <div
                              className="bg-[var(--color-primary)] rounded-full h-2 transition-all duration-300"
                              style={{
                                width: `${(role.filledPositions / role.numberOfOpenings) * 100}%`,
                              }}
                            ></div>
                          </div>
                        </div>

                        {role.requiredSkills?.length > 0 && (
                          <div className="pt-3 border-t border-[var(--color-border)]">
                            <p className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-2">
                              Required Skills
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {role.requiredSkills.map((skill, idx) => (
                                <span
                                  key={idx}
                                  className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-[var(--color-border)] shadow-sm p-8 text-center">
                  <p className="text-[var(--color-muted)]">No roles defined for this project.</p>
                </div>
              )}
            </div>

            {/* Filled Positions */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-lg bg-[var(--color-success)]/10">
                  <CheckCircle size={24} className="text-[var(--color-success)]" />
                </div>
                <h2 className="text-2xl font-bold text-[var(--color-text)]">Team Members</h2>
              </div>

              {project.members?.length ? (
                <div className="grid grid-cols-1 gap-4">
                  {project.members.map((member, idx) => (
                    <div
                      key={`${member.user?._id || idx}-member`}
                      className="bg-white/80 backdrop-blur-xl rounded-xl border border-[var(--color-border)] shadow-sm p-6 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-bold text-[var(--color-text)]">
                            {member.user?.fullName || "Team Member"}
                          </h3>
                          <p className="text-sm text-[var(--color-muted)] mt-1">
                            {member.roleName}
                          </p>
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-success)]/10 text-[var(--color-success)]">
                          Active
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-[var(--color-border)] shadow-sm p-8 text-center">
                  <p className="text-[var(--color-muted)]">No team members yet.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Owner Section */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6 mb-6 sticky top-24">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-4">Project Info</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-1">
                    Owner
                  </p>
                  <p className="text-[var(--color-text)] font-semibold">
                    {project.owner?.fullName || "Unknown"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-1">
                    Status
                  </p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${getStatusClass(project.projectStatus)}`}>
                    {project.projectStatus}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-1">
                    Progress
                  </p>
                  <p className="text-[var(--color-text)] font-semibold">
                    {filledRolesCount}/{totalRolesCount} Filled
                  </p>
                </div>
              </div>
            </div>

            {/* Owner Only - Join Requests */}
            {isOwner && project.joinRequests?.length > 0 && (
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-[var(--color-primary)]/10">
                    <Clock size={20} className="text-[var(--color-primary)]" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--color-text)]">Join Requests</h3>
                </div>

                <div className="space-y-3">
                  {project.joinRequests.map((request) => (
                    <div
                      key={request._id}
                      className="p-4 rounded-lg bg-[var(--color-primary)]/5 border border-[var(--color-primary)]/20"
                    >
                      <p className="text-sm font-bold text-[var(--color-text)] mb-1">
                        {request.user?.fullName || request.user}
                      </p>
                      {request.status === "Accepted" && (
                        <p className="text-xs text-[var(--color-muted)] mb-1">
                          Phone: {request.user?.phoneNumber || "—"}
                        </p>
                      )}
                      <p className="text-xs text-[var(--color-muted)] mb-2">
                        Requested for <span className="font-semibold">{request.roleName}</span>
                      </p>
                      <p className="text-xs font-semibold text-[var(--color-muted)] mb-3 uppercase">
                        Status: {request.status}
                      </p>

                      {request.status === "Pending" && (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleRespond(request._id, "accept")}
                            disabled={respondingTo === request._id}
                            className="flex-1 px-3 py-2 rounded-lg font-bold text-xs text-white bg-[var(--color-success)] hover:bg-[var(--color-success)]/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Accept
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRespond(request._id, "reject")}
                            disabled={respondingTo === request._id}
                            className="flex-1 px-3 py-2 rounded-lg font-bold text-xs text-[var(--color-error)] bg-[var(--color-error)]/10 hover:bg-[var(--color-error)]/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApply && (
        <RoleApplyModal
          roles={openRoles}
          onClose={() => setShowApply(false)}
          onSubmit={handleApply}
        />
      )}

      {confirmComplete && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Mark Project as Completed?</h3>
            <p className="muted">
              This will close the project to new members. You can still archive it later.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="button button-outline"
                onClick={() => setConfirmComplete(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="button"
                onClick={async () => {
                  setConfirmComplete(false);
                  await handleStatusUpdate("Completed");
                }}
              >
                Confirm Complete
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ProjectDetails;