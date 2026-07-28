import React, { useEffect, useState } from "react";
import "../styles/ExpensePage.css";
const ExpensePage = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      setLoading(true);

      // Dummy data (Replace with backend API later)
      const data = [
        {
          id: 1,
          expense_name: "Office Rent",
          category: "Rent",
          amount: 25000,
          status: "Paid",
        },
        {
          id: 2,
          expense_name: "Electricity Bill",
          category: "Utilities",
          amount: 5000,
          status: "Pending",
        },
        {
          id: 3,
          expense_name: "Internet Bill",
          category: "Utilities",
          amount: 2200,
          status: "Paid",
        },
        {
          id: 4,
          expense_name: "Employee Salary",
          category: "Salary",
          amount: 50000,
          status: "Paid",
        },
      ];

      setExpenses(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch =
      expense.expense_name
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "" ||
      expense.category === category;

    const matchesStatus =
      status === "" ||
      expense.status === status;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStatus
    );
  });

  return (
    <div className="expense-container">

      <div className="header">

        <h1>Expense Management</h1>

        <button className="add-btn">
          + Add Expense
        </button>

      </div>

      <div className="filters">

        <input
          type="text"
          placeholder="Search Expense..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option value="">All Categories</option>
          <option value="Rent">Rent</option>
          <option value="Utilities">Utilities</option>
          <option value="Salary">Salary</option>
          <option value="Travel">Travel</option>
        </select>

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option value="">All Status</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
        </select>

      </div>

      {loading ? (
        <div className="loading">
          Loading expenses...
        </div>
      ) : (
        <div className="table-card">

          <table>

            <thead>
              <tr>
                <th>ID</th>
                <th>Expense Name</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredExpenses.length === 0 ? (

                <tr>
                  <td colSpan="6">
                    No expenses found.
                  </td>
                </tr>

              ) : (

                filteredExpenses.map((expense) => (

                  <tr key={expense.id}>

                    <td>{expense.id}</td>

                    <td>{expense.expense_name}</td>

                    <td>{expense.category}</td>

                    <td>₹ {expense.amount}</td>

                    <td>

                      <span
                        className={
                          expense.status === "Paid"
                            ? "status paid"
                            : "status pending"
                        }
                      >
                        {expense.status}
                      </span>

                    </td>

                    <td>

                      <button className="edit-btn">
                        Edit
                      </button>

                      <button className="delete-btn">
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>
      )}

    </div>
  );
};

export default ExpensePage;