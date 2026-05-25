import { useEffect, useState } from "react";
import api from "../api/axios";

const ClientDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState("Loading your requests...");

  const fetchMyRequests = async () => {
    try {
      const response = await api.get("/requests/my");
      setRequests(response.data.data);
      setMessage("");
    } catch (error) {
      setMessage("Unable to load your requests.");
    }
  };

  useEffect(() => {
    fetchMyRequests();
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Client Dashboard</h1>
        <p>View your submitted event booking requests and their current status.</p>
      </div>

      {message && <p className="message">{message}</p>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Event Title</th>
              <th>Package</th>
              <th>Event Date</th>
              <th>Estimated Budget</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {requests.length === 0 ? (
              <tr>
                <td colSpan="6">No event booking requests found.</td>
              </tr>
            ) : (
              requests.map((request) => (
                <tr key={request.id}>
                  <td>{request.id}</td>
                  <td>{request.event_title}</td>
                  <td>{request.package_name}</td>
                  <td>{request.event_date?.slice(0, 10)}</td>
                  <td>${request.estimated_budget}</td>
                  <td>
                    <span className="status-badge">{request.status}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClientDashboard;