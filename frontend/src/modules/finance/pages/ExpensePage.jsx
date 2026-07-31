import React, {
    useState,
    useEffect,
    useCallback,
} from "react";

import "../styles/ExpensePage.css";

import ExpenseTable from "../components/ExpenseTable";
import ExpenseForm from "../components/ExpenseForm";

import SearchBar from "../components/SearchBar";
import StatusFilter from "../components/StatusFilter";

import Button from "../../../commom/Button";
import LoadingSpinner from "../../../commom/LoadingSpinner";

import {
    getExpenses,
    createExpense,
    updateExpense,
    deleteExpense,
} from "../services/financeApi";

const ExpensePage = () => {

    // ===============================
    // States
    // ===============================

    const [expenses, setExpenses] = useState([]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");

    const [category, setCategory] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [selectedExpense, setSelectedExpense] =
        useState(null);

    // ===============================
    // Load Data
    // ===============================

    useEffect(() => {

        fetchExpenses();

    }, []);

    // ===============================
    // Fetch Expenses
    // ===============================

    const fetchExpenses = useCallback(async () => {

        try {

            setLoading(true);

            setError("");

            const response = await getExpenses();

            setExpenses(response.data);

        }

        catch (err) {

            console.error(err);

            setError(
                "Unable to load expenses."
            );

        }

        finally {

            setLoading(false);

        }

    }, []);

    // ===============================
    // Search & Filter
    // ===============================

    const filteredExpenses = expenses.filter(
        (expense) => {

            const matchesSearch =
                expense.expense_name
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const matchesStatus =
                status === "" ||
                expense.status === status;

            const matchesCategory =
                category === "" ||
                expense.category === category;

            return (
                matchesSearch &&
                matchesStatus &&
                matchesCategory
            );
        }
    );
        // ===============================
    // Add Expense
    // ===============================

    const handleAddExpense = () => {

        setSelectedExpense(null);

        setShowForm(true);

    };

    // ===============================
    // Edit Expense
    // ===============================

    const handleEdit = (expense) => {

        setSelectedExpense(expense);

        setShowForm(true);

    };

    // ===============================
    // Delete Expense
    // ===============================

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this expense?"
        );

        if (!confirmDelete) return;

        try {

            await deleteExpense(id);

            setMessage("Expense deleted successfully.");

            fetchExpenses();

            setTimeout(() => {

                setMessage("");

            }, 3000);

        }

        catch (err) {

            console.error(err);

            setError("Unable to delete expense.");

        }

    };

    // ===============================
    // Save Expense
    // ===============================

    const handleSave = async (expenseData) => {

        try {

            if (selectedExpense) {

                await updateExpense(
                    selectedExpense.id,
                    expenseData
                );

                setMessage(
                    "Expense updated successfully."
                );

            }

            else {

                await createExpense(expenseData);

                setMessage(
                    "Expense created successfully."
                );

            }

            setShowForm(false);

            fetchExpenses();

            setTimeout(() => {

                setMessage("");

            }, 3000);

        }

        catch (err) {

            console.error(err);

            if (selectedExpense) {

                setError(
                    "Unable to update expense."
                );

            }

            else {

                setError(
                    "Unable to create expense."
                );

            }

        }

    };

    // ===============================
    // Cancel Form
    // ===============================

    const handleCancel = () => {

        setShowForm(false);

    };
        // ===============================
    // Loading
    // ===============================

    if (loading) {

        return <LoadingSpinner />;

    }

    // ===============================
    // UI
    // ===============================

    return (

        <div className="expense-container">

            {/* Header */}

            <div className="expense-header">

                <div>

                    <h1>Expense Management</h1>

                    <p>
                        Manage all company expenses efficiently.
                    </p>

                </div>

                <Button
                    text="+ Add Expense"
                    onClick={handleAddExpense}
                />

            </div>

            {/* Success Message */}

            {message && (

                <div className="success-message">

                    {message}

                </div>

            )}

            {/* Error Message */}

            {error && (

                <div className="error-message">

                    {error}

                </div>

            )}

            {/* Expense Form */}

            {showForm && (

                <ExpenseForm
                    initialData={selectedExpense}
                    onSave={handleSave}
                    onCancel={handleCancel}
                />

            )}

            {/* Filters */}

            <div className="filter-box">

                <SearchBar
                    search={search}
                    setSearch={setSearch}
                    placeholder="Search Expense..."
                />

                <select

                    value={category}

                    onChange={(e) =>
                        setCategory(e.target.value)
                    }

                >

                    <option value="">
                        All Categories
                    </option>

                    <option value="Rent">
                        Rent
                    </option>

                    <option value="Utilities">
                        Utilities
                    </option>

                    <option value="Salary">
                        Salary
                    </option>

                    <option value="Travel">
                        Travel
                    </option>

                    <option value="Maintenance">
                        Maintenance
                    </option>

                </select>

                <StatusFilter
                    status={status}
                    setStatus={setStatus}
                />

            </div>

            {/* Expense Table */}

            <div className="table-card">

                <ExpenseTable

                    expenses={filteredExpenses}

                    onEdit={handleEdit}

                    onDelete={handleDelete}

                />

            </div>

        </div>

    );

};

export default ExpensePage;
