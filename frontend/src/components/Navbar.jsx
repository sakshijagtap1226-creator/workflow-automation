import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav style={{ padding: "15px", background: "#1e3a8a" }}>
            <Link to="/dashboard" style={{ color: "white", marginRight: "20px" }}>
                Dashboard
            </Link>

            <Link to="/invoices" style={{ color: "white", marginRight: "20px" }}>
                Invoices
            </Link>

            <Link to="/expenses" style={{ color: "white", marginRight: "20px" }}>
                Expenses
            </Link>

            <Link to="/reports" style={{ color: "white", marginRight: "20px" }}>
                Reports
            </Link>

            <Link to="/finance-ai" style={{ color: "white" }}>
                Finance AI
            </Link>
        </nav>
    );
}

export default Navbar;