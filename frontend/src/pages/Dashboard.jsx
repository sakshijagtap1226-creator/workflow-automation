import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getDashboardStats } from "../services/dashboardService";
import StatCard from "../components/StatCard";
import {
  FaTicketAlt,
  FaCheckCircle,
  FaProjectDiagram,
  FaTimesCircle,
  FaBell,
  FaFolderOpen,
} from "react-icons/fa";


function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error(error);
        setError("Unable to load dashboard.");
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="dashboard">

      <h1>Dashboard</h1>

      <div className="stats-grid">

        <StatCard
          title="Total Tickets"
          value={stats.total_tickets}
          icon={<FaTicketAlt />}
          color="#2563eb"
        />    

        <StatCard
          title="Open Tickets"
          value={stats.open_tickets}
          icon={<FaFolderOpen />}
          color="#f59e0b"
        />

        <StatCard
          title="Resolved Tickets"
          value={stats.resolved_tickets}
          icon={<FaCheckCircle />}
          color="#10b981"   
        />

        <StatCard
          title="Active Workflows"
          value={stats.active_workflows}
          icon={<FaProjectDiagram />}
          color="#6366f1"
        />

        <StatCard
          title="Failed Workflows"
          value={stats.failed_workflows}
          icon={<FaTimesCircle />}
          color="#ef4444" 
        />

        <StatCard
          title="Unread Notifications"
          value={stats.unread_notifications}
          icon={<FaBell />}
          color="#8b5cf6"
        />
        

      </div>

      <div className="quick-actions">

        <h2>Quick Actions</h2>

        <Link to="/tickets/create">Create Ticket</Link>

        <Link to="/tickets">View Tickets</Link>

        <Link to="/workflows">View Workflows</Link>

        <Link to="/notifications">View Notifications</Link>

      </div>

    </div>
  );
}

export default Dashboard;