import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/dashboard">
                Dashboard
            </Link>

            <Link to="/invoices">
                Invoices
            </Link>

            <Link to="/expenses">
                Expenses
            </Link>

            <Link to="/reports">
                Reports
            </Link>

            <Link to="/finance-ai">
                Finance AI
            </Link>
        </nav>
    );
}

export default Navbar;
