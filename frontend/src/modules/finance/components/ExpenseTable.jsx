import React from "react";
import "../styles/ExpensePage.css";

const ExpenseTable = ({ expenses, onEdit, onDelete }) => {
  if (!expenses || expenses.length === 0) {
    return (
      <div className="no-data">
        No expenses found.
      </div>
    );
  }

  return (
    <table className="expense-table">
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
        {expenses.map((expense) => (
          <tr key={expense.id}>
            <td>{expense.id}</td>

            <td>{expense.expense_name}</td>

            <td>
              <span
                className={`category-badge category-${expense.category.toLowerCase()}`}
              >
                {expense.category}
              </span>
            </td>

            <td>₹ {expense.amount}</td>

            <td>
              <span
                className={`status-badge ${expense.status.toLowerCase()}`}
              >
                {expense.status}
              </span>
            </td>

            <td>
              <button
                className="edit-btn"
                onClick={() => onEdit(expense)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => onDelete(expense.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ExpenseTable;