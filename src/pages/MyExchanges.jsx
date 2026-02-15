import { useEffect, useState } from "react";
import api from "../api/axios";
import ExchangeCard from "../components/ExchangeCard";
import { useAuth } from "../context/AuthContext";

const MyExchanges = () => {
  const { getUserId } = useAuth();
  const [exchanges, setExchanges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadExchanges = async () => {
    setError("");
    setLoading(true);
    try {
      const userId = getUserId();
      if (!userId) {
        throw new Error("User not available.");
      }
      const response = await api.get(`/api/exchange/user/${userId}`);
      setExchanges(response.data?.data?.exchanges || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExchanges();
  }, [getUserId]);

  const handleRespond = async (exchangeId, action) => {
    try {
      await api.put(`/api/exchange/${exchangeId}/respond`, { action });
      await loadExchanges();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleComplete = async (exchangeId) => {
    try {
      await api.put(`/api/exchange/${exchangeId}/complete`);
      await loadExchanges();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <div className="page">Loading exchanges...</div>;
  }

  return (
    <div className="page">
      <h1>My Exchanges</h1>
      {error ? <p className="error">{error}</p> : null}
      {exchanges.length === 0 ? (
        <p className="muted">No exchanges yet.</p>
      ) : (
        <div className="grid">
          {exchanges.map((exchange) => {
            const userId = getUserId();
            const isTargetUser = exchange.targetUser?._id === userId;
            const isParticipant =
              exchange.targetUser?._id === userId || exchange.requester?._id === userId;

            const actions = [];
            if (exchange.status === "Pending" && isTargetUser) {
              actions.push({
                label: "Accept",
                variant: "",
                onClick: () => handleRespond(exchange._id, "accept"),
              });
              actions.push({
                label: "Reject",
                variant: "button-outline",
                onClick: () => handleRespond(exchange._id, "reject"),
              });
            }
            if (exchange.status === "Accepted" && isParticipant) {
              actions.push({
                label: "Complete",
                variant: "",
                onClick: () => handleComplete(exchange._id),
              });
            }

            return <ExchangeCard key={exchange._id} exchange={exchange} actions={actions} />;
          })}
        </div>
      )}
    </div>
  );
};

export default MyExchanges;

