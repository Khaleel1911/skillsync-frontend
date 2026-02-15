import { useEffect, useState } from "react";
import api from "../api/axios";
import ExchangeCard from "../components/ExchangeCard";

const ExchangeBrowse = () => {
  const [exchanges, setExchanges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestForm, setRequestForm] = useState({
    targetUser: "",
    skillsOffered: "",
    skillsWanted: "",
    message: "",
  });
  const [requestStatus, setRequestStatus] = useState("");
  const [requestError, setRequestError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadExchanges = async () => {
    setError("");
    setLoading(true);
    try {
      const response = await api.get("/api/exchange/browse");
      setExchanges(response.data?.data?.exchanges || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExchanges();
  }, []);

  const handleChange = (event) => {
    setRequestForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setRequestError("");
    setRequestStatus("");
    setSubmitting(true);
    try {
      await api.post("/api/exchange", {
        targetUser: requestForm.targetUser,
        skillsOffered: requestForm.skillsOffered
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
        skillsWanted: requestForm.skillsWanted
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
        message: requestForm.message,
      });
      setRequestStatus("Exchange request sent.");
      setRequestForm({ targetUser: "", skillsOffered: "", skillsWanted: "", message: "" });
    } catch (err) {
      setRequestError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <h1>Browse Skill Exchanges</h1>
      <div className="card">
        <h3>Send Exchange Request</h3>
        <form className="form" onSubmit={handleSubmit}>
          <label htmlFor="targetUser">Target User ID</label>
          <input
            id="targetUser"
            name="targetUser"
            value={requestForm.targetUser}
            onChange={handleChange}
            required
          />
          <label htmlFor="skillsOffered">Skills Offered (comma separated)</label>
          <input
            id="skillsOffered"
            name="skillsOffered"
            value={requestForm.skillsOffered}
            onChange={handleChange}
          />
          <label htmlFor="skillsWanted">Skills Wanted (comma separated)</label>
          <input
            id="skillsWanted"
            name="skillsWanted"
            value={requestForm.skillsWanted}
            onChange={handleChange}
          />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="2" value={requestForm.message} onChange={handleChange} />
          {requestError ? <p className="error">{requestError}</p> : null}
          {requestStatus ? <p className="success">{requestStatus}</p> : null}
          <button type="submit" className="button" disabled={submitting}>
            {submitting ? "Sending..." : "Send Request"}
          </button>
        </form>
      </div>

      <div className="section">
        <h2>Pending Exchanges</h2>
        {loading ? (
          <p>Loading exchanges...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : exchanges.length === 0 ? (
          <p className="muted">No pending exchanges.</p>
        ) : (
          <div className="grid">
            {exchanges.map((exchange) => (
              <ExchangeCard key={exchange._id} exchange={exchange} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExchangeBrowse;

