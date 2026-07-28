// import React, { useState, useEffect } from "react";
// import "../styles/InvoicePage.css";
// const InvoiceForm = ({
//   initialData,
//   onSave,
//   onCancel,
// }) => {
//   const [formData, setFormData] = useState({
//     invoice_number: "",
//     customer_name: "",
//     customer_email: "",
//     amount: "",
//     tax: "",
//     total_amount: "",
//     issue_date: "",
//     due_date: "",
//     status: "Pending",
//     description: "",
//   });
//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     if (initialData) {
//       setFormData(initialData);
//     }
//   }, [initialData]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     const updatedData = {
//       ...formData,
//       [name]: value,
//     };

//     const amount = parseFloat(updatedData.amount) || 0;
//     const tax = parseFloat(updatedData.tax) || 0;

//     updatedData.total_amount = amount + tax;

//     setFormData(updatedData);
//   };
//   const validateForm = () => {
//     const newErrors = {};

//     if (!form.invoice_number.trim()) {
//         newErrors.invoice_number = "Invoice Number is required";
//     }

//     if (!form.customer_name.trim()) {
//         newErrors.customer_name = "Customer Name is required";
//     }

//     if (!form.customer_email.trim()) {
//         newErrors.customer_email = "Email is required";
//     } else if (
//         !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customer_email)
//     ) {
//         newErrors.customer_email = "Invalid email address";
//     }

//     if (!form.amount || Number(form.amount) <= 0) {
//         newErrors.amount = "Amount must be greater than 0";
//     }

//     if (
//         form.issue_date &&
//         form.due_date &&
//         form.due_date < form.issue_date
//     ) {
//         newErrors.due_date =
//             "Due Date cannot be before Issue Date";
//     }

//     if (!form.status) {
//         newErrors.status = "Select a status";
//     }

//     setErrors(newErrors);

//     return Object.keys(newErrors).length === 0;
// };
//   const handleSubmit = (e) => {
//     e.preventDefault();

// if (!validateForm()) {
//     return;
// }
//     e.preventDefault();
//     onSave(formData);
//   };

// return (
// <form onSubmit={handleSubmit} className="invoice-form">

// <h2>Invoice Form</h2>

// <div className="form-row">

// <div className="form-group">
//     <label>Customer Name</label>

//     <input
//         type="text"
//         name="customer_name"
//         value={form.customer_name}
//         onChange={handleChange}
//     />

//     {errors.customer_name && (
//         <p className="error">
//             {errors.customer_name}
//         </p>
//     )}
// </div>

// <div className="form-group">
// <label>Customer Name</label>
// <input
// type="text"
// name="customer_name"
// value={formData.customer_name}
// onChange={handleChange}
// />
// </div>

// </div>

// <div className="form-row">

// <div className="form-group">
//     <label>Email</label>

//     <input
//         type="email"
//         name="customer_email"
//         value={form.customer_email}
//         onChange={handleChange}
//     />

//     {errors.customer_email && (
//         <p className="error">
//             {errors.customer_email}
//         </p>
//     )}
// </div>
// <div className="form-group">
//     <label>Amount</label>

//     <input
//         type="number"
//         name="amount"
//         value={form.amount}
//         onChange={handleChange}
//     />

//     {errors.amount && (
//         <p className="error">
//             {errors.amount}
//         </p>
//     )}
// </div>

// </div>

// <div className="form-row">

// <div className="form-group">
// <label>Tax</label>
// <input
// type="number"
// name="tax"
// value={formData.tax}
// onChange={handleChange}
// />
// </div>

// <div className="form-group">
// <label>Total Amount</label>
// <input
// type="number"
// name="total_amount"
// value={formData.total_amount}
// readOnly
// />
// </div>

// </div>

// <div className="form-row">

// <div className="form-group">
// <label>Issue Date</label>
// <input
// type="date"
// name="issue_date"
// value={formData.issue_date}
// onChange={handleChange}
// />
// </div>

// <div className="form-group">
//     <label>Amount</label>

//     <input
//         type="number"
//         name="amount"
//         value={form.amount}
//         onChange={handleChange}
//     />

//     {errors.amount && (
//         <p className="error">
//             {errors.amount}
//         </p>
//     )}
// </div>

// </div>

// <div className="form-group">
// <label>Status</label>
// <select
// name="status"
// value={formData.status}
// onChange={handleChange}
// >
// <option value="Pending">Pending</option>
// <option value="Paid">Paid</option>
// </select>
// </div>

// <div className="form-group">
// <label>Description</label>
// <textarea
// name="description"
// rows="4"
// value={formData.description}
// onChange={handleChange}
// />
// </div>

// <div className="form-buttons">

// <button type="submit">Save</button>

// <button
// type="button"
// className="cancel-btn"
// onClick={onCancel}
// >
// Cancel
// </button>

// </div>

// </form>
// );
// };

// export default InvoiceForm;



import React, { useState, useEffect } from "react";
import "../styles/InvoicePage.css";

const InvoiceForm = ({ initialData, onSave, onCancel }) => {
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

  const [errors, setErrors] = useState({});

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

  const validateForm = () => {
    const newErrors = {};

    if (!formData.invoice_number.trim()) {
      newErrors.invoice_number = "Invoice Number is required";
    }

    if (!formData.customer_name.trim()) {
      newErrors.customer_name = "Customer Name is required";
    }

    if (!formData.customer_email.trim()) {
      newErrors.customer_email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customer_email)
    ) {
      newErrors.customer_email = "Invalid email format";
    }

    if (!formData.amount.trim()) {
      newErrors.amount = "Amount is required";
    }

    if (!formData.issue_date.trim()) {
      newErrors.issue_date = "Issue Date is required";
    }

    if (!formData.due_date.trim()) {
      newErrors.due_date = "Due Date is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      onSave(formData);
    }
  };

  return (
    <div className="invoice-form">
      <form>
        <input
          type="text"
          name="invoice_number"
          value={formData.invoice_number}
          onChange={handleChange}
          placeholder="Invoice Number"
        />
        {errors.invoice_number && <span>{errors.invoice_number}</span>}

        <input
          type="text"
          name="customer_name"
          value={formData.customer_name}
          onChange={handleChange}
          placeholder="Customer Name"
        />
        {errors.customer_name && <span>{errors.customer_name}</span>}

        <input
          type="email"
          name="customer_email"
          value={formData.customer_email}
          onChange={handleChange}
          placeholder="Customer Email"
        />
        {errors.customer_email && <span>{errors.customer_email}</span>}

        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="Amount"
        />
        {errors.amount && <span>{errors.amount}</span>}

        <input
          type="number"
          name="tax"
          value={formData.tax}
          onChange={handleChange}
          placeholder="Tax"
        />

        <input
          type="date"
          name="issue_date"
          value={formData.issue_date}
          onChange={handleChange}
        />
        {errors.issue_date && <span>{errors.issue_date}</span>}

        <input
          type="date"
          name="due_date"
          value={formData.due_date}
          onChange={handleChange}
        />
        {errors.due_date && <span>{errors.due_date}</span>}

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
        />

        <button type="button" onClick={handleSave}>
          Save
        </button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default InvoiceForm;
