import { useEffect, useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
  CartesianGrid,
} from "recharts";

const API_URL = "http://localhost:5000/api";

function AdminDashboard() {
  const [requests, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const fetchBookings = async () => {
    try {
      const response = await fetch(`${API_URL}/requests`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (data.success) {
        setBookings(data.data);
      } else {
        setMessage(data.message || "Unable to fetch bookings.");
      }
    } catch (error) {
      setMessage("Server connection error.");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/requests/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (data.success) {
        fetchBookings();
      } else {
        alert(data.message || "Status update failed.");
      }
    } catch (error) {
      alert("Server connection error.");
    }
  };

  const analytics = useMemo(() => {
    const total = requests.length;

    const pending = requests.filter((item) => item.status === "Pending").length;
    const inProgress = requests.filter((item) => item.status === "In Progress").length;
    const completed = requests.filter((item) => item.status === "Completed").length;
    const rejected = requests.filter((item) => item.status === "Rejected").length;

    const revenue = requests.reduce((sum, item) => {
      const value = Number(item.estimated_budget || 0);
      return sum + value;
    }, 0);

    const completedRevenue = requests
      .filter((item) => item.status === "Completed")
      .reduce((sum, item) => sum + Number(item.estimated_budget || 0), 0);

    const statusData = [
      { name: "Pending", value: pending },
      { name: "In Progress", value: inProgress },
      { name: "Completed", value: completed },
      { name: "Rejected", value: rejected },
    ];

    const packageMap = {};
    requests.forEach((item) => {
      const packageName = item.package_name || "Unknown";
      packageMap[packageName] = (packageMap[packageName] || 0) + 1;
    });

    const packageData = Object.entries(packageMap).map(([name, value]) => ({
      name,
      value,
    }));

    const revenueData = requests.map((item) => ({
      name: `Booking ${item.id}`,
      estimated_budget: Number(item.estimated_budget || 0),
    }));

    return {
      total,
      pending,
      inProgress,
      completed,
      rejected,
      revenue,
      completedRevenue,
      statusData,
      packageData,
      revenueData,
    };
  }, [requests]);

  const COLORS = ["#f59e0b", "#3b82f6", "#22c55e", "#ef4444"];
  const PACKAGE_COLORS = ["#8b5cf6", "#06b6d4", "#f97316", "#14b8a6", "#ec4899"];

  return (
    <div className="page-section dashboard-page">
      <div className="page-header dashboard-header">
        <div>
          <p className="eyebrow">Business Intelligence Dashboard</p>
          <h1>Admin Dashboard</h1>
          <p>
            Monitor client bookings, event progress, package demand, and estimated revenue
            for EventEase Planners.
          </p>
        </div>
      </div>

      {message && <p className="alert">{message}</p>}

      <div className="analytics-grid">
        <div className="analytics-card card-blue">
          <span>Total Bookings</span>
          <h2>{analytics.total}</h2>
          <p>All submitted event bookings</p>
        </div>

        <div className="analytics-card card-orange">
          <span>Pending</span>
          <h2>{analytics.pending}</h2>
          <p>Bookings awaiting action</p>
        </div>

        <div className="analytics-card card-green">
          <span>Completed</span>
          <h2>{analytics.completed}</h2>
          <p>Successfully finished events</p>
        </div>

        <div className="analytics-card card-purple">
          <span>Estimated Revenue</span>
          <h2>${analytics.revenue.toFixed(2)}</h2>
          <p>Total estimated budget value of bookings</p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-title-row">
            <div>
              <h2>Bookings by Status</h2>
              <p>Shows how current events are distributed by progress stage.</p>
            </div>
          </div>

          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.statusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                  {analytics.statusData.map((entry, index) => (
                    <Cell key={`status-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-title-row">
            <div>
              <h2>Status Distribution</h2>
              <p>Pie view of pending, active, completed, and rejected events.</p>
            </div>
          </div>

          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analytics.statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={92}
                  paddingAngle={4}
                  label
                >
                  {analytics.statusData.map((entry, index) => (
                    <Cell key={`pie-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-title-row">
            <div>
              <h2>Bookings by Package</h2>
              <p>Identifies which event package is requested most often.</p>
            </div>
          </div>

          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.packageData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                  {analytics.packageData.map((entry, index) => (
                    <Cell
                      key={`package-${entry.name}`}
                      fill={PACKAGE_COLORS[index % PACKAGE_COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-title-row">
            <div>
              <h2>Booking Estimated Budget Trend</h2>
              <p>Visualises the estimated budget attached to each submitted booking.</p>
            </div>
          </div>

          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.revenueData}>
                <defs>
                  <linearGradient id="budgetGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.85} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.08} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="estimated_budget"
                  stroke="#4f46e5"
                  fill="url(#budgetGradient)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="recent-panel">
        <div>
          <h2>Recent Booking Summary</h2>
          <p>Latest submitted event bookings with live status information.</p>
        </div>

        <div className="recent-grid">
          {requests.slice(0, 3).map((request) => (
            <div className="recent-card" key={request.id}>
              <span className="status-badge">{request.status}</span>
              <h3>{request.event_title}</h3>
              <p>{request.package_name}</p>
              <strong>${Number(request.estimated_budget || 0).toFixed(2)}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="table-card">
        <h2>All Event Bookings</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Client</th>
                <th>Email</th>
                <th>Package</th>
                <th>Event</th>
                <th>Event Date</th>
                <th>Estimated Budget</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>

            <tbody>
              {requests.length === 0 ? (
                <tr>
                  <td colSpan="9">No bookings found.</td>
                </tr>
              ) : (
                requests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.id}</td>
                    <td>{request.full_name}</td>
                    <td>{request.email}</td>
                    <td>{request.package_name}</td>
                    <td>{request.event_title}</td>
                    <td>{String(request.event_date).slice(0, 10)}</td>
                    <td>${Number(request.estimated_budget || 0).toFixed(2)}</td>
                    <td>
                      <span className="status-badge">{request.status}</span>
                    </td>
                    <td>
                      <select
                        value={request.status}
                        onChange={(event) => updateStatus(request.id, event.target.value)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;