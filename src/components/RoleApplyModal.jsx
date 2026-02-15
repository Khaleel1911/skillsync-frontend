import { useState } from "react";

const RoleApplyModal = ({ roles = [], onClose, onSubmit }) => {
  const [selectedRole, setSelectedRole] = useState(roles[0]?.roleName || "");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (selectedRole) {
      onSubmit(selectedRole);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Apply for a Role</h3>
        <form onSubmit={handleSubmit}>
          <label htmlFor="roleName">Select Role</label>
          <select
            id="roleName"
            value={selectedRole}
            onChange={(event) => setSelectedRole(event.target.value)}
            required
          >
            {roles.map((role) => (
              <option key={role.roleName} value={role.roleName}>
                {role.roleName} ({role.filledPositions}/{role.numberOfOpenings})
              </option>
            ))}
          </select>
          <div className="modal-actions">
            <button type="button" className="button button-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="button">
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RoleApplyModal;

