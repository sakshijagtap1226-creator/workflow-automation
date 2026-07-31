import React, { useState, useEffect } from "react";
import "../styles/InvoicePage.css";

import InputField from "../../../commom/InputField";
import Button from "../../../commom/Button";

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
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                formData.customer_email
            )
        ) {

            newErrors.customer_email =
                "Enter a valid email address";

        }

        if (!formData.amount) {

            newErrors.amount = "Amount is required";

        } else if (Number(formData.amount) <= 0) {

            newErrors.amount =
                "Amount must be greater than zero";

        }

        if (
            formData.tax &&
            Number(formData.tax) < 0
        ) {

            newErrors.tax =
                "Tax cannot be negative";

        }

        if (!formData.issue_date) {

            newErrors.issue_date =
                "Issue Date is required";

        }

        if (!formData.due_date) {

            newErrors.due_date =
                "Due Date is required";

        } else if (

            formData.issue_date &&
            new Date(formData.due_date) <
                new Date(formData.issue_date)

        ) {

            newErrors.due_date =
                "Due Date cannot be before Issue Date";

        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };

    const handleSubmit = () => {

        if (validateForm()) {

            onSave(formData);

        }

    };

    return (

        <div className="invoice-form">

            <h2>

                {initialData
                    ? "Update Invoice"
                    : "Create Invoice"}

            </h2>

            <InputField
                name="invoice_number"
                placeholder="Invoice Number"
                value={formData.invoice_number}
                onChange={handleChange}
            />

            {errors.invoice_number && (
                <p className="error">
                    {errors.invoice_number}
                </p>
            )}

            <InputField
                name="customer_name"
                placeholder="Customer Name"
                value={formData.customer_name}
                onChange={handleChange}
            />

            {errors.customer_name && (
                <p className="error">
                    {errors.customer_name}
                </p>
            )}

            <InputField
                type="email"
                name="customer_email"
                placeholder="Customer Email"
                value={formData.customer_email}
                onChange={handleChange}
            />

            {errors.customer_email && (
                <p className="error">
                    {errors.customer_email}
                </p>
            )}

            <InputField
                type="number"
                name="amount"
                placeholder="Amount"
                value={formData.amount}
                onChange={handleChange}
            />

            {errors.amount && (
                <p className="error">
                    {errors.amount}
                </p>
            )}

            <InputField
                type="number"
                name="tax"
                placeholder="Tax"
                value={formData.tax}
                onChange={handleChange}
            />

            {errors.tax && (
                <p className="error">
                    {errors.tax}
                </p>
            )}

            <InputField
                type="number"
                name="total_amount"
                placeholder="Total Amount"
                value={formData.total_amount}
                readOnly
            />

            <InputField
                type="date"
                name="issue_date"
                value={formData.issue_date}
                onChange={handleChange}
            />

            {errors.issue_date && (
                <p className="error">
                    {errors.issue_date}
                </p>
            )}

            <InputField
                type="date"
                name="due_date"
                value={formData.due_date}
                onChange={handleChange}
            />

            {errors.due_date && (
                <p className="error">
                    {errors.due_date}
                </p>
            )}

            <select
                name="status"
                value={formData.status}
                onChange={handleChange}
            >
                <option value="Pending">
                    Pending
                </option>

                <option value="Paid">
                    Paid
                </option>

                <option value="Cancelled">
                    Cancelled
                </option>
            </select>

            <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
            />

            <div className="form-buttons">

                <Button
                    text={
                        initialData
                            ? "Update Invoice"
                            : "Save Invoice"
                    }
                    onClick={handleSubmit}
                />

                <Button
                    text="Cancel"
                    onClick={onCancel}
                />

            </div>

        </div>

    );

};

export default InvoiceForm;
