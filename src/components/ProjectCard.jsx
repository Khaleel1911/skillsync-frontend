import { Link } from "react-router-dom";

const ProjectCard = ({ project }) => {
  const requiredRoles = project?.requiredRoles || [];
  const openRoles = requiredRoles.filter(
    (role) => role.filledPositions < role.numberOfOpenings
  );

  const statusClass = (project.projectStatus || "Open")
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <div className="card">
      <div className="card-header">
        <h3>{project.title}</h3>
        <span className={`badge badge-${statusClass}`}>
          {project.projectStatus || "Open"}
        </span>
      </div>
      <p className="muted">{project.description}</p>
      <div className="card-meta">
        <span>Open roles: {openRoles.length}</span>
        <span>Owner: {project.owner?.fullName || "Unknown"}</span>
      </div>
      <Link to={`/projects/${project._id}`} className="button button-outline">
        View Details
      </Link>
    </div>
  );
};

export default ProjectCard;

