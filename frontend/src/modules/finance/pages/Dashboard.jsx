import React, { useEffect, useState, memo } from "react";
import "../styles/Dashboard.css";

import {
    FaMoneyBillWave,
    FaWallet,
    FaChartLine,
    FaFileInvoiceDollar,
    FaCheckCircle,
    FaClock,
} from "react-icons/fa";

import { getDashboardSummary } from "../services/financeApi";

const DashboardCard = memo(({ title, value, icon, color }) => {
    return (
        <div
            className="dashboard-card"
            style={{ borderTop: `5px solid ${color}` }}
        >
            <div
                className="card-icon"
                style={{ color }}
            >
                {icon}
            </div>

            <h3>{title}</h3>

            <h2>{value}</h2>
        </div>
    );
});

function Dashboard() {

    const [dashboard, setDashboard] = useState({
        total_revenue: 0,
        total_expenses: 0,
        total_profit: 0,
        total_invoices: 0,
        paid_invoices: 0,
        pending_invoices: 0,
    });

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

        try {

            setLoading(true);

            setError("");

            const response = await getDashboardSummary();

            setDashboard(response.data);

        } catch (err) {

            console.error(err);

            setError("Unable to load dashboard.");

        } finally {

            setLoading(false);

        }

    };

    if (loading) {
        return (
            <div className="loading">
                <h2>Loading dashboard...</h2>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-message">
                {error}
            </div>
        );
    }

    return (

        <div className="dashboard-container">

            <div className="dashboard-header">

                <h1>💰 Finance Dashboard</h1>

                <p>
                    Overview of your organization's financial performance.
                </p>

            </div>

            <div className="dashboard-grid">

                <DashboardCard
                    title="Total Revenue"
                    value={`₹ ${dashboard.total_revenue}`}
                    icon={<FaMoneyBillWave />}
                    color="#22c55e"
                />

                <DashboardCard
                    title="Total Expenses"
                    value={`₹ ${dashboard.total_expenses}`}
                    icon={<FaWallet />}
                    color="#ef4444"
                />

                <DashboardCard
                    title="Total Profit"
                    value={`₹ ${dashboard.total_profit}`}
                    icon={<FaChartLine />}
                    color="#2563eb"
                />

                <DashboardCard
                    title="Total Invoices"
                    value={dashboard.total_invoices}
                    icon={<FaFileInvoiceDollar />}
                    color="#7c3aed"
                />

                <DashboardCard
                    title="Paid Invoices"
                    value={dashboard.paid_invoices}
                    icon={<FaCheckCircle />}
                    color="#16a34a"
                />

                <DashboardCard
                    title="Pending Invoices"
                    value={dashboard.pending_invoices}
                    icon={<FaClock />}
                    color="#f59e0b"
                />

            </div>

        </div>

    );
}

export default Dashboard;