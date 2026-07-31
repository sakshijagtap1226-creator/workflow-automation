import React, { useState, useEffect, useCallback } from "react";
import InvoiceTable from "../components/InvoiceTable";
import InvoiceForm from "../components/InvoiceForm";
import SearchBar from "../components/SearchBar";
import StatusFilter from "../components/StatusFilter";
import "../styles/InvoicePage.css";

import Button from "../../../commom/Button";
import LoadingSpinner from "../../../commom/LoadingSpinner";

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

    const fetchInvoices = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await getInvoices();

            setInvoices(response.data);

        } catch (err) {

            console.error(err);
            setError("Unable to load invoices.");

        } finally {

            setLoading(false);

        }
    };

    const handleAddInvoice = useCallback(() => {

        setSelectedInvoice(null);
        setShowForm(true);

    }, []);

    const handleEdit = useCallback((invoice) => {

        setSelectedInvoice(invoice);
        setShowForm(true);

    }, []);

    const handleDelete = useCallback(async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this invoice?"
        );

        if (!confirmDelete) return;

        try {

            await deleteInvoice(id);

            setMessage("Invoice deleted successfully.");

            fetchInvoices();

            setTimeout(() => setMessage(""), 3000);

        } catch (err) {

            console.error(err);

            setError("Unable to delete invoice.");

        }

    }, []);

    const handleSave = async (invoiceData) => {

        try {

            if (selectedInvoice) {

                await updateInvoice(
                    selectedInvoice.id,
                    invoiceData
                );

                setMessage("Invoice updated successfully.");

            } else {

                await createInvoice(invoiceData);

                setMessage("Invoice created successfully.");

            }

            setShowForm(false);

            fetchInvoices();

            setTimeout(() => setMessage(""), 3000);

        } catch (err) {

            console.error(err);

            if (selectedInvoice) {

                setError("Unable to update invoice.");

            } else {

                setError("Unable to create invoice.");

            }

        }

    };

    const handleCancel = () => {

        setShowForm(false);

    };

    const filteredInvoices = invoices.filter((invoice) => {

        const matchesSearch =
            invoice.invoice_number
                .toLowerCase()
                .includes(search.toLowerCase()) ||

            invoice.customer_name
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesStatus =
            status === "" ||
            invoice.status === status;

        return matchesSearch && matchesStatus;

    });

    if (loading) {

        return <LoadingSpinner />;

    }

    return (

        <div className="invoice-container">

            <div className="invoice-header">

                <div>

                    <h1>Invoice Management</h1>

                    <p>
                        Manage all customer invoices efficiently.
                    </p>

                </div>

                <Button
                    text="+ Add Invoice"
                    onClick={handleAddInvoice}
                />

            </div>

            {message && (
                <div className="success-message">
                    {message}
                </div>
            )}

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {showForm && (

                <InvoiceForm
                    initialData={selectedInvoice}
                    onSave={handleSave}
                    onCancel={handleCancel}
                />

            )}

            <div className="filter-box">

                <SearchBar
                    search={search}
                    setSearch={setSearch}
                />

                <StatusFilter
                    status={status}
                    setStatus={setStatus}
                />

            </div>

            <div className="table-card">

                <InvoiceTable
                    invoices={filteredInvoices}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            </div>

        </div>

    );
};

export default InvoicePage;
