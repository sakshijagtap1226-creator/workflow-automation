import React from "react";
import Table from "../../../commom/Table";

const InvoiceTable = ({ invoices, onEdit, onDelete }) => {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "20px",
      }}
    >
      <thead>
        <tr style={{ backgroundColor: "#f4f4f4" }}>
          <th style={styles.header}>Invoice Number</th>
          <th style={styles.header}>Customer Name</th>
          <th style={styles.header}>Total Amount</th>
          <th style={styles.header}>Due Date</th>
          <th style={styles.header}>Status</th>
          <th style={styles.header}>Actions</th>
        </tr>
      </thead>

      <tbody>
        {invoices.length > 0 ? (
          invoices.map((invoice) => (
            <tr key={invoice.id}>
              <td style={styles.cell}>{invoice.invoice_number}</td>

              <td style={styles.cell}>{invoice.customer_name}</td>

              <td style={styles.cell}>
                ₹{invoice.total_amount}
              </td>

              <td style={styles.cell}>{invoice.due_date}</td>

<td style={styles.cell}>
    <span
        className={
            invoice.status === "Paid"
                ? "status-paid"
                : invoice.status === "Pending"
                ? "status-pending"
                : "status-cancelled"
        }
    >
        {invoice.status}
    </span>
</td>
              <td style={styles.cell}>
                <button
                  className="edit-btn"
                  onClick={() => onEdit(invoice)}
                >
                  Edit
                </button>

                <button
                className="delete-btn"
                  onClick={() => onDelete(invoice.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td
              colSpan="6"
              style={{
                textAlign: "center",
                padding: "20px",
              }}
            >
              No invoices found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

const styles = {
  header: {
    border: "1px solid #ddd",
    padding: "12px",
    textAlign: "left",
  },

  cell: {
    border: "1px solid #ddd",
    padding: "12px",
  },

  editButton: {
    padding: "8px 14px",
    marginRight: "10px",
    cursor: "pointer",
  },

  deleteButton: {
    padding: "8px 14px",
    cursor: "pointer",
  },
};

export default InvoiceTable;
