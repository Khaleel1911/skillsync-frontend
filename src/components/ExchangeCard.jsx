const ExchangeCard = ({ exchange, actions = [] }) => {
  const requester = exchange.requester?.fullName || "Unknown";
  const targetUser = exchange.targetUser?.fullName || "Unknown";

  const statusClass = (exchange.status || "Pending")
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <div className="card">
      <div className="card-header">
        <h3>Skill Exchange</h3>
        <span className={`badge badge-${statusClass}`}>
          {exchange.status || "Pending"}
        </span>
      </div>
      <p>
        <strong>Requester:</strong> {requester}
      </p>
      <p>
        <strong>Target:</strong> {targetUser}
      </p>
      {exchange.skillsOffered?.length ? (
        <p>
          <strong>Offers:</strong> {exchange.skillsOffered.join(", ")}
        </p>
      ) : null}
      {exchange.skillsWanted?.length ? (
        <p>
          <strong>Wants:</strong> {exchange.skillsWanted.join(", ")}
        </p>
      ) : null}
      {exchange.message ? <p className="muted">{exchange.message}</p> : null}
      {actions.length ? (
        <div className="card-actions">
          {actions.map((action) => (
            <button
              type="button"
              key={action.label}
              onClick={action.onClick}
              className={`button ${action.variant || ""}`.trim()}
            >
              {action.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default ExchangeCard;

