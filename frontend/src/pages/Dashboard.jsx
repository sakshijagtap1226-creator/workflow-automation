import React, { useEffect, useState } from "react";
import axios from "axios";
import SummarySection from "../components/SummarySection";

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    total_revenue: 0,
    total_expenses: 0,
    total_profit: 0,
    total_invoices: 0,
    paid_invoices: 0,
    pending_invoices: 0,
    expense_count: 0,
    monthly_revenue: 0,
    monthly_expenses: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/finance/dashboard"
      );

      setDashboardData(response.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load dashboard. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "100px",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "100px",
          color: "red",
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        {error}
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Finance Dashboard</h1>

      <SummarySection dashboardData={dashboardData} />
    </div>
  );
};

export default Dashboard;