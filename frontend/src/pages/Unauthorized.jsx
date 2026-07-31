import { Link } from "react-router-dom";

function Unauthorized() {
  return (
    <div className="not-found-page">

      <div className="not-found-card">

        <h1>403</h1>

        <h2>Unauthorized</h2>

        <p>
          You don't have permission to access this page.
        </p>

        <Link
          to="/dashboard"
          className="primary-button"
        >
          Go to Dashboard
        </Link>

      </div>

    </div>
  );
}

export default Unauthorized;