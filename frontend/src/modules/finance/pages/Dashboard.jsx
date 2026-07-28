import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [dashboard, setDashboard] = useState({
    total_revenue: 0,
    total_expenses: 0,
    total_profit: 0,
    total_invoices: 0,
    paid_invoices: 0,
    pending_invoices: 0,
    expense_count: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/finance/dashboard"
      );

      setDashboard(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: 40 }}>
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: 30,
        background: "#f5f6fa",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ marginBottom: 30 }}>
        Finance Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: 20,
        }}
      >
        <Card
          title="Total Revenue"
          value={`₹${dashboard.total_revenue}`}
          color="#28a745"
        />

        <Card
          title="Total Expenses"
          value={`₹${dashboard.total_expenses}`}
          color="#dc3545"
        />

        <Card
          title="Total Profit"
          value={`₹${dashboard.total_profit}`}
          color="#007bff"
        />

        <Card
          title="Invoices"
          value={dashboard.total_invoices}
          color="#6f42c1"
        />

        <Card
          title="Paid Invoices"
          value={dashboard.paid_invoices}
          color="#20c997"
        />

        <Card
          title="Pending Invoices"
          value={dashboard.pending_invoices}
          color="#fd7e14"
        />

        <Card
          title="Expense Count"
          value={dashboard.expense_count}
          color="#343a40"
        />
      </div>
    </div>
  );
};

function Card({ title, value, color }) {
  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: 12,
        padding: 25,
        boxShadow: "0 5px 12px rgba(0,0,0,0.08)",
        borderLeft: `6px solid ${color}`,
      }}
    >
      <h3
        style={{
          marginBottom: 15,
          color: "#555",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          margin: 0,
          color: color,
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default Dashboard;