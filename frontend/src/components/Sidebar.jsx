import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
    return (
        <div className="sidebar">
            <h2 className="sidebar-title">Finance Module</h2>

            <ul className="sidebar-menu">
                <li>
                    <Link to="/dashboard">📊 Finance Dashboard</Link>
                </li>

                <li>
                    <Link to="/invoices">🧾 Invoices</Link>
                </li>

                <li>
                    <Link to="/expenses">💰 Expenses</Link>
                </li>

                <li>
                    <Link to="/reports">📑 Reports</Link>
                </li>

                <li>
                    <Link to="/finance-ai">🤖 Finance AI</Link>
                </li>
            </ul>
        </div>
    );
}

export default Sidebar;