import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginUser } from "../services/authServices";
import api from "../services/api";
import { saveToken } from "../utils/auth";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();

  const { setUser } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      // Login request
      const response = await loginUser(formData);

      // Save JWT token
      saveToken(response.access_token);

      // Load current user profile
      const profileResponse = await api.get("/profile");

      // Save user in Auth Context
      setUser(profileResponse.data);

      // Redirect to Dashboard
      navigate("/dashboard");

    } catch (error) {
      console.error("Login failed:", error);

      setError(
        error.response?.data?.detail ||
        "Invalid username or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>AI Workflow Automation</h1>

        <h2>Login</h2>

        {error && (
         <p className="form-error">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button
    className="primary-button"
    type="submit"
    disabled={loading}
>

          
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;
