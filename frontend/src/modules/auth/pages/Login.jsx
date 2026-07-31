import React, { useState, useEffect } from "react";
//import "../styles/Login.css";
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
            newErrors.customer_email = "Invalid email address";
        }

        if (!formData.amount) {
            newErrors.amount = "Amount is required";
        } else if (Number(formData.amount) <= 0) {
            newErrors.amount = "Amount must be greater than 0";
        }

        if (!formData.issue_date) {
            newErrors.issue_date = "Issue Date is required";
        }

        if (!formData.due_date) {
            newErrors.due_date = "Due Date is required";
        } else if (
            formData.issue_date &&
            formData.due_date < formData.issue_date
        ) {
            newErrors.due_date =
                "Due Date cannot be before Issue Date";
        }

        if (!formData.status) {
            newErrors.status = "Select Status";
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

            <h2 style={{ marginBottom: "20px" }}>
                {initialData ? "Update Invoice" : "Create Invoice"}
            </h2>

            <form>

                <label>Invoice Number</label>
                <input
                    type="text"
                    name="invoice_number"
                    value={formData.invoice_number}
                    onChange={handleChange}
                    placeholder="Enter Invoice Number"
                />
                {errors.invoice_number && (
                    <p className="error">{errors.invoice_number}</p>
                )}

                <label>Customer Name</label>
                <input
                    type="text"
                    name="customer_name"
                    value={formData.customer_name}
                    onChange={handleChange}
                    placeholder="Enter Customer Name"
                />
                {errors.customer_name && (
                    <p className="error">{errors.customer_name}</p>
                )}

                <label>Customer Email</label>
                <input
                    type="email"
                    name="customer_email"
                    value={formData.customer_email}
                    onChange={handleChange}
                    placeholder="Enter Customer Email"
                />
                {errors.customer_email && (
                    <p className="error">{errors.customer_email}</p>
                )}

                <label>Amount</label>
                <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="Enter Amount"
                />
                {errors.amount && (
                    <p className="error">{errors.amount}</p>
                )}

                <label>Tax</label>
                <input
                    type="number"
                    name="tax"
                    value={formData.tax}
                    onChange={handleChange}
                    placeholder="Enter Tax"
                />

                <label>Total Amount</label>
                <input
                    type="number"
                    value={formData.total_amount}
                    readOnly
                />

                <label>Issue Date</label>
                <input
                    type="date"
                    name="issue_date"
                    value={formData.issue_date}
                    onChange={handleChange}
                />
                {errors.issue_date && (
                    <p className="error">{errors.issue_date}</p>
                )}

                <label>Due Date</label>
                <input
                    type="date"
                    name="due_date"
                    value={formData.due_date}
                    onChange={handleChange}
                />
                {errors.due_date && (
                    <p className="error">{errors.due_date}</p>
                )}

                <label>Status</label>
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                    <option value="Cancelled">Cancelled</option>
                </select>
                {errors.status && (
                    <p className="error">{errors.status}</p>
                )}

                <label>Description</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter Description"
                    rows="4"
                />

                <div style={{ marginTop: "20px" }}>
                    <button
                        type="button"
                        className="add-btn"
                        onClick={handleSave}
                    >
                        Save Invoice
                    </button>

                    <button
                        type="button"
                        className="delete-btn"
                        onClick={onCancel}
                        style={{ marginLeft: "10px" }}
                    >
                        Cancel
                    </button>
                </div>

            </form>
        </div>
    );
};

export default InvoiceForm;