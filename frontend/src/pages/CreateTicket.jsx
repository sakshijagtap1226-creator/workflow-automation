import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { createTicket } from "../services/ticketService";

function CreateTicket() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
  });

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  function handleChange(event) {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

  }

  async function handleSubmit(event) {

    event.preventDefault();

    setLoading(true);

    setError("");

    try {

      await createTicket(formData);

      toast.success("Ticket created successfully.");

      navigate("/tickets");

    } catch (error) {

      console.error(error);

      setError("Unable to create ticket.");

      toast.error("Unable to create ticket.");

    } finally {

      setLoading(false);

    }

  }

  return (

    <div className="form-page">

      <div className="form-card">

        <h1>Create Ticket</h1>

        {error && (

          <p className="form-error">

            {error}

          </p>

        )}

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label>Title</label>

            <input
              type="text"
              name="title"
              placeholder="Enter ticket title"
              value={formData.title}
              onChange={handleChange}
              required
            />

          </div>

          <div className="form-group">

            <label>Description</label>

            <textarea
              name="description"
              placeholder="Describe the issue..."
              value={formData.description}
              onChange={handleChange}
              required
            />

          </div>

          <div className="form-group">

            <label>Priority</label>

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >

              <option value="low">Low</option>

              <option value="medium">Medium</option>

              <option value="high">High</option>

            </select>

          </div>

          <button
            className="primary-button"
            type="submit"
            disabled={loading}
          >

            {loading ? "Creating..." : "Create Ticket"}

          </button>

        </form>

      </div>

    </div>

  );

}

export default CreateTicket;