import React, {
    useState,
    useEffect,
    useCallback
} from "react";

import "../styles/ExpensePage.css";

import InputField from "../../../commom/InputField";
import Button from "../../../commom/Button";

const ExpenseForm = ({
    initialData,
    onSave,
    onCancel,
}) => {

    // ===========================
    // Form State
    // ===========================

    const [formData, setFormData] = useState({

        expense_name: "",

        category: "",

        amount: "",

        expense_date: "",

        status: "Pending",

        description: "",

    });

    const [errors, setErrors] = useState({});

    // ===========================
    // Load Existing Data
    // ===========================

    useEffect(() => {

        if (initialData) {

            setFormData(initialData);

        }

    }, [initialData]);

    // ===========================
    // Handle Input Change
    // ===========================

    const handleChange = useCallback((e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({

            ...prev,

            [name]: value,

        }));

    }, []);

    // ===========================
    // Clear Single Error
    // ===========================

    useEffect(() => {

        if (Object.keys(errors).length === 0) return;

    }, [formData]);
        // ===========================
    // Form Validation
    // ===========================

    const validateForm = () => {

        let newErrors = {};

        if (!formData.expense_name.trim()) {

            newErrors.expense_name =
                "Expense title is required.";

        }

        if (!formData.category) {

            newErrors.category =
                "Please select a category.";

        }

        if (!formData.amount) {

            newErrors.amount =
                "Amount is required.";

        }

        else if (Number(formData.amount) <= 0) {

            newErrors.amount =
                "Amount must be greater than zero.";

        }

        if (!formData.expense_date) {

            newErrors.expense_date =
                "Expense date is required.";

        }

        else {

            const today = new Date();

            const selected = new Date(
                formData.expense_date
            );

            if (selected > today) {

                newErrors.expense_date =
                    "Expense date cannot be in the future.";

            }

        }

        if (!formData.status) {

            newErrors.status =
                "Please select status.";

        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };

    // ===========================
    // Save
    // ===========================

    const handleSubmit = () => {

        if (!validateForm()) return;

        onSave(formData);

    };

    // ===========================
    // UI
    // ===========================

    return (

        <div className="expense-form">

            <h2>

                {initialData
                    ? "Update Expense"
                    : "Add Expense"}

            </h2>

            <InputField
                name="expense_name"
                placeholder="Expense Name"
                value={formData.expense_name}
                onChange={handleChange}
            />

            {errors.expense_name &&
                <p className="error">
                    {errors.expense_name}
                </p>}

            <select
                name="category"
                value={formData.category}
                onChange={handleChange}
            >

                <option value="">
                    Select Category
                </option>

                <option value="Rent">
                    Rent
                </option>

                <option value="Salary">
                    Salary
                </option>

                <option value="Utilities">
                    Utilities
                </option>

                <option value="Travel">
                    Travel
                </option>

                <option value="Maintenance">
                    Maintenance
                </option>

            </select>

            {errors.category &&
                <p className="error">
                    {errors.category}
                </p>}

            <InputField
                type="number"
                name="amount"
                placeholder="Amount"
                value={formData.amount}
                onChange={handleChange}
            />

            {errors.amount &&
                <p className="error">
                    {errors.amount}
                </p>}

            <InputField
                type="date"
                name="expense_date"
                value={formData.expense_date}
                onChange={handleChange}
            />

            {errors.expense_date &&
                <p className="error">
                    {errors.expense_date}
                </p>}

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

            {errors.status &&
                <p className="error">
                    {errors.status}
                </p>}

            <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
            />

            <div className="form-buttons">

                <Button
                    text="Save Expense"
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

export default ExpenseForm;
