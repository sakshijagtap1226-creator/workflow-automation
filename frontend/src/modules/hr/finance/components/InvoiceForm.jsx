import React, { useState, useEffect } from "react";
import "../styles/InvoicePage.css";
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
<form onSubmit={handleSubmit} className="invoice-form">

<h2>Invoice Form</h2>

<div className="form-row">

<div className="form-group">
<label>Invoice Number</label>
<input
type="text"
name="invoice_number"
value={formData.invoice_number}
onChange={handleChange}
/>
</div>

<div className="form-group">
<label>Customer Name</label>
<input
type="text"
name="customer_name"
value={formData.customer_name}
onChange={handleChange}
/>
</div>

</div>

<div className="form-row">

<div className="form-group">
<label>Customer Email</label>
<input
type="email"
name="customer_email"
value={formData.customer_email}
onChange={handleChange}
/>
</div>

<div className="form-group">
<label>Amount</label>
<input
type="number"
name="amount"
value={formData.amount}
onChange={handleChange}
/>
</div>

</div>

<div className="form-row">

<div className="form-group">
<label>Tax</label>
<input
type="number"
name="tax"
value={formData.tax}
onChange={handleChange}
/>
</div>

<div className="form-group">
<label>Total Amount</label>
<input
type="number"
name="total_amount"
value={formData.total_amount}
readOnly
/>
</div>

</div>

<div className="form-row">

<div className="form-group">
<label>Issue Date</label>
<input
type="date"
name="issue_date"
value={formData.issue_date}
onChange={handleChange}
/>
</div>

<div className="form-group">
<label>Due Date</label>
<input
type="date"
name="due_date"
value={formData.due_date}
onChange={handleChange}
/>
</div>

</div>

<div className="form-group">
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

<div className="form-group">
<label>Description</label>
<textarea
name="description"
rows="4"
value={formData.description}
onChange={handleChange}
/>
</div>

<div className="form-buttons">

<button type="submit">Save</button>

<button
type="button"
className="cancel-btn"
onClick={onCancel}
>
Cancel
</button>

</div>

</form>
);
};

export default InvoiceForm;