import React, { useState, useEffect } from "react";
import InvoiceForm from "../components/InvoiceForm";

const InvoiceForm = ({
  initialData,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState({
    invoice_number: "",
    customer_name: "",
    customer_email: "",
    amount: "",
    tax: "",
    total_amount: "",
    issue_date: "",
    due_date: "",
    status: "Pending",
    description: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedData = {
      ...formData,
      [name]: value,
    };

    const amount = parseFloat(updatedData.amount) || 0;
    const tax = parseFloat(updatedData.tax) || 0;

    updatedData.total_amount = amount + tax;

    setFormData(updatedData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: "700px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    >
      <h2>Invoice Form</h2>

      <div style={styles.field}>
        <label>Invoice Number</label>
        <input
          type="text"
          name="invoice_number"
          value={formData.invoice_number}
          onChange={handleChange}
          required
        />
      </div>

      <div style={styles.field}>
        <label>Customer Name</label>
        <input
          type="text"
          name="customer_name"
          value={formData.customer_name}
          onChange={handleChange}
          required
        />
      </div>

      <div style={styles.field}>
        <label>Customer Email</label>
        <input
          type="email"
          name="customer_email"
          value={formData.customer_email}
          onChange={handleChange}
          required
        />
      </div>

      <div style={styles.field}>
        <label>Amount</label>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />
      </div>

      <div style={styles.field}>
        <label>Tax</label>
        <input
          type="number"
          name="tax"
          value={formData.tax}
          onChange={handleChange}
          required
        />
      </div>

      <div style={styles.field}>
        <label>Total Amount</label>
        <input
          type="number"
          value={formData.total_amount}
          readOnly
        />
      </div>

      <div style={styles.field}>
        <label>Issue Date</label>
        <input
          type="date"
          name="issue_date"
          value={formData.issue_date}
          onChange={handleChange}
          required
        />
      </div>

      <div style={styles.field}>
        <label>Due Date</label>
        <input
          type="date"
          name="due_date"
          value={formData.due_date}
          onChange={handleChange}
          required
        />
      </div>

      <div style={styles.field}>
        <label>Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
        </select>
      </div>

      <div style={styles.field}>
        <label>Description</label>
        <textarea
          name="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        <button type="submit">
          Save
        </button>

        <button
          type="button"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

const styles = {
  field: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "15px",
  },
};

export default InvoiceForm;