// import React, { useEffect, useState } from "react";
// import InvoiceTable from "../components/InvoiceTable";
// import InvoiceForm from "../components/InvoiceForm";
// import SearchBar from "../components/SearchBar";
// import StatusFilter from "../components/StatusFilter";
// import "../styles/InvoicePage.css";
// import {
//   getInvoices,
//   createInvoice,
// } from "../services/financeApi";

// const [invoices, setInvoices] = useState([]);
// const [search, setSearch] = useState("");
// const [status, setStatus] = useState("");
// const [loading, setLoading] = useState(false);
// const [error, setError] = useState("");
// const [success, setSuccess] = useState("");
// const [showForm, setShowForm] = useState(false);
// const [selectedInvoice, setSelectedInvoice] = useState(null);
// const [message, setMessage] = useState("");

//   useEffect(() => {
//     fetchInvoices();
//   }, []);

//   // Load invoices
// const fetchInvoices = async () => {
//   try {
//     setLoading(true);
//     setError("");

//     const data = await getInvoices();

//     setInvoices(data);
//   } catch (err) {
//     console.error(err);
//     setError("Failed to load invoices.");
//   } finally {
//     setLoading(false);
//   }
// };

//   // Open Add Invoice Form
//   const handleAddInvoice = () => {
//     setSelectedInvoice(null);
//     setShowForm(true);
//   };

//   // Open Edit Form
//   const handleEdit = (invoice) => {
//     setSelectedInvoice(invoice);
//     setShowForm(true);
//   };

//   // Delete (will implement later)
//  const handleDelete = async (id) => {
//   const confirmDelete = window.confirm(
//     "Are you sure you want to delete this invoice?"
//   );

//   if (!confirmDelete) return;

//   try {
//     setError("");

//     await deleteInvoice(id);

//     setMessage("Invoice deleted successfully.");

//     fetchInvoices();

//     setTimeout(() => {
//       setMessage("");
//     }, 3000);

//   } catch (err) {
//     console.error(err);
//     setError("Failed to delete invoice.");
//   }
// };

//   // Save Invoice
// const handleSave = async (invoiceData) => {
//   try {
//     setError("");

//     if (selectedInvoice) {
//       await updateInvoice(selectedInvoice.id, invoiceData);
//       setMessage("Invoice updated successfully.");
//     } else {
//       await createInvoice(invoiceData);
//       setMessage("Invoice created successfully.");
//     }
    
//     setShowForm(false);

//     fetchInvoices();

//     setTimeout(() => {
//       setMessage("");
//     }, 3000);

//   } catch (err) {
//     console.error(err);

//     if (selectedInvoice) {
//       setError("Failed to update invoice.");
//     } else {
//       setError("Failed to save invoice.");
//     }
//   }
// };
//   // Cancel Form
//   const handleCancel = () => {
//     setShowForm(false);
//   };

//   // Search & Filter
//   const filteredInvoices = invoices.filter((invoice) => {
//     const matchesSearch =
//       invoice.invoice_number
//         .toLowerCase()
//         .includes(search.toLowerCase()) ||
//       invoice.customer_name
//         .toLowerCase()
//         .includes(search.toLowerCase());

//     const matchesStatus =
//       status === "" || invoice.status === status;

//     return matchesSearch && matchesStatus;
//   });
//   if (loading) {
//     return <h3>Loading invoices...</h3>;
// }

//   return (
    
//       <div className="container">
//         <h1 className="title">Invoice Management</h1>

//       {message && (
//         <div
//           style={{
//             backgroundColor: "#d4edda",
//             color: "#155724",
//             padding: "12px",
//             marginBottom: "20px",
//             borderRadius: "5px",
//           }}
//         >
//           {message}
//         </div>
//       )}

//       <button
//         onClick={handleAddInvoice}
//         style={{
//           padding: "10px 20px",
//           marginBottom: "20px",
//           cursor: "pointer",
//         }}
//       >
//         Add Invoice
//       </button>

//       {showForm && (
//         <InvoiceForm
//           initialData={selectedInvoice}
//           onSave={handleSave}
//           onCancel={handleCancel}
//         />
//       )}
// <div
//   style={{
//     display: "flex",
//     gap: "20px",
//     marginTop: "20px",
//     marginBottom: "20px",
//   }}
// >
//   <SearchBar
//     search={search}
//     setSearch={setSearch}
//   />

//   <StatusFilter
//     status={status}
//     setStatus={setStatus}
//   />
// </div>

//       {loading ? (
//   <h3>Loading invoices...</h3>
// ) : (
//   <InvoiceTable
//     invoices={filteredInvoices}
//     onEdit={handleEdit}
//     onDelete={handleDelete}
//   />
// )}
//     </div>
//   );
// export default InvoicePage;


import React, { useState, useEffect } from "react";
import InvoiceTable from "../components/InvoiceTable";
import InvoiceForm from "../components/InvoiceForm";
import SearchBar from "../components/SearchBar";
import StatusFilter from "../components/StatusFilter";
import "../styles/InvoicePage.css";

import {
  getInvoices,
  createInvoice,
  updateInvoice,
  deleteInvoice,
} from "../services/financeApi";

const InvoicePage = () => {
  const [invoices, setInvoices] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  useEffect(() => {
    fetchInvoices();
  }, []);

  // ===========================
  // Load Invoices
  // ===========================

  const fetchInvoices = async () => {
    try {
      setLoading(true);

      const data = await getInvoices();

      setInvoices(data);

      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load invoices.");
    } finally {
      setLoading(false);
    }
  };

  // ===========================
  // Add Invoice
  // ===========================

  const handleAddInvoice = () => {
    setSelectedInvoice(null);
    setShowForm(true);
  };

  // ===========================
  // Edit Invoice
  // ===========================

  const handleEdit = (invoice) => {
    setSelectedInvoice(invoice);
    setShowForm(true);
  };

  // ===========================
  // Delete Invoice
  // ===========================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this invoice?"
    );

    if (!confirmDelete) return;

    try {
      await deleteInvoice(id);

      setMessage("Invoice deleted successfully.");

      fetchInvoices();

      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (err) {
      console.error(err);
      setError("Failed to delete invoice.");
    }
  };

  // ===========================
  // Save Invoice
  // ===========================

  const handleSave = async (invoiceData) => {
    try {
      if (selectedInvoice) {
        await updateInvoice(selectedInvoice.id, invoiceData);

        setMessage("Invoice updated successfully.");
      } else {
        await createInvoice(invoiceData);

        setMessage("Invoice created successfully.");
      }

      setShowForm(false);

      fetchInvoices();

      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (err) {
      console.error(err);

      if (selectedInvoice) {
        setError("Failed to update invoice.");
      } else {
        setError("Failed to create invoice.");
      }
    }
  };

  // ===========================
  // Cancel Form
  // ===========================

  const handleCancel = () => {
    setShowForm(false);
  };

  // ===========================
  // Search & Filter
  // ===========================

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch =
      invoice.invoice_number
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      invoice.customer_name
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      status === "" || invoice.status === status;

    return matchesSearch && matchesStatus;
  });

  // ===========================
  // Loading
  // ===========================

  if (loading) {
    return <h2 style={{ padding: 20 }}>Loading invoices...</h2>;
  }

  // ===========================
  // UI
  // ===========================

  return (
    <div className="container">

      <h1 className="title">
        Invoice Management
      </h1>

      {message && (
        <div
          style={{
            background: "#d4edda",
            color: "#155724",
            padding: "10px",
            borderRadius: "5px",
            marginBottom: "20px",
          }}
        >
          {message}
        </div>
      )}

      {error && (
        <div
          style={{
            background: "#f8d7da",
            color: "#721c24",
            padding: "10px",
            borderRadius: "5px",
            marginBottom: "20px",
          }}
        >
          {error}
        </div>
      )}

      <button
        onClick={handleAddInvoice}
        style={{
          padding: "10px 20px",
          marginBottom: "20px",
          cursor: "pointer",
        }}
      >
        Add Invoice
      </button>

      {showForm && (
        <InvoiceForm
          initialData={selectedInvoice}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <StatusFilter
          status={status}
          setStatus={setStatus}
        />
      </div>

      <InvoiceTable
        invoices={filteredInvoices}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    </div>
  );
};

export default InvoicePage;